import {
  digestOf,legacyRunPrefix,playtestArchiveKey,playtestRunPrefix,runIdForKey,type PlaytestKV,
} from './web/src/server/playtest-archive.ts';

type Storage={
  get<T>(key:string):Promise<T|undefined>;
  put(key:string,value:unknown):Promise<void>;
};
type Env={
  PLAYTEST_ORIGIN:string;
  PLAYTEST_RUNS:PlaytestKV;
  PLAYTEST_LIMITER:{limit(options:{key:string}):Promise<{success:boolean}>};
  PLAYTEST_ARCHIVE:{getByName(name:string):{fetch(request:Request):Promise<Response>}};
};
type Progress={
  phase:'rewrite'|'verify'|'complete';group:number;cursor?:string;
  rewrittenRecords:number;rewrittenUnits:number;verifiedRecords:number;
};

const groups=[playtestRunPrefix,legacyRunPrefix,playtestArchiveKey,'approvedkey_version1:','mirror:'];
const checkpoint='flame-golem-migration';
const tempHeaders={'x-rollbound-maintenance':'flame-golem','cache-control':'no-store'};

function countKinds(document:unknown,rewrite:boolean){
  const pending=[document];
  let oldUnits=0,newUnits=0;
  while(pending.length){
    const node=pending.pop();
    if(!node||typeof node!=='object')continue;
    const fields=node as Record<string,unknown>;
    if(fields.kind==='demon'){
      oldUnits++;
      if(rewrite)fields.kind='flameGolem';
    }else if(fields.kind==='flameGolem')newUnits++;
    for(const value of Object.values(fields)){
      if(value&&typeof value==='object')pending.push(value);
    }
  }
  return {oldUnits,newUnits};
}

export class PlaytestArchive{
  private storage:Storage;
  private kv:PlaytestKV;
  private pending=Promise.resolve();

  constructor(state:{storage:Storage},env:Env){
    this.storage=state.storage;
    this.kv=env.PLAYTEST_RUNS;
  }

  async fetch(request:Request){
    if(request.method!=='POST'||new URL(request.url).pathname!=='/migrate-flame-golem'){
      return new Response(null,{status:404});
    }
    const work=this.pending.then(()=>this.step());
    this.pending=work.then(()=>{},()=>{});
    try{
      const result=await work;
      return Response.json(result,{status:result.phase==='complete'?200:202});
    }catch(error){
      console.warn('Flame Golem migration step failed.',error);
      return Response.json({phase:'retry'},{status:503,headers:{'retry-after':'5'}});
    }
  }

  private async step():Promise<Progress&{waitingForKV?:true}>{
    const progress=await this.storage.get<Progress>(checkpoint)??{
      phase:'rewrite',group:0,rewrittenRecords:0,rewrittenUnits:0,verifiedRecords:0,
    };
    while(progress.phase!=='complete'){
      const rewriting=progress.phase==='rewrite';
      const prefix=groups[progress.group];
      const page=await this.kv.list({prefix,limit:rewriting?20:80,...(progress.cursor?{cursor:progress.cursor}:{})});
      if(!page.list_complete&&(!page.cursor||page.cursor===progress.cursor)){
        throw Error('Invalid KV list cursor.');
      }
      const keys=page.keys.map(key=>key.name);
      const values=keys.length?await this.kv.get(keys):new Map<string,string|null>();
      const rows=keys.map(key=>{
        const raw=values.get(key);
        if(raw==null)throw Error('A listed record is not yet readable.');
        const value=JSON.parse(raw);
        return {key,value,...countKinds(value,rewriting)};
      });

      if(rewriting){
        for(let offset=0;offset<rows.length;offset+=5){
          const results=await Promise.allSettled(rows.slice(offset,offset+5).map(async ({key,value,oldUnits,newUnits})=>{
            if(!oldUnits&&!(newUnits&&prefix===playtestRunPrefix))return;
            const body=JSON.stringify(value);
            const id=prefix===playtestRunPrefix?runIdForKey(key):undefined;
            if(prefix===playtestRunPrefix&&(!id||value.runId!==id||!Array.isArray(value.battles))){
              throw Error('Invalid run receipt key.');
            }
            if(oldUnits)await this.kv.put(key,body);
            // A retry may find the KV value already updated after a receipt write failed.
            if(id)await this.storage.put('digest:'+id,await digestOf(body));
          }));
          const failed=results.find(result=>result.status==='rejected');
          if(failed)throw failed.reason;
        }
        progress.rewrittenRecords+=rows.filter(row=>row.oldUnits>0).length;
        progress.rewrittenUnits+=rows.reduce((sum,row)=>sum+row.oldUnits,0);
      }else{
        if(rows.some(row=>row.oldUnits))return {...progress,waitingForKV:true};
        progress.verifiedRecords+=rows.length;
      }

      if(page.list_complete){
        delete progress.cursor;
        if(++progress.group===groups.length){
          progress.phase=rewriting?'verify':'complete';
          progress.group=0;
        }
      }else progress.cursor=page.cursor;

      await this.storage.put(checkpoint,progress);
      if(keys.length)return progress;
    }
    return progress;
  }
}

export default {
  async fetch(request:Request,env:Env){
    const url=new URL(request.url);
    const origin=request.headers.get('origin');
    if(!origin||origin!==env.PLAYTEST_ORIGIN)return new Response(null,{status:403});
    const headers={...tempHeaders,'access-control-allow-origin':origin,vary:'Origin'};
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{
      ...headers,'access-control-allow-methods':'GET, POST, OPTIONS','access-control-allow-headers':'Content-Type',
    }});
    if(url.pathname!=='/api/playtest-export'||url.searchParams.get('migrate')!=='flame-golem'||request.method!=='GET'){
      return new Response(null,{status:503,headers:{...headers,'retry-after':'15'}});
    }
    const key='flame-golem-migration:'+(request.headers.get('cf-connecting-ip')??'unknown');
    if(!(await env.PLAYTEST_LIMITER.limit({key})).success){
      return new Response(null,{status:429,headers:{...headers,'retry-after':'60'}});
    }
    const result=await env.PLAYTEST_ARCHIVE.getByName('playtest-runs')
      .fetch(new Request('https://archive.internal/migrate-flame-golem',{method:'POST'}));
    return new Response(result.body,{status:result.status,headers:{
      ...headers,'content-type':'application/json',...(result.headers.get('retry-after')?{'retry-after':'5'}:{}),
    }});
  },
};
