// Active RB2 settings shared by the shop and the workshop.
export const liveWheel={duration:380,orbit:5,turns:1,reverse:false,zoom:180,roll:600,stagger:110,hold:860};
export const livePrice={
  price:7,anchor:1,priceX:2,priceY:-9,priceSize:132,priceFont:133,priceAngle:0,
  coinMode:0,priceCoin:100,priceDepth:5,shine:53,priceGlow:9,priceTint:false,
  priceBase:'#b5792b',priceTrim:'#ffe199',priceInk:'#2e160b',priceDemo:0,
};
export const liveFace={
  composition:1,land:0,sky:91,width:96,spread:13,angle:10,rise:5,frame:0,border:4,scale:124,corner:false,names:false,info:false,
  stats:1,rank:2,tagSize:12,attack:'#214c65',hp:'#8b2939',words:1,trigger:'#000000',
  gain:'#000000',action:'#000000',font:9,ice:1,frozen:0,
};
// Workshop count, example offers and tag inventory never determine a real hand.
export const liveHand={...liveFace,...livePrice};
export const liveFan={
  flow:0,start:4,full:10,narrow:58,wide:83,lower:4,mark:4,wear:63,owned:false,
  fit:false,outline:2,glint:100,inset:3,style:0,
};
export const finaleScenes=[6,5] as const;
