import {parseArgs} from 'node:util';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {shopKinds,units,unitRaces,races} from '../src/data.ts';
import {defaultSample,validateSample} from './mirror-sample.mjs';
import {unscored,basePriority,priorityGroups} from './shop-policy.mjs';
import {challenge,evaluate,plans,planId,report,unitPlans} from './simulate-mirrors.mjs';

const {values:args}=parseArgs({options:{
  unit:{type:'string'},race:{type:'string'},priority:{type:'string'},
  sample:{type:'string',default:defaultSample},out:{type:'string'},runs:{type:'string',default:'200'},
  start:{type:'string',default:'1000000'},jobs:{type:'string'},trace:{type:'string'},
  list:{type:'boolean'},help:{type:'boolean'},
}});
const help=`npm run balance:sample
npm run balance -- --runs 2000
npm run balance -- --unit eliteOrc --runs 2000
npm run balance -- --unit new --runs 500
npm run balance -- --unit felSquire --race undead --priority 110
npm run balance -- --trace orc-open --start 1000000
--unit accepts a shop key or unique Chinese name. 'new' tests every unit lacking a weight.
--sample FILE   --out FILE   --start INDEX   --jobs 1..32   --list`;
if(args.help){console.log(help);process.exit(0);}
if(args.list){
  for(const k of shopKinds)console.log(k,units[k].name,unitRaces(k).join('/')||'无种族',unscored.includes(k)?'估算':'已配置');
  process.exit(0);
}
if(!args.unit&&(args.race||args.priority))throw Error('--race and --priority require --unit');
if(args.unit&&args.trace)throw Error('Run --trace separately from --unit');
let arms=plans;
if(args.unit){
  const keys=args.unit==='new'?unscored:shopKinds.filter(k=>k===args.unit||units[k].name===args.unit);
  if(args.unit==='new'&&!keys.length){console.log('所有在售棋子已有权重。可用 --unit 棋子名 指定复测。');process.exit(0);}
  if(args.unit!=='new'&&keys.length!==1)throw Error('Unknown or ambiguous unit. See --list.');
  arms=keys.flatMap(kind=>unitPlans(kind,{race:args.race,priority:args.priority===undefined?undefined:Number(args.priority)}));
}
const start=Number(args.start);
if(!Number.isSafeInteger(start)||start<0)throw Error('Invalid start index');
const out=args.out??'.generated/'+(args.trace?'trace':args.unit?'unit-balance':'balance')+'.json';
if(resolve(args.sample)===resolve(out))throw Error('Sample and output paths must differ');
let sample;
try{sample=validateSample(JSON.parse(await readFile(args.sample,'utf8')));}
catch(error){
  if(error.code==='ENOENT')throw Error('Missing sample. Run npm run balance:sample or specify --sample FILE');
  throw error;
}
await mkdir(dirname(out),{recursive:true});
const save=data=>writeFile(out,JSON.stringify(data,null,2)+'\n');
const pct=n=>n==null?'—':(n*100).toFixed(2)+'%';
if(args.trace){
  const plan=plans.find(p=>planId(p)===args.trace);
  if(!plan)throw Error('Trace plan must be one of '+plans.map(planId).join(', '));
  await save({plan,...challenge(sample,start,plan,{trace:true})});
}else{
  const rows=await evaluate(sample,Number(args.runs),start,arms,args.jobs===undefined?undefined:Number(args.jobs));
  const result=report(sample,rows,arms);
  result.meta.unscored=unscored.map(k=>({kind:k,scores:priorityGroups(k).map(r=>[r,basePriority(k,r)])}));
  await save(result);
  console.log('各轮影子数量',result.meta.counts.join('/'),'  SHA-256',result.meta.hash);
  for(const [id,s] of Object.entries(result.summaries)){
    console.log(id,'七胜',s.clears+'/'+s.n,pct(s.clearRate),'场均胜场',s.meanTrophies.toFixed(2),
      '单战胜率',pct(s.winRate),'各轮',s.rounds.map(r=>pct(r.winRate)).join(' '));
  }
  for(const t of result.trials){
    console.log(units[t.unit].name,races[t.race],'出现 / 买得起 / 购买局数',t.seen, t.affordable,t.bought,
      '七胜率差', (100*t.delta).toFixed(2),'个百分点','平均胜场差',t.meanTrophyDelta.toFixed(3),
      '95% 区间',t.interval95?.map(pct).join(' ~ ')??'—',t.limitedCoverage?'购买或改判样本不足':'');
  }
}
console.log('结果已写入',out);
