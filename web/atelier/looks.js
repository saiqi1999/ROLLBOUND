// Indices 0–4 are already used by saved RB2 drafts.
export const priceNames=['原位','金币圆章','右侧吊牌','左下徽章','隐藏','铸金钱币','酒红缎带','黑曜金边','羊皮票签','翡翠宝石','骑士盾徽','像素木牌','月银星芒']
export const prices=[
 ['#ffc348','#fff2a3','#542710'],['#a82842','#ffcb76','#fff4cd'],['#302237','#f4bf66','#fff2ae'],
 ['#e6c788','#8d5633','#48211c'],['#0f826e','#95ffce','#edfff4'],['#30477b','#ffcf72','#fff4c6'],
 ['#804124','#e5a34b','#ffe799'],['#634699','#cdb3ff','#fffbff']
]
export const links=[
 {name:'原地环绕',beam:0,effect:0,motion:2,orbit:3,turns:1,zoom:100,duration:270,travel:0,pause:0,sparks:0,light:'#ffcf54',target:'#a9ff84',scatter:0},
 {name:'金线接力',beam:1,effect:1,motion:2,orbit:6,turns:1,zoom:115,duration:380,travel:260,pause:60,sparks:7,light:'#ffd46b',target:'#fff0a8',scatter:1},
 {name:'秘法飞星',beam:2,effect:5,motion:1,orbit:10,turns:1,zoom:118,duration:460,travel:380,pause:45,sparks:11,light:'#ae87ff',target:'#a7fcff',scatter:2},
 {name:'雷霆跃迁',beam:3,effect:4,motion:4,orbit:6,turns:1,zoom:112,duration:190,travel:120,pause:30,sparks:9,light:'#64d5ff',target:'#edffff',scatter:1},
 {name:'翠叶涟漪',beam:4,effect:3,motion:0,orbit:0,turns:1,zoom:108,duration:530,travel:330,pause:0,sparks:6,light:'#83ffb9',target:'#e0ff97',scatter:2},
 {name:'烈焰斩击',beam:5,effect:6,motion:3,orbit:9,turns:1,zoom:125,duration:270,travel:145,pause:65,sparks:12,light:'#ff7049',target:'#ffe67d',scatter:1},
 {name:'星尘轨迹',beam:6,effect:7,motion:2,orbit:8,turns:2,zoom:110,duration:600,travel:440,pause:50,sparks:14,light:'#ffd4fe',target:'#ab9bff',scatter:2}
]
export function sequence(indices,source,mode,count){
 const origin=indices.includes(source)?source:indices[0]
 if(origin===undefined)return []
 const rest=indices.filter(i=>i!==origin)
 const distance=i=>Math.hypot(i%4-origin%4,(i>>2)-(origin>>2))
 if(mode===1)rest.sort((a,b)=>distance(a)-distance(b))
 if(mode===2)rest.sort((a,b)=>(a%4-b%4)||a-b)
 if(mode===3)rest.sort((a,b)=>((a>>2)-(b>>2))||((a>>2)%2?b-a:a-b))
 return [origin,...rest].slice(0,count)
}
