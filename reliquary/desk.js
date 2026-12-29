var rc={version:"RB3D-1",table:{top:67,distance:11.6,yaw:0,center:.5,fov:40,angle:13,azimuth:0,dolly:10.8,aim:1.12,track:0,orbitYaw:0,orbitPitch:-1,orbitZoom:.94,bars:10,curtain:.9,move:.55,arc:0,delay:.1,rise:1.95,stagger:.22,height:1.2,split:2.8,gap:1.45,rush:.4,punch:.11,sparks:.36,trace:.28,speed:1,width:1.57,length:1.97,thick:.098,padding:.29,paper:"#ada078",ink:"#473a21",fill:1.09,fiber:.9,saturation:.69,icon:.96,size:1.05,spread:1.25,fan:5,handY:-.16,tilt:8,front:4.34,foldMs:155,edge:5,lift:.26,enlarge:114,slide:190,wood:1,stain:"#a5bace",grain:1.05,freq:2,relief:1.12,rough:.5,boards:1.9,tableW:21.5,tableD:16.5,slab:.8,gold:"#adbaac",metal:.73,buttons:1.24,buttonX:4.9,buttonY:.14,props:.79,power:.7,key:"#ffff00",kx:5,ky:8.5,kz:-2.6,sky:"#5e3f10",ambient:.41,fire:3,flame:"#ff9944",candleX:5.45,candleZ:-.95,candleH:2.08,flicker:.39,shadow:.82,rim:.62,dof:.92,focus:-.75,glow:1.2,vignette:.73,exposure:.59,motes:.86,pixel:1,limit:1536,sample:1,descRows:4,descH:86,descW:218,descSize:18,descColor:"#fff1c8",descBg:"#30212a",frameGold:"#ffffff",magnify:25,hoverMs:230,pressMs:330,source:4,levitate:.5,liftTime:.19,circleTime:.81,circleRadius:.098,circleCount:2,swayCard:5,restTime:.1,linkColor:"#cca37e",burnTime:1.19,burnSize:22,burnNoise:.93,burnEdge:.11,burnColor:"#ffd077",burnFlow:3,petX:-4.16,petZ:-2.79,petScale:1.15,petTurn:22,petColor:"#adac93",petEye:"#ff0000",gape:61,inhale:.32,chew:.16,deal:.45,beat:.1,arch:1.05,markX0:-1.05,markZ0:-2.7,markSize0:1.3,markX1:-.3,markZ1:2.14,markSize1:1,markX2:1.15,markZ2:2.16,markSize2:1,markX3:.75,markZ3:-1.05,markSize3:.98,healthDemo:0,growth:1,colGap:.78,dustTint:"#ffe6a2",drift:.44,dustSize:1,dustPower:.78,shadeTint:"#18091d",shade:.24,shadeStop:72,halo:2.02,haloPower:.3,gesture:1,poseStart:.78,poseReach:1.08,posePower:1,headTurn:8,modelYaw:-17,modelSize:1,walk:1.65,sit:.85,settle:.45,wait:.2,write:.65,read:1.55,withdraw:1.05,alias:"\u7070\u70EC\u65C5\u4EBA",cast:0,inscription:"#ffe3a9",seal:"#cf9652",textScale:1,textX:0,textY:0,ascend:6,side:0,peek:.65,entrySide:0,stride:5.5,steps:4,bob:.13,shadowPass:.78,drop:1.8,spreadHands:4.35,seat:0,distanceBack:.46,bodyScale:1.09,hood:1.24,nod:17,breath:.058,robe:"#191b2b",trim:"#c99a56",gem:"#66e0d0",edgeLight:1.02,haze:.77,portraitPitch:6.5,portraitAim:3.36,portraitLens:32,portraitDolly:7.7,portraitBias:1.28,portraitFocus:-2.6,linger:.25}};var Kh={wheel:"\u8F6E\u76D8",hand:"\u624B\u724C",entry:"\u5165\u573A\u7279\u6548",tags:"\u6807\u7B7E",ui:"\u754C\u9762",end:"\u8FDC\u5F81\u7ED3\u7B97"};function sc(s){document.querySelector(".studionav").innerHTML=Object.entries({route:"\u4E5D\u573A\u5E03\u666F",...Kh,table:"\u7ACB\u4F53\u684C\u9762"}).map(([e,t])=>"<a "+(s===e?'aria-current="page" ':"")+'href="'+(e==="table"?"./table.html":e==="route"?"./expedition.html":"./studio.html#"+e)+'">'+t+"</a>").join("")}var oc=s=>Math.min(2e9,s);function Ni(s){let e=oc(s);return e<=1e3?String(e):e>=99995e4?(e/1e9).toFixed(1)+"B":e>=999950?(e/1e6).toFixed(1)+"M":(e/1e3).toFixed(1)+"K"}function vt(s,e=3){return oc(s*e)}function _e(s,e,t=3){return"+"+Ni(s)+"/+"+Ni(vt(e,t))}var Jh=["topLeft","topRight","bottomLeft","bottomRight"],dg=new Set(Jh),ac=5,cc=5,jh=100/cc,Qh=5,lc={remove:{name:"\u79FB\u9664",price:2,grade:1,text:"\u5C06\u4E00\u4E2A\u53CB\u65B9\u68CB\u5B50\u79FB\u51FA\u961F\u4F0D\u3002"},corner:{name:"\u89D2\u843D",price:2,grade:1,text:"\u4ED8\u8D39\u8F6C\u52A8\u8F6E\u76D8\u65F6\uFF0C\u82E5\u68CB\u5B50\u4F4D\u4E8E\u8F6E\u76D8\u6700\u5916\u4FA7\u7684\u56DB\u4E2A\u89D2\u683C\u4E4B\u4E00\uFF0C\u89E6\u53D1\u6280\u80FD\u65F6\u989D\u5916\u6FC0\u6D3B\u4E00\u6B21\u3002\u6BCF\u6B21\u8F6C\u52A8\u6700\u591A\u989D\u5916\u6FC0\u6D3B\u4E00\u6B21\u3002"},center:{name:"\u4E2D\u5FC3",price:3,grade:2,text:"\u8F6C\u52A8\u8F6E\u76D8\u65F6\uFF0C\u4F18\u5148\u843D\u5728\u4E2D\u592E\u56DB\u683C\u3002"},double:{name:"\u53CC\u91CD",price:5,grade:3,text:"\u6BCF\u6B21\u666E\u653B\u6700\u591A\u547D\u4E2D\u5C04\u7A0B\u5185\u4E24\u4E2A\u4E0D\u540C\u654C\u4EBA\u3002"},triple:{name:"\u4E09\u91CD",price:8,grade:4,text:"\u6BCF\u6B21\u666E\u653B\u6700\u591A\u547D\u4E2D\u5C04\u7A0B\u5185\u4E09\u4E2A\u4E0D\u540C\u654C\u4EBA\u3002"},clone:{name:"\u5206\u8EAB",price:7,grade:4,text:"\u5165\u573A\u65F6\uFF0C\u53EC\u5524\u4E00\u4E2A\u7EE7\u627F\u81EA\u8EAB\u5C5E\u6027\u548C\u6280\u80FD\u7684\u4E34\u65F6\u5206\u8EAB\u3002"},lifesteal:{name:"\u5438\u8840",price:4,grade:2,text:"\u653B\u51FB\u547D\u4E2D\u65F6\uFF0C\u6062\u590D\u7B49\u540C\u4E8E\u4F24\u5BB3\u7684\u751F\u547D\uFF0C\u5305\u542B\u8D85\u6740\u3002"},shield:{name:"\u62A4\u76FE",price:5,grade:3,text:"\u653B\u51FB\u547D\u4E2D\u65F6\uFF0C\u83B7\u5F97\u7B49\u540C\u4E8E\u4F24\u5BB3\u7684\u62A4\u76FE\uFF0C\u5305\u542B\u8D85\u6740\u3002"},growth:{name:"\u6210\u957F",price:3,grade:2,text:"\u6BCF\u6B21\u5546\u5E97\u7ED3\u675F\u65F6\uFF0C\u6C38\u4E45\u83B7\u5F97 "+_e(ac,ac)+"\u3002"},team:{name:"\u56E2\u961F",price:5,grade:4,text:"\u6B7B\u4EA1\u6548\u679C\u6309\u81EA\u8EAB\u6700\u5927\u751F\u547D\u7684 "+cc+"% \u63D0\u4F9B\u589E\u76CA\u3002\u6BCF "+vt(jh)+" \u70B9\u6700\u5927\u751F\u547D\u4F7F\u5176\u4ED6\u53CB\u65B9\u83B7\u5F97 +1 \u653B\u3001+"+3+" \u751F\u547D\uFF0C\u6BB5\u6570\u5411\u4E0B\u53D6\u6574\u3002\u5546\u5E97\u4E2D\u540C\u76D8\u53CB\u65B9\u6C38\u4E45\u83B7\u5F97\uFF0C\u6218\u6597\u4E2D\u5728\u573A\u53CB\u65B9\u4EC5\u672C\u573A\u83B7\u5F97\u3002"},poisonBurst:{name:"\u6BD2\u7206",price:4,grade:2,text:"\u6BCF\u573A\u6218\u6597\u9996\u6B21\u653B\u51FB\u65F6\uFF0C\u81EA\u8EAB\u4E0E\u653B\u51FB\u76EE\u6807\u540C\u65F6\u9635\u4EA1\u3002"},midas:{name:"\u70B9\u91D1",price:1,grade:3,text:"\u5C06\u4E00\u4E2A\u53CB\u65B9\u68CB\u5B50\u79FB\u51FA\u961F\u4F0D\uFF0C\u83B7\u5F97 "+Qh+" \u91D1\u5E01\u3002"},sacrifice:{name:"\u8840\u796D",price:2,grade:2,text:"\u732E\u796D\u672C\u5355\u4F4D\uFF0C\u4F7F\u968F\u673A 1 \u540D\u76F8\u90BB\u517D\u4EBA\u6C38\u4E45\u83B7\u5F97\u5176\u5168\u90E8\u653B\u51FB\u529B\u548C\u751F\u547D\u503C\u3002\u6CA1\u6709\u76F8\u90BB\u517D\u4EBA\u4E5F\u4F1A\u732E\u796D\u3002"},midasBomb:{name:"\u9EA6\u8FBE\u65AF\u70B8\u5F39",price:0,grade:4,text:"\u79FB\u9664\u76EE\u6807\u4E0E\u5468\u56F4\u516B\u683C\u5185\u7684\u5168\u90E8\u68CB\u5B50\u3002\u83B7\u5F97\u7B49\u4E8E\u88AB\u79FB\u9664\u68CB\u5B50\u7B49\u7EA7\u603B\u548C\u7684\u91D1\u5E01\u3002"},mutate:{name:"\u5F02\u53D8",price:1,grade:2,text:"\u53D8\u4E3A\u968F\u673A\u9AD8 1 \u7EA7\u7684\u68CB\u5B50\uFF0C\u4FDD\u7559\u6210\u957F\u30024 \u7EA7\u68CB\u5B50\u53D8\u4E3A\u53E6\u4E00\u79CD 4 \u7EA7\u68CB\u5B50\u3002"},lock:{name:"\u9501\u5B9A",price:3,grade:2,text:"\u9884\u7559\u8D34\u6807\u65F6\u6240\u5728\u7684\u683C\u5B50\u3002\u62BD\u5230\u6B64\u68CB\u5B50\u65F6\uFF0C\u5B83\u843D\u56DE\u8BE5\u683C\u3002"}},eu=Object.keys(lc),fg=eu.filter(s=>s!=="midasBomb");var ge=4,$t=ge**2;var tu={\u673A\u4F4D\u4E0E\u6784\u56FE:[["top","\u4FEF\u89C6\u89D2",67,32,89,1,"\xB0"],["distance","\u4FEF\u89C6\u8DDD\u79BB",11.6,7,20,.1],["yaw","\u684C\u9762\u504F\u89D2",0,-45,45,1,"\xB0"],["center","\u684C\u9762\u53D6\u666F\u524D\u79FB",.65,-3,4,.05],["fov","\u5782\u76F4\u89C6\u91CE",40,25,64,1,"\xB0"],["angle","\u6218\u6597\u4FEF\u89D2",17,7,58,1,"\xB0"],["azimuth","\u6218\u6597\u504F\u89D2",0,-65,65,1,"\xB0"],["dolly","\u6218\u6597\u8DDD\u79BB",10.7,5,18,.1],["aim","\u6218\u6597\u5BF9\u7126\u9AD8\u5EA6",.2,-.3,2.6,.02],["track","\u8FFD\u968F\u5E45\u5EA6",0,0,2,.02],["orbitYaw","\u6574\u4F53\u73AF\u7ED5",0,-180,180,1,"\xB0"],["orbitPitch","\u4FEF\u4EF0\u504F\u79FB",-2,-65,75,1,"\xB0"],["orbitZoom","\u8DDD\u79BB\u500D\u7387",.86,.62,1.65,.01,"\xD7"]],\u8F6C\u573A\u4E0E\u4EA4\u6218:[["bars","\u4E0A\u4E0B\u9ED1\u8FB9",10,0,22,1,"%"],["curtain","\u6536\u5E45\u65F6\u95F4",.9,.1,3,.05,"s"],["move","\u8FD0\u955C\u65F6\u95F4",1.45,1,8,.05,"s"],["arc","\u8FD0\u955C\u7ED5\u884C",1,-45,45,1,"\xB0"],["delay","\u8D77\u8EAB\u524D\u7B49\u5F85",.1,0,3,.05,"s"],["rise","\u8D77\u8EAB\u7528\u65F6",1.2,.35,5,.05,"s"],["stagger","\u9010\u6392\u95F4\u9694",.22,0,.65,.01,"s"],["height","\u68CB\u5B50\u9AD8\u5EA6",1.2,.6,2.7,.02],["split","\u4E24\u9635\u8DDD\u79BB",2.8,2.8,7.8,.1],["gap","\u961F\u5217\u95F4\u8DDD",1.85,.7,2,.05],["rush","\u51B2\u950B\u65F6\u95F4",.4,.4,3,.02,"s"],["punch","\u51FB\u4E2D\u9707\u611F",.11,0,.24,.005],["sparks","\u706B\u82B1\u5F3A\u5EA6",.36,0,2,.02],["trace","\u724C\u9762\u6B8B\u5F71",.28,0,1,.01],["speed","\u64AD\u653E\u901F\u5EA6",1,.2,2,.05,"\xD7"]],\u5361\u724C\u4E0E\u624B\u724C:[["width","\u724C\u5BBD",1.52,.94,2.3,.01],["length","\u724C\u957F",1.97,1.25,2.95,.01],["thick","\u724C\u539A",.098,.012,.2,.002],["padding","\u724C\u95F4\u8DDD",.29,.04,.8,.01],["paper","\u7EB8\u5F20\u5E95\u8272","#eeb670"],["ink","\u5370\u58A8\u989C\u8272","#351918"],["fill","\u624B\u724C\u8865\u5149",1.09,.3,1.8,.01],["fiber","\u7EB8\u7EB9\u6DF1\u5EA6",.7,0,1,.01],["saturation","\u68CB\u5B50\u539F\u8272",.74,0,1,.01],["icon","\u753B\u50CF\u5927\u5C0F",.99,.6,1.4,.01],["size","\u624B\u724C\u5927\u5C0F",1.05,.65,1.7,.01],["spread","\u624B\u724C\u5C55\u5F00",1.25,.34,1.35,.01],["fan","\u6BCF\u5F20\u5939\u89D2",5,0,23,1,"\xB0"],["handY","\u624B\u724C\u5347\u964D",-.16,-1.6,1.6,.02],["tilt","\u624B\u724C\u540E\u4EF0",8,-22,38,1,"\xB0"],["front","\u684C\u9762\u624B\u724C\u524D\u79FB",4.34,2.7,6,.02],["foldMs","\u6536\u653E\u65F6\u95F4",155,60,450,5,"ms"],["edge","\u6536\u8D77\u9732\u8FB9",5,0,10,1,"%"],["lift","\u60AC\u505C\u62AC\u9AD8",.26,0,.75,.01],["enlarge","\u60AC\u505C\u653E\u5927",114,100,150,1,"%"],["slide","\u76F4\u7EBF\u4E0A\u76D8",190,70,500,10,"ms"]],\u6728\u684C\u4E0E\u5668\u7269:[["wood","\u6728\u6750",2,["\u80E1\u6843\u6728","\u7EA2\u9178\u679D","\u70DF\u718F\u6A61\u6728","\u871C\u8272\u677E\u6728"]],["stain","\u6728\u8721\u6CB9\u8272","#c39169"],["grain","\u7EB9\u7406\u6DF1\u5EA6",.84,0,1.6,.01],["freq","\u6728\u7EB9\u5BC6\u5EA6",1,.35,3,.05],["relief","\u51F9\u51F8\u5F3A\u5EA6",.86,0,1.6,.02],["rough","\u8868\u9762\u7C97\u7CD9",.25,.05,1,.01],["boards","\u6728\u677F\u5BBD\u5EA6",1.65,.65,3.6,.05],["tableW","\u684C\u5BBD",21.5,14,28,.5],["tableD","\u684C\u6DF1",16.5,11,21,.5],["slab","\u684C\u677F\u539A\u5EA6",.8,.16,1.6,.02],["gold","\u94DC\u9970\u989C\u8272","#d99b45"],["metal","\u94DC\u9970\u53CD\u5149",1,0,1,.01],["buttons","\u6309\u952E\u5C3A\u5BF8",1.08,.65,1.4,.01],["buttonX","\u6309\u952E\u8DDD\u79BB",4.9,3.2,7,.05],["buttonY","\u6309\u952E\u9AD8\u5EA6",.14,.08,.7,.01],["props","\u6446\u4EF6\u5927\u5C0F",.94,.45,1.5,.01]],\u70DB\u706B\u4E0E\u6253\u5149:[["power","\u4E3B\u5149\u5F3A\u5EA6",.52,0,3,.02],["key","\u4E3B\u5149\u989C\u8272","#dba670"],["kx","\u4E3B\u5149\u5DE6\u53F3",5,-10,10,.1],["ky","\u4E3B\u5149\u9AD8\u5EA6",8.5,2,14,.1],["kz","\u4E3B\u5149\u524D\u540E",-2.6,-10,10,.1],["sky","\u73AF\u5883\u989C\u8272","#ffff00"],["ambient","\u73AF\u5883\u4EAE\u5EA6",.32,.04,1.3,.01],["fire","\u70DB\u706B\u5F3A\u5EA6",.9,0,4,.05],["flame","\u70DB\u706B\u989C\u8272","#ff9d43"],["candleX","\u4E3B\u70DB\u8DDD\u79BB",4.4,2.8,7.4,.05],["candleZ","\u4E3B\u70DB\u524D\u540E",-.95,-5,3,.05],["candleH","\u4E3B\u70DB\u9AD8\u5EA6",2.08,.6,3,.02],["flicker","\u6447\u66F3\u5E45\u5EA6",.38,0,.7,.01],["shadow","\u9634\u5F71\u6D53\u5EA6",.45,0,1,.01],["rim","\u68CB\u5B50\u8F6E\u5ED3\u5149",.62,0,1.8,.02]],\u666F\u6DF1\u4E0E\u753B\u8D28:[["dof","\u666F\u6DF1\u5F3A\u5EA6",.92,0,2.5,.02],["focus","\u7126\u70B9\u504F\u79FB",-.75,-6,6,.05],["glow","\u5149\u6655\u5F3A\u5EA6",1.66,0,2,.02],["vignette","\u6697\u89D2",.92,0,1.2,.02],["exposure","\u66DD\u5149",.87,.35,2,.02],["motes","\u91D1\u5C18\u5BC6\u5EA6",.52,0,1,.01],["pixel","\u50CF\u7D20\u9897\u7C92",1,1,4,.25],["limit","\u6E32\u67D3\u957F\u8FB9",1536,640,2560,64,"px"]]},nu=Object.values(tu).flat(),Sg=Object.fromEntries(nu.map(([s,,e])=>[s,e]));var st=s=>Math.max(0,Math.min(1,s)),ye=(s,e,t)=>s+(e-s)*t;function Y(s){return s=st(s),s*s*(3-2*s)}var rt=Math.PI/180,q=(s,e,t=1)=>[s[0]+e[0]*t,s[1]+e[1]*t,s[2]+e[2]*t],ve=(s,e)=>[s[0]*e,s[1]*e,s[2]*e],bt=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2];function $n(s,e){let t=s*rt,n=e*rt,i=Math.cos(t),r=Math.sin(t),o=Math.cos(n),a=Math.sin(n);return[[i,0,-r],[-r*a,o,-i*a],[r*o,a,i*o]]}function hc(s){return 1+Math.min(2,.48*Math.log10(Math.max(100,s)/100))}var uc={\u5361\u724C\u9884\u5236\u4EF6:[["sample","\u6837\u724C",1,["\u5F13\u7BAD\u624B","\u5723\u6BBF\u9A91\u58EB","\u8D64\u7FBD\u730E\u4EBA","\u6728\u76FE\u536B\u58EB","\u6CD5\u5E08","\u76D1\u72F1\u5B88\u536B","\u523A\u5BA2","\u58EB\u5175","\u7267\u5E08","\u8D4F\u91D1\u730E\u4EBA","\u957F\u67AA\u5175","\u519B\u9F13\u624B"]],["paper","\u7EB8\u5F20\u5E95\u8272","#ada078"],["ink","\u5370\u58A8\u989C\u8272","#473a21"],["fiber","\u7EB8\u7EB9\u6DF1\u5EA6",.9,0,1,.01],["saturation","\u68CB\u5B50\u539F\u8272",.69,0,1,.01],["icon","\u753B\u50CF\u5927\u5C0F",.96,.6,1.4,.01],["descRows","\u63CF\u8FF0\u884C\u6570",4,3,4,1],["descH","\u63CF\u8FF0\u533A\u9AD8\u5EA6",96,80,118,1],["descW","\u63CF\u8FF0\u533A\u5BBD\u5EA6",214,185,218,1],["descSize","\u63CF\u8FF0\u5B57\u53F7",18,14,23,1],["descColor","\u63CF\u8FF0\u6587\u5B57","#fff1c8"],["descBg","\u63CF\u8FF0\u5E95\u677F","#30212a"],["frameGold","\u8FB9\u6846\u70EB\u91D1","#c99147"],["magnify","\u5927\u724C\u5360\u5C4F",25,15,36,1,"%"],["hoverMs","\u60AC\u505C\u5EF6\u8FDF",230,0,600,10,"ms"],["pressMs","\u957F\u6309\u5EF6\u8FDF",330,160,700,10,"ms"]],\u6FC0\u6D3B\u4E0E\u8054\u52A8:[["source","\u6FC0\u6D3B\u683C\u5B50",6,1,16,1],["levitate","\u6D6E\u7A7A\u9AD8\u5EA6",.25,.03,.8,.01],["liftTime","\u6D6E\u7A7A\u7528\u65F6",.19,.05,.8,.01,"s"],["circleTime","\u8054\u52A8\u7528\u65F6",.52,.15,2,.01,"s"],["circleRadius","\u73AF\u7ED5\u534A\u5F84",.096,0,.32,.002],["circleCount","\u7ED5\u5708\u6B21\u6570",1,1,3,1],["swayCard","\u6446\u89D2",4,0,24,1,"\xB0"],["restTime","\u843D\u56DE\u7528\u65F6",.19,.05,.9,.01,"s"],["linkColor","\u8054\u52A8\u5FAE\u5149","#93ffdb"]],\u7EDF\u4E00\u6EB6\u89E3:[["burnTime","\u6EB6\u89E3\u65F6\u957F",.52,.14,1.8,.01,"s"],["burnSize","\u6A2A\u5411\u9897\u7C92",18,8,32,1],["burnNoise","\u968F\u673A\u5EA6",.52,0,1,.01],["burnEdge","\u4F59\u70EC\u5BBD\u5EA6",.105,.01,.3,.005],["burnColor","\u4F59\u70EC\u989C\u8272","#ffd077"],["burnFlow","\u6EB6\u89E3\u65B9\u5411",0,["\u4ECE\u4E0A\u5F80\u4E0B","\u4ECE\u4E0B\u5F80\u4E0A","\u4ECE\u4E2D\u5FC3\u5411\u5916","\u4ECE\u8FB9\u7F18\u5411\u5185"]]],\u5B9D\u7BB1\u602A\u6447\u76D8:[["petX","\u5DE6\u53F3\u4F4D\u7F6E",-4.36,-6,6,.02],["petZ","\u524D\u540E\u4F4D\u7F6E",.95,-3,3,.01],["petScale","\u5B9D\u7BB1\u5927\u5C0F",.92,.45,1.5,.01],["petTurn","\u5B9D\u7BB1\u671D\u5411",30,-80,80,1,"\xB0"],["petColor","\u7BB1\u4F53\u6728\u8272","#863e29"],["petEye","\u773C\u775B\u989C\u8272","#ffe859"],["gape","\u5F20\u5634\u89D2\u5EA6",61,18,90,1,"\xB0"],["inhale","\u5438\u5165\u7528\u65F6",.34,.12,1.2,.01,"s"],["chew","\u541E\u54BD\u505C\u987F",.16,.04,.8,.01,"s"],["deal","\u5410\u724C\u7528\u65F6",.26,.12,.85,.01,"s"],["beat","\u8FDE\u7EED\u95F4\u9694",.054,.02,.18,.002,"s"],["arch","\u51FA\u724C\u5F27\u9AD8",.39,0,1.3,.01]],\u684C\u9762\u6807\u8BB0:[["buttons","\u7EDF\u4E00\u5927\u5C0F",1.08,.65,1.4,.01],["buttonX","\u6574\u4F53\u6A2A\u79FB\u57FA\u51C6",4.9,3.2,7,.05],["buttonY","\u6309\u952E\u9AD8\u5EA6",.14,.08,.7,.01],...["\u6447\u76D8","\u724C\u5806","\u51B0\u51BB","\u5F00\u6218"].flatMap((s,e)=>[["markX"+e,s+" \u6A2A\u79FB",0,-10,2,.05],["markZ"+e,s+" \u7EB5\u5411",[-.66,-2.02,.7,2.06][e],-3.5,3.5,.01],["markSize"+e,s+" \u5927\u5C0F",1,.5,1.8,.01]])],\u6218\u6597\u4E0E\u4F53\u578B:[["healthDemo","\u6211\u65B9\u9996\u679A\u751F\u547D",0,["\u539F\u59CB\u751F\u547D","100","300","1,000","10,000","100,000","2,000,000,000"]],["growth","\u751F\u547D\u653E\u5927\u7CFB\u6570",1,0,1.5,.01],["height","\u68CB\u5B50\u9AD8\u5EA6",1.2,.6,2.7,.02],["split","\u4E24\u9635\u8DDD\u79BB",3.9,2.8,7.8,.1],["gap","\u961F\u5217\u95F4\u8DDD",1.85,.7,2,.05],["colGap","\u7EB5\u961F\u95F4\u8DDD",1.14,.6,1.8,.02],["rise","\u8D77\u8EAB\u7528\u65F6",1.2,.35,5,.05,"s"],["stagger","\u9010\u6392\u95F4\u9694",.22,0,.65,.01,"s"]],\u955C\u5934\u6C1B\u56F4:[["motes","\u6F02\u6D6E\u7C92\u5B50",.58,0,1,.01],["dustTint","\u7C92\u5B50\u989C\u8272","#ffe6a2"],["drift","\u98D8\u52A8\u901F\u5EA6",.23,0,1.5,.01],["dustSize","\u7C92\u5B50\u5927\u5C0F",1,.2,2.5,.05],["dustPower","\u7C92\u5B50\u4EAE\u5EA6",.78,0,2,.02],["vignette","\u6697\u89D2\u5F3A\u5EA6",.73,0,1.2,.02],["shadeTint","\u6697\u89D2\u67D3\u8272","#18091d"],["shade","\u67D3\u8272\u6D53\u5EA6",.24,0,.85,.01],["shadeStop","\u6697\u89D2\u534A\u5F84",51,15,92,1,"%"],["glow","\u955C\u5934\u6CDB\u5149",1.66,0,3,.02],["halo","\u67D4\u5149\u8303\u56F4",1,.2,2.8,.02],["haloPower","\u67D4\u5149\u5F3A\u5EA6",.3,0,1.2,.02],["exposure","\u66DD\u5149",.87,.35,2,.02]],\u5BF9\u624B\u6A21\u578B\u4E0E\u59FF\u52BF:[["gesture","\u4ECB\u7ECD\u52A8\u4F5C",1,["\u9759\u5750","\u629A\u80F8\u81F4\u610F","\u62AC\u624B\u9080\u6218","\u4F4E\u5934\u884C\u793C"]],["poseStart","\u52A8\u4F5C\u8D77\u70B9",.78,0,1,.01],["poseReach","\u62AC\u624B\u7528\u65F6",1.08,.2,2,.02,"s"],["posePower","\u52A8\u4F5C\u5E45\u5EA6",1,0,1.4,.02],["headTurn","\u4FA7\u9996\u89D2",-9,-35,35,1,"\xB0"],["modelYaw","\u6A21\u578B\u8F6C\u5411",0,-180,180,1,"\xB0"],["modelSize","\u6A21\u578B\u6BD4\u4F8B",1,.6,1.5,.01]]};function dc(s,e){return s.height*ye(1,hc(e),s.growth)}var Er=(s,e)=>[e,100,300,1e3,1e4,1e5,2e9][s.healthDemo];function fc(s,e,t,n){let i=t>12?4:3,r=e%i,o=Math.floor(e/i),a=(i===3?[0,-1,1][r]:r-1.5)*s.gap;return[(n?1:-1)*(s.split/2+o*s.colGap),.05,a+(o%2?.17:-.09)]}function pc(s,e){let t=e.source-1,n=s.map((a,c)=>a?c:-1).filter(a=>a>=0),i=a=>n.filter(c=>Math.max(Math.abs(a%4-c%4),Math.abs((a>>2)-(c>>2)))===1).length,r=s[t]?t:n.sort((a,c)=>i(c)-i(a))[0]??-1,o=a=>Math.max(Math.abs(a%4-r%4),Math.abs((a>>2)-(r>>2)));return{anchor:r,related:s.map((a,c)=>a&&c!==r&&o(c)===1?c:-1).filter(a=>a>=0)}}var mc=s=>s.liftTime+s.circleTime+s.restTime;function gc(s,e,t){let n=st((e-s.liftTime)/s.circleTime),i=n*Math.PI*2*s.circleCount,r=Y(e/s.liftTime)*(1-Y((e-s.liftTime-s.circleTime)/s.restTime)),o=Math.sin(Math.PI*n),a=s.circleRadius*o;return{offset:[a*Math.cos(i),s.levitate*(t?r:.42*o),a*Math.sin(i)],angle:Math.sin(i)*s.swayCard*o*Math.PI/180,light:t?r:o}}var xc=s=>s%4*4+3-(s>>2);function Ui(s,e){let t=s.foldMs/1e3,n=t+s.inhale,i=n+s.chew,r=i+s.deal+s.beat*Math.max(0,e-1);return{open:t,swallowed:n,out:i,landed:r,total:r+mc(s)}}function _c(s,e,t){return e==="roll"?Ui(s,t).total:e==="link"?mc(s):s.burnTime+.22}var Ps={\u673A\u4F4D\u4E0E\u6784\u56FE:[["top","\u4FEF\u89C6\u89D2",67,32,89,1,"\xB0"],["distance","\u4FEF\u89C6\u8DDD\u79BB",11.6,7,20,.1],["yaw","\u684C\u9762\u504F\u89D2",0,-45,45,1,"\xB0"],["center","\u684C\u9762\u53D6\u666F\u524D\u79FB",.65,-3,4,.05],["fov","\u5782\u76F4\u89C6\u91CE",40,25,64,1,"\xB0"],["angle","\u6218\u6597\u4FEF\u89D2",17,7,58,1,"\xB0"],["azimuth","\u6218\u6597\u504F\u89D2",0,-65,65,1,"\xB0"],["dolly","\u6218\u6597\u8DDD\u79BB",10.7,5,18,.1],["aim","\u6218\u6597\u5BF9\u7126\u9AD8\u5EA6",.2,-.3,2.6,.02],["track","\u8FFD\u968F\u5E45\u5EA6",0,0,2,.02],["orbitYaw","\u6574\u4F53\u73AF\u7ED5",0,-180,180,1,"\xB0"],["orbitPitch","\u4FEF\u4EF0\u504F\u79FB",-2,-65,75,1,"\xB0"],["orbitZoom","\u8DDD\u79BB\u500D\u7387",.86,.62,1.65,.01,"\xD7"]],\u8F6C\u573A\u4E0E\u4EA4\u6218:[["bars","\u4E0A\u4E0B\u9ED1\u8FB9",10,0,22,1,"%"],["curtain","\u6536\u5E45\u65F6\u95F4",.9,.1,3,.05,"s"],["move","\u8FD0\u955C\u65F6\u95F4",1.45,1,8,.05,"s"],["arc","\u8FD0\u955C\u7ED5\u884C",1,-45,45,1,"\xB0"],["delay","\u8D77\u8EAB\u524D\u7B49\u5F85",.1,0,3,.05,"s"],["rise","\u8D77\u8EAB\u7528\u65F6",1.2,.35,5,.05,"s"],["stagger","\u9010\u6392\u95F4\u9694",.22,0,.65,.01,"s"],["height","\u68CB\u5B50\u9AD8\u5EA6",1.2,.6,2.7,.02],["split","\u4E24\u9635\u8DDD\u79BB",2.8,2.8,7.8,.1],["gap","\u961F\u5217\u95F4\u8DDD",1.85,.7,2,.05],["rush","\u51B2\u950B\u65F6\u95F4",.4,.4,3,.02,"s"],["punch","\u51FB\u4E2D\u9707\u611F",.11,0,.24,.005],["sparks","\u706B\u82B1\u5F3A\u5EA6",.36,0,2,.02],["trace","\u724C\u9762\u6B8B\u5F71",.28,0,1,.01],["speed","\u64AD\u653E\u901F\u5EA6",1,.2,2,.05,"\xD7"]],\u5361\u724C\u4E0E\u624B\u724C:[["width","\u724C\u5BBD",1.52,.94,2.3,.01],["length","\u724C\u957F",1.97,1.25,2.95,.01],["thick","\u724C\u539A",.098,.012,.2,.002],["padding","\u724C\u95F4\u8DDD",.29,.04,.8,.01],["paper","\u7EB8\u5F20\u5E95\u8272","#eeb670"],["ink","\u5370\u58A8\u989C\u8272","#351918"],["fill","\u624B\u724C\u8865\u5149",1.09,.3,1.8,.01],["fiber","\u7EB8\u7EB9\u6DF1\u5EA6",.7,0,1,.01],["saturation","\u68CB\u5B50\u539F\u8272",.74,0,1,.01],["icon","\u753B\u50CF\u5927\u5C0F",.99,.6,1.4,.01],["size","\u624B\u724C\u5927\u5C0F",1.05,.65,1.7,.01],["spread","\u624B\u724C\u5C55\u5F00",1.25,.34,1.35,.01],["fan","\u6BCF\u5F20\u5939\u89D2",5,0,23,1,"\xB0"],["handY","\u624B\u724C\u5347\u964D",-.16,-1.6,1.6,.02],["tilt","\u624B\u724C\u540E\u4EF0",8,-22,38,1,"\xB0"],["front","\u684C\u9762\u624B\u724C\u524D\u79FB",4.34,2.7,6,.02],["foldMs","\u6536\u653E\u65F6\u95F4",155,60,450,5,"ms"],["edge","\u6536\u8D77\u9732\u8FB9",5,0,10,1,"%"],["lift","\u60AC\u505C\u62AC\u9AD8",.26,0,.75,.01],["enlarge","\u60AC\u505C\u653E\u5927",114,100,150,1,"%"],["slide","\u76F4\u7EBF\u4E0A\u76D8",190,70,500,10,"ms"]],\u6728\u684C\u4E0E\u5668\u7269:[["wood","\u6728\u6750",2,["\u80E1\u6843\u6728","\u7EA2\u9178\u679D","\u70DF\u718F\u6A61\u6728","\u871C\u8272\u677E\u6728"]],["stain","\u6728\u8721\u6CB9\u8272","#c39169"],["grain","\u7EB9\u7406\u6DF1\u5EA6",.84,0,1.6,.01],["freq","\u6728\u7EB9\u5BC6\u5EA6",1,.35,3,.05],["relief","\u51F9\u51F8\u5F3A\u5EA6",.86,0,1.6,.02],["rough","\u8868\u9762\u7C97\u7CD9",.25,.05,1,.01],["boards","\u6728\u677F\u5BBD\u5EA6",1.65,.65,3.6,.05],["tableW","\u684C\u5BBD",21.5,14,28,.5],["tableD","\u684C\u6DF1",16.5,11,21,.5],["slab","\u684C\u677F\u539A\u5EA6",.8,.16,1.6,.02],["gold","\u94DC\u9970\u989C\u8272","#d99b45"],["metal","\u94DC\u9970\u53CD\u5149",1,0,1,.01],["buttons","\u6309\u952E\u5C3A\u5BF8",1.08,.65,1.4,.01],["buttonX","\u6309\u952E\u8DDD\u79BB",4.9,3.2,7,.05],["buttonY","\u6309\u952E\u9AD8\u5EA6",.14,.08,.7,.01],["props","\u6446\u4EF6\u5927\u5C0F",.94,.45,1.5,.01]],\u70DB\u706B\u4E0E\u6253\u5149:[["power","\u4E3B\u5149\u5F3A\u5EA6",.52,0,3,.02],["key","\u4E3B\u5149\u989C\u8272","#dba670"],["kx","\u4E3B\u5149\u5DE6\u53F3",5,-10,10,.1],["ky","\u4E3B\u5149\u9AD8\u5EA6",8.5,2,14,.1],["kz","\u4E3B\u5149\u524D\u540E",-2.6,-10,10,.1],["sky","\u73AF\u5883\u989C\u8272","#ffff00"],["ambient","\u73AF\u5883\u4EAE\u5EA6",.32,.04,1.3,.01],["fire","\u70DB\u706B\u5F3A\u5EA6",.9,0,4,.05],["flame","\u70DB\u706B\u989C\u8272","#ff9d43"],["candleX","\u4E3B\u70DB\u8DDD\u79BB",4.4,2.8,7.4,.05],["candleZ","\u4E3B\u70DB\u524D\u540E",-.95,-5,3,.05],["candleH","\u4E3B\u70DB\u9AD8\u5EA6",2.08,.6,3,.02],["flicker","\u6447\u66F3\u5E45\u5EA6",.38,0,.7,.01],["shadow","\u9634\u5F71\u6D53\u5EA6",.45,0,1,.01],["rim","\u68CB\u5B50\u8F6E\u5ED3\u5149",.62,0,1.8,.02]],\u666F\u6DF1\u4E0E\u753B\u8D28:[["dof","\u666F\u6DF1\u5F3A\u5EA6",.92,0,2.5,.02],["focus","\u7126\u70B9\u504F\u79FB",-.75,-6,6,.05],["glow","\u5149\u6655\u5F3A\u5EA6",1.66,0,2,.02],["vignette","\u6697\u89D2",.92,0,1.2,.02],["exposure","\u66DD\u5149",.87,.35,2,.02],["motes","\u91D1\u5C18\u5BC6\u5EA6",.52,0,1,.01],["pixel","\u50CF\u7D20\u9897\u7C92",1,1,4,.25],["limit","\u6E32\u67D3\u957F\u8FB9",1536,640,2560,64,"px"]]},yc=Object.values(Ps).flat(),Ls=Object.fromEntries(yc.map(([s,,e])=>[s,e])),vc=s=>JSON.stringify({version:"RB3D-1",table:s});function bc(s){let e=JSON.parse(s);if(e?.version!=="RB3D-1"||!e.table)throw Error("\u8BF7\u5BFC\u5165 RB3D-1 \u65B9\u6848");let t={...Ls};for(let[n,i,r,o,a]of yc){let c=e.table[n];if(c===void 0)continue;if(!(typeof r=="string"?/^#[a-f0-9]{6}$/i.test(c)&&typeof c=="string":Array.isArray(o)?Number.isInteger(c)&&c>=0&&c<o.length:Number.isFinite(c)&&c>=o&&c<=a))throw Error(i+" \u8D85\u51FA\u8303\u56F4");t[n]=c}return t}var Le=s=>Math.max(0,Math.min(1,s)),de=(s,e,t)=>s+(e-s)*t;function le(s){return s=Le(s),s*s*(3-2*s)}function yn(s){let e=s.delay+s.rise+s.stagger*(ge-1),t=Math.max(e+.1,s.move-.55,s.curtain),n=t+1.38,i=n+s.rush;return{up:e,deploy:t,charge:n,hit:i,total:i+4.65}}var Ve=Math.PI/180,F=(s,e,t=1)=>[s[0]+e[0]*t,s[1]+e[1]*t,s[2]+e[2]*t],re=(s,e)=>[s[0]*e,s[1]*e,s[2]*e],Fi=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2];function lt(s,e){let t=s*Ve,n=e*Ve,i=Math.cos(t),r=Math.sin(t),o=Math.cos(n),a=Math.sin(n);return[[i,0,-r],[-r*a,o,-i*a],[r*o,a,i*o]]}function Ds(s,e,t=[0,0,1]){let{charge:n,hit:i}=yn(s),r=le(e/s.move),o=le((e-n)/s.rush),a=e-i,c=a<0?0:s.punch*Math.exp(-6*a)*Math.sin(a*49),l=de(s.top,s.angle,r)+t[1],u=de(s.yaw,s.azimuth,r)+s.arc*Math.sin(r*Math.PI)+t[0]+2*o,h=lt(u,Math.max(4,Math.min(89,l))),d=[c-s.track*Math.sin(Math.PI*o),de(0,s.aim,r)+c*.4,de(s.center,0,r)],f=(de(s.distance,s.dolly,r)-s.track*o)*t[2];return{basis:h,eye:F(d,h[2],f),d:f,f:1/Math.tan(s.fov*Ve*.5)}}var Nc={human:"\u4EBA\u7C7B",orc:"\u517D\u4EBA",undead:"\u4EA1\u7075",demon:"\u6076\u9B54"},iu=4,ru=6,Mc=(s,e=0)=>Math.min(100,s*(1+e)),Sc=2,su=7,Tc=3,ou=20,au=3,Ec=2,cu=3,lu=2,wc=1,hu=3,Ac=10,uu=3,du=30,fu=4,Rc=3,pu=3,Cc=8,Ic=2,mu=1,gu=2,xu=10;var Pc=2,_u=2,Lc=2,yu=3,vu=2,bu=2,Mu=2,Su=2,Tu=(s=0)=>6*(1+s),Eu=(s=0)=>1+s,wu=(s=0)=>cu+s,Au=(s=0)=>1+2*s,Ze=(...s)=>s.join(`
`),Jt={guard:{name:"\u6728\u76FE\u536B\u58EB",race:"human",hp:12,atk:2,text:"\u8D2D\u4E70\u672C\u5355\u4F4D\u65F6\uFF0C\u989D\u5916\u62DB\u52DF 1 \u540D\u6728\u76FE\u536B\u58EB\u3002"},archer:{name:"\u5F13\u7BAD\u624B",race:"human",hp:7,atk:3,text:"\u6FC0\u6D3B\u65F6\uFF0C\u6BCF\u76F8\u90BB 1 \u540D\u53CB\u65B9\u4EBA\u7C7B\uFF0C\u81EA\u8EAB +1 \u653B\u51FB\u3002"},medic:{name:"\u7267\u5E08",race:"human",hp:8,atk:1,text:"\u653B\u51FB\u65F6\uFF0C\u4E3A\u6240\u6709\u53CB\u65B9\u6062\u590D\u7B49\u4E8E\u81EA\u8EAB\u653B\u51FB\u529B 10% \u7684\u751F\u547D\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\u3002"},luteMinstrel:{name:"\u541F\u6E38\u8BD7\u4EBA",race:"human",hp:7,atk:2,text:"\u53CB\u65B9\u5145\u80FD\u5355\u4F4D\u4F1A\u6FC0\u6D3B\u4E24\u6B21\u3002"},violetWitch:{name:"\u6076\u9B54\u516C\u4E3B",race:"demon",hp:9,atk:4,text:"\u6CD5\u672F\u4F1A\u91CA\u653E\u4E24\u6B21\u3002"},starJelly:{name:"\u661F\u8FB0\u80FD\u91CF\u4F53",race:[],hp:8,atk:1,text:"\u6FC0\u6D3B\u65F6\uFF0C\u89E6\u53D1\u76F8\u90BB\u5355\u4F4D\u7684\u6B7B\u4EA1\u6548\u679C\u3002"},headlessKnight:{name:"\u65E0\u5934\u9A91\u58EB",race:"undead",hp:8,atk:3,text:"\u8FDB\u5165\u6218\u6597\u6216\u6B7B\u4EA1\u65F6\uFF0C\u53EC\u5524\u4E09\u4E2A\u968F\u673A\u4EA1\u7075\u3002"},soulWarden:{name:"\u5F15\u9B42\u4EBA",race:"undead",hp:8,atk:1,text:`\u6FC0\u6D3B\u65F6\uFF0C\u5C06\u76F8\u90BB\u4EA1\u7075\u5B58\u5165\u706F\u4E2D\uFF08\u5F15\u9B42\u4EBA\u9664\u5916\uFF0C\u6700\u591A ${ru} \u540D\uFF09\u3002\u6B7B\u4EA1\u65F6\uFF0C\u53EC\u5524\u706F\u4E2D\u7684\u4EA1\u7075\u3002`},dirgeBanshee:{name:"\u5C16\u5578\u5E7D\u9B42",race:"undead",hp:7,atk:3,text:"\u6BCF\u5F53\u4F60\u53EC\u5524\u4E00\u4E2A\u4EA1\u7075\uFF0C\u5728\u672C\u573A\u5BF9\u6218\u4E2D\uFF0C\u4F60\u7684\u6240\u6709\u4EA1\u7075\u83B7\u5F97 +1 \u653B\u51FB\u529B\u3002"},king:{name:"\u4EA1\u7075\u6CD5\u5E08",race:"undead",hp:12,atk:3,text:({necromancerSacrifices:s,inBattle:e})=>{let t=wu(s),n=Ze("\u6FC0\u6D3B\u65F6\uFF0C\u6D88\u706D\u76F8\u90BB\u7684\u5176\u4ED6\u53CB\u65B9\u4EA1\u7075\uFF08\u4EA1\u7075\u6CD5\u5E08\u9664\u5916\uFF09\u3002",`\u6BCF\u6D88\u706D 1 \u540D\uFF0C\u81EA\u8EAB ${_e(t,t)}\uFF0C\u83B7\u5F97 ${lu} \u91D1\u5E01\u3002`);return e?n:Ze(n,"\u6BCF\u6D88\u706D 1 \u540D\uFF0C\u540E\u7EED\u6BCF\u6B21\u653B\u8840\u6536\u76CA +1/+3\u3002")}},page:{name:"\u9AB7\u9AC5\u5175",race:"undead",hp:3,atk:1,text:`\u6FC0\u6D3B\u65F6\uFF0C\u82E5\u76F8\u90BB\u6709\u5176\u4ED6\u9AB7\u9AC5\u5175\uFF0C\u81EA\u8EAB ${_e(wc,wc)}\u3002`},orc:{name:"\u517D\u4EBA",race:"orc",hp:10,atk:3,text:Ze(`\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u81EA\u8EAB ${_e(Sc,Sc)}\u3002`,`\u653B\u51FB\u529B\u8FBE\u5230 ${su} \u65F6\uFF0C\u8FDB\u5316\u4E3A\u91CD\u7532\u517D\u4EBA\u3002`)},graveDigger:{name:"\u6398\u5893\u9AB7\u9AC5",race:"undead",hp:7,atk:2,text:`\u6BCF\u5F53\u5176\u4ED6\u53CB\u65B9\u4EA1\u7075\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u81EA\u8EAB\u5728\u573A\uFF0C\u6709 ${du}% \u7684\u6982\u7387\u83B7\u5F97 1 \u91D1\u5E01\u3002`},bone:{name:"\u9AB7\u9AC5\u5F13\u7BAD\u624B",race:"undead",hp:7,atk:2,text:`\u53CB\u65B9\u4EA1\u7075\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u81EA\u8EAB\u5728\u573A\uFF0C\u83B7\u5F97 +${fu} \u653B\u51FB\u3002`},soldier:{name:"\u58EB\u5175",race:"human",hp:6,atk:2,text:`\u6FC0\u6D3B\u65F6\uFF0C\u4F7F\u540C\u76D8\u5176\u4ED6\u53CB\u65B9\u4EBA\u7C7B +${vt(1)} \u751F\u547D\u3002`},swordsman:{name:"\u8D4F\u91D1\u730E\u4EBA",race:"human",hp:6,atk:2,text:({otherHumans:s})=>"\u6FC0\u6D3B\u65F6\uFF0C\u6709 "+Mc(10,s)+"% \u6982\u7387\u83B7\u5F97 1 \u91D1\u5E01\u3002\u6BCF\u6709\u4E00\u540D\u53CB\u65B9\u4EBA\u7C7B\uFF0C\u6982\u7387\u63D0\u5347\u3002"},plumeDuelist:{name:"\u8D64\u7FBD\u730E\u4EBA",race:"human",hp:8,atk:4,text:"\u5145\u80FD 2\uFF0C\u83B7\u5F97 1 \u91D1\u5E01\u548C +15/+45\uFF0C\u6BCF\u6709\u4E00\u540D\u76F8\u90BB\u4EBA\u7C7B\uFF0C\u91CD\u590D\u4E00\u6B21\u3002"},fieldDrummer:{name:"\u519B\u9F13\u624B",race:"human",hp:6,atk:2,text:"\u5145\u80FD 1\uFF0C\u4F7F\u6240\u6709\u53CB\u65B9\u5355\u4F4D\u83B7\u5F97 +2/+6\u3002"},lampKeeper:{name:"\u5360\u661F\u5B66\u5BB6",race:"human",hp:7,atk:3,text:"\u5145\u80FD 2\uFF0C\u641C\u5BFB\u4E00\u4E2A\u968F\u673A\u6807\u7B7E\u3002"},codexSister:{name:"\u5723\u5973",race:"human",hp:10,atk:4,text:({otherHumans:s})=>"\u6FC0\u6D3B\u65F6\uFF0C\u6709 "+Mc(1,s)+"% \u6982\u7387\u4F7F\u6240\u6709\u76F8\u90BB\u5355\u4F4D\u7684\u653B\u51FB\u529B\u548C\u751F\u547D\u503C\u7FFB\u500D\u3002\u6BCF\u6709\u4E00\u540D\u53CB\u65B9\u4EBA\u7C7B\uFF0C\u6982\u7387\u63D0\u5347\u3002"},matchlockGunner:{name:"\u706B\u67AA\u624B",race:"human",hp:6,atk:5,text:"\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u83B7\u5F97 5 \u653B\u51FB\u529B\uFF0C\u6BCF\u6709\u4E00\u540D\u53CB\u65B9\u4EBA\u7C7B\uFF0C\u91CD\u590D\u4E00\u6B21\u3002"},twinKnives:{name:"\u523A\u5BA2",race:"human",hp:4,atk:4,text:"\u6FC0\u6D3B\u65F6\uFF0C\u6709 50% \u6982\u7387\u83B7\u5F97 +9/+18\u3002"},axeman:{name:"\u76D1\u72F1\u5B88\u536B",race:"human",hp:10,atk:2,text:"\u8D2D\u4E70\u4EBA\u7C7B\u68CB\u5B50\u65F6\uFF0C\u83B7\u5F97 3 \u5F20\u9B54\u529B\u5F3A\u5316\u3002"},lancer:{name:"\u957F\u67AA\u5175",race:"human",hp:6,atk:2,text:`\u6FC0\u6D3B\u65F6\uFF0C\u82E5\u76F8\u90BB\u6709\u7A7A\u683C\uFF0C\u81EA\u8EAB ${_e(2,1)}\u3002`},templar:{name:"\u5723\u6BBF\u9A91\u58EB",race:"human",hp:9,atk:2,text:`\u5145\u80FD ${iu}\uFF0C\u83B7\u5F97\u76F8\u90BB\u6240\u6709\u5176\u4ED6\u4EBA\u7C7B\u7684\u653B\u51FB\u529B\u4E0E\u751F\u547D\u503C\u4E4B\u548C\uFF08\u5723\u6BBF\u9A91\u58EB\u9664\u5916\uFF09\u3002`},woodlandArbalist:{name:"\u68EE\u6797\u6E38\u4FA0",race:"human",hp:5,atk:3,text:"\u6BCF\u5F53\u4F60\u5BF9\u672C\u5355\u4F4D\u4F7F\u7528\u4E00\u4E2A\u6807\u7B7E\uFF0C\u672C\u5355\u4F4D\u83B7\u5F97 +3 \u653B\u51FB\u529B\uFF0C\u4F60\u83B7\u5F97 2 \u91D1\u5E01\u3002"},ivoryHussar:{name:"\u8D35\u65CF\u9A91\u58EB",race:"human",hp:12,atk:5,text:"\u6BCF\u5F53\u4F60\u53EC\u5524\u4E00\u4E2A\u5355\u4F4D\uFF0C\u4F7F\u5176\u83B7\u5F97 +15/+45\u3002"},wizard:{name:"\u6CD5\u5E08",race:"human",hp:7,atk:2,text:({spellCasts:s,inBattle:e})=>{let t=Eu(s),n=`\u5145\u80FD 1\uFF0C\u4F7F\u76F8\u90BB\u5355\u4F4D ${_e(t,t)}\u3002`;return e?n:Ze(n,"\u6BCF\u91CA\u653E 1 \u4E2A\u6CD5\u672F\uFF0C\u63D0\u5347\u6B64\u6548\u679C\u3002")}},armoredOrc:{name:"\u91CD\u7532\u517D\u4EBA",race:"orc",hp:24,atk:6,text:Ze(`\u6FC0\u6D3B\u65F6\uFF0C\u4F7F\u81EA\u8EAB\u548C\u76F8\u90BB\u53CB\u65B9\u517D\u4EBA ${_e(Tc,Tc)}\u3002`,`\u653B\u51FB\u529B\u8FBE\u5230 ${ou} \u65F6\uFF0C\u8FDB\u5316\u4E3A\u517D\u4EBA\u9A91\u5175\u3002`)},firePot:{name:"\u6562\u6B7B\u961F",race:"orc",hp:5,atk:3,text:"\u88AB\u732E\u796D\u65F6\uFF0C\u83B7\u5F97 1 \u679A\u9EA6\u8FBE\u65AF\u70B8\u5F39\u6807\u7B7E\u3002"},boneJavelin:{name:"\u90E8\u843D\u730E\u624B",race:"orc",hp:6,atk:3,text:"\u62DB\u52DF\u65F6\uFF0C\u83B7\u5F97 1 \u679A\u8840\u796D\u6807\u7B7E\u3002"},tuskBrawler:{name:"\u94C1\u732A",race:"orc",hp:10,atk:4,text:({sacrifices:s,inBattle:e})=>{let t=Tu(s),n=`\u732E\u796D\u5355\u4F4D\u65F6\uFF0C\u672C\u5355\u4F4D\u83B7\u5F97 ${_e(t,t)}\u3002`;return e?n:Ze(n,"\u672C\u5C40\u6BCF\u53D1\u751F 1 \u6B21\u732E\u796D\uFF0C\u63D0\u5347\u6B64\u6548\u679C\u3002")}},tauren:{name:"\u725B\u5934\u4EBA",race:"orc",hp:12,atk:3,text:"\u6B7B\u4EA1\u65F6\uFF0C\u53EC\u5524 1 \u540D\u968F\u673A\u517D\u4EBA\u3002"},slime:{name:"\u53F2\u83B1\u59C6",race:[],hp:6,atk:1,text:`\u88AB\u79FB\u9664\u65F6\uFF0C\u4F7F\u961F\u4F0D\u4E2D\u5176\u4ED6\u68CB\u5B50 ${_e(Ec,Ec)}\u3002`},orcRider:{name:"\u517D\u4EBA\u9A91\u5175",race:"orc",hp:24,atk:9,text:Ze("\u653B\u51FB\u65F6\uFF0C\u989D\u5916\u653B\u51FB 1 \u6B21\u3002",`\u51FB\u6740\u65F6\uFF0C\u81EA\u8EAB\u6C38\u4E45 ${_e(1,1)}\uFF08\u4E34\u65F6\u68CB\u5B50\u4EC5\u672C\u573A\uFF09\u3002`)},armoredSkeleton:{name:"\u91CD\u7532\u9AB7\u9AC5",race:"undead",hp:12,atk:2,text:`\u6B7B\u4EA1\u65F6\uFF0C\u53EC\u5524 ${au} \u540D\u9AB7\u9AC5\u5175\u3002`},bat:{name:"\u8759\u8760",race:[],hp:5,atk:2,text:"\u8D2D\u4E70\u672C\u5355\u4F4D\u65F6\uFF0C\u968F\u673A\u83B7\u5F97 1 \u4E2A\u6CD5\u672F\u3002"},greatswordSkeleton:{name:"\u5927\u5251\u9AB7\u9AC5",race:"undead",hp:8,atk:3,text:Ze(`\u88AB\u6D88\u706D\u65F6\uFF0C\u590D\u5236\u81EA\u8EAB\u3002\u590D\u5236\u4F53 ${_e(Cc,Cc)}\u3002`,"\u590D\u5236\u4F53\u5728\u4E0B\u6B21\u8F6C\u52A8\u8F6E\u76D8\u6216\u5F00\u6218\u524D\u5165\u961F\u3002")},eliteOrc:{name:"\u7CBE\u82F1\u517D\u4EBA",race:"orc",hp:16,atk:4,text:Ze("\u53CB\u65B9\u517D\u4EBA\u8FDB\u5316\u65F6\uFF0C\u82E5\u81EA\u8EAB\u5728\u76D8\u4E0A\uFF0C","\u76F8\u90BB\u53CB\u65B9\u517D\u4EBA\u7684\u653B\u51FB\u548C\u751F\u547D\u7FFB\u500D\u3002")},werebear:{name:"\u718A\u4EBA",race:"orc",hp:18,atk:3,text:`\u8D2D\u4E70 ${gu} \u7EA7\u53CA\u4EE5\u4E0B\u68CB\u5B50\u65F6\uFF0C\u968F\u673A\u83B7\u5F97 1 \u679A\u6807\u7B7E\u3002`},werewolf:{name:"\u72FC\u4EBA",race:"orc",hp:8,atk:3,text:`\u62DB\u52DF\u5176\u4ED6\u517D\u4EBA\u65F6\uFF0C\u81EA\u8EAB ${_e(Ic,Ic)}\uFF0C\u83B7\u5F97 ${mu} \u91D1\u5E01\u3002`},warlock:{name:"\u672F\u58EB",race:"orc",hp:10,atk:3,text:Ze("\u6FC0\u6D3B\u65F6\uFF0C\u4F7F\u76F8\u90BB\u53CB\u65B9\u6309\u4EE5\u4E0B\u5BF9\u5E94\u5173\u7CFB\u8FDB\u5316\u3002","\u517D\u4EBA \u2192 \u90AA\u80FD\u4F8D\u4ECE","\u91CD\u7532\u517D\u4EBA \u2192 \u90AA\u80FD\u5B88\u536B","\u517D\u4EBA\u9A91\u5175 \u2192 \u90AA\u80FD\u9A91\u58EB")},felSquire:{name:"\u90AA\u80FD\u4F8D\u4ECE",race:["orc","undead"],hp:10,atk:3,text:`\u6B7B\u4EA1\u65F6\uFF0C\u4F7F\u961F\u4F0D\u4E2D\u5176\u4ED6\u5B58\u6D3B\u5355\u4F4D ${_e(Rc,Rc)}\u3002`},felGuard:{name:"\u90AA\u80FD\u5B88\u536B",race:["orc","undead"],hp:24,atk:6,text:"\u6B7B\u4EA1\u65F6\uFF0C\u968F\u673A\u83B7\u5F97 1 \u679A\u6807\u7B7E\u3002"},felKnight:{name:"\u90AA\u80FD\u9A91\u58EB",race:["orc","undead"],hp:24,atk:9,text:Ze("\u6FC0\u6D3B\u65F6\uFF0C\u6D88\u706D\u76F8\u90BB\u53CB\u65B9\u4EA1\u7075\uFF0C\u83B7\u5F97\u5176\u653B\u51FB\u548C\u751F\u547D\u3002",`\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u53EC\u56DE\u672C\u8F6E\u4EE5\u6B64\u6CD5\u6D88\u706D\u7684\u6700\u5F3A ${pu} \u540D\u4EA1\u7075\u3002`)},hellbat:{name:"\u5730\u72F1\u8759\u8760",race:"demon",hp:4,atk:1,text:"\u62DB\u52DF\u6076\u9B54\u65F6\uFF0C\u83B7\u5F97 1 \u5F20\u6076\u9B54\u5951\u7EA6\u3002"},hellhound:{name:"\u5730\u72F1\u72AC",race:"demon",hp:8,atk:3,text:`\u6FC0\u6D3B\u65F6\uFF0C\u82E5\u76F8\u90BB\u6709\u7A7A\u683C\uFF0C\u83B7\u5F97 ${bu} \u5F20\u6076\u9B54\u5951\u7EA6\u3002`},demonArcher:{name:"\u5F13\u7BAD\u5C0F\u9B3C",race:"demon",hp:5,atk:2,text:`\u91CA\u653E\u6CD5\u672F\u65F6\uFF0C\u81EA\u8EAB +${_u} \u653B\u51FB\u3002`},demonImp:{name:"\u5C0F\u6076\u9B54",race:"demon",hp:5,atk:2,text:`\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u83B7\u5F97 ${Su} \u91D1\u5E01\u3002`},tridentGuard:{name:"\u6301\u53C9\u4F8D\u536B",race:"demon",hp:8,atk:3,text:`\u91CA\u653E\u6CD5\u672F\u65F6\uFF0C\u81EA\u8EAB ${_e(Lc,Lc)}\u3002`},hammerPunisher:{name:"\u91CD\u9524\u60E9\u7F5A\u8005",race:"demon",hp:9,atk:4,text:"\u6B7B\u4EA1\u65F6\uFF0C\u6076\u9B54\u5951\u7EA6\u5F3A\u5EA6 +1\u3002"},hellSlime:{name:"\u5730\u72F1\u53F2\u83B1\u59C6",race:"demon",hp:6,atk:2,text:Ze(`\u88AB\u79FB\u9664\u65F6\uFF0C\u83B7\u5F97 ${yu} \u5F20\u6076\u9B54\u5951\u7EA6\u3002`,`\u6076\u9B54\u5951\u7EA6\u5F3A\u5EA6 +${vu}\u3002`)},succubusReaper:{name:"\u9B45\u9B54\u6536\u5272\u8005",race:"demon",hp:7,atk:3,text:"\u76F8\u90BB\u7684\u6076\u9B54\u5951\u7EA6\u751F\u6548\u65F6\uFF0C\u83B7\u5F97 1 \u91D1\u5E01\u3002"},flailBearer:{name:"\u94FE\u67B7\u4F7F\u8005",race:"demon",hp:8,atk:3,text:"\u6FC0\u6D3B\u65F6\uFF0C\u6BCF\u76F8\u90BB 1 \u540D\u53CB\u65B9\u6076\u9B54\uFF0C\u6076\u9B54\u5951\u7EA6\u5F3A\u5EA6 +1\u3002"},twinbladeLord:{name:"\u53CC\u5200\u9886\u4E3B",race:"demon",hp:10,atk:5,text:"\u672C\u5355\u4F4D\u5728\u961F\u4F0D\u4E2D\u65F6\uFF0C\u6076\u9B54\u5951\u7EA6\u5F3A\u5316\u5951\u7EA6\u65C1\u7684\u6240\u6709\u53CB\u65B9\u3002"},bloodMouth:{name:"\u6D6E\u7A7A\u8840\u53E3",race:"demon",hp:6,atk:3,text:`\u6FC0\u6D3B\u65F6\uFF0C\u82E5\u76F8\u90BB\u6709\u53CB\u65B9\u6076\u9B54\uFF0C\u83B7\u5F97 ${Mu} \u5F20\u6076\u9B54\u5951\u7EA6\u3002`},flameGolem:{name:"\u7194\u5CA9\u5080\u5121",race:"demon",hp:7,atk:3,text:`\u6FC0\u6D3B\u65F6\uFF0C\u83B7\u5F97\u76F8\u90BB\u6700\u5F3A\u53CB\u65B9 ${xu}% \u7684\u653B\u8840\u3002`},cursedSkull:{name:"\u8BC5\u5492\u5934\u9AA8",race:"undead",hp:4,atk:1,text:"\u6FC0\u6D3B\u65F6\uFF0C\u82E5\u76F8\u90BB\u6709\u7A7A\u683C\uFF0C\u5728\u5176\u4E2D\u62DB\u52DF 1 \u540D\u9AB7\u9AC5\u5175\u3002"},evilEye:{name:"\u90AA\u773C",race:[],hp:8,atk:3,text:Ze(`\u6FC0\u6D3B\u65F6\uFF0C\u82E5\u76F8\u90BB\u5355\u4F4D\u5305\u542B\u81F3\u5C11 ${hu} \u4E2A\u4E0D\u540C\u79CD\u65CF\uFF0C`,`\u81EA\u8EAB ${_e(Ac,Ac)}\uFF0C\u83B7\u5F97 ${uu} \u91D1\u5E01\u3002`)},fleshImp:{name:"\u8840\u8089\u5C0F\u9B3C",race:"demon",hp:5,atk:2,text:({fleshImpTagCopied:s})=>{let e="\u6BCF\u56DE\u5408\u9996\u6B21\u5BF9\u5176\u4F7F\u7528\u6807\u7B7E\u65F6\uFF0C\u83B7\u5F97 1 \u679A\u76F8\u540C\u6807\u7B7E\u3002\u79FB\u9664\u548C\u70B9\u91D1\u4E5F\u53EF\u89E6\u53D1\u3002";return s?Ze(e,"\u672C\u56DE\u5408\u5DF2\u590D\u5236\u6807\u7B7E\u3002"):e}},spellblade:{name:"\u9B54\u5BFC\u5251\u58EB",race:"human",hp:10,atk:4,text:({spellbladeActivations:s})=>{let e=Au(s);return"\u6FC0\u6D3B\u65F6\uFF0C\u4F7F\u6240\u6709\u76F8\u90BB\u5355\u4F4D\u83B7\u5F97 "+_e(e,e)+"\uFF0C\u6BCF\u6B21\u6FC0\u6D3B\u540E\u63D0\u5347\u6B64\u6548\u679C\u3002"}}};var Ns=Object.keys(Jt);function Us(s){let{race:e}=Jt[s];return typeof e=="string"?[e]:e}var Fs=(s,e)=>Us(s).includes(e);var Dg=Ns.filter(s=>Fs(s,"undead")),Ng=Ns.filter(s=>Fs(s,"human")),Ug=Ns.filter(s=>Fs(s,"orc"));function Uc(s,e={}){let{text:t}=Jt[s];return typeof t=="function"?t(e):t}var Os={guard:{price:2,grade:1},archer:{price:3,grade:2},medic:{price:3,grade:3},luteMinstrel:{price:4,grade:3},violetWitch:{price:6,grade:4},dirgeBanshee:{price:4,grade:3},starJelly:{price:3,grade:3},headlessKnight:{price:4,grade:3},soulWarden:{price:3,grade:4},king:{price:5,grade:3},page:{price:1,grade:1},orc:{price:3,grade:1},graveDigger:{price:2,grade:2},bone:{price:2,grade:2},soldier:{price:2,grade:1},plumeDuelist:{price:4,grade:3},fieldDrummer:{price:3,grade:2},lampKeeper:{price:4,grade:3},codexSister:{price:5,grade:4},matchlockGunner:{price:4,grade:3},twinKnives:{price:3,grade:2},swordsman:{price:3,grade:2},axeman:{price:3,grade:2},lancer:{price:3,grade:1},templar:{price:4,grade:4},woodlandArbalist:{price:3,grade:2},ivoryHussar:{price:5,grade:4},wizard:{price:3,grade:3},armoredOrc:{price:4,grade:2},firePot:{price:3,grade:2},boneJavelin:{price:3,grade:2},tuskBrawler:{price:4,grade:3},tauren:{price:4,grade:2},slime:{price:1,grade:1},orcRider:{price:6,grade:3},armoredSkeleton:{price:4,grade:2},bat:{price:3,grade:2},greatswordSkeleton:{price:4,grade:4},eliteOrc:{price:3,grade:4},werebear:{price:3,grade:3},werewolf:{price:4,grade:2},warlock:{price:3,grade:3},felSquire:{price:3,grade:2},felGuard:{price:3,grade:3},felKnight:{price:7,grade:4},hellbat:{price:2,grade:1},hellhound:{price:3,grade:2},demonArcher:{price:3,grade:2},demonImp:{price:2,grade:1},tridentGuard:{price:3,grade:2},hammerPunisher:{price:4,grade:2},hellSlime:{price:3,grade:1},succubusReaper:{price:4,grade:3},flailBearer:{price:4,grade:3},twinbladeLord:{price:8,grade:4},bloodMouth:{price:3,grade:3},flameGolem:{price:3,grade:4},cursedSkull:{price:2,grade:1},evilEye:{price:4,grade:3},fleshImp:{price:2,grade:1},spellblade:{price:5,grade:4}},Fg=Object.keys(Os);function Fc(s){return Os[s].grade}var Dc=3,Ru=2,Cu=3,Oc={search:{name:"\u641C\u7D22",price:2,grade:3,text:"\u6FC0\u6D3B\u65F6\uFF0C\u4ECE\u961F\u4F0D\u4E2D\u6570\u91CF\u6700\u591A\u7684\u79CD\u65CF\u641C\u5BFB 1 \u540D\u68CB\u5B50\u3002\u4E09\u9009\u4E00\uFF0C\u514D\u8D39\u62DB\u52DF\u3002"},surge:{name:"\u9B54\u529B\u5F3A\u5316",price:1,grade:2,text:"\u4F7F\u76F8\u90BB\u53CB\u65B9\u5355\u4F4D\u6C38\u4E45\u83B7\u5F97 "+_e(2,2)+"\u3002"},fireball:{name:"\u706B\u7403\u672F",price:2,grade:3,text:"\u88C5\u586B\u3002\u5F00\u573A\u6D88\u706D\u4E00\u4E2A\u968F\u673A\u5728\u573A\u654C\u4EBA\uFF0C\u5E76\u89E6\u53D1\u5176\u6B7B\u4EA1\u6548\u679C\u3002"},recruit:{name:"\u53EC\u5524\u6CD5\u9635",price:2,grade:2,text:"\u968F\u673A\u62DB\u52DF\u4E00\u540D\u4EBA\u7C7B\uFF0C\u6C38\u4E45\u83B7\u5F97 "+_e(Dc,Dc)+"\uFF0C\u5E76\u653E\u5165\u4E00\u4E2A\u968F\u673A\u7A7A\u683C\u3002"},summonSkeletons:{name:"\u7070\u9AA8\u6CD5\u9635",price:2,grade:1,text:"\u5C06 "+Ru+" \u540D\u9AB7\u9AC5\u5175\u52A0\u5165\u961F\u4F0D\u3002"},summonOrc:{name:"\u517D\u4EBA\u6CD5\u9635",price:3,grade:3,text:"\u5C06 1 \u540D "+Cu+" \u7EA7\u6216\u66F4\u9AD8\u7684\u968F\u673A\u517D\u4EBA\u52A0\u5165\u961F\u4F0D\u3002"}},Og={...Oc,demonPact:{name:"\u6076\u9B54\u5951\u7EA6",grade:1,text:"\u91CA\u653E\u65F6\u5582\u7ED9\u4E00\u540D\u76F8\u90BB\u53CB\u65B9\u68CB\u5B50\uFF0C\u4F18\u5148\u6076\u9B54\u3002\u76EE\u6807\u6C38\u4E45\u83B7\u5F97\u5F3A\u5EA6 \xD7 "+Pc+" \u653B\u51FB\u548C\u5F3A\u5EA6 \xD7 "+vt(Pc)+" \u751F\u547D\u3002\u961F\u4F0D\u4E2D\u6709\u53CC\u5200\u9886\u4E3B\u65F6\uFF0C\u6539\u4E3A\u5BF9\u6240\u6709\u76F8\u90BB\u53CB\u65B9\u751F\u6548\u3002\u6CA1\u6709\u76F8\u90BB\u68CB\u5B50\u65F6\uFF0C\u4FDD\u7559\u5230\u4E0B\u6B21\u62BD\u53D6\u3002"}},kg=Object.keys(Oc);function kc(s){return{type:"unit",kinds:[s],price:Os[s].price,title:Jt[s].name,sold:!1}}var ks={wood:2,stain:"#a5bace",paper:"#dad0b5",key:"#98d7ff",ambient:.41,sky:"#929dec",fire:2.1,flame:"#ff9944",gold:"#adbaac",power:.88,vignette:.73},Bs=[["armoredOrc","orc","eliteOrc","werewolf","armoredSkeleton"],["templar","fieldDrummer","medic","swordsman","archer"],["armoredSkeleton","armoredSkeleton","armoredSkeleton","orc","wizard","archer"],["werewolf","lancer","armoredSkeleton","archer","eliteOrc","armoredSkeleton","wizard","medic"]];function Bc(s){let e=new Map;for(let t of s)for(let n of Us(t))e.set(n,(e.get(n)??0)+1);return[...e].sort((t,n)=>n[1]-t[1]).map(([t,n])=>[Nc[t],n])}var zc={...uc,\u5165\u573A\u8282\u594F:[["walk","\u8D70\u8FD1",1.65,.4,5,.05,"s"],["sit","\u843D\u5EA7",.85,.2,3,.05,"s"],["settle","\u843D\u5EA7\u505C\u7559",.45,0,3,.05,"s"],["move","\u62AC\u955C",1.45,.5,8,.05,"s"],["wait","\u534A\u8EAB\u505C\u7559",.2,0,2,.05,"s"],["write","\u4FE1\u606F\u6D6E\u73B0",.65,.15,2,.05,"s"],["read","\u5B8C\u6574\u5C55\u793A",1.55,.2,5,.05,"s"],["withdraw","\u56DE\u5230\u68CB\u76D8",1.05,.4,3,.05,"s"],["delay","\u8D77\u8EAB\u524D\u7B49\u5F85",.1,0,3,.05,"s"],["speed","\u64AD\u653E\u901F\u5EA6",1,.2,2,.05,"\xD7"]],\u5BF9\u624B\u4E0E\u6D6E\u5B57:[["alias","\u73A9\u5BB6\u540D\u79F0","\u7070\u70EC\u65C5\u4EBA","text"],["cast","\u6F14\u793A\u9635\u5BB9",0,["\u517D\u4EBA\u5148\u950B","\u4EBA\u7C7B\u8FDC\u5F81\u961F","\u4EA1\u7075\u65A5\u5019","\u6DF7\u7F16\u6218\u56E2"]],["inscription","\u6D6E\u5B57\u989C\u8272","#ffe3a9"],["seal","\u7EB9\u9970\u989C\u8272","#cf9652"],["textScale","\u5B57\u53F7\u500D\u7387",1,.65,1.5,.01,"\xD7"],["textX","\u5DE6\u53F3\u504F\u79FB",0,-30,30,1,"%"],["textY","\u4E0A\u4E0B\u504F\u79FB",0,-27,27,1,"%"],["ascend","\u4E0A\u6D6E\u8DDD\u79BB",6,0,18,.5,"%"],["side","\u663E\u793A\u4F4D\u7F6E",0,["\u53F3\u4FA7","\u5DE6\u4FA7"]]],\u9ED1\u888D\u4E0E\u843D\u5EA7:[["peek","\u5546\u5E97\u9732\u51FA",.55,0,1.25,.01],["entrySide","\u4ECE\u54EA\u8FB9\u8D70\u6765",0,["\u4ECE\u5DE6\u4FA7","\u4ECE\u53F3\u4FA7"]],["stride","\u8D77\u6B65\u6A2A\u8DDD",5.5,0,10,.1],["steps","\u811A\u6B65\u6570",4,2,9,1],["bob","\u6B65\u4F10\u8D77\u4F0F",.13,0,.4,.01],["shadowPass","\u6295\u5F71\u6D53\u5EA6",.78,0,1,.01],["drop","\u5750\u4E0B\u9AD8\u5EA6\u5DEE",1.7,.5,3,.05],["spreadHands","\u53CC\u624B\u95F4\u8DDD",3.95,2.8,6,.05],["seat","\u5EA7\u4F4D\u6A2A\u79FB",0,-2,2,.05],["distanceBack","\u5EA7\u4F4D\u540E\u64A4",.46,.15,2,.05],["bodyScale","\u4EBA\u7269\u5927\u5C0F",1,.7,1.35,.01,"\xD7"],["hood","\u515C\u5E3D\u5BBD\u5EA6",1,.8,1.35,.01,"\xD7"],["nod","\u4F4E\u5934\u5E45\u5EA6",9,0,25,1,"\xB0"],["breath","\u547C\u5438\u5E45\u5EA6",.036,0,.12,.002],["robe","\u9ED1\u888D\u5E95\u8272","#191b2b"],["trim","\u7EE3\u8FB9\u989C\u8272","#c99a56"],["gem","\u80F8\u9488\u989C\u8272","#66e0d0"],["edgeLight","\u8F6E\u5ED3\u5149",1.02,0,2,.02],["haze","\u80CC\u5149\u96FE",.77,0,1.5,.02]],\u5BF9\u624B\u673A\u4F4D:[["portraitPitch","\u4FEF\u89D2",6,2,19,.5,"\xB0"],["portraitAim","\u53D6\u666F\u9AD8\u5EA6",3.08,.3,4,.02],["portraitLens","\u534A\u8EAB\u89C6\u91CE",32,18,46,.5,"\xB0"],["portraitDolly","\u955C\u5934\u8DDD\u79BB",10.1,6,15,.1],["portraitBias","\u6784\u56FE\u504F\u79FB",2.24,0,3.5,.02],["portraitFocus","\u7126\u70B9\u504F\u79FB",0,-4,4,.05],["linger","\u8DDF\u7126\u5EF6\u8FDF",.17,0,.65,.01]]},zs=Object.values(zc).flat(),Hc=new Set(zs.map(s=>s[0])),Vc={...zc,...Object.fromEntries(Object.entries(Ps).map(([s,e])=>[s,e.filter(([t])=>!Hc.has(t))]))},Gc={...Ls,...ks,center:.6,...Object.fromEntries(zs.map(([s,,e])=>[s,e]))};function Hs(s){let e=JSON.parse(s),t=e?.table;if(e?.version!=="RB3D-1"||!t||typeof t!="object"||Array.isArray(t))throw Error("\u8BF7\u5BFC\u5165 RB3D-1 \u65B9\u6848");let n={...t};for(let r of Hc)delete n[r];let i={...bc(vc(n))};for(let[r,o,a,c,l,u]of zs){let h=t[r]===void 0?a:t[r];if(!(c==="text"?typeof h=="string"&&[...h].length<=24&&!/[\x00-\x1f]/.test(h):typeof a=="string"?typeof h=="string"&&/^#[0-9a-f]{6}$/i.test(h):Array.isArray(c)?Number.isInteger(h)&&h>=0&&h<c.length:Number.isFinite(h)&&h>=c&&h<=l&&(u!==1||Number.isInteger(h))))throw Error(o+" \u8D85\u51FA\u8303\u56F4");i[r]=h}return i}function be(s){let e=s.walk+s.sit,t=e+s.settle,n=t+s.move,i=n+s.wait,r=i+s.write,o=r+s.read,a=o+s.withdraw+s.delay,c=a-t,{deploy:l,charge:u,hit:h,total:d}=yn({...s,delay:c});return{seat:e,ready:t,portrait:n,name:i,shown:r,returnAt:o,rise:a,delay:c,deploy:t+l,charge:t+u,hit:t+h,total:t+d}}function Wc(s,e){let t=be(s);return e<s.walk?"\u8D70\u8FD1":e<t.seat?"\u843D\u5EA7":e<=t.ready?"\u6574\u5907":e<t.portrait?"\u62AC\u955C":e<t.name?"\u5BF9\u89C6":e<t.shown?"\u6D6E\u73B0":e<t.returnAt?"\u5BF9\u624B":e<t.rise?"\u56DE\u684C":e<t.deploy?"\u8D77\u8EAB":e<t.charge?"\u5217\u9635":e<t.hit?"\u51B2\u950B":"\u4EA4\u6218"}function Vs(s,e){let t=be(s),n=Math.max(0,e-t.ready),i=st(e/s.walk),r=st((e-s.walk)/s.sit),o=st(n/s.move),a=st((e-t.returnAt)/s.withdraw),c=Y(o)*(1-Y(a)),l=Y((o-s.linger)/(1-s.linger))*(1-Y((a-s.linger*.65)/(1-s.linger*.65))),u=Y((e-t.name)/s.write)*(1-Y(a*1.95)),h={...s,delay:t.delay,center:s.center-s.peek,angle:ye(s.portraitPitch,s.angle,Y(a)),aim:ye(s.portraitAim,s.aim,Y(a)),dolly:ye(s.portraitDolly,s.dolly,Y(a)),fov:ye(s.fov,s.portraitLens,c),focus:ye(s.focus,s.tableD*.5+s.distanceBack-1.02+s.portraitFocus,l)};return{a:t,t:e,local:n,step:i,sit:r,view:h,text:u,portrait:c,leaving:a}}var vn=["archer","templar","plumeDuelist","guard","wizard","axeman","twinKnives","soldier","medic","swordsman","lancer","fieldDrummer"],Iu=["armoredOrc","orc","eliteOrc","werewolf","armoredSkeleton"],Pu=[...vn,...Iu],Gs=(s=2048,e=s)=>Object.assign(document.createElement("canvas"),{width:s,height:e});function bn(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}async function Xc(){let s=Gs(),e=s.getContext("2d",{willReadFrequently:!0}),t={},n=await fetch("./art/frames.json").then(o=>o.json()),i=Pu.flatMap(o=>["idle","attack","walk","death"].map(a=>[o,a])),r=0;return await Promise.all(i.map(async([o,a])=>{let c=n[o][a],l=r;if(r+=c,r>800)throw Error("\u68CB\u5B50\u7EB9\u7406\u5DF2\u6EE1");let u=new Image;u.src="./art/"+o+"-"+a+".png",await u.decode();let h=t[o]??={};h[a]=Array.from({length:c},(d,f)=>{let p=(l+f)%25*80,m=Math.floor((l+f)/25)*64;e.drawImage(u,f*80,0,80,64,p,m,80,64);let g=e.getImageData(p,m,80,64),x=g.data;for(let v=3680*4;v<x.length;v+=4)x[v]===83&&x[v+1]===69&&x[v+2]===69&&(x[v+3]=0);if(e.putImageData(g,p,m),f===0&&a==="idle"){let v=80,T=0,b=64,S=0;for(let _=0;_<5120;_++)x[_*4+3]>153&&(v=Math.min(v,_%80),T=Math.max(T,_%80),b=Math.min(b,Math.floor(_/80)),S=Math.max(S,Math.floor(_/80)));h.bounds={mid:(v+T+1)*.5,bottom:S+1,h:S+1-b,w:T+1-v}}return[p+.5,m+.5,p+79.5,m+63.5].map(v=>v/2048)})})),{roster:s,frames:t}}function qc(){let e=Gs(1024),t=e.getContext("2d"),n=t.createImageData(1024,1024),i=n.data,r=bn(17),o=Float32Array.from({length:65536},()=>r()-.5);function a(l,u,h,d){l*=h,u*=d;let f=Math.floor(l),p=Math.floor(u),m=l-f,g=u-p,x=f&h-1,v=f+1&h-1,T=(p&d-1)*256,b=(p+1&d-1)*256;return de(de(o[T+x],o[T+v],m),de(o[b+x],o[b+v],m),g)}let c=Math.PI*2;for(let l=0;l<1024;l++)for(let u=0;u<1024;u++){let h=u/1024,d=l/1024,f=d+.062*a(h,d,4,4)+.007*a(h,d,8,16)+.0015*a(h,d,16,32),p=0;for(let[x,v]of[[.22,.24],[.69,.71],[.88,.36]]){let T=(h-x)**2*48+(d-v)**2*36;T<1&&(f+=(d-v)*Math.max(0,1-Math.sqrt(T))**3,p+=(Math.sin(Math.sqrt(T)*64)*.094-.1)*(1-T)**5)}let m=Math.sin(c*(f*43+a(h,f,4,8)*1.8)),g=.43+p+.33*a(h,f,4,32)+.17*a(h,f,16,256)+.092*a(h,f,64,256)+.032*m-.09*Le(4*m-3)**2+.11*(r()-.5)+.08*a(h,d,128,256);i[(l*1024+u)*4]=255*g}for(let l=0;l<1300;l++){let u=Math.floor(r()*1024),h=Math.floor(r()*1024),d=r()**3*90+2,f=(r()-.5)*.21;for(let p=0;p<d;p++){let m=((h+Math.round(p*f))%1024*1024+(u+p)%1024)*4;i[m]*=.45+r()*.48,i[(m+4*1024)%i.length]+=18*r()}}for(let l=0;l<i.length;l+=4)i[l+1]=128+(i[(l+4)%i.length]-i[l])*2,i[l+2]=128+(i[(l+1024*4)%i.length]-i[l])*2,i[l+3]=255;return t.putImageData(n,0,0),e}var Ke=s=>[(s%8*256+4)/2048,(Math.floor(s/8)*336+4)/2048,(s%8*256+244)/2048,(Math.floor(s/8)*336+324)/2048],wr=s=>kc(s).price;function Ws(s){let e=(a,c,l,u,h)=>{s.fillStyle=h,s.fillRect(a,c,l,u)};function t(a,c,l,u,h,d=228){s.fillStyle=h,s.font="900 "+u+'px "Noto Serif CJK SC","Songti SC",serif',s.fillText(a,c,l,d)}function n(a,c,l=4,u=!1){s.strokeStyle=s.fillStyle=c,s.lineWidth=l;let h=new Path2D(a);u?s.fill(h):s.stroke(h)}function i(a,c,l,u){s.fillStyle=u,s.beginPath(),s.arc(a,c,l,0,Math.PI*2),s.fill()}function r(a){s.strokeStyle=a,s.lineWidth=4,s.strokeRect(9,9,222,302);for(let c=0;c<4;c++)s.save(),s.translate(c%2?240:0,c>1?320:0),s.scale(c%2?-1:1,c>1?-1:1),n("M6 6H38L27 16H16V27L6 38Z M28 18L36 26L28 34L20 26Z",a,2,!0),s.restore()}function o(a,c,l,u){s.save(),s.translate(a,c),s.scale(l/48,l/48),n("M0 -44L10 -11L37 0L10 10L0 44L-10 10L-37 0L-10 -11Z",u,5);for(let h=0;h<4;h++)s.rotate(Math.PI/2),n("M19 8L32 31L9 19",u,5);i(0,0,5,u),s.restore()}return{box:e,text:t,path:n,disk:i,edge:r,crest:o}}function Yc(s,e,t,n){let i=s.getContext("2d");i.textAlign="center",i.textBaseline="middle";function r(p,m){i.save(),i.translate(p%8*256+4,Math.floor(p/8)*336+4),i.beginPath(),i.rect(0,0,240,320),i.clip(),m(),i.restore()}let{box:o,text:a,path:c,disk:l,edge:u,crest:h}=Ws(i),d=e.ink,f="#edb756";i.clearRect(0,672,512,336),r(16,()=>{u("#cd9851"),h(120,158,71,"#c18b43");for(let p of[41,276])o(49,p,142,3,f),l(120,p,8,f)}),r(17,()=>{o(0,0,240,320,"#3e2521"),u(f),h(120,161,86,f),c("M120 28L219 161L120 294L21 161Z",f),i.strokeStyle=f,i.lineWidth=2,i.strokeRect(16,16,208,288)}),r(28,()=>{o(0,0,240,320,"#41251a"),i.scale(1,3),i.strokeStyle=f,i.lineWidth=3,i.strokeRect(5,5,230,96);for(let p of[17,223])l(p,54,6,f),l(p,54,3,d);a(n?.labels?.[4]??t+" \u91D1",120,56,n?56:60,"#ffe4a2",187)}),r(30,()=>{l(120,160,118,"#b07228"),l(120,160,106,"#ffd971"),l(120,160,94,"#dd9831"),h(120,160,85,"#975220")}),s.dirty=!0}var Zc=()=>Gs();function Lu(s,e,t){let n=[...s.replace(/\s/g,"")],i=[],r=a=>a.charCodeAt(0)<128?.64:1,o=a=>a.reduce((c,l)=>c+r(l),0);for(;n.length&&i.length<e;){if(i.length===e-1){i.push(n.join(""));break}let a=Math.max(t,o(n)/(e-i.length)),c=1;for(;c<n.length&&o(n.slice(0,c+1))<=a+.3;)c++;if(/^[，。！？、）%]/.test(n[c]||"")&&c++,c<n.length&&/[\d+/%]/.test(n[c])){let l=c;for(;l>0&&/[\d+/%]/.test(n[l-1]);)l--;l>0&&c-l<5&&(c=l)}i.push(n.splice(0,c).join(""))}return i}var Xs=(s,e)=>{let t=document.createElement("canvas");return t.width=s,t.height=e,t};function Du(s,e,t){let n=Xs(80,64),i=n.getContext("2d"),[r,o]=s.frames[e].idle[0];if(i.drawImage(s.roster,Math.floor(r*s.roster.width),Math.floor(o*s.roster.height),80,64,0,0,80,64),t===1)return n;let a=i.getImageData(0,0,80,64),c=a.data;for(let l=0;l<c.length;l+=4){let u=(c[l]*.28+c[l+1]*.57+c[l+2]*.15)*(1-t);c[l]=c[l]*t+.99*u,c[l+1]=c[l+1]*t+.71*u,c[l+2]=c[l+2]*t+.4*u}return i.putImageData(a,0,0),n}function Nu(){let s=Xs(240,320),e=s.getContext("2d"),t=bn(41);for(let n=0;n<4900;n++){let i=t()*240,r=t()*320,o=t()*3+1,a=t()*3;e.fillStyle=t()<.62?"#3c1b0b47":"#ffecd354",e.fillRect(i,r,o,a)}return s}function Uu(s,e,t,n,i,r=1){let o=Xs(240*r,320*r),a=o.getContext("2d"),c=s.ink,l=s.frameGold;a.scale(r,r),a.textAlign="center",a.textBaseline="middle";let{box:u,text:h,path:d,disk:f,edge:p,crest:m}=Ws(a),g=309-s.descH,x=g-22,v=51,T=x-22,b=(v+T)/2;u(0,0,240,320,e.tint??s.paper);let S=a.createRadialGradient(113,133,32,113,133,201);S.addColorStop(0,"#fff1bc2b"),S.addColorStop(1,"#61200467"),u(0,0,240,320,S),a.globalAlpha=s.fiber,a.drawImage(n,0,0),a.globalAlpha=1,p(c),u(10,v-3,220,3,c),u(10,T,220,3,c);let _=e.count?"\xD7"+e.count:e.price;if(h(e.name,_==null?120:100,31,28,c,_==null?165:137),_!=null&&(f(201,31,22,c),f(201,31,18,"#edb756"),f(201,31,14,"#d78d37"),h(_,201,32,27,c,34)),a.globalAlpha=.17,m(120,b,(T-v)*.5,c),a.globalAlpha=1,e.kind){let N=t.frames[e.kind].bounds,R=Math.min(157/N.w,(T-v-10)/N.h)*s.icon;a.save(),a.beginPath(),a.rect(12,v,216,T-v),a.clip(),a.imageSmoothingEnabled=!1,a.drawImage(i,120-N.mid*R,T-5-N.bottom*R,80*R,64*R),a.restore(),a.save(),a.translate(4,x-271),d("M25 286L43 260L55 255L52 267L30 291Z M25 271L42 285L38 289L21 275Z",c,0,!0),d("M148 287Q123 270 131 258Q137 250 148 261Q159 249 166 259Q173 269 148 287Z","#831e20",0,!0),a.restore(),h(e.attack,87,x+2,35,e.aura?"#155548":c,58),h(e.hp,199,x+2,34,"#831e20",54),e.charge!=null&&(u(15,T-38,47,34,e.full?"#854226":"#443045"),a.save(),a.translate(19,T-33),d("M0 0H17V4H15V7L10 12L15 17V20H17V24H0V20H2V17L7 12L2 7V4H0Z","#ffdb80",1,!0),a.restore(),h(e.charge,48,T-20,25,"#ffdb80",23)),e.aura&&h("+"+e.aura,193,v+17,22,"#13463a",65),e.badge&&a.drawImage(e.badge,173,T-57,54,54)}else{let N=Math.min(130,T-v-8);e.icon&&a.drawImage(e.icon,120-N*.5,b-N*.5,N,N),h(e.caption,120,x+1,26,c,195)}for(let N=0;N<e.grade;N++)f(25,v+13+N*13,4.5,c);let y=(240-s.descW)/2;u(y-1,g-1,s.descW+2,s.descH+2,l),u(y,g,s.descW,s.descH,s.descBg);let E=Math.min(s.descSize,(s.descH-5)/s.descRows-.6),A=Lu(e.description||"\u65E0\u7279\u6B8A\u6548\u679C",s.descRows,(s.descW-14)/E),C=Math.min((s.descH-5)/A.length,E*1.24);return A.forEach((N,R)=>h(N,120,g+s.descH/2+(R-(A.length-1)/2)*C,E,s.descColor,s.descW-13)),e.frozen&&(a.strokeStyle="#92edff",a.lineWidth=9,a.strokeRect(5,5,230,310),u(169,v+4,53,28,"#18455c"),h("\u51BB\u7ED3",195,v+18,19,"#ddfffd",46)),o.title=e.name+" \xB7 "+e.description,o}function Kc(s,e,t,n){let i=s.getContext("2d"),r=Nu(),o=new Map,a=new Map,c,l,u,h,d,f;function p(m,g){let x=[m.paper,m.ink,m.fiber,m.saturation,m.frameGold,m.icon,m.descH,m.descW,m.descSize,m.descRows,m.descColor,m.descBg,m.healthDemo,m.sample,g.locked,g.live?"":g.slots.join(),g.live?"":g.handCards.join()].join("/");if(c!==x)o.clear(),a.clear(),c=x;else if(u===g.slots&&h===g.handCards&&d===g.live?.exits&&f===g)return l;u=g.slots,h=g.handCards,f=g,d=g.live?.exits,l=new Map;function v(b,S,_){if(!S)return;let y=JSON.stringify(S,(A,C)=>C?.src??C),E=a.get(_);if(!E||y!==E.key){let A=S.kind;A&&!o.has(A)&&o.set(A,Du(e,A,m.saturation));let C=N=>Uu(m,S,e,r,o.get(A),N);i.drawImage(C(1),_%8*256+4,(_>>3)*336+4),E={uv:Ke(_),key:y,print:C,disabled:S.disabled},a.set(_,E),s.dirty=!0}l.set(b,E)}if(g.live){u.forEach((b,S)=>v("s"+S,b,S)),h.forEach((b,S)=>v("h"+S,b,b.tile));for(let[b,S]of d??[])v(b,S.card,S.page)}else{let S=function(_,y=!1,E=!1){if(!_)return;let A=Jt[_],C=vt(A.hp);return{kind:_,name:A.name,grade:Fc(_),attack:Ni(A.atk),hp:Ni(E?Er(m,C):C),description:Uc(_),price:y?n(_):void 0,frozen:y&&g.locked}};var T=S;let b=u.findIndex(Boolean);u.forEach((_,y)=>v("s"+y,S(_,!1,y===b),y)),h.forEach((_,y)=>v("h"+y,S(_,!0),18+y)),v("sample",S(t[m.sample],!0),29)}return l}return{build:p}}var $c=["\u6447\u76D8","\u5237\u65B0\u724C\u5806","\u51BB\u7ED3","\u5F00\u6218"];function Jc(s,e,t){let n=s.getContext("2d");["M5 6H19V20H5ZM8 9H10V11H8ZM14 9H16V11H14ZM8 15H10V17H8ZM14 15H16V17H14ZM11 12H13V14H11Z","M3 6H5V20H15V22H3ZM6 4H8V17H18V19H6ZM9 2H21V16H9ZM11 4V14H19V4ZM15 5L18 9L15 13L12 9Z","M11 1H13V5L16 2L17 4L13 8V11H16L20 7L22 9L19 11H23V13H19L22 15L20 17L16 13H13V16L17 20L15 22L13 19V23H11V19L9 22L7 20L11 16V13H8L4 17L2 15L5 13H1V11H5L2 9L4 7L8 11H11V8L7 4L9 2L11 5Z","M2 2L7 3L18 15L20 13L22 15L19 18L22 21L20 23L17 20L14 23L12 21L15 18L3 7ZM22 2L21 7L15 13L12 10L17 3ZM3 14L5 16L9 12L12 15L8 19L10 21L8 23L5 20L3 23L1 21L3 18L1 16Z"].forEach((r,o)=>{n.save(),n.translate(o*256+4,3*336+4),n.scale(10,320/24),n.fillStyle=["#725326","#165050",e?"#2198c6":"#244670","#922a24"][o],n.fillRect(0,0,24,24),n.strokeStyle="#e8bd6a",n.lineWidth=.65,n.strokeRect(.6,.6,22.8,22.8),n.translate(2,2),n.scale(.83,.83),n.fillStyle=o===2?"#c1f7ff":"#ffe6a6",n.fill(new Path2D(r),"evenodd"),o===0&&(n.fillRect(5,3,13,1.4),n.fillRect(17,2,2,4),n.fillRect(6,21,12,1.4)),n.restore();let a=t?.labels?.[o];if(!a)return;let c=["\u8DF3\u8FC7","\u91CD\u5F00","\u53D6\u6D88","\u5339\u914D\u4E2D","\u89E3\u51BB"].includes(a),l=a.match(/\d+$/)?.[0];!c&&!l||(n.save(),n.translate(o*256+4,1012),n.scale(1,4/3),n.fillStyle="#24191c",n.fillRect(c?10:147,c?82:147,c?220:86,c?80:86),n.font="900 "+(c?52:68)+"px sans-serif",n.fillStyle="#ffda67",n.textAlign="center",n.textBaseline="middle",n.fillText(c?a:l,c?120:190,c?122:190,200),n.restore())})}var jt=[1,1,1];var Mn=[0,1,0];var Z=lt(0,90),Ar=[0,0,1,1];function pe([s,e,t],n){let i=Math.cos(n),r=Math.sin(n);return[F(re(s,i),e,r),F(re(e,i),s,-r),t]}function Qt([s,e,t],n){let i=Math.cos(n),r=Math.sin(n);return[s,F(re(e,i),t,-r),F(re(t,i),e,r)]}function jc(){let s=new Float32Array(851968),e=0,t=[],n=[],i=[];function r(d,f,p,m,g,x,v){if(e+13>s.length){let T=new Float32Array(s.length*2);T.set(s),s=T}s[e++]=d[0],s[e++]=d[1],s[e++]=d[2],s[e++]=f[0],s[e++]=f[1],s[e++]=f[2],s[e++]=p,s[e++]=m,s[e++]=g[0],s[e++]=g[1],s[e++]=g[2],s[e++]=x,s[e++]=v}function o(d,f,p,m,g,x,v,T,b){let[S,_,y,E]=T;r(d,g,S,_,x,v,b),r(f,g,y,_,x,v,b),r(p,g,y,E,x,v,b),r(d,g,S,_,x,v,b),r(p,g,y,E,x,v,b),r(m,g,S,E,x,v,b)}function a(d,f,p,m,g=jt,x=0,v=Ar,T=1){let b=m[0],S=m[1],_=F(F(d,b,-f/2),S,p/2),y=F(_,b,f),E=F(_,S,-p);o(_,y,F(y,S,-p),E,m[2],g,x,v,T)}function c(d,f,p,m,g,x,v=0){for(let T=0;T<3;T++){let b=g[T],S=g[(T+1)%3],_=g[(T+2)%3],[y,E,A]=[[f,p,m],[p,m,f],[m,f,p]][T];a(F(d,_,A*.5),y,E,[b,S,_],x,v),a(F(d,_,-A*.5),y,E,[b,S,re(_,-1)],x,v)}}function l([d,f,p],m,g,x=2,v=24){for(let T=1;T<m.length;T++){let[b,S]=m[T-1],[_,y]=m[T],E=Math.hypot(y-S,b-_);if(E)for(let A=0;A<v;A++){let C=A*2*Math.PI/v,N=(A+1)*2*Math.PI/v,R=(C+N)/2,U=(P,z,G)=>[d+z*Math.cos(P),f+G,p+z*Math.sin(P)],O=u(R,(y-S)/E,(b-_)/E);o(U(C,b,S),U(N,b,S),U(N,_,y),U(C,_,y),O,g,x,Ar,1)}}}function u(d,f,p){return[Math.cos(d)*f,p,Math.sin(d)*f]}function h(d,f,p,m){let[g,x,v]=p.basis,T=F(F(re(v,-1),g,d*m/p.f),x,f/p.f),b=1/0,S;for(let[_,y,E,A,[C,N,R]]of i){let U=Fi(F(y,p.eye,-1),R)/Fi(T,R);if(U<=0||U>=b)continue;let O=F(F(p.eye,T,U),y,-1);Math.abs(Fi(O,C))<=E/2&&Math.abs(Fi(O,N))<=A/2&&(S=_,b=U)}return S}return{panel:a,box:c,turn:l,targets:i,pick:h,triangles(d){if(e+d.length>s.length){let f=new Float32Array(Math.max(s.length*2,e+d.length));f.set(s),s=f}s.set(d,e),e+=d.length},reset(){e=t.length=n.length=i.length=0},contact(d,f,p,m=.65,g=Z){t.push([d,f,p,g,[.018,.008,0],7,Ar,m])},glow(d,f,p,m,g,x){n.push([d,f,p,m,g,6,Ar,x])},finish(){let d=e;for(let p of t)a(...p);let f=e;for(let p of n)a(...p);return{data:s,count:e,opaque:d,shaded:f}}}}var en=.75,Jn=-.33;function qs(s){return{w:(s.width+s.padding)*en*ge+.15,h:(s.length+s.padding)*en*ge+.15}}function Ys(s,e){let t=(ge-1)*.5;return[(e%ge-t)*(s.width+s.padding)*en,.015,Jn+(Math.floor(e/ge)-t)*(s.length+s.padding)*en]}function Oi(s){let e=Array($t);return s.forEach((t,n)=>{e[n%ge*ge+ge-1-Math.floor(n/ge)]=t}),e}function Zs(s,[e,t],n=.015){let[i,r,o]=s.basis,a=F(F(re(o,-1),i,e/s.f),r,t/s.f);return a[1]>=-1e-5?null:F(s.eye,a,(n-s.eye[1])/a[1])}function Qc(s,e,t){if(!t)return-1;let{w:n,h:i}=qs(s);if(Math.abs(t[0])>n*.5+.08||Math.abs(t[2]-Jn)>i*.5+.08)return-1;let r=-1,o=1/0;for(let a=0;a<e.length;a++){if(e[a])continue;let c=Ys(s,a),l=(c[0]-t[0])**2+(c[2]-t[2])**2;l<o&&(r=a,o=l)}return r}function el(s,e,t){let n=Zs(e,t,.22+s.thick);return n?(n[2]-=.18,{center:n,axis:Z,size:en}):null}function tl(s,e,t){let n=s.collapsed||s.chosen>=0||s.spinAt>=0||s.slides.size>0,i=Le(s.fold+(n?1:-1)*t*1e3/e.foldMs),r=i!==s.fold;s.fold=i,s.raised.length=s.handCards.length;for(let o=0;o<s.handCards.length;o++){let a=!n&&!s.t&&(s.pressed==="h"+o||s.hover==="h"+o),c=s.raised[o]||0;s.raised[o]=Le(c+(a?1:-1)*t/.12),s.raised[o]!==c&&(r=!0)}return r}var Fu=`#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(location=3) in vec3 tint;
layout(location=4) in vec2 mat;
uniform mat3 basis,sun;
uniform vec3 eye;
uniform vec2 proj;
uniform bool casting;
out vec3 P,N,C,L;
out vec2 tex;
flat out vec2 type;
void main(){
 P=pos;N=normal;C=tint;tex=uv;type=mat;
 L=(pos*sun)/vec3(11.,11.,-22.);
 vec3 q=(pos-eye)*basis;
 gl_Position=casting?vec4(L,1.):vec4(q.xy*proj,-q.z*1.004008-.240481,-q.z);
}`,Ou=s=>`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 P,N,C,L;
in vec2 tex;
flat in vec2 type;
out vec4 outColor;
uniform sampler2D paper,grain,sprites;
uniform sampler2DShadow shade;
uniform bool casting;
uniform vec3 eye,source,key,ambient,candle,flame,burnColor;
uniform vec4 burn;
uniform float fill,battle,metal,rough,frequency,relief,contrast,shadow,rim,chroma;
vec3 torch(vec3 D,vec3 n,vec3 v,float gloss){
 vec3 l=normalize(D);
 float s=pow(max(dot(n,normalize(v+l)),0.),24.);
 return flame*(.1+max(dot(n,l),0.)+s*gloss*2.)/(.72+dot(D,D)*.42);
}
void main(){
 int id=int(type.x+.5);
 vec4 texel=vec4(1.);
 if(id==3||id==5||id==10||id==11||id==12)texel=texture(paper,tex,-.91);
 if(id==11){
  // Atlas pages have a four-pixel inset. Stable grain travels with each card.
  vec2 uv=(mod(tex*2048.,vec2(256.,336.))-4.)/vec2(240.,320.);
  vec2 sz=vec2(burn.x,round(burn.x*4./3.));
  vec2 cell=(floor(uv*sz)+.5)/sz;
  float r=min(1.,length(cell-.5)*1.414214);
  float flow=burn.w<.5?cell.y:burn.w<1.5?1.-cell.y:burn.w<2.5?r:1.-r;
  float grain=fract(sin(dot(cell,vec2(137.73,313.31)))*43758.545);
  float k=mix(flow,grain,burn.y)-type.y*(1.+burn.z)+burn.z;
  if(k<=0.)discard;
  if(k<burn.z){outColor=vec4(burnColor*(1.+1.3*(1.-k/burn.z)),1.);return;}
  id=12;
 }
 if(id==4||id==9)texel=texture(sprites,tex);
 if(texel.a<.45)discard;
 if(casting){if(id==5||id==7)discard;outColor=vec4(1.);return;}
 if(id==6||id==7){
   float r=length(tex*2.-1.);
   float a=id==7?max(0.,1.-r*r):max(0.,1.-r);
   outColor=vec4(C,type.y*a*a);return;
 }
 if(id==8){outColor=vec4(C,1.);return;}
 vec3 n=normalize(N),v=normalize(eye-P),albedo=texel.rgb*C;
 float gloss=id==2?.2+metal*1.5:.065;
 float exponent=32.;
 if(id==1){
  vec2 coord=(P.xz+vec2(P.y*.08,P.y*.44))*vec2(.093,.295)*frequency;
  vec3 w=texture(grain,coord).rgb;
  albedo*=clamp(.72+(w.r-.5)*contrast*1.65,.16,1.26);
  n=normalize(n+vec3(w.g-.5,0.,w.b-.5)*relief);
  gloss=.058+.33*(1.-rough);
  exponent=8.+pow(1.-rough,2.)*156.;
 }
 vec3 l=normalize(source);
 vec3 uv=L*.5+.5;
 uv.z-=.00068+.0014*(1.-abs(dot(n,l)));
 float vis=1.;
 if(max(abs(L.x),abs(L.y))<.995){
   vec2 s=vec2(.00063,.00063);
   vis=.25*(texture(shade,uv+vec3(s,0))+texture(shade,uv+vec3(-s,0))
    +texture(shade,uv+vec3(s.x,-s.y,0))+texture(shade,uv+vec3(-s.x,s.y,0)));
 }
 float d=length(P.xz-source.xz*.15);
 float att=(1.-shadow*(1.-vis))/(1.+d*d*.032);
 float shine=pow(max(0.,dot(normalize(l+v),n)),exponent)*gloss;
 vec3 lights=ambient*(.68+.32*max(n.y,0.))+key*att*max(0.,dot(l,n));
 lights+=torch(candle-P,n,v,gloss)+torch(vec3(5.,2.,-4.6)-P,n,v,gloss)*.78;
 vec3 spec=key*att*shine;
 if(id==2){
  float edge=pow(1.-abs(dot(n,v)),3.);
  lights+=vec3(.55,.43,.32)*metal*(edge+.7*pow(max(0.,n.y),8.));
  spec*=C;
 }
 if(id==4||id==9){
  vec3 mono=vec3(.99,.71,.4)*dot(albedo,vec3(.28,.57,.15));
  albedo=mix(mono,albedo,chroma);
  lights=mix(lights,max(lights,vec3(.99,.86,.78)),id==4?.86:.52);
  if(id==4){
   float a=texture(sprites,tex+vec2(-1.,-1.)/vec2(textureSize(sprites,0))).a;
   spec+=vec3(1.,.72,.27)*(1.-a)*rim;
  }
 }
 if(id==9)lights=max(lights,vec3(.99,.84,.65));
 float pool=.53+.47*(1.-smoothstep(1.2,7.8,length(P.xz)));
 vec3 rgb=(albedo*lights+spec)*(id==4?1.:pool);
 if(id==5)rgb+=albedo*.24;
 // Diffuse paper bounce keeps the printed sprite colours legible even
 // under monochromatic keys. The inspector shows the unlit print.
 if(id==12)rgb=albedo*(vec3(.44,.40,.34)+ambient*.48+key*.71)*fill;
 if(id==9||id==10){
   float lit=id==10?1.:smoothstep(.16,.43,P.y);
   rgb=mix(rgb,albedo*(ambient*.48+key*.71+vec3(.14,.11,.1))*fill,lit);
 }
 if(id==1||id==2||id==3)rgb*=1.-battle*.43*smoothstep(3.,5.,abs(P.x));
 if(id==1)rgb+=albedo*battle*vec3(.41,.31,.19)*max(0.,1.-.071*dot(P.xz,P.xz));
 if(id==4)rgb+=vec3(.78,.58,.22)*type.y;
 ${s?.material??""}
 // Soft shoulder for highlights on pale paper and brass.
 outColor=vec4(min(rgb,vec3(.76))+.24*(1.-exp(-max(rgb-.76,vec3(0.))*4.)),1.);
}`,ku=`#version 300 es
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`,Bu=s=>`#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D frame,z;
uniform float focus,dof,glow,vignette,exposure,bars;
${s?.shader??""}
void main(){
 if(min(uv.y,1.-uv.y)<bars){color=vec4(.007,.006,.009,1.);return;}
 ${s?"vec2 uv=samplePoint(gl_FragCoord.xy);":""}
 float depth=.1202405/(1.002004-texture(z,uv).r);
 float blur=smoothstep(.11,.68,abs(focus-depth)/max(depth,1.))*dof;
 vec2 px=vec2(1./float(textureSize(frame,0).x),1./float(textureSize(frame,0).y));
 vec2 size=px/px.y;
 vec3 source=texture(frame,uv).rgb;
 vec3 c=source,bloom=vec3(0.);
 vec2 rot=vec2(.86,.51);
 for(int i=0;i<12;i++){
  vec2 delta=rot*size*sqrt(float(i)+.5);
  if(blur>.012)c+=texture(frame,uv+delta*blur*.0047).rgb;
  bloom+=max(texture(frame,uv+delta*.006).rgb-.71,vec3(0.));
  rot=mat2(-.737,.676,-.676,-.737)*rot;
 }
 if(blur>.012)c/=13.;
 c=(c+glow*bloom*.18)*exposure;
 vec2 edge=(uv-.5)*vec2(1.6,1.36);
 c*=max(.05,1.-vignette*smoothstep(.08,1.17,dot(edge,edge)));
 c+=vec3(.013,.006,.01);
 ${s?"c=gradeColor(c,gl_FragCoord.xy);":""}
 color=vec4(c,1.);
}`,Ge=s=>[1,3,5].map(e=>parseInt(s.slice(e,e+2),16)/255);function nl(s,e,t,n){let i=s.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!i)throw Error("\u7ACB\u4F53\u684C\u9762\u9700\u8981 WebGL 2\u3002\u8BF7\u5F00\u542F\u6D4F\u89C8\u5668\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u6362\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002");function r(b,S){let _=i.createProgram();for(let[E,A]of[[b,i.VERTEX_SHADER],[S,i.FRAGMENT_SHADER]]){let C=i.createShader(A);if(i.shaderSource(C,E),i.compileShader(C),!i.getShaderParameter(C,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(C));i.attachShader(_,C),i.deleteShader(C)}if(i.linkProgram(_),!i.getProgramParameter(_,i.LINK_STATUS))throw Error(i.getProgramInfoLog(_));let y={};for(let E=0;E<i.getProgramParameter(_,i.ACTIVE_UNIFORMS);E++){let{name:A}=i.getActiveUniform(_,E);y[A]=i.getUniformLocation(_,A)}return{use:()=>i.useProgram(_),u:y}}let o=r(Fu,Ou(e.grade)),a=r(ku,Bu(e.grade)),c=(b,S=!1,_=!1)=>{let y=i.createTexture();i.activeTexture(i.TEXTURE0+b),i.bindTexture(i.TEXTURE_2D,y);for(let E of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(i.TEXTURE_2D,E,S?i.LINEAR:i.NEAREST);for(let E of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(i.TEXTURE_2D,E,_?i.REPEAT:i.CLAMP_TO_EDGE)},l=(b,S,_=!1)=>{i.activeTexture(i.TEXTURE0+b),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,S),_&&(i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR))};c(0,!0),c(1),l(1,t),c(2,!0,!0),l(2,n,!0);let u=(b,S)=>i.texImage2D(i.TEXTURE_2D,0,i.DEPTH_COMPONENT24,b,S,0,i.DEPTH_COMPONENT,i.UNSIGNED_INT,null),h=b=>i.framebufferTexture2D(i.FRAMEBUFFER,b,i.TEXTURE_2D,i.getParameter(i.TEXTURE_BINDING_2D),0),d=i.createFramebuffer(),f=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,d);let p=matchMedia("(pointer: coarse)").matches?768:1024;c(3,!0);let m=i.getParameter(i.TEXTURE_BINDING_2D);u(p,p),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),h(i.DEPTH_ATTACHMENT),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.bindFramebuffer(i.FRAMEBUFFER,f),c(4,!0),h(i.COLOR_ATTACHMENT0),c(5),h(i.DEPTH_ATTACHMENT);let g=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,g);for(let[b,S,_]of[[0,3,0],[1,3,3],[2,2,6],[3,3,8],[4,2,11]])i.enableVertexAttribArray(b),i.vertexAttribPointer(b,S,i.FLOAT,!1,52,_*4);o.use();let x=o.u;for(let[b,S]of["paper","sprites","grain","shade"].entries())i.uniform1i(x[S],b);a.use(),i.uniform1i(a.u.frame,4),i.uniform1i(a.u.z,5);let v=0,T=0;return(b,S,_,y,E,A)=>{(E!==v||A!==T)&&(v=s.width=E,T=s.height=A,i.activeTexture(i.TEXTURE4),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,E,A,0,i.RGBA,i.UNSIGNED_BYTE,null),i.activeTexture(i.TEXTURE5),u(E,A)),e.dirty&&(l(0,e,!0),e.dirty=!1),i.bufferData(i.ARRAY_BUFFER,b.data.subarray(0,b.count),i.DYNAMIC_DRAW),o.use(),i.uniformMatrix3fv(x.basis,!1,S.basis.flat()),i.uniform4f(x.burn,y.burnSize,y.burnNoise,y.burnEdge,y.burnFlow),i.uniform3fv(x.burnColor,Ge(y.burnColor)),i.uniformMatrix3fv(x.sun,!1,_.axes.flat()),i.uniform2f(x.proj,S.f*A/E,S.f);for(let[C,N]of Object.entries({eye:S.eye,..._.colors}))i.uniform3fv(x[C],N);for(let[C,N]of Object.entries({fill:y.fill,battle:_.battle,frequency:y.freq,contrast:y.grain,relief:y.relief,metal:y.metal,rough:y.rough,shadow:y.shadow,rim:y.rim,chroma:y.saturation}))i.uniform1f(x[C],N);i.enable(i.DEPTH_TEST),i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,null),i.bindFramebuffer(i.FRAMEBUFFER,d),i.viewport(0,0,p,p),i.clear(i.DEPTH_BUFFER_BIT),i.uniform1i(x.casting,1),i.drawArrays(i.TRIANGLES,0,b.opaque/13),i.bindFramebuffer(i.FRAMEBUFFER,f),i.bindTexture(i.TEXTURE_2D,m),i.viewport(0,0,E,A),i.clearColor(.026,.017,.027,1),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.uniform1i(x.casting,0),i.drawArrays(i.TRIANGLES,0,b.opaque/13),i.enable(i.BLEND),i.depthMask(!1);for(let[C,N,R]of[[b.opaque,b.shaded,i.ONE_MINUS_SRC_ALPHA],[b.shaded,b.count,i.ONE]])i.blendFunc(i.SRC_ALPHA,R),i.drawArrays(i.TRIANGLES,C/13,(N-C)/13);i.depthMask(!0),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.bindFramebuffer(i.FRAMEBUFFER,null),a.use();for(let C of["dof","glow","vignette","exposure","bars","focus"])i.uniform1f(a.u[C],_[C]??y[C]);e.grade?.apply(i,a.u,E,A),i.drawArrays(i.TRIANGLES,0,3)}}var zu=[[.89,.77,.68],[.94,.57,.44],[.53,.61,.68],[1,1.08,1.22]],ki=[.24,.082,.047],il=[.94,.72,.39],Ks=s=>[-s.candleX,s.candleH,s.candleZ];function rl(s,e,t,n,i,r){let{panel:o,box:a,turn:c,contact:l,glow:u}=s,h=Ge(e.gold),d=bn(736),f=Ge(e.stain).map((R,U)=>R*zu[e.wood][U]),{tableW:p,tableD:m,slab:g,boards:x}=e,v=Math.ceil(m/x),T=m/v;a([0,-g*.61,0],p,m,g*.78,Z,re(f,.28),1);for(let R=0;R<v;R++){let U=(R-(v-1)/2)*T;a([0,-g*.25,U],p,T-.024,g*.5,Z,re(f,.87+d()*.19),1);for(let O of[-1,1])a([0,-.003,U+O*(T/2-.022)],p,.016,.008,Z,re(f,O<0?1.27:.55),1),c([O*(p*.5-.68),0,U],[[.062,0],[.05,.012],[0,.014]],re(h,.55),2,8)}for(let R of[-1,1])a([R*(p/2-.22),.02,0],.29,m,.08,Z,ki,1),a([R*(p/2-.44),.014,0],.033,m,.023,Z,h,2);let{w:b,h:S}=qs(e);for(let R of[-1,1]){for(let U of[0,.082])a([0,.009,Jn+R*(S*.5+U)],b+U*2,.022,.01,Z,h,2),a([R*(b*.5+U),.009,Jn],.022,S+U*2,.01,Z,h,2);for(let U of[-1,1]){let O=[R*b/2,.024,Jn+U*S/2];a(O,.25,.25,.018,pe(Z,Math.PI/4),h,2),a(F(O,[0,.015,0]),.125,.125,.02,pe(Z,Math.PI/4),[.18,.44,.38],2)}}function _([R,U,O],P){l([R,.016,O],2*P,1.84*P,.96);let z=.63*P;c([R,0,O],[[.56,0],[.62,.06],[.59,.13],[.46,.17],[.38,.24],[.24,.28],[.16,.43],[.22,.5],[.44,.55],[.49,.67],[.44,.69],[.4,.6],[0,.6]].map(([k,X])=>[k*P,X*P]),h);for(let k of[.084,.46])c([R,0,O],[[.025*P,k*P],[.31*P,(k+.033)*P],[.025*P,(k+.056)*P]],re(h,.52));let G=Math.max(U-.2*P,z+.12);c([R,0,O],[[.28*P,z],[.25*P,G-.05],[.23*P,G],[0,G-.026]],il,0);for(let k=0;k<6;k++){let X=k*2.4,K=(G-z)*(.18+.56*d());c([R+Math.cos(X)*.232*P,G,O+Math.sin(X)*.232*P],[[0,-K],[.046*P,-K+.03],[.049*P,-.05],[0,-.02]],il,0,7)}let L=[R,G+.19*P,O],I=Math.sin(r*6+O)*.05*P;a([R,G+.05,O],.025,.14,.025,lt(0,0),[.1,.04,.02]),c(L,[[0,-.12*P],[.103*P,-.05*P],[.083*P,.064*P],[0,(.29+I)*P]],[1,.83,.34],8,9);let H=Ge(e.flame);u(F(L,n.basis[2],.11),1.6*P,1.9*P,n.basis,H,.54*e.fire),u(F(L,n.basis[2],.12),.43*P,.61*P,n.basis,[1,1,.8],e.fire)}let y=e.props;_(Ks(e),Math.min(y,e.candleH*.78)),_([5,2,-4.6],.87*y),_([5.76,1.2,-4.12],.63*y);function E(R,U,O){l([R,.01,U],.95*y,.95*y,.8);for(let P=0;P<O;P++){let z=[R+(d()-.5)*.081*y,.071*y*P,U+(d()-.5)*.08*y];c(z,[[.275*y,0],[.293*y,.033*y],[.272*y,.071*y]],h,2,12),P===O-1&&o(F(z,[0,.073*y,0]),.56*y,.56*y,Z,jt,3,Ke(30))}}E(-4.29,.61,Math.min(12,Math.max(1,Math.ceil(t.money/3)))),E(-5.05,.49,4),E(-4,1.24,2),E(-5.22,1.27,1);function A(R,U,O,P){let z=[R,0,U];l([R,.017,U],1.39*O,1.23*O,.8);let G=L=>L.map(([I,H])=>[I*O,H*O]);c(z,G([[.27,.02],[.37,.09],[.4,.48],[.35,.64],[.16,.77],[.16,.98],[0,1.02]]),P,2,8);for(let L of[.105,.54,.91])c(z,G([[L>.8?.18:.4,L],[L>.8?.2:.414,L+.024],[L>.8?.18:.4,L+.068]]),h,2,8);c(z,G([[.14,.98],[.16,1.15],[0,1.15]]),ki,1,8)}A(-6.18,-1.26,.97*y,[.068,.32,.32]),A(-6.78,-.72,.68*y,[.36,.092,.134]),A(6.76,-3.23,1.12*y,[.13,.37,.36]);for(let R=0;R<10;R++){let U=(R<6?1:-1)*(5.87+d()*1.3),O=R<6?1.12+d():-.14+d()*.78,P=(.11+d()*.15)*y;c([U,.02,O],[[P*.53,0],[P,P*.55],[.33*P,P],[0,P]],R%3?[.08,.56,.49]:[.74,.17,.13],2,6)}for(let[R,U,O,P]of[[-6,-3.42,-.3,.05],[-6.15,-3.47,.12,.43],[-6.98,2.83,-.3,.05]]){let z=pe(Z,O);for(let G of[0,.34])a([R,P+G,U],2.04*y,2.71*y,.073,z,ki,1);a([R,P+.16,U],1.96*y,2.57*y,.32,z,[.72,.51,.31]);for(let G of[-.78,.78])a(F([R,P+.388,U],z[0],G*y),.044,2.6*y,.024,z,h,2);for(let G of[-1,1]){let L=F([R,P+.389,U],z[0],.85*y);a(F(L,z[1],G*.85*y),.39*y,.18*y,.032,z,h,2);for(let I=0;I<3;I++)a(F(F([R,P+.18,U],z[1],G*(1.297*y)),[0,1,0],I*.042),1.83*y,.01,.012,z,ki)}o([R,P+.392,U],.92*y,1.24*y,z,h,5,Ke(16))}for(let R=0;R<11;R++){let U=[7.19,R*.059+.04,-.47],O=pe(Z,-.23+d()*.035);a(U,1.51*y,2.05*y,.056,O,[.62,.36,.17]),R===10&&o(F(U,[0,.033,0]),1.51*y,2.05*y,O,jt,3,Ke(17))}let C=le(i/.85);function N(R,U,O,P,z){let G=t.hover==="b"+R||t.pressed==="b"+R,L=R===3&&t.live?.cue,I=e.buttonY*(t.pressed==="b"+R?.37:G?1.19:1),H=[U,.044,O],k=2.11*z,X=.94*z;l([U,.016,O],k*1.56,X*1.78,.85),L&&!i&&a(H,k+.19,X+.19,.079,Z,[.44,.96,.63],8),a(H,k+.13,X+.13,.086,Z,re(h,.78),2),a([U,.085+I*.5,O],k,X,I,Z,P,1),a([U,.092+I,O],k,X,.038,Z,h,2);let K=[U,.115+I,O];o(K,k-.068,X-.063,Z,re(jt,(t.live?t.live.disabled[R]?1.05:G?2.55:2.02:G?1.72:1.35)*(1-C*.65)),3,Ke(24+R)),(R<4||t.live)&&!i&&s.targets.push(["b"+R,K,k,X,Z])}N(4,-4.52,.02+2.31,ki,.87*e.buttons)}function $s(){let s=Array($t).fill(null),e=ge+1;return s[0]="archer",s[ge-1]="wizard",s[e]="templar",s[$t-ge]="guard",s[$t-1]="plumeDuelist",{slots:s,handCards:vn.slice(5,9),money:18,locked:!1,chosen:-1,cycles:0,slides:new Map,target:-1}}function sl(s,e,t,n){let i=nl(s,e,t.roster,n),r=jc(),{panel:o,glow:a}=r,c,l,u="";function h(f,p,m){let g=Ds(f,0,p.orbit);return{target:Qc(f,p.slots,Zs(g,m)),pose:el(f,g,m)}}function d(f,p,m,g,x){let v=p.t,{deploy:T}=yn(f);c=Ds(f,v,p.orbit),l=g/x,p.studio?.camera(c,f,p);let b=p.live,S=[b?.revision,p.money,p.locked,f.ink,f.paper,f.fiber].join("/");(u!==S||e.live!==b)&&(e.live=b,u=S,Yc(e,f,p.money,b));let _=v>0?v:m,y=le(v/f.move),E=le((v-T+.52)/1.45),A=Ge(f.key),C=Ge(f.flame),N=1+f.flicker*(.56*Math.sin(_*6.2)+.35*Math.sin(_*14)),R={battle:y,axes:lt(Math.atan2(f.kx,f.kz)/Ve,Math.atan2(f.ky,Math.hypot(f.kx,f.kz))/Ve),colors:{source:[f.kx,f.ky,f.kz],key:re(A,f.power),ambient:re(Ge(f.sky),f.ambient),candle:Ks(f),flame:re(C,f.fire*N)},bars:le(v/f.curtain)*f.bars/100,dof:f.dof*de(.09,1,y),focus:c.d+f.focus};r.reset(),rl(r,f,p,c,v,_);function U(P,z,G,L,I,H,k=!1,X=0){let K=t.frames[P],j=K.bounds,oe=K[I==="card"?"idle":I],Q=I==="attack"||I==="death"?Math.min(oe.length-1,Math.floor(H*oe.length)):Math.floor(H*10)%oe.length,[Ee,He,ct]=G,fe=k?-1:1,_t=F(F(z,Ee,fe*(40-j.mid)*L),He,(j.bottom-32)*L);o(_t,80*L,64*L,[re(Ee,fe),He,ct],jt,I==="card"?9:4,oe[Q],X)}for(let P=0;P<$t;P++){let z=Ys(f,P),G=p.target===P||b?.lit?.has("s"+P),L=f.width*en,I=f.length*en;o(z,L,I,Z,re(jt,(G?2.65:1.14)*de(1,f.trace,E)),5,Ke(16)),v||r.targets.push(["s"+P,z,L,I,Z])}p.compose({m:r,p:f,cam:c,t:v,art:t,portrait:U,clock:_});let O=bn(63);for(let P=0;P<31;P++){let z=O()*26-13,G=O()*4.8,L=-10-O()*3,I=P%4===0?[.12,.48,.44]:C,H=[z,G,L];a(H,1.9,2.6,c.basis,I,.071*N*f.fire),a(H,.24,.27,c.basis,I,.32*f.fire)}i(r.finish(),c,R,f,g,x),b?.project?.(r.targets,c)}return{render:d,dropInfo:h,pick:(f,p)=>c&&r.pick(f,p,c,l)}}var Ue=s=>[1,3,5].map(e=>parseInt(s.slice(e,e+2),16)/255);var Bi=.75,Hu=-.33;function Vu(s,e){let t=(ge-1)*.5;return[(e%ge-t)*(s.width+s.padding)*Bi,.015,Hu+(Math.floor(e/ge)-t)*(s.length+s.padding)*Bi]}var Gu=s=>s%2?-.011:.009;function Js(s,e){return{center:F(Vu(s,e),[0,1,0],s.thick*Bi*.5+.01),axis:pe(Z,Gu(e)),size:Bi}}function Wu(s,[e,t],n=.015){let[i,r,o]=s.basis,a=F(F(re(o,-1),i,e/s.f),r,t/s.f);return a[1]>=-1e-5?null:F(s.eye,a,(n-s.eye[1])/a[1])}function ol(s,e,t){let n=Wu(e,t,.22+s.thick);return n?(n[2]-=.18,{center:n,axis:Z,size:Bi}):null}function al(s,e,t){let n=1-(1-Le(t))**3,i=(l,u)=>l.map((h,d)=>de(h,u[d],n)),r=l=>re(l,1/Math.hypot(...l)),o=(l,u)=>[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],a=r(i(s.axis[0],e.axis[0])),c=r(o(i(s.axis[2],e.axis[2]),a));return{center:i(s.center,e.center),axis:[a,c,o(a,c)],size:de(s.size,e.size,n)}}function cl(s,e,t,n,i,r,o,a,c=!1){let l=le(r),u=le(o)*(1-l),h=le(a/.56),d=i-(n-1)/2,[f,p,m]=e.basis,g=Math.max(1.5,Math.min(e.d*.81,12.4-s.front)-i*.052-(.32+Math.max(0,n-5)*.052)*u),x=g/e.f,v=s.size*de(1,.82,l)*de(1,s.enlarge/100,u),T=d*Math.min(1,3/Math.max(1,n-1)),b=-s.fan*T*Ve*(1-l)*(1-u),S=Qt(pe(e.basis,b),s.tilt*Ve*(1-l)),_=s.width*s.size*s.spread*de(.82,.55,l),y=Math.min(t,(n>4?1.045:1.14)*e.f*Math.tan(20*Ve)),E=Math.max(0,(2*y*x-s.width*s.size*1.19)/Math.max(1,n-1)),A=d*Math.min(_,E),C=x*(-.46-.036*Math.abs(T)+.25*s.handY)+u*s.lift,N=(g-v*s.thick*.5-.003)/e.f*(-1+.02*s.edge)-s.length*v*.5,R=de(C,N,l)+l*(c?.06*x:0)-h*(x+s.length*v);return{center:F(F(F(e.eye,m,-g),f,A),p,R),axis:S,size:v}}var Sn=$n(0,90),Cr=[0,1,0],hl=[1,1,1],Xu=(s,e,t)=>s.map((n,i)=>ye(n,e[i],t)),js=(s,e)=>s.map(t=>t*e);function ll([s,e,t],n){let i=Math.cos(n),r=Math.sin(n);return[q(ve(s,i),e,r),q(ve(e,i),s,-r),t]}function qu(s,e,t,n,i,r){let o=e.petScale*(1-.17*r),a=[.92,.54,.18],c=Ue(e.petColor),l=[.09,.04,.07],u=Ue(e.petEye),h=[e.petX-3.6*r,.24,e.petZ-1.84*r],d=$n(e.petTurn,0),[f,p,m]=d,g=(E,A,C)=>q(q(q(h,f,o*E),p,o*A),m,o*C),x=(E,A,C,N,R,U,O,P=0)=>s.box(g(E,A,C),N*o,R*o,U*o,d,O,P);s.contact(q(h,Cr,-.21),o*2.7,o*2,.96);for(let E of[-1,1])x(.51*E,-.044,.33,.34,.26,.46,l),x(.51*E,-.082,.51,.27,.15,.2,a,2);let v=.48+.03*Math.sin(t*3)-.09*i;x(0,v-.28,0,1.55,.52,1.04,c,1),x(0,v-.5,0,1.62,.11,1.09,a,2),x(0,v-.04,0,1.64,.1,1.1,a,2),x(0,v+.005,0,1.46,.035,.98,[.055,.008,.032],8),x(0,v+.03,.27,.57,.05,.47,[.64,.073,.16],8);let T=(28+Math.sin(t*2.8)*3+n*e.gape)*rt,b=$n(e.petTurn,T/rt),S=g(0,v,-.53),_=(E,A,C,N,R,U,O,P=0)=>s.box(q(q(q(S,b[0],E*o),b[1],A*o),b[2],C*o),N*o,R*o,U*o,b,O,P);_(0,.22,.55,1.62,.44,1.12,c,1),_(0,.45,.55,1.4,.09,.87,js(c,1.36),1),_(0,.03,.55,1.68,.08,1.18,a,2);for(let E of[-1,1]){x(.56*E,v-.25,.01,.115,.52,1.09,a,2),_(.56*E,.24,.54,.13,.52,1.16,a,2),_(.28*E,.26,1.12,.35,.26,.087,l,8);let A=t%4.7<.09?.02:.16;_(.28*E,.26,1.18,.19,A,.045,u,8),_(.28*E,.26,1.21,.05,A,.036,l,8),_(.28*E,.5,.86,.23,.027,.13,u,8)}for(let E=-3;E<=3;E++){let A=E%2?.13:.22;_(E*.21,-A*.4,1,.138,A,.11,[1,.89,.63],8),_(E*.21,-A*.92,1,.073,A*.42,.09,[1,.87,.62],8),E<3&&x(E*.21+.1,v+.064,.49,.1,.12,.09,[1,.92,.78],8)}let y=g(0,v+.43,.38);return s.glow(y,2*o,1.7*o,Sn,u,n*.41),y}function Yu(s,e,t,n){let i=1-Y(n/.68);if(!(i<=0))for(let r=0;r<4;r++){if(t.studio?.tool(s,e,t,n,r,i))continue;let o="b"+r,a=e.buttons*e["markSize"+r]*i,c=t.hover===o,l=t.pressed===o,u=e.buttonX+e["markX"+r],h=e["markZ"+r],d=e.buttonY*(l?.39:c?1.27:1)*i,f=1.09*a,p=[u,.12+d,h],m=Ue(e.gold);s.contact([u,.015,h],f*1.62,f*1.56,.9),s.box([u,.06,h],f+.11*i,f+.11*i,.095,Sn,m,2),s.box([u,.104+d*.5,h],f,f,d,Sn,[.28,.13,.076],1),r===3&&t.live?.cue&&s.box([u,.07,h],f+.18,f+.18,.08,Sn,[.41,1,.6],8);let x=t.live?.disabled[r]?.84:c?2.5:1.91;s.panel(p,f,f,Sn,js(hl,x),3,Ke(24+r)),n||s.targets.push([o,p,f,f,Sn])}}function Rr(s,e,t,n,i,r,o){if(!t||!n||r>=1||n.size<.005)return;let{axis:a,center:c,size:l}=n,u=a[2],h=e.width*l,d=e.length*l,f=e.thick*l,p=q(c,u,f/2+.003),m=js(hl,o?1.22:t.disabled?.72:1);if(i&&s.targets.push([i,p,h,d,a]),r<=0){s.box(c,h+(o?.046:0),d+(o?.046:0),f,a,o?Ue(e.linkColor):[.51,.32,.13],o?8:0),s.panel(p,h,d,a,m,12,t.uv);return}s.panel(p,h,d,a,m,11,t.uv,r)}function Zu({m:s,cam:e},t,n){let i=Ue(t.dustTint);for(let r=0;r<t.motes*148;r++){let o=(r*.317+n*t.drift*.14)%1,a=.5+.5*Math.sin(r*2.41+n*1.6),c=[r*3.176%15-7.5+.49*Math.sin(o*7+r),o*5,-9+r*7.284%14],l=(.031+.12*a)*t.dustSize;s.glow(c,l,l,e.basis,i,t.dustPower*a),r%6===0&&s.glow(c,l*4,l*4,e.basis,i,t.haloPower*a*.5)}for(let r of[[-t.candleX,t.candleH,t.candleZ],[5,2,-4.6],[5.76,1.2,-4.12]])s.glow(q(r,Cr,.23),2.45*t.halo,2.45*t.halo,e.basis,Ue(t.flame),t.haloPower*(.9+.1*Math.cos(n*4)))}function ul(s,e,t,n,i){let r=Kc(s,e,t,n),o=[],a=i.querySelector("#inspect"),c,l;function u(h,d,f){let p=f.get(h.inspect);if(a.hidden=!p,!p){l=null;return}let m=i.getBoundingClientRect(),g=!h.live&&h.inspect!=="sample"&&m.height<362&&!document.querySelector("#player.big"),x=g?document.body:i;a.parentNode!==x&&x.append(a);let v=g?innerWidth:m.width,T=g?innerHeight:m.height,b=Math.min(Math.sqrt(v*T*d.magnify*.0075),T*.71,v*.78),S=h.inspect!=="sample"&&h.inspectX<m.width*.5,_=h.inspect==="sample"||v<510?(v-b)*.5:S?v-b-12:10;if(a.style.cssText="width:"+b+"px;left:"+_+"px;position:"+(g?"fixed":"absolute")+";z-index:31",p!==l){l=p;let y=p.print(3);a.replaceChildren(y),a.setAttribute("aria-label",y.title)}}return{handPose:h=>o[h],draw(h,d,f,p,m,g){let{m:x,cam:v,t:T}=h,b=r.build(d,f);s.dirty&&Jc(s,f.locked,f.live);let S=[d.shade,d.shadeStop,d.shadeTint].join();c!==S&&(i.style.setProperty("--corner","radial-gradient(ellipse at center,transparent "+d.shadeStop+"%,"+d.shadeTint+" 110%)"),i.style.setProperty("--density",d.shade),c=S),u(f,d,b),Zu(h,d,T||m),Yu(x,d,f,T);let _=f.fx,y=_?.elapsed||0,E=_?.type==="roll",A=f.slots.flatMap((L,I)=>L?[I]:[]),C=_?.timing??Ui(d,A.length),N=E?Y(y/C.open)*(1-Y((y-C.landed+.09)/.27)):0,R=E?Math.max(0,Math.sin((y-C.swallowed)*22))*N:0,U=Y(T/.97),O=f.studio?.pet(x,d,m,N,R,U)??qu(x,d,m,N,R,U),P=_?.chosen??pc(f.slots,d),z=E?y-C.landed:_?.type==="link"?y:-1,G=Y((T-d.move*.6)/d.burnTime);for(let L of A){let I=Js(d,L),H=G;_?.type==="burn"&&L===P.anchor&&(H=Y(y/d.burnTime));let k=f.slides.get(L);if(k){let Q=(m-k.start)*1e3/d.slide;Q<1?I=al(k.pose,I,Q):f.slides.delete(L)}if(E&&y<C.landed){if(f.live&&!f.slots[L].id){Rr(x,d,b.get("s"+L),I,null,0,!1);continue}let Q=f.live?L:xc(L),Ee=_.rank?.get(L)??A.indexOf(L),He=C.out+Ee*d.beat,ct=y<C.out,fe=ct?Y((y-C.open)/d.inhale):1-Y((y-He)/d.deal);if(fe>=1)continue;ct||(I=Js(d,Q)),I.center=q(Xu(I.center,O,fe),Cr,Math.sin(fe*Math.PI)*d.arch),I.axis=ll(I.axis,(ct?-1:1)*fe*.43),I.size*=1-fe*.97}let X=L===P.anchor,K=P.related.includes(L),j=z>=0&&(X||K);if(_?.leaving?.has(L)&&(H=Y(y/d.burnTime)),j){let Q=gc(d,z,X);I.center=q(I.center,Q.offset),I.axis=ll(I.axis,Q.angle),Q.light>.01&&x.glow(q(I.center,Cr,-.035),2.3,2.7,Sn,Ue(d.linkColor),Q.light*.96)}let oe="s"+L;H<1&&x.contact([I.center[0],.024,I.center[2]],I.size*2.31,I.size*2.88,.83*(1-H)),Rr(x,d,b.get(oe),I,T||_?null:oe,H,j||f.hover===oe||f.live?.lit.has(oe))}for(let[L,I]of f.live?.exits??[]){let H=st((m-I.start)/d.burnTime);if(H>=1){f.live.exits.delete(L);continue}let k={...I.pose,center:q(I.pose.center,I.pose.axis[2],.04)};Rr(x,d,b.get(L),k,null,Y(H),!1)}o.length=0,!f.watch&&!f.closeUp&&T<d.burnTime&&f.handCards.forEach((L,I)=>{let H="h"+I,k=f.drag&&f.chosen===I?ol(d,v,f.drag):cl(d,v,g,f.handCards.length,I,f.fold,f.raised[I]||0,0,f.chosen===I);o[I]=k;let X=f.studio?.hand(h,d,f,k,I)??(_?.type==="refresh"?Y(y/d.burnTime):Y(T/d.burnTime));Rr(x,d,b.get(H),k,T||_?null:H,X,f.hover===H||I===f.chosen)})}}}var Tn=[0,1,0],jn=[0,0,1],zi=[1,0,0],eo=2*Math.PI,tn=(s,e,t)=>s.map((n,i)=>ye(n,e[i],t)),En=([s,e,t],[n,i,r])=>[e*r-t*i,t*n-s*r,s*i-e*n],Pt=s=>ve(s,1/(Math.hypot(...s)||1)),Qs=(s,e)=>Pt(q(e,s,-1)),to=[.008,.006,.014];function Ku(s,e,t){let n=Ue(t.robe),i=Ue(t.trim),r=Ue(t.gem),o=Ue(t.flame),a=Ue(t.key),c=Pt([-.78,.33,.38]),l=Pt([.7,.48,-.56]);function u(m,g,x,v=n,T=8){let b=[m,g,x],S=q(g,m,-1),_=q(x,m,-1),y=Pt(En(S,_)),E=Qs(m,e.eye);bt(y,E)<0&&(y=ve(y,-1));let A=v;if(T===8&&v!==to){let C=.45+.74*Math.max(0,bt(y,c)),N=(.8*Math.max(0,bt(y,l))**3+.14*(1-Math.abs(bt(E,y)))**3)*t.edgeLight,R=Math.max(0,-y[0]*.62-y[1]*.3+y[2]*.08)*Math.min(1,t.fire)*.081;A=v.map((U,O)=>U*C+(a[O]*N+o[O]*R)*Math.min(1,U*7))}for(let C=0;C<3;C++){let N=b[C],R=q(b[(C+1)%3],N,-1),U=q(b[(C+2)%3],N,-1);s.panel(q(q(N,R,.25),U,.25),.5,.5,[R,U,y],A,T)}}function h(m,g,x=n,v=8){for(let T=0;T<m.length;T++){let b=(T+1)%m.length;u(m[T],g[T],m[b],x,v),u(g[T],g[b],m[b],x,v)}}function d(m,g,x,v=i,T=2){let b=Qs(m,g),S=Pt(En(b,Math.abs(b[1])<.94?Tn:zi));s.box(tn(m,g,.5),x,Math.hypot(...q(g,m,-1))+x*.25,x,[S,b,En(S,b)],v,T)}function f(m,g,x=i,v=2){m.forEach((T,b)=>d(T,m[(b+1)%m.length],g,x,v))}function p(m,g,x,v,T=8,b=12){let S=Qs(m,g),_=Pt(En(S,Math.abs(S[2])<.91?jn:Tn)),y=En(S,_),E;for(let[A,C,N=0,R=1]of x){let U=tn(m,g,A),O=Array.from({length:b},(P,z)=>{let G=eo*z/b,L=C*(z%2?1:1-N);return q(q(U,_,Math.cos(G)*L),y,Math.sin(G)*L)});E&&h(E,O,ve(v,R),T),E=O}}return{triangle:u,hem:f,band:h,tube:p,cord:d,gold:i,robe:n,gem:r}}function no(s,e){let{step:t,sit:n,t:i}=e,r=s.entrySide?1:-1,o=Y(t),a=Y(n),c=t*s.steps*Math.PI,l=Math.sin(c)**2*s.bob,u=Math.sin(n*Math.PI),h=r*s.stride*(1-o)+.095*Math.sin(c),d=Math.sin(i*1.91)*s.breath,f=Math.sin((n-.69)*Math.PI*3)*Math.sin(n*Math.PI)*.095;return{x:s.seat+h,z:-s.tableD/2-s.distanceBack-3.45*(1-o)+u*.53,y:s.drop*(1-a)+l+d-f,lean:u,beat:c,walk:o,sitDown:a,sway:d,tilt:rt*(s.nod+u*14-4*Y((i-e.a.ready)/s.move)+d*13)}}function dl({m:s,cam:e},t,n,i){let{x:r,y:o,z:a,lean:c,beat:l,walk:u,sitDown:h,sway:d,tilt:f}=no(t,n),{triangle:p,hem:m,band:g,tube:x,cord:v,gold:T,robe:b,gem:S}=Ku(s,e,t),_=t.bodyScale,y=[r,o,a],E=(t.entrySide?-1:1)*.56*(1-u)+.079*Math.sin(l)*(1-h),A=i?.start(t,n,y,E,f)||0,C=Math.sin(E),N=Math.cos(E),R=(W,se,ce)=>q(y,[W*N+ce*C,se,ce*N-W*C+Math.max(0,se)*(.12*c+.041)],_),U=n.t,O=ve(b,.41),P=ve(b,1.7),z=ve(T,.75),G=R(0,3.35,-1.48);s.glow(G,12*_,9*_,e.basis,Ue(t.key),t.haze*.51),s.glow(R(-1.65,2.3,-1.25),7*_,7*_,e.basis,Ue(t.flame),t.haze*.31);let L=Y(n.step*2.1)*(.92-.72*h)*t.shadowPass,I=.16*Math.sin(l),H=-4.47+u*1.83-.25*Math.cos(2*l)-h*1.74,k=t.thick*.75+.044;s.contact([r,k,H-1.21],8.86*_,6.8,L),s.contact([r+I,k,H+.62],4*_,4.5,L*.79);for(let W of[-1,1]){let se=Math.sin(l)*W*(1-h),ce=R(W*1.52,2.06,.17),De=[t.seat+W*t.spreadHands*.67,.52*_,-t.tableD/2+1.23],me=tn(R(W*2.02,.27,.43+se*.51),De,Y((n.step-.51)/.49)*.63+.37*h),Te=Y((n.step-.49)/.51)*.35+.65*Y((n.sit-(W>0?.085:0))/.82),Kt=[t.seat+W*t.spreadHands*.5,.24*_,-3.94-1.02*_-W*.06],Ne=tn(R(W*1.89,-1.2,.42+se*.9),Kt,Te);Ne[1]+=1.04*Math.sin(Te*Math.PI);let Qe=W===-1&&(t.gesture===1||t.gesture===2)?A:0,Kn=t.gesture===1?R(-.69,1.77,1.95):R(-2.59,2.45,2.23),Rs=t.gesture===1?[.94,.27,.02]:[-.26,.95,.13];for(let we=0;we<3;we++)Ne[we]=ye(Ne[we],Kn[we],Qe),me[we]=ye(me[we],R(-2.37,.83,1.74)[we],Qe);let yt=Pt(tn([-.23*W,-(1-Te),.21+.79*Te],Rs,Qe));if(i?.arm(W,ce,me,Ne,yt),i?.external)continue;let Xh=[[0,.42*_],[.25,.64*_,.13],[.61,.59*_,.14],[.9,.65*_,.17],[1.08,.51*_,.11]];x(ce,me,Xh,b,8,16),x(me,Ne,[[-.13,.32*_],[.02,.63*_,.14],[.41,.52*_,.18],[.8,.45*_,.11],[1,.411*_,.08],[1.02,.25*_]],b,8,16);for(let we of[.8,.94])x(me,Ne,[[we,.452*_],[we+.023,.45*_]],z,2);let qh=[Ne[0],.022,Ne[2]+.12];s.contact(qh,2.05*_,3.15*_,Te*.93*(1-Math.min(1,Qe)));let Mr=q(Ne,yt,.34*_),Sr=Pt(En(Tn,yt)),Cs=Pt(En(yt,Sr));s.box(Mr,.58*_,.288*_,.67*_,[Sr,Cs,yt],ve(b,1.46),8);for(let we=0;we<4;we++){let Tr=q(q(Mr,Sr,(we-1.5)*.147*_),yt,.24*_),Di=q(q(Tr,yt,(.27-Math.abs(we-1.5)*.036)*_),Cs,-.052*_),Yh=q(q(Di,yt,(.25-.041*Math.abs(we-1.4))*_),Cs,-.117*_);v(Tr,Di,.132*_,P,8),v(Di,Yh,.125*_,P,8),we===1&&v(tn(Tr,Di,.36),tn(Tr,Di,.59),.148*_,T,8)}let Is=q(q(Mr,Sr,-W*.39*_),yt,.15*_);v(Mr,Is,.181*_,P,0),v(Is,q(Is,yt,.28*_),.155*_,P,0)}let X=q(e.basis[2],e.basis[1],e.f),K=[r-Math.sign(X[0])*3*_,0,a+3.1*_];if(!i?.external&&!n.watch&&!n.local&&X[2]<0&&X[1]>0&&bt(q(K,e.eye,-1),X)>0)return;let j=-t.tableD/2-t.distanceBack-.97*_;for(let W of[-1,1]){let se=[t.seat+W*1.53*_,-1.9,j];s.box(se,.22,4.5*_,.26,[zi,Tn,jn],[.14,.066,.046],1),s.turn([se[0],.34*_,j],[[.135,0],[.15,.11],[.07,.19],[.15,.34],[0,.56]],T,2,8)}if(s.box([t.seat,-1.64,j],3*_,3.78*_,.22,[zi,Tn,jn],[.14,.06,.04],1),i){i.draw(s),i.external||s.glow(R(0,2.13,1.47),.78,.78,e.basis,S,.17+.15*A);return}function oe(W,se,ce,De,me=.11){return Array.from({length:32},(Te,Kt)=>{let Ne=eo*Kt/32,Qe=Math.cos(Ne),Kn=1-me*(Kt%2);return R(Math.sin(Ne)*W*Kn,se-De*Math.max(0,Qe)**5,ce*Kn*Qe+.16)})}let Q;for(let[W,se,ce,De]of[[1.7,-3,1.03,.05],[1.49,-.18,.92,.2],[1.42,1.11,.88,.28],[1.9,2.21,.96,.66],[1.56,2.56,.82,.6],[.82,2.9,.6,.23]]){let me=oe(W,se,ce,De,.14);Q&&g(Q,me,b),Q=me}for(let[W,se]of[[0,1],[1,.865],[2,.735]]){let ce=oe(2.48*se,1.72+W*.34,1.24-W*.049,.75-W*.126,.058);g(ce,oe(2.1*se,2.42+W*.18,1.12,.47),ve(b,.76+.14*W)),g(oe(2.1*se,2.42+W*.18,1.12,.47),oe(.81,2.96,.74,.25),ve(b,1.19)),m(ce,W===1?.017*_:.032*_,W===1?P:z,8)}let Ee=(W,se,ce)=>R(W*t.hood,3.77+se*Math.cos(f)-ce*Math.sin(f),.32+se*Math.sin(f)+ce*Math.cos(f));function He(W,se,ce,De,me=0){return Array.from({length:32},(Te,Kt)=>{let Ne=eo*Kt/32,Qe=Math.cos(Ne),Kn=Math.sin(Ne),Rs=1-Kt%2*me;return Ee(Kn*W*Rs*(1-.27*Qe),se*Qe+De*Math.max(0,Qe)**15-.17*Math.max(0,-Qe)**6,ce+.29*Qe-.09*Math.cos(Ne*2)-.05*(Kt%2))})}let fe=[[.01,.01,-1.06,.06],[.86,1.03,-.78,.29],[1.07,1.34,-.25,.36,.041],[1.185,1.37,.43,.39,.064],[1.05,1.28,.96,.32,.024],[.918,1.145,1.1,.29],[.849,1.097,1.088,.27],[.788,1.02,.974,.22],[.68,.9,.65,.16]].map(W=>He(...W));for(let W=1;W<fe.length;W++)g(fe[W-1],fe[W],[O,b,P,b,P,b,z,O,to][W],W===6?2:8);m(fe[5],.035*_,z,8),m(fe[7],.018*_,ve(T,.66),8);for(let W=0;W<32;W++){let se=fe[8][W],ce=fe[8][(W+1)%32];p(se,ce,Ee(0,0,.31),to),W%2===0&&v(fe[4][W],tn(fe[4][W],fe[5][W],.36),.036*_,T,8)}for(let W of[-1,1])for(let se of[0,1]){let ce;for(let De=0;De<=12;De++){let me=De/12,Te=R(W*(.09+1.45*me),1.79+.49*me-.33*Math.sin(Math.PI*me)-se*.14,1.448-.43*me*me);ce&&v(ce,Te,_*(De%2?.028:.048),z,8),ce=Te}}let _t=R(0,1.77,1.535);for(let[W,se,ce,De]of[[.39,0,z,8],[.303,.065,O,8],[.197,.112,S,8]]){let me=[Tn,zi,ve(Tn,-1),ve(zi,-1)].map(Te=>q(q(_t,jn,_*se),Te,W*_*(Te[0]?.82:1)));for(let Te=0;Te<4;Te++)p(me[Te],me[(Te+1)%4],q(_t,jn,(se+.155)*_),ve(ce,[1.25,.72,.59,1][Te]),De)}s.glow(q(_t,jn,.29*_),.85*_,.97*_,e.basis,S,.28+.13*Math.sin(U*2))}var fl=[0,1,0],$u={\u4EBA\u7C7B:"M2 3h3v2h2V1h2v4h2V3h3v4h-2v5H4V7H2zM4 13h8v2H4z",\u517D\u4EBA:"M1 2h2v4h2v2h2v2h2V8h2V6h2V2h2v7h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1z",\u4EA1\u7075:"M4 2h8v2h2v7h-3v3H9v-2H7v2H5v-3H2V4h2zM4 6v3h3V6zM9 6v3h3V6z",\u6076\u9B54:"M1 1h2v2h2v2h6V3h2V1h2v6h-2v4h-2v2H9v2H7v-2H5v-2H3V7H1zM4 7v2h3V7zM9 7v2h3V7z"};function Ju(s){let e=s.querySelector("strong"),t=s.querySelector(".traits"),n;return(i,r,o,a,c)=>{if(s.hidden=!r.text,!r.text)return;n!==(c??i.cast)&&(n=c??i.cast,t.innerHTML=Bc(c??Bs[n]).map(([E,A])=>'<span><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="'+$u[E]+'"/></svg>'+E+" <b>"+A+"</b></span>").join(""));let l=i.alias.trim()||"\u65E0\u540D\u65C5\u4EBA";e.textContent!==l&&(e.textContent=l);let u=i.side?-1:1,{x:h,y:d,z:f}=no(i,r),p=q([h,d+3.49*i.bodyScale,f+.9],o.eye,-1),m=Math.max(1,-bt(p,o.basis[2])),g=o.f/m,x=50+50*g*bt(p,o.basis[0])/a,v=50-50*g*bt(p,o.basis[1]),T=Math.max(22,50*g*5.12*i.bodyScale/a),b=Math.max(18,Math.min(82,x+u*T+i.textX)),S=Math.max(28,Math.min(72,v+i.textY)),_=i.textScale*Math.min(1,8/(i.textScale*Math.max(1,[...l].length)));s.style.cssText="left:"+b+"%;top:"+(S+(1-r.text)*i.ascend)+"%;opacity:"+r.text+";--font:"+_+";--size:"+i.textScale+";--ink:"+i.inscription+";--seal:"+i.seal;let y=Y((r.text-.29)/.71);t.style.opacity=y,t.style.transform="translateY("+(1-y)*.57+"em)"}}function ju({m:s,p:e,cam:t,t:n,team:i,art:r,portrait:o,clock:a},c){let{charge:l,hit:u}=yn(e),h=Math.atan2(t.basis[2][0],t.basis[2][2])/rt,d=Y((n-l)/e.rush);function f(p,m,g){let x=g?1:-1,v=[0,-1,1][m%3],T=Math.floor(m/3),b=Math.min(1,2.32/Math.max(1,Math.ceil((g?c.length:i.length)/3)-1)),S=fc(e,m,g?c.length:i.length,g),_=e.delay+e.stagger*(m%3);if(n<_)return;let y=Y((n-_)/e.rise),E=S[2],A=S.slice(),C=vt(Jt[p].hp),N=!g&&!m?Er(e,C):C,R=dc(e,N),U=n-u,O=U-m%3*.19-(g?.38:0),P=O<0?-1:O%1.52,z=g?U-2.45-m*(1.25/Math.max(1,c.length-1)):-1;if(z>.84)return;let G=P>=0&&P<.84&&U<3.78&&z<0,L=(O-(g?0:.74))%1.52,I=z<0&&U<3.84&&L>=0&&L<.105,H=x*(.85+T*1.23*b+(v===0?0:.16)+.21*v);A[0]=ye(A[0],H,d),G&&(A[0]-=x*Math.sin(P/.84*Math.PI)*.51),I&&(A[0]+=x*.12);let k=R/Math.max(21,r.frames[p].bounds.h)*ye(.33,1,y),X=$n(h,90*(1-y));y>0&&s.contact([A[0],.031,A[2]],1.64,1.15,.83*y);let K=n>l&&d<1,j=z>=0?"death":G?"attack":K?"walk":"idle",oe=z>=0?z/.84:G?P/.84:y<1?0:a+m*.28;if(o(p,A,X,k,j,oe,g,I?.92:0),y>0&&y<1&&s.glow(q(A,fl,.08),1.38,.34,t.basis,[1,.61,.21],Math.sin(y*Math.PI)*.84),G&&T>0&&P<.44)for(let Q=0;Q<7;Q++){let Ee=Math.max(0,P/.44-Q*.038);s.glow([ye(A[0],-.62*x,Ee),.71+.37*Math.sin(Math.PI*Ee),ye(A[2],v*e.gap,Ee)],.32,.28,t.basis,g?[1,.49,.15]:[.34,.88,1],(1-Q/7)*e.sparks)}if(G&&P>.28&&P<.58){let Q=(P-.28)/.3,Ee=[x*(-.46-.28*Q),.84-.33*Q,v*e.gap+.17];s.glow(Ee,1.46,1.18,t.basis,[1,.59,.21],Math.sin(Q*Math.PI)*1.3*e.sparks);for(let He=0;He<12*e.sparks;He++){let[ct,fe,_t]=t.basis,W=Math.cos(He*2.4),se=Math.sin(He*2.4),ce=q(ve(ct,W),fe,se),De=q(q(Ee,ce,Q*1.1),fl,.4*Q);s.panel(De,.16*(1-Q),.046,[ce,q(ve(fe,W),ct,-se),_t],[1,.88,.52],8)}}}i.forEach((p,m)=>f(p,m,!1)),n>=e.delay&&c.forEach((p,m)=>f(p,m,!0))}function pl(s,e,t,n,i,r,o,a){let c=ul(i,r,t,n,o),l=Ju(e);return{...s,handPose:c.handPose,setKeeper(u){a=u},dropInfo(u,h,d){return s.dropInfo(Vs(u,0).view,h,d)},render(u,h,d,f,p){let m=Vs(u,h.cursor),g=f/p,x=v=>{let{cam:T}=v;m.watch&&(T.eye[1]+=2.54*u.bodyScale),T.eye[0]+=m.portrait*(u.seat+(u.side?-1:1)*u.portraitBias),dl(v,u,m,a),l(u,m,T,g,h.live?.party),c.draw(v,u,h,m,d,g),h.live?h.live.battle?.(v):v.t>=v.p.delay&&ju({...v,team:h.slots.filter(Boolean)},Bs[u.cast])};if(h.watch){m.watch=!0;let v=1.5*Math.max(0,u.drop-1.7)+6*Math.max(0,u.bodyScale-1),T={...m.view,top:10,distance:15.2+v,yaw:0,center:-5.5,fov:42};s.render(T,{...h,t:0,compose:x,orbit:[0,0,1]},d,f,p)}else s.render(m.view,{...h,t:m.local,compose:x},d,f,p)}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var di=0,Jl=1,Zo=2;var Po=1;var Lo=100;var Do=204,No=205;var Ko=0,$o=1,Jo=2,Ji=3,jo=4,Qo=5,ea=6,ta=7,jl=0;var Uo="attached",Ql="detached",na=300;var Ln=1e3,Pn=1001,ji=1002,fi=1003,ia=1004;var ra=1005;var Si=1006,sa=1007;var pr=1008;var oa=1009;var _s=1015;var aa=1023;var eh=1028;var Dn=2300,Nn=2301,es=2302,Fo=2400,Oo=2401,ko=2402,th=2500;var ca=0,mr=1,Ti=2;var nh=0;var la="",Re="srgb",nt="srgb-linear",Bo="linear",ts="srgb";var In=7680;var zo=519;var ns=35044;var hn=2e3,is=2001;var Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ml=1234567,Ki=Math.PI/180,pi=180/Math.PI;function pt(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[e&255]+Fe[e>>8&255]+"-"+Fe[e>>16&15|64]+Fe[e>>24&255]+"-"+Fe[t&63|128]+Fe[t>>8&255]+"-"+Fe[t>>16&255]+Fe[t>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function ee(s,e,t){return Math.max(e,Math.min(t,s))}function ha(s,e){return(s%e+e)%e}function Qu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ed(s,e,t){return s!==e?(t-s)/(e-s):0}function $i(s,e,t){return(1-t)*s+t*e}function td(s,e,t,n){return $i(s,e,1-Math.exp(-t*n))}function nd(s,e=1){return e-Math.abs(ha(s,e*2)-e)}function id(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function rd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function sd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function od(s,e){return s+Math.random()*(e-s)}function ad(s){return s*(.5-Math.random())}function cd(s){s!==void 0&&(ml=s);let e=ml+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ld(s){return s*Ki}function hd(s){return s*pi}function ud(s){return(s&s-1)===0&&s!==0}function dd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ae(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ua={DEG2RAD:Ki,RAD2DEG:pi,generateUUID:pt,clamp:ee,euclideanModulo:ha,mapLinear:Qu,inverseLerp:ed,lerp:$i,damp:td,pingpong:nd,smoothstep:id,smootherstep:rd,randInt:sd,randFloat:od,randFloatSpread:ad,seededRandom:cd,degToRad:ld,radToDeg:hd,isPowerOfTwo:ud,ceilPowerOfTwo:dd,floorPowerOfTwo:fd,setQuaternionFromProperEuler:pd,normalize:ae,denormalize:ft},he=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(h!==m||c!==d||l!==f||u!==p){let g=1-a,x=c*d+l*f+u*p+h*m,v=x>=0?1:-1,T=1-x*x;if(T>Number.EPSILON){let S=Math.sqrt(T),_=Math.atan2(S,x*v);g=Math.sin(g*_)/S,a=Math.sin(a*_)/S}let b=a*v;if(c=c*g+d*b,l=l*g+f*b,u=u*g+p*b,h=h*g+m*b,g===1-a){let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-a*f,e[t+2]=l*p+u*f+a*d-c*h,e[t+3]=u*p-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ee(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new w,gl=new ze,$=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],m=i[0],g=i[3],x=i[6],v=i[1],T=i[4],b=i[7],S=i[2],_=i[5],y=i[8];return r[0]=o*m+a*v+c*S,r[3]=o*g+a*T+c*_,r[6]=o*x+a*b+c*y,r[1]=l*m+u*v+h*S,r[4]=l*g+u*T+h*_,r[7]=l*x+u*b+h*y,r[2]=d*m+f*v+p*S,r[5]=d*g+f*T+p*_,r[8]=d*x+f*b+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(i*l-u*n)*m,e[2]=(a*n-i*o)*m,e[3]=d*m,e[4]=(u*t-i*c)*m,e[5]=(i*r-a*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ro=new $;function ih(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var xl={};function Ho(s){s in xl||(xl[s]=!0,console.warn(s))}var _l=new $().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new $().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){let s={enabled:!0,workingColorSpace:nt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ts&&(i.r=Bt(i.r),i.g=Bt(i.g),i.b=Bt(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ts&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===la?Bo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[nt]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:e,whitePoint:n,transfer:ts,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),s}var Xe=md();function Bt(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ui(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qn,ss=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qn===void 0&&(Qn=rs("canvas")),Qn.width=e.width,Qn.height=e.height;let i=Qn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Qn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Bt(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bt(t[n]/255)*255):t[n]=Bt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gd=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(so(i[o].image)):r.push(so(i[o]))}else r=so(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function so(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ss.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xd=0,oo=new w,mt=class s extends Un{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Pn,i=Pn,r=Si,o=pr,a=aa,c=oa,l=s.DEFAULT_ANISOTROPY,u=la){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=pt(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==na)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case ji:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case ji:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mt.DEFAULT_IMAGE=null;mt.DEFAULT_MAPPING=na;mt.DEFAULT_ANISOTROPY=1;var ke=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,b=(f+1)/2,S=(x+1)/2,_=(u+d)/4,y=(h+m)/4,E=(p+g)/4;return T>b&&T>S?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=_/n,r=y/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=_/i,r=E/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=y/r,i=E/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-m)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this.w=ee(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this.w=ee(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var it=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ht.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ht):ht.fromBufferAttribute(r,o),ht.applyMatrix4(e.matrixWorld),this.expandByPoint(ht);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ht),ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hi),Pr.subVectors(this.max,Hi),ei.subVectors(e.a,Hi),ti.subVectors(e.b,Hi),ni.subVectors(e.c,Hi),nn.subVectors(ti,ei),rn.subVectors(ni,ti),wn.subVectors(ei,ni);let t=[0,-nn.z,nn.y,0,-rn.z,rn.y,0,-wn.z,wn.y,nn.z,0,-nn.x,rn.z,0,-rn.x,wn.z,0,-wn.x,-nn.y,nn.x,0,-rn.y,rn.x,0,-wn.y,wn.x,0];return!ao(t,ei,ti,ni,Pr)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,ei,ti,ni,Pr))?!1:(Lr.crossVectors(nn,rn),t=[Lr.x,Lr.y,Lr.z],ao(t,ei,ti,ni,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ht).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Lt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Lt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Lt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Lt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Lt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Lt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Lt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Lt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Lt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Lt=[new w,new w,new w,new w,new w,new w,new w,new w],ht=new w,Ir=new it,ei=new w,ti=new w,ni=new w,nn=new w,rn=new w,wn=new w,Hi=new w,Pr=new w,Lr=new w,An=new w;function ao(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){An.fromArray(s,r);let a=i.x*Math.abs(An.x)+i.y*Math.abs(An.y)+i.z*Math.abs(An.z),c=e.dot(An),l=t.dot(An),u=n.dot(An);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var _d=new it,Vi=new w,co=new w,$e=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vi.subVectors(e,this.center);let t=Vi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vi.copy(e.center).add(co)),this.expandByPoint(Vi.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dt=new w,lo=new w,Dr=new w,sn=new w,ho=new w,Nr=new w,uo=new w,Fn=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dt.copy(this.origin).addScaledVector(this.direction,t),Dt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){lo.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),sn.copy(this.origin).sub(lo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dr),a=sn.dot(this.direction),c=-sn.dot(Dr),l=sn.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*c-a,d=o*a-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let m=1/u;h*=m,d*=m,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(lo).addScaledVector(Dr,d),f}intersectSphere(e,t){Dt.subVectors(e.center,this.origin);let n=Dt.dot(this.direction),i=Dt.dot(Dt)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Dt)!==null}intersectTriangle(e,t,n,i,r){ho.subVectors(t,e),Nr.subVectors(n,e),uo.crossVectors(ho,Nr);let o=this.direction.dot(uo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;sn.subVectors(this.origin,e);let c=a*this.direction.dot(Nr.crossVectors(sn,Nr));if(c<0)return null;let l=a*this.direction.dot(ho.cross(sn));if(l<0||c+l>o)return null;let u=-a*sn.dot(uo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},J=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,d,f,p,m,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,f,p,m,g)}set(e,t,n,i,r,o,a,c,l,u,h,d,f,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ii.setFromMatrixColumn(e,0).length(),r=1/ii.setFromMatrixColumn(e,1).length(),o=1/ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,m=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-m*l,t[9]=-a*c,t[2]=m-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,m=l*h;t[0]=d+m*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,m=l*h;t[0]=d-m*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,m=a*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+m,t[1]=c*h,t[5]=m*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=m-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-m*h}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+m,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,vd)}lookAt(e,t,n){let i=this.elements;return et.subVectors(e,t),et.lengthSq()===0&&(et.z=1),et.normalize(),on.crossVectors(n,et),on.lengthSq()===0&&(Math.abs(n.z)===1?et.x+=1e-4:et.z+=1e-4,et.normalize(),on.crossVectors(n,et)),on.normalize(),Ur.crossVectors(et,on),i[0]=on.x,i[4]=Ur.x,i[8]=et.x,i[1]=on.y,i[5]=Ur.y,i[9]=et.y,i[2]=on.z,i[6]=Ur.z,i[10]=et.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],T=n[7],b=n[11],S=n[15],_=i[0],y=i[4],E=i[8],A=i[12],C=i[1],N=i[5],R=i[9],U=i[13],O=i[2],P=i[6],z=i[10],G=i[14],L=i[3],I=i[7],H=i[11],k=i[15];return r[0]=o*_+a*C+c*O+l*L,r[4]=o*y+a*N+c*P+l*I,r[8]=o*E+a*R+c*z+l*H,r[12]=o*A+a*U+c*G+l*k,r[1]=u*_+h*C+d*O+f*L,r[5]=u*y+h*N+d*P+f*I,r[9]=u*E+h*R+d*z+f*H,r[13]=u*A+h*U+d*G+f*k,r[2]=p*_+m*C+g*O+x*L,r[6]=p*y+m*N+g*P+x*I,r[10]=p*E+m*R+g*z+x*H,r[14]=p*A+m*U+g*G+x*k,r[3]=v*_+T*C+b*O+S*L,r[7]=v*y+T*N+b*P+S*I,r[11]=v*E+T*R+b*z+S*H,r[15]=v*A+T*U+b*G+S*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*f-n*c*f)+m*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*u-r*c*u)+g*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+x*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],m=e[13],g=e[14],x=e[15],v=h*g*l-m*d*l+m*c*f-a*g*f-h*c*x+a*d*x,T=p*d*l-u*g*l-p*c*f+o*g*f+u*c*x-o*d*x,b=u*m*l-p*h*l+p*a*f-o*m*f-u*a*x+o*h*x,S=p*h*c-u*m*c-p*a*d+o*m*d+u*a*g-o*h*g,_=t*v+n*T+i*b+r*S;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=v*y,e[1]=(m*d*r-h*g*r-m*i*f+n*g*f+h*i*x-n*d*x)*y,e[2]=(a*g*r-m*c*r+m*i*l-n*g*l-a*i*x+n*c*x)*y,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*f-n*c*f)*y,e[4]=T*y,e[5]=(u*g*r-p*d*r+p*i*f-t*g*f-u*i*x+t*d*x)*y,e[6]=(p*c*r-o*g*r-p*i*l+t*g*l+o*i*x-t*c*x)*y,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*f+t*c*f)*y,e[8]=b*y,e[9]=(p*h*r-u*m*r-p*n*f+t*m*f+u*n*x-t*h*x)*y,e[10]=(o*m*r-p*a*r+p*n*l-t*m*l-o*n*x+t*a*x)*y,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*y,e[12]=S*y,e[13]=(u*m*i-p*h*i+p*n*d-t*m*d-u*n*g+t*h*g)*y,e[14]=(p*a*i-o*m*i-p*n*c+t*m*c+o*n*g-t*a*g)*y,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*y,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,p=r*h,m=o*u,g=o*h,x=a*h,v=c*l,T=c*u,b=c*h,S=n.x,_=n.y,y=n.z;return i[0]=(1-(m+x))*S,i[1]=(f+b)*S,i[2]=(p-T)*S,i[3]=0,i[4]=(f-b)*_,i[5]=(1-(d+x))*_,i[6]=(g+v)*_,i[7]=0,i[8]=(p+T)*y,i[9]=(g-v)*y,i[10]=(1-(d+m))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ii.set(i[0],i[1],i[2]).length(),o=ii.set(i[4],i[5],i[6]).length(),a=ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ut.copy(this);let l=1/r,u=1/o,h=1/a;return ut.elements[0]*=l,ut.elements[1]*=l,ut.elements[2]*=l,ut.elements[4]*=u,ut.elements[5]*=u,ut.elements[6]*=u,ut.elements[8]*=h,ut.elements[9]*=h,ut.elements[10]*=h,t.setFromRotationMatrix(ut),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=hn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===hn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===is)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=hn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===hn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===is)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ii=new w,ut=new J,yd=new w(0,0,0),vd=new w(1,1,1),on=new w,Ur=new w,et=new w,vl=new J,bl=new ze,On=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bl.setFromEuler(this),this.setFromQuaternion(bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var as=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bd=0,Ml=new w,ri=new ze,Nt=new J,Fr=new w,Gi=new w,Md=new w,Sd=new ze,Sl=new w(1,0,0),Tl=new w(0,1,0),El=new w(0,0,1),wl={type:"added"},Td={type:"removed"},si={type:"childadded",child:null},fo={type:"childremoved",child:null},xe=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=pt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new w,t=new On,n=new ze,i=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new $}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(El,e)}translateOnAxis(e,t){return Ml.copy(e).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(El,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nt.lookAt(Gi,Fr,this.up):Nt.lookAt(Fr,Gi,this.up),this.quaternion.setFromRotationMatrix(Nt),i&&(Nt.extractRotation(i.matrixWorld),ri.setFromRotationMatrix(Nt),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),si.child=e,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Td),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xe.DEFAULT_UP=new w(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dt=new w,Ut=new w,po=new w,Ft=new w,oi=new w,ai=new w,Al=new w,mo=new w,go=new w,xo=new w,_o=new ke,yo=new ke,vo=new ke,ln=class s{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dt.subVectors(e,t),i.cross(dt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dt.subVectors(i,t),Ut.subVectors(n,t),po.subVectors(e,t);let o=dt.dot(dt),a=dt.dot(Ut),c=dt.dot(po),l=Ut.dot(Ut),u=Ut.dot(po),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ft)===null?!1:Ft.x>=0&&Ft.y>=0&&Ft.x+Ft.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Ft)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ft.x),c.addScaledVector(o,Ft.y),c.addScaledVector(a,Ft.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return _o.setScalar(0),yo.setScalar(0),vo.setScalar(0),_o.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,n),vo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_o,r.x),o.addScaledVector(yo,r.y),o.addScaledVector(vo,r.z),o}static isFrontFacing(e,t,n,i){return dt.subVectors(n,t),Ut.subVectors(e,t),dt.cross(Ut).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dt.subVectors(this.c,this.b),Ut.subVectors(this.a,this.b),dt.cross(Ut).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;oi.subVectors(i,n),ai.subVectors(r,n),mo.subVectors(e,n);let c=oi.dot(mo),l=ai.dot(mo);if(c<=0&&l<=0)return t.copy(n);go.subVectors(e,i);let u=oi.dot(go),h=ai.dot(go);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(oi,o);xo.subVectors(e,r);let f=oi.dot(xo),p=ai.dot(xo);if(p>=0&&f<=p)return t.copy(r);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ai,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Al.subVectors(r,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(Al,a);let x=1/(g+m+d);return o=m*x,a=d*x,t.copy(n).addScaledVector(oi,o).addScaledVector(ai,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},Or={h:0,s:0,l:0};function bo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=ha(e,1),t=ee(t,0,1),n=ee(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bo(o,r,e+1/3),this.g=bo(o,r,e),this.b=bo(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return Xe.workingToColorSpace(Oe.copy(this),e),Math.round(ee(Oe.r*255,0,255))*65536+Math.round(ee(Oe.g*255,0,255))*256+Math.round(ee(Oe.b*255,0,255))}getHexString(e=Re){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Oe.copy(this),t);let n=Oe.r,i=Oe.g,r=Oe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Oe.copy(this),t),e.r=Oe.r,e.g=Oe.g,e.b=Oe.b,e}getStyle(e=Re){Xe.workingToColorSpace(Oe.copy(this),e);let t=Oe.r,n=Oe.g,i=Oe.b;return e!==Re?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(an),this.setHSL(an.h+e,an.s+t,an.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(an),e.getHSL(Or);let n=$i(an.h,Or.h,t),i=$i(an.s,Or.s,t),r=$i(an.l,Or.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new ne;ne.NAMES=rh;var Ed=0,gt=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=pt(),this.name="",this.type="Material",this.blending=Po,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=No,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=In,this.stencilZFail=In,this.stencilZPass=In,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Po&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==Lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==In&&(n.stencilFail=this.stencilFail),this.stencilZFail!==In&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==In&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},St=class extends gt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Me=new w,kr=new he,wd=0,Be=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ns,this.updateRanges=[],this.gpuType=_s,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix3(e),this.setXY(t,kr.x,kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.applyMatrix3(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.applyMatrix4(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.applyNormalMatrix(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Me.fromBufferAttribute(this,t),Me.transformDirection(e),this.setXYZ(t,Me.x,Me.y,Me.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ft(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ae(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ft(t,this.array)),t}setX(e,t){return this.normalized&&(t=ae(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ft(t,this.array)),t}setY(e,t){return this.normalized&&(t=ae(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ft(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ae(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ft(t,this.array)),t}setW(e,t){return this.normalized&&(t=ae(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ae(t,this.array),n=ae(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ae(t,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ae(t,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ns&&(e.usage=this.usage),e}};var cs=class extends Be{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ls=class extends Be{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kn=class extends Be{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ad=0,ot=new J,Mo=new xe,ci=new w,tt=new it,Wi=new it,Ae=new w,zt=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=pt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ih(e)?ls:cs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ot.makeRotationFromQuaternion(e),this.applyMatrix4(ot),this}rotateX(e){return ot.makeRotationX(e),this.applyMatrix4(ot),this}rotateY(e){return ot.makeRotationY(e),this.applyMatrix4(ot),this}rotateZ(e){return ot.makeRotationZ(e),this.applyMatrix4(ot),this}translate(e,t,n){return ot.makeTranslation(e,t,n),this.applyMatrix4(ot),this}scale(e,t,n){return ot.makeScale(e,t,n),this.applyMatrix4(ot),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new it);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];tt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,tt.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,tt.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(tt.min),this.boundingBox.expandByPoint(tt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $e);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(tt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wi.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(tt.min,Wi.min),tt.expandByPoint(Ae),Ae.addVectors(tt.max,Wi.max),tt.expandByPoint(Ae)):(tt.expandByPoint(Wi.min),tt.expandByPoint(Wi.max))}tt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ae.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ae));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ae.fromBufferAttribute(a,l),c&&(ci.fromBufferAttribute(e,l),Ae.add(ci)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new w,c[E]=new w;let l=new w,u=new w,h=new w,d=new he,f=new he,p=new he,m=new w,g=new w;function x(E,A,C){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,C),u.sub(l),h.sub(l),f.sub(d),p.sub(d);let N=1/(f.x*p.y-p.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(N),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(N),a[E].add(m),a[A].add(m),a[C].add(m),c[E].add(g),c[A].add(g),c[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,A=v.length;E<A;++E){let C=v[E],N=C.start,R=C.count;for(let U=N,O=N+R;U<O;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let T=new w,b=new w,S=new w,_=new w;function y(E){S.fromBufferAttribute(i,E),_.copy(S);let A=a[E];T.copy(A),T.sub(S.multiplyScalar(S.dot(A))).normalize(),b.crossVectors(_,A);let N=b.dot(c[E])<0?-1:1;o.setXYZW(E,T.x,T.y,T.z,N)}for(let E=0,A=v.length;E<A;++E){let C=v[E],N=C.start,R=C.count;for(let U=N,O=N+R;U<O;U+=3)y(e.getX(U+0)),y(e.getX(U+1)),y(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new w,r=new w,o=new w,a=new w,c=new w,l=new w,u=new w,h=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ae.fromBufferAttribute(e,t),Ae.normalize(),e.setXYZ(t,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*u;for(let x=0;x<u;x++)d[p++]=l[f++]}return new Be(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rl=new J,Rn=new Fn,Br=new $e,Cl=new w,zr=new w,Hr=new w,Vr=new w,So=new w,Gr=new w,Il=new w,Wr=new w,un=class extends xe{constructor(e=new zt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(So.fromBufferAttribute(h,e),o?Gr.addScaledVector(So,u):Gr.addScaledVector(So.sub(t),u))}t.add(Gr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Rn.copy(e.ray).recast(e.near),!(Br.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(Br,Cl)===null||Rn.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(Rl.copy(r).invert(),Rn.copy(e.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&Rn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rn)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,S=T;b<S;b+=3){let _=a.getX(b),y=a.getX(b+1),E=a.getX(b+2);i=Xr(this,x,e,n,l,u,h,_,y,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=a.getX(g),T=a.getX(g+1),b=a.getX(g+2);i=Xr(this,o,e,n,l,u,h,v,T,b),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,S=T;b<S;b+=3){let _=b,y=b+1,E=b+2;i=Xr(this,x,e,n,l,u,h,_,y,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=g,T=g+1,b=g+2;i=Xr(this,o,e,n,l,u,h,v,T,b),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Rd(s,e,t,n,i,r,o,a){let c;if(e.side===Jl?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===di,a),c===null)return null;Wr.copy(a),Wr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Wr);return l<t.near||l>t.far?null:{distance:l,point:Wr.clone(),object:s}}function Xr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,zr),s.getVertexPosition(c,Hr),s.getVertexPosition(l,Vr);let u=Rd(s,e,t,n,zr,Hr,Vr,Il);if(u){let h=new w;ln.getBarycoord(Il,zr,Hr,Vr,h),i&&(u.uv=ln.getInterpolatedAttribute(i,a,c,l,h,new he)),r&&(u.uv1=ln.getInterpolatedAttribute(r,a,c,l,h,new he)),o&&(u.normal=ln.getInterpolatedAttribute(o,a,c,l,h,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new w,materialIndex:0};ln.getNormal(zr,Hr,Vr,d.normal),u.face=d,u.barycoord=h}return u}function sh(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qe(s){let e={};for(let t=0;t<s.length;t++){let n=sh(s[t]);for(let i in n)e[i]=n[i]}return e}var Qi=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=new w,Pl=new he,Ll=new he,Bn=class extends Qi{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ki*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(Ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cn.x,cn.y).multiplyScalar(-e/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cn.x,cn.y).multiplyScalar(-e/cn.z)}getViewSize(e,t){return this.getViewBounds(e,Pl,Ll),t.subVectors(Ll,Pl)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ki*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zn=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var mi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ns,this.updateRanges=[],this.version=0,this.uuid=pt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},We=new w,gi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)We.fromBufferAttribute(this,t),We.applyMatrix4(e),this.setXYZ(t,We.x,We.y,We.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)We.fromBufferAttribute(this,t),We.applyNormalMatrix(e),this.setXYZ(t,We.x,We.y,We.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)We.fromBufferAttribute(this,t),We.transformDirection(e),this.setXYZ(t,We.x,We.y,We.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ft(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ae(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ae(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ae(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ae(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ft(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ft(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ft(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ft(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ae(t,this.array),n=ae(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ae(t,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ae(t,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Be(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Dl=new w,Nl=new ke,Ul=new ke,Cd=new w,Fl=new J,qr=new w,To=new $e,Ol=new J,Eo=new Fn,er=class extends un{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uo,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new it),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qr),this.boundingBox.expandByPoint(qr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $e),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qr),this.boundingSphere.expandByPoint(qr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),e.ray.intersectsSphere(To)!==!1&&(Ol.copy(i).invert(),Eo.copy(e.ray).applyMatrix4(Ol),!(this.boundingBox!==null&&Eo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ql?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Nl.fromBufferAttribute(i.attributes.skinIndex,e),Ul.fromBufferAttribute(i.attributes.skinWeight,e),Dl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ul.getComponent(r);if(o!==0){let a=Nl.getComponent(r);Fl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cd.copy(Dl).applyMatrix4(Fl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},dn=class extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends mt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=fi,u=fi,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kl=new J,Id=new J,Hn=class s{constructor(e=[],t=[]){this.uuid=pt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new J;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Id;kl.multiplyMatrices(a,t[r]),kl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tr(t,e,e,aa,_s);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new dn),this.bones.push(o),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},fn=class extends Be{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},li=new J,Bl=new J,Yr=[],zl=new it,Pd=new J,Xi=new un,qi=new $e,nr=class extends un{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new it),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),zl.copy(e.boundingBox).applyMatrix4(li),this.boundingBox.union(zl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $e),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),qi.copy(e.boundingSphere).applyMatrix4(li),this.boundingSphere.union(qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),e.ray.intersectsSphere(qi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,li),Bl.multiplyMatrices(n,li),Xi.matrixWorld=Bl,Xi.raycast(e,Yr);for(let o=0,a=Yr.length;o<a;o++){let c=Yr[o];c.instanceId=r,c.object=this,t.push(c)}Yr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(i*this.count),i,this.count,eh,_s));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wo=new w,Ld=new w,Dd=new $,kt=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wo.subVectors(n,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dd.getNormalMatrix(e),i=this.coplanarPoint(wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cn=new $e,Nd=new he(.5,.5),Zr=new w,hs=class{constructor(e=new kt,t=new kt,n=new kt,i=new kt,r=new kt,o=new kt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],m=r[9],g=r[10],x=r[11],v=r[12],T=r[13],b=r[14],S=r[15];if(i[0].setComponents(l-o,f-u,x-p,S-v).normalize(),i[1].setComponents(l+o,f+u,x+p,S+v).normalize(),i[2].setComponents(l+a,f+h,x+m,S+T).normalize(),i[3].setComponents(l-a,f-h,x-m,S-T).normalize(),n)i[4].setComponents(c,d,g,b).normalize(),i[5].setComponents(l-c,f-d,x-g,S-b).normalize();else if(i[4].setComponents(l-c,f-d,x-g,S-b).normalize(),t===hn)i[5].setComponents(l+c,f+d,x+g,S+b).normalize();else if(t===is)i[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(e){Cn.center.set(0,0,0);let t=Nd.distanceTo(e.center);return Cn.radius=.7071067811865476+t,Cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zr.x=i.normal.x>0?e.max.x:e.min.x,Zr.y=i.normal.y>0?e.max.y:e.min.y,Zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xi=class extends gt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},us=new w,ds=new w,Hl=new J,Yi=new Fn,Kr=new $e,Ao=new w,Vl=new w,Vn=class extends xe{constructor(e=new zt,t=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)us.fromBufferAttribute(t,i-1),ds.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=us.distanceTo(ds);e.setAttribute("lineDistance",new kn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;Hl.copy(i).invert(),Yi.copy(e.ray).applyMatrix4(Hl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,g=p-1;m<g;m+=l){let x=u.getX(m),v=u.getX(m+1),T=$r(this,e,Yi,c,x,v,m);T&&t.push(T)}if(this.isLineLoop){let m=u.getX(p-1),g=u.getX(f),x=$r(this,e,Yi,c,m,g,p-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=f,g=p-1;m<g;m+=l){let x=$r(this,e,Yi,c,m,m+1,m);x&&t.push(x)}if(this.isLineLoop){let m=$r(this,e,Yi,c,p-1,f,p-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $r(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(us.fromBufferAttribute(a,i),ds.fromBufferAttribute(a,r),t.distanceSqToSegment(us,ds,Ao,Vl)>n)return;Ao.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ao);if(!(l<e.near||l>e.far))return{distance:l,point:Vl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Gl=new w,Wl=new w,ir=class extends Vn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Gl.fromBufferAttribute(t,i),Wl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gl.distanceTo(Wl);e.setAttribute("lineDistance",new kn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rr=class extends Vn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_i=class extends gt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xl=new J,Vo=new Fn,Jr=new $e,jr=new w,sr=class extends xe{constructor(e=new zt,t=new _i){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;Xl.copy(i).invert(),Vo.copy(e.ray).applyMatrix4(Xl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,m=f;p<m;p++){let g=l.getX(p);jr.fromBufferAttribute(h,g),ql(jr,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,m=f;p<m;p++)jr.fromBufferAttribute(h,p),ql(jr,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ql(s,e,t,n,i,r,o){let a=Vo.distanceSqToPoint(s);if(a<t){let c=new w;Vo.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Gn=class extends gt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Je=class extends Gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Qr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ud(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Yl(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function oh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ht=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fs=class extends Ht{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fo,endingEnd:Fo}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oo:r=e,a=2*t-n;break;case ko:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oo:o=e,c=2*n-t;break;case ko:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,v=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*m+.5*p,b=f*g-f*m;for(let S=0;S!==a;++S)r[S]=x*o[u+S]+v*o[l+S]+T*o[c+S]+b*o[h+S];return r}},ps=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},ms=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},je=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ps(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dn:t=this.InterpolantFactoryMethodDiscrete;break;case Nn:t=this.InterpolantFactoryMethodLinear;break;case es:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dn;case this.InterpolantFactoryMethodLinear:return Nn;case this.InterpolantFactoryMethodSmooth:return es}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Ud(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===es,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=Nn;var Vt=class extends je{constructor(e,t,n){super(e,t,n)}};Vt.prototype.ValueTypeName="bool";Vt.prototype.ValueBufferType=Array;Vt.prototype.DefaultInterpolation=Dn;Vt.prototype.InterpolantFactoryMethodLinear=void 0;Vt.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends je{constructor(e,t,n,i){super(e,t,n,i)}};or.prototype.ValueTypeName="color";var Tt=class extends je{constructor(e,t,n,i){super(e,t,n,i)}};Tt.prototype.ValueTypeName="number";var gs=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)ze.slerpFlat(r,0,o,l-a,o,l,c);return r}},Et=class extends je{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gs(this.times,this.values,this.getValueSize(),e)}};Et.prototype.ValueTypeName="quaternion";Et.prototype.InterpolantFactoryMethodSmooth=void 0;var Gt=class extends je{constructor(e,t,n){super(e,t,n)}};Gt.prototype.ValueTypeName="string";Gt.prototype.ValueBufferType=Array;Gt.prototype.DefaultInterpolation=Dn;Gt.prototype.InterpolantFactoryMethodLinear=void 0;Gt.prototype.InterpolantFactoryMethodSmooth=void 0;var wt=class extends je{constructor(e,t,n,i){super(e,t,n,i)}};wt.prototype.ValueTypeName="vector";var ar=class{constructor(e="",t=-1,n=[],i=th){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(kd(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(je.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Fd(c);c=Yl(c,1,u),l=Yl(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Tt(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,p,m){if(f.length!==0){let g=[],x=[];oh(f,g,x,p),g.length!==0&&m.push(new h(d,g,x))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let m=0;m<d[p].morphTargets.length;m++)f[d[p].morphTargets[m]]=-1;for(let m in f){let g=[],x=[];for(let v=0;v!==d[p].morphTargets.length;++v){let T=d[p];g.push(T.time),x.push(T.morphTarget===m?1:0)}i.push(new Tt(".morphTargetInfluence["+m+"]",g,x))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(wt,f+".position",d,"pos",i),n(Et,f+".quaternion",d,"rot",i),n(wt,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Od(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Tt;case"vector":case"vector2":case"vector3":case"vector4":return wt;case"color":return or;case"quaternion":return Et;case"bool":case"boolean":return Vt;case"string":return Gt}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function kd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Od(s.type);if(s.times===void 0){let t=[],n=[];oh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Mt={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},yi=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ah=new yi,At=class{constructor(e){this.manager=e!==void 0?e:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};At.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ot={},Go=class extends Error{constructor(e,t){super(e),this.response=t}},vi=class extends At{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mt.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ot[e]!==void 0){Ot[e].push({onLoad:t,onProgress:n,onError:i});return}Ot[e]=[],Ot[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ot[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,m=0,g=new ReadableStream({start(x){v();function v(){h.read().then(({done:T,value:b})=>{if(T)x.close();else{m+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:f});for(let _=0,y=u.length;_<y;_++){let E=u[_];E.onProgress&&E.onProgress(S)}x.enqueue(b),v()}},T=>{x.error(T)})}}});return new Response(g)}else throw new Go(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Mt.add(`file:${e}`,l);let u=Ot[e];delete Ot[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ot[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ot[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hi=new WeakMap,xs=class extends At{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mt.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=hi.get(o);h===void 0&&(h=[],hi.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=rs("img");function c(){u(),t&&t(this);let h=hi.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}hi.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Mt.remove(`image:${e}`);let d=hi.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}hi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mt.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var cr=class extends At{constructor(e){super(e)}load(e,t,n,i){let r=new mt,o=new xs(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},bi=class extends xe{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ro=new J,Zl=new w,Kl=new w,lr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=oa,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zl),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),Ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wo=class extends lr{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},hr=class extends bi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$l=new J,Zi=new w,Co=new w,Xo=class extends lr{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zi),Co.copy(n.position),Co.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Co),n.updateMatrixWorld(),i.makeTranslation(-Zi.x,-Zi.y,-Zi.z),$l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l,n.coordinateSystem,n.reversedDepth)}},ur=class extends bi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mi=class extends Qi{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qo=class extends lr{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends bi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new qo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wt=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Io=new WeakMap,fr=class extends At{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mt.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Io.has(o)===!0)i&&i(Io.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Mt.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Io.set(c,l),Mt.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mt.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var da="\\[\\]\\.:\\/",Bd=new RegExp("["+da+"]","g"),fa="[^"+da+"]",zd="[^"+da.replace("\\.","")+"]",Hd=/((?:WC+[\/:])*)/.source.replace("WC",fa),Vd=/(WCOD+)?/.source.replace("WCOD",zd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fa),Wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fa),Xd=new RegExp("^"+Hd+Vd+Gd+Wd+"$"),qd=["material","materials","bones","map"],Yo=class{constructor(e,t,n){let i=n||ue.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ue=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(e){let t=Xd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Yo;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ex=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,af=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ip=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,em=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,pm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_m=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Em=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:Yd,alphahash_pars_fragment:Zd,alphamap_fragment:Kd,alphamap_pars_fragment:$d,alphatest_fragment:Jd,alphatest_pars_fragment:jd,aomap_fragment:Qd,aomap_pars_fragment:ef,batching_pars_vertex:tf,batching_vertex:nf,begin_vertex:rf,beginnormal_vertex:sf,bsdfs:of,iridescence_fragment:af,bumpmap_pars_fragment:cf,clipping_planes_fragment:lf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:uf,clipping_planes_vertex:df,color_fragment:ff,color_pars_fragment:pf,color_pars_vertex:mf,color_vertex:gf,common:xf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:yf,displacementmap_pars_vertex:vf,displacementmap_vertex:bf,emissivemap_fragment:Mf,emissivemap_pars_fragment:Sf,colorspace_fragment:Tf,colorspace_pars_fragment:Ef,envmap_fragment:wf,envmap_common_pars_fragment:Af,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:zf,envmap_vertex:If,fog_vertex:Pf,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:kf,lights_pars_begin:Bf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Gf,lights_phong_pars_fragment:Wf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:Kf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:Qf,map_fragment:ep,map_pars_fragment:tp,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:rp,metalnessmap_pars_fragment:sp,morphinstance_vertex:op,morphcolor_vertex:ap,morphnormal_vertex:cp,morphtarget_pars_vertex:lp,morphtarget_vertex:hp,normal_fragment_begin:up,normal_fragment_maps:dp,normal_pars_fragment:fp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:yp,iridescence_pars_fragment:vp,opaque_fragment:bp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:Tp,dithering_fragment:Ep,dithering_pars_fragment:wp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Pp,shadowmask_pars_fragment:Lp,skinbase_vertex:Dp,skinning_pars_vertex:Np,skinning_vertex:Up,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:kp,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:Hp,transmission_pars_fragment:Vp,uv_pars_fragment:Gp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:Yp,background_frag:Zp,backgroundCube_vert:Kp,backgroundCube_frag:$p,cube_vert:Jp,cube_frag:jp,depth_vert:Qp,depth_frag:em,distanceRGBA_vert:tm,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:rm,linedashed_vert:sm,linedashed_frag:om,meshbasic_vert:am,meshbasic_frag:cm,meshlambert_vert:lm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:dm,meshnormal_vert:fm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:xm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:vm,points_vert:bm,points_frag:Mm,shadow_vert:Sm,shadow_frag:Tm,sprite_vert:Em,sprite_frag:wm},B={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $}},envmap:{envMap:{value:null},envMapRotation:{value:new $},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0},uvTransform:{value:new $}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $},alphaMap:{value:null},alphaMapTransform:{value:new $},alphaTest:{value:0}}},ch={basic:{uniforms:qe([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:qe([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new ne(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:qe([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:qe([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:qe([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new ne(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:qe([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:qe([B.points,B.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:qe([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:qe([B.common,B.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:qe([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:qe([B.sprite,B.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new $},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:qe([B.common,B.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:qe([B.lights,B.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ch.physical={uniforms:qe([ch.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Wn=(1+Math.sqrt(5))/2,Ei=1/Wn,Mb=[new w(-Wn,Ei,0),new w(Wn,Ei,0),new w(-Ei,0,Wn),new w(Ei,0,Wn),new w(0,Wn,-Ei),new w(0,Wn,Ei),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];var Sb=new Float32Array(16),Tb=new Float32Array(9),Eb=new Float32Array(4);var wb={[Ko]:$o,[Jo]:ea,[jo]:ta,[Ji]:Qo,[$o]:Ko,[ea]:Jo,[ta]:jo,[Qo]:Ji};function pa(s,e){if(e===ca)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ti||e===mr){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ti)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var ys=class extends At{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ba(t)}),this.register(function(t){return new Ma(t)}),this.register(function(t){return new Pa(t)}),this.register(function(t){return new La(t)}),this.register(function(t){return new Da(t)}),this.register(function(t){return new Ta(t)}),this.register(function(t){return new Ea(t)}),this.register(function(t){return new wa(t)}),this.register(function(t){return new Aa(t)}),this.register(function(t){return new va(t)}),this.register(function(t){return new Ra(t)}),this.register(function(t){return new Sa(t)}),this.register(function(t){return new Ia(t)}),this.register(function(t){return new Ca(t)}),this.register(function(t){return new _a(t)}),this.register(function(t){return new Na(t)}),this.register(function(t){return new Ua(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Wt.extractUrlBase(e);o=Wt.resolveURL(l,this.path)}else o=Wt.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new vi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===fh){try{o[te.KHR_BINARY_GLTF]=new Fa(e)}catch(h){i&&i(h);return}r=JSON.parse(o[te.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ga(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case te.KHR_MATERIALS_UNLIT:o[h]=new ya;break;case te.KHR_DRACO_MESH_COMPRESSION:o[h]=new Oa(r,this.dracoLoader);break;case te.KHR_TEXTURE_TRANSFORM:o[h]=new ka;break;case te.KHR_MESH_QUANTIZATION:o[h]=new Ba;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Am(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var te={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_a=class{constructor(e){this.parser=e,this.name=te.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ne(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],nt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new dr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ur(u),l.distance=h;break;case"spot":l=new hr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Rt(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},ya=class{constructor(){this.name=te.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,n){let i=[];e.color=new ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Re))}return Promise.all(i)}},va=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ba=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}},Ma=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sa=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ta=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Re)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ea=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},wa=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ne().setRGB(a[0],a[1],a[2],nt),Promise.all(r)}},Aa=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ra=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ne().setRGB(a[0],a[1],a[2],nt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Re)),Promise.all(r)}},Ca=class{constructor(e){this.parser=e,this.name=te.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ia=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Je}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Pa=class{constructor(e){this.parser=e,this.name=te.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},La=class{constructor(e){this.parser=e,this.name=te.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Da=class{constructor(e){this.parser=e,this.name=te.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Na=class{constructor(e){this.name=te.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},Ua=class{constructor(e){this.name=te.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==at.TRIANGLES&&l.mode!==at.TRIANGLE_STRIP&&l.mode!==at.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let p of h){let m=new J,g=new w,x=new ze,v=new w(1,1,1),T=new nr(p.geometry,p.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,b),c.SCALE&&v.fromBufferAttribute(c.SCALE,b),T.setMatrixAt(b,m.compose(g,x,v));for(let b in c)if(b==="_COLOR_0"){let S=c[b];T.instanceColor=new fn(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&p.geometry.setAttribute(b,c[b]);xe.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},fh="glTF",gr=12,lh={JSON:1313821514,BIN:5130562},Fa=class{constructor(e){this.name=te.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-gr,r=new DataView(e,gr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===lh.JSON){let l=new Uint8Array(e,gr+o,a);this.content=n.decode(l)}else if(c===lh.BIN){let l=gr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Oa=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=te.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Ha[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Ha[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=wi[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let p in f.attributes){let m=f.attributes[p],g=c[p];g!==void 0&&(m.normalized=g)}h(f)},a,l,nt,d)})})}},ka=class{constructor(){this.name=te.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ba=class{constructor(){this.name=te.KHR_MESH_QUANTIZATION}},vs=class extends Ht{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,p=e*l,m=p-l,g=-2*f+3*d,x=f-d,v=1-g,T=x-d+h;for(let b=0;b!==a;b++){let S=o[m+b+a],_=o[m+b+c]*u,y=o[p+b+a],E=o[p+b]*u;r[b]=v*S+T*_+g*y+x*E}return r}},Rm=new ze,za=class extends vs{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Rm.fromArray(r).normalize().toArray(r),r}},at={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hh={9728:fi,9729:Si,9984:ia,9985:sa,9986:ra,9987:pr},uh={33071:Pn,33648:ji,10497:Ln},ma={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ha={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cm={CUBICSPLINE:void 0,LINEAR:Nn,STEP:Dn},ga={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Im(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Gn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function Xn(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Rt(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pm(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Lm(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dm(s){let e,t=s.extensions&&s.extensions[te.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xa(t.attributes):e=s.indices+":"+xa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+xa(s.targets[n]);return e}function xa(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Va(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nm(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Um=new J,Ga=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Am,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new cr(this.options.manager):this.textureLoader=new fr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Xn(r,a,i),Rt(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[te.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Wt.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ma[i.type],a=wi[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Be(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ma[i.type],l=wi[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,m,g;if(f&&f!==h){let x=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,T=t.cache.get(v);T||(m=new l(a,x*f,i.count*f/u),T=new mi(m,f/u),t.cache.add(v,T)),g=new gi(T,c,d%f/u,p)}else a===null?m=new l(i.count*c):m=new l(a,d,i.count*c),g=new Be(m,c,p);if(i.sparse!==void 0){let x=ma.SCALAR,v=wi[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,S=new v(o[1],T,i.sparse.count*x),_=new l(o[2],b,i.sparse.count*c);a!==null&&(g=new Be(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,E=S.length;y<E;y++){let A=S[y];if(g.setX(A,_[y*c]),c>=2&&g.setY(A,_[y*c+1]),c>=3&&g.setZ(A,_[y*c+2]),c>=4&&g.setW(A,_[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=hh[d.magFilter]||Si,u.minFilter=hh[d.minFilter]||pr,u.wrapS=uh[d.wrapS]||Ln,u.wrapT=uh[d.wrapT]||Ln,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==fi&&u.minFilter!==Si,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(m){let g=new mt(m);g.needsUpdate=!0,d(g)}),t.load(Wt.resolveURL(h,r.path),p,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Rt(h,o),h.userData.mimeType=o.mimeType||Nm(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[te.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[te.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[te.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _i,gt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new xi,gt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Gn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[te.KHR_MATERIALS_UNLIT]){let h=i[te.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ne(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],nt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Re)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Zo);let u=r.alphaMode||ga.OPAQUE;if(u===ga.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ga.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==St&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==St&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==St){let h=r.emissiveFactor;a.emissive=new ne().setRGB(h[0],h[1],h[2],nt)}return r.emissiveTexture!==void 0&&o!==St&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Re)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Rt(h,r),t.associations.set(h,{materials:e}),r.extensions&&Xn(i,h,r),h})}createUniqueName(e){let t=ue.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[te.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return dh(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Dm(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[te.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=dh(new zt,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Im(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let m=u[f],g=o[f],x,v=l[f];if(g.mode===at.TRIANGLES||g.mode===at.TRIANGLE_STRIP||g.mode===at.TRIANGLE_FAN||g.mode===void 0)x=r.isSkinnedMesh===!0?new er(m,v):new un(m,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights(),g.mode===at.TRIANGLE_STRIP?x.geometry=pa(x.geometry,mr):g.mode===at.TRIANGLE_FAN&&(x.geometry=pa(x.geometry,Ti));else if(g.mode===at.LINES)x=new ir(m,v);else if(g.mode===at.LINE_STRIP)x=new Vn(m,v);else if(g.mode===at.LINE_LOOP)x=new rr(m,v);else if(g.mode===at.POINTS)x=new sr(m,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&Lm(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Rt(x,r),g.extensions&&Xn(i,x,g),t.assignFinalMaterial(x),h.push(x)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Xn(i,h[0],r),h[0];let d=new zn;r.extensions&&Xn(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bn(ua.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Rt(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new J;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Hn(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],p=i.samplers[f.sampler],m=f.target,g=m.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;m.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(m))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],m=h[3],g=h[4],x=[];for(let T=0,b=d.length;T<b;T++){let S=d[T],_=f[T],y=p[T],E=m[T],A=g[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,_,y,E,A);if(C)for(let N=0;N<C.length;N++)x.push(C[N])}let v=new ar(r,void 0,x);return Rt(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Um)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new dn:l.length>1?u=new zn:l.length===1?u=l[0]:u=new xe,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Rt(u,r),r.extensions&&Xn(n,u,r),r.matrix!==void 0){let h=new J;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new zn;n.name&&(r.name=i.createUniqueName(n.name)),Rt(r,n),n.extensions&&Xn(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof gt||d instanceof mt)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];pn[r.path]===pn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(pn[r.path]){case pn.weights:l=Tt;break;case pn.rotation:l=Et;break;case pn.translation:case pn.scale:l=wt;break;default:switch(n.itemSize){case 1:l=Tt;break;case 2:case 3:default:l=wt;break}break}let u=i.interpolation!==void 0?Cm[i.interpolation]:Nn,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let p=new l(c[d]+"."+pn[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Va(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Et?za:vs;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fm(s,e,t){let n=e.attributes,i=new it;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),a.normalized){let u=Va(wi[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,c=new w;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let m=Va(wi[d.componentType]);c.multiplyScalar(m)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new $e;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function dh(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Ha[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Xe.workingColorSpace!==nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Rt(s,e),Fm(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Pm(s,e.targets,t):s})}var Ce=(s,e,t)=>new w(s,e,t);var Om=Ce(0,-1,0),ph=Ce(0,0,0),km=Ce(1,1,1);function Ai(s,e){let t=new dn;return t.name=e,s?.add(t),t}function mh(s,e,t=new ze,n=km){let i=new J().compose(e,t,n);s.parent&&i.premultiply(s.parent.matrixWorld.clone().invert()),i.decompose(s.position,s.quaternion,s.scale),s.updateMatrixWorld(!0)}function Wa(s,e){let t=e.a.ready+s.move*s.poseStart;return s.gesture?Y((e.t-t)/s.poseReach)*(1-Y(e.leaving*1.6))*s.posePower:0}function Bm(){let s=[],e=[];function n(i,r){let o=s.length;i.forEach(([a,c,l,u,h=0,d=0],f)=>{for(let p=0;p<32;p++){let m=p*2*Math.PI/32,g=Math.cos(m),x=Math.sin(m),v=c+l*x,T=a+d*Math.max(0,g)**3,b=Ce((v-512)/114,(650-T)/116,u*g+h),S=c+l*x*.94;if(r===2&&c<580&&(a===172&&(S=501+x*91),a===116&&(S=493+x*60),a===79&&(S=507+x*44),a===51&&(S=518+x*36),a===32&&(S=552+x*40),a<=13&&(S=569+x*7)),a===706&&(S=512+x*102),a===565&&(S=512+x*103),s.push({pos:b,uv:[S/1024,Math.max(14,T)/1536],weights:[[r,1]]}),f){let _=o+32*f+p,y=o+32*f+(p+1)%32;e.push(_-32,_,y,y,y-32,_-32)}}})}return n([[1e3,512,160,.94],[706,512,143,.84],[565,512,116,.86],[465,512,142,.75],[365,512,115,.74]],1),n([[485,512,255,1.17,.08,52],[466,512,232,1.12,.06,44],[405,512,183,1.05,.08,33],[344,512,143,.78,.09,20],[288,512,121,.72]],1),n([[415,512,218,1.21,.09,46],[388,512,187,1.17,.09,28],[341,512,158,1.09,.12,23],[311,512,143,.96,.11,18],[277,512,126,.8]],1),n([[324,512,128,1,.25,34],[292,512,149,1.14,.21,26],[268,512,160,1.23,.2],[225,512,127,1.11,.19],[172,516,107,1.02,.15],[116,527,84,.91,.13],[79,537,70,.68,.12],[51,546,55,.51,.12],[32,565,55,.36,.12],[13,574,27,.21,.12],[7,573,1,.012,.12]],2),n([[31,568,30,.32,.1],[33,606,17,.24,.1],[47,633,10,.19,.11],[66,642,7,.12,.11],[90,650,2,.032,.12]],2),{points:s,indices:e,study:!0}}async function bs(s){if(s.byteLength>48e6)throw Error("\u8BF7\u5BFC\u5165 48 MB \u4EE5\u5185\u7684 GLB");let e=new DataView(s);if(e.getUint32(0,!0)!==1179937895||e.getUint32(4,!0)!==2)throw Error("\u8BF7\u9009\u62E9 GLB 2.0 \u6587\u4EF6");let t=JSON.parse(new TextDecoder().decode(new Uint8Array(s,20,e.getUint32(12,!0))));if([...t.buffers||[],...t.images||[]].some(g=>g.uri))throw Error("\u8BF7\u628A\u8D34\u56FE\u548C\u7F51\u683C\u5D4C\u5165 GLB \u6587\u4EF6");let n=new yi;n.setURLModifier(g=>{if(!g.startsWith("blob:"))throw Error("\u4EC5\u63A5\u53D7\u5185\u5D4C\u8D44\u6E90");return g});let r=(await new ys(n).parseAsync(s,"")).scene;r.updateMatrixWorld(!0);let o=[],a=[],c=[],l=1/0,u=-1/0,h=1/0,d=-1/0,f=1/0,p=-1/0;if(r.traverse(g=>{if(!g.isMesh)return;let x=g.geometry,v=x.attributes.position,T=x.attributes.uv,b=Array.isArray(g.material)?g.material[0]:g.material,S=b?.map?.image;if(S&&!c.includes(S)&&c.push(S),c.length>4)throw Error("\u8BF7\u5C06\u8D34\u56FE\u5408\u5E76\u81F3\u56DB\u5F20\u4EE5\u5185");let _=o.length;if(a.length+(x.index?.count??v.count)>3e5)throw Error("\u8BF7\u5C06\u6A21\u578B\u7B80\u5316\u5230\u5341\u4E07\u4E09\u89D2\u9762\u4EE5\u5185");for(let y=0;y<v.count;y++){let E=Ce().fromBufferAttribute(v,y).applyMatrix4(g.matrixWorld);l=Math.min(l,E.y),u=Math.max(u,E.y),h=Math.min(h,E.x),d=Math.max(d,E.x),f=Math.min(f,E.z),p=Math.max(p,E.z),o.push({pos:E,uv:S&&T?[T.getX(y),T.getY(y)]:null,map:c.indexOf(S),color:b?.color?.toArray()||[.4,.4,.5]})}for(let y=0;y<(x.index?.count??v.count);y++)a.push(_+(x.index?x.index.getX(y):y))}),!(u>l&&d>h)||!a.length||a.length%3)throw Error("\u6A21\u578B\u6CA1\u6709\u6709\u6548\u7684\u4EBA\u5F62\u7F51\u683C");let m=10/(u-l);for(let g of o){let x=g.pos.sub(Ce((h+d)/2,l,(p+f)/2)).multiplyScalar(m);x.y-=4.5;let v=Math.abs(x.x),T=x.x<0?3:6,b=Y((x.y-2.59)/.54),S=Y((v-.93)/.46)*Y((x.y+.87)/.78)*(1-Y((x.y-1.87)/.62)),_=Y((v-1.58)/.52),y=Y((v-2.31)/.52);g.weights=[[1,(1-S)*(1-b)],[2,b],[T,S*(1-_)],[T+1,S*_*(1-y)],[T+2,S*y]].filter(E=>E[1]>0)}return{points:o,indices:a,maps:c}}function zm(){let s=Ai(null,"Root"),e=Ai(s,"Spine"),t=Ai(e,"Head"),n=[s,e,t];t.position.y=2.66;for(let i of[-1,1]){let r=i<0?"L":"R",o=Ai(e,"UpperArm."+r),a=Ai(o,"Forearm."+r),c=Ai(a,"Hand."+r);o.position.set(i*1.16,1.94,0),a.position.set(i*.73,-1.02,0),c.position.set(i*.69,-1.06,0),n.push(o,a,c)}return s.updateMatrixWorld(!0),new Hn(n)}function Hm(s,e){let t=s.finish;s.finish=()=>{s.finish=t;let n=t(),i=e.length,r=new Float32Array(n.count+i);return r.set(e),r.set(n.data.subarray(0,n.count),i),{data:r,opaque:n.opaque+i,shaded:n.shaded+i,count:n.count+i}}}function gh(s,e){let t=zm(),n=t.bones,i=Bm(),r=i,o,a=!0;function c(x){r=x||i,a=!0,o=new Float32Array(r.indices.length*13);for(let v of r.points)v.out=Ce(),v.normal=Ce()}c();function l(){if(!a&&!s.dirty)return;a=!1;let x=s.getContext("2d"),v=r.study?[e]:r.maps;for(let T=0;T<v.length;T++)x.drawImage(v[T],T*512,1352,510,690);s.dirty=!0}function u(x,v,T,b,S){s.dirty&&(a=!0);let _=x.modelSize*x.bodyScale,y=Wa(x,v),E=new ze().setFromAxisAngle(Ce(0,1,0),b+x.modelYaw*rt);return mh(n[0],Ce(...T),E,Ce(_,_,_)),n[1].rotation.x=(x.gesture===3?.26:.04)*y,n[2].rotation.set(S+.055*y,x.headTurn*rt*y,-.051*y),n[2].scale.x=x.hood,n[0].updateMatrixWorld(!0),y}function h(x,v,T,b,S){let _=x<0?3:6,y=[v,T,b,q(b,S,1)];for(let E=0;E<3;E++){let A=Ce(...y[E+1]).sub(Ce(...y[E])),C=new ze().setFromUnitVectors(E===2?Om:Ce(x*.56,-.83,0).normalize(),A.normalize());mh(n[_+E],Ce(...y[E]),C)}}let d=n.map(()=>new J),f=Ce(),p=Ce(),m=Ce();function g(x){l();let{points:v,indices:T}=r;d.forEach((S,_)=>S.multiplyMatrices(n[_].matrixWorld,t.boneInverses[_]));for(let S of v){S.out.copy(ph),S.normal.copy(ph);for(let[_,y]of S.weights)S.out.addScaledVector(f.copy(S.pos).applyMatrix4(d[_]),y)}for(let S=0;S<T.length;S+=3){let _=v[T[S]],y=v[T[S+1]],E=v[T[S+2]],A=p.subVectors(E.out,_.out).cross(m.subVectors(y.out,_.out)).normalize();r.study||A.negate(),_.normal.add(A),y.normal.add(A),E.normal.add(A)}let b=0;for(let S of T){let _=v[S],{out:y,uv:E,normal:A}=_;y.toArray(o,b),A.normalize().toArray(o,b+3),b+=6,o[b++]=E?((_.map||0)*512+E[0]*510)/2048:0,o[b++]=E?(1352+E[1]*690)/2048:0;let C=.85+.28*Math.max(0,A.x*.43+A.y*.4+A.z*.7);for(let N=0;N<3;N++)o[b++]=E?C:_.color?.[N]??.4;o[b++]=E?10:0,o[b++]=1}Hm(x,o)}return{set:c,start:u,arm:h,draw:g,get external(){return!r.study}}}var Ri={pet:[["\u539F\u7248 \xB7 \u6728\u7BB1"],["\u94DC\u7B8D\u517D \xB7 \u6A61\u6728\u7360\u7259","iron","Grab3D","https://grab3d.com/models/creatures/treasure-chest-mimic/"],["\u957F\u820C\u5323 \xB7 \u9AB7\u9AC5\u9501","fang","Mint","https://mint.gg/free-3d-models/fantasy-mimic-chest"],["\u72EC\u773C\u5323 \xB7 \u7A83\u91D1\u8005","coffer","Quaternius","https://poly.pizza/m/B8HrWzkuNp"]],rival:[["\u539F\u7248 \xB7 \u9ED1\u888D\u65C5\u4EBA"],["\u65E0\u9762\u6301\u9570\u8005","shade","Mint","https://mint.gg/free-3d-models/grim-reaper-character"],["\u8346\u51A0\u5DEB\u5996","crown","Mint","https://mint.gg/free-3d-models/lich-undead-sorcerer"],["\u8499\u9762\u6E38\u76D7","thief","Grab3D","https://grab3d.com/models/characters/hooded-rogue/"]]};function Vm({points:s,indices:e,maps:t},n){let i=new w,r=new w;for(let c of s)c.n=new w,c.out=new w;for(let c=0;c<e.length;c+=3){let l=s[e[c]],u=s[e[c+1]],h=s[e[c+2]],d=i.subVectors(u.pos,l.pos).cross(r.subVectors(h.pos,l.pos)).normalize();l.n.add(d),u.n.add(d),h.n.add(d)}for(let c of s)c.n.normalize();let o=new Float32Array(e.length*13),a=!0;return{key:n,paint(c,l,u,h){let[d,f,p,m]=u?[1538,676,506,324]:[2,1352,508,686];(a||l.dirty)&&(l.getContext("2d").drawImage(t[0],d,f,p,m),a=!1,l.dirty=!0);for(let x of s)h(x);let g=0;for(let x of e){let v=s[x],{uv:T,n:b,out:S,k:_}=v;o[g++]=S.x,o[g++]=S.y,o[g++]=S.z,o[g++]=b.x,o[g++]=b.y,o[g++]=b.z,o[g++]=(d+Le(T[0])*p)/2048,o[g++]=(f+Le(T[1])*m)/2048,o[g++]=_,o[g++]=_,o[g++]=_,o[g++]=10,o[g++]=1}c.triangles(o)}}}var Ms=new Map;async function Gm(s){if(!Ms.has(s)){let e=fetch("./reliquary/"+s+".glb").then(t=>{if(!t.ok)throw Error("HTTP "+t.status);return t.arrayBuffer()}).then(bs).then(t=>Vm(t,s));Ms.set(s,e),e.catch(()=>Ms.delete(s))}return Ms.get(s)}function xh(s,e,t,n){let i,r,o,a=!1,c={},l={};function u(){for(let f of["pet","rival"]){let p=t.kit[f],m=Ri[f][p][1]||"";l[f]!==m&&(l[f]=m,f==="pet"?r=null:(a=!1,i=null,e?.set()),c[f]=m?"\u8BFB\u53D6\u4E2D":"\u539F\u7248",m&&Gm(m).then(g=>{l[f]===m&&(f==="pet"?r=g:i=g,s.dirty=!0,c[f]="\u5DF2\u5C31\u7EEA",n(c))}).catch(()=>{l[f]===m&&(c[f]="\u8F7D\u5165\u5931\u8D25\uFF0C\u5DF2\u56DE\u9000\u539F\u7248",delete l[f],n(c))}))}n(c)}let h={get external(){return!!i||!!e?.external},start(f,p,m,g,x){if(!i)return e?.start(f,p,m,g,x);let v=Wa(f,p);return o={p:f,d:p,mid:m,yaw:g,tilt:x,g:v},v},arm(...f){i||e?.arm(...f)},draw(f){if(!i)return e?.draw(f);let{p,mid:m,yaw:g,tilt:x,g:v,d:T}=o,b=i.key==="thief",S=i.key==="crown",_=g+Ve*p.modelYaw,y=p.modelSize*p.bodyScale,E=v*(p.gesture===3?.22:.042)+T.sit*(1-T.sit)*.33,A=Math.sin(_),C=Math.cos(_),N=Ve*p.headTurn*v,R=Math.cos(N),U=Math.sin(N),O=x*.65+.04*v,P=Math.cos(O),z=Math.sin(O);i.paint(f,s,!1,G=>{let L=G.pos,I=G.n,H=L.x+(S?.21:0),k=L.y-.52,X=L.z,K=le((k-2.68)/.84)*(1-le((Math.abs(H)-.82)/.65)),j=H*p.hood,oe=(k-3)*z+X*P;H+=(R*j+U*oe-H)*K,k+=((k-3)*P-X*z+3-k)*K,X+=(oe*R-j*U-X)*K;let Q=le((Math.abs(L.x)-.99)/.6)*(1-le((k-1.8)/1.3));b?(X+=Q*(1.8*T.sit+.32*Math.sin(T.step*12)*Math.sign(H)),k+=Q*(.34*T.sit+v*(H<0?.51:.02)),H-=Math.sign(H)*Q*.35*T.sit):p.gesture===2&&(k+=Q*v*.21),X+=E*k,G.out.set(m[0]+y*(H*C+X*A),m[1]+y*k,m[2]+y*(X*C-H*A));let Ee=Math.pow(1-Math.abs(I.z),3),He=b?1-t.kit.veil*K*le((k-3.02)/.59):1;G.k=He*t.kit.rivalLight*(.55+.68*Math.max(0,-.67*I.x+.38*I.y+.44*I.z)+Ee*p.edgeLight*.94)})}};function d(f,p,m,g,x,v){if(!r)return;let T=p.petScale*(1-.17*v),[b,,S]=lt(p.petTurn,0),_=[p.petX-3.6*v,.025,p.petZ-1.84*v],y=r.key==="coffer",E=r.key==="fang",A=y?7.14:E?6.64:5.96,C=T*(y?.217:.179),N=Math.sin(m*2.4)*.019+.093*g-.084*x,R=(g-.42)*p.gape*Ve*.5+.029*Math.sin(m*2.1),U=Math.cos(R),O=Math.sin(R),P=y?1.7:3.1,z=F(F(_,[0,1,0],(A+N*4)*C),S,(y?1.85:3.07)*C);return f.contact([_[0],.03,_[2]],2.93*T,2.52*T,.94),r.paint(f,s,!0,G=>{let L=G.pos,I=G.n,H=L.x,k=L.y+4.5,X=L.z,K=le((k-A+1.1)/2.2)*(y?1-le((Math.abs(H)-2.14)/.73):1),j=X+P;k+=((k-A)*(U-1)+j*O)*K,X+=(j*(U-1)-(L.y+4.5-A)*O)*K,k*=1+N,G.out.set(_[0]+C*(b[0]*H+S[0]*X),_[1]+C*k,_[2]+C*(b[2]*H+S[2]*X)),G.k=t.kit.petLight*(.63+.65*Math.max(0,-.51*I.x+.68*I.y+.54*I.z)+.3*g)}),f.glow(z,T*1.72,T*1.4,Z,Ge(p.petEye),.63*g),z}return{update:u,rig:h,pet:d,get custom(){return a},setCustom(f){l.rival="",a=!!f,i=null,e.set(f),s.dirty=!0,c.rival=a?"\u672C\u5730\u6A21\u578B":"\u539F\u7248",n(c)}}}var Pi={roll:["\u65B9\u5370","\u516D\u89D2\u9AB0\u5370","\u9AA8\u9AB0","\u53CC\u9AB0"],deck:["\u65B9\u5370","\u516D\u89D2\u724C\u5370","\u53E4\u8463\u724C\u5806","\u9519\u53E0\u724C\u5806"],ice:["\u65B9\u5370","\u516D\u89D2\u51B0\u5370","\u9EC4\u94DC\u55B7\u67AA","\u5BD2\u6676\u6CD5\u6756"],fight:["\u65B9\u5370","\u516D\u89D2\u5251\u5370","\u5F00\u6218\u94DC\u94C3","\u53CC\u5251\u5E95\u5EA7"]},Wm=Object.keys(Pi),Xa=2*Math.PI,Ii=[.076,.045,.045],qn=[.84,.51,.19],Ci=[.91,.81,.56],Xm=[.39,.047,.038],mn=[.36,.87,1],qa=(s,e,t)=>s.map((n,i)=>de(n,e[i],t)),Ya=s=>re(s,1/(Math.hypot(...s)||1));function _h(s,e){return[s.buttonX+s["markX"+e],0,s["markZ"+e]]}function yh(s,e){return s.buttons*s["markSize"+e]}function qm(s){let e=s.getContext("2d");return["M5 4H19V19H5ZM8 7H10V9H8ZM14 7H16V9H14ZM11 10H13V13H11ZM8 14H10V16H8ZM14 14H16V16H14Z","M3 6H5V20H15V22H3ZM6 4H8V17H18V19H6ZM9 2H21V16H9ZM11 4V14H19V4ZM15 5L18 9L15 13L12 9Z","M11 1H13V5L16 2L17 4L13 8V11H16L20 7L22 9L19 11H23V13H19L22 15L20 17L16 13H13V16L17 20L15 22L13 19V23H11V19L9 22L7 20L11 16V13H8L4 17L2 15L5 13H1V11H5L2 9L4 7L8 11H11V8L7 4L9 2L11 5Z","M2 2L7 3L18 15L20 13L22 15L19 18L22 21L20 23L17 20L14 23L12 21L15 18L3 7ZM22 2L21 7L15 13L12 10L17 3ZM3 14L5 16L9 12L12 15L8 19L10 21L8 23L5 20L3 23L1 21Z"].map((n,i)=>{let r=1800+i%2*120,o=1016+(i>>1)*154;return e.save(),e.translate(r,o),e.scale(4.8,4.8),e.fillStyle=i===2?"#c6ffff":"#ffe39b",e.fill(new Path2D(n),"evenodd"),e.restore(),[r,o,r+115,o+115].map(a=>a/2048)})}function vh(s,e,t,n,i){let r=.85*t;s.box(e,r,r,r,n,i,14);for(let o=0;o<3;o++)for(let a of[-1,1]){let c=n[o],l=n[(o+1)%3],u=re(n[(o+2)%3],a),h=F(e,u,t*.5),d=a>0?[5,4,2][o]:[2,3,5][o];s.panel(h,r,r,[c,l,u],i,14);for(let p of[-1,1]){let m=Ya(F(l,u,-p)),g=Ya(F(u,l,p)),x=F(F(e,u,t*.4625),l,t*.4625*p);s.panel(x,r,.107*t,[c,m,g],i,13),s.box(F(x,c,p*t*.42),.086*t,.109*t,.072*t,[c,m,g],qn,13)}let f=d===2?[-4,4]:d===3?[-4,0,4]:d===4?[-4,-2,2,4]:[-4,-2,2,4,0];for(let p of f){let m=Math.round(p/3),g=p-m*3,x=F(F(h,c,t*g*.251),l,t*m*.251);s.panel(F(x,u,.002*t),.144*t,.144*t,[c,l,u],qn,13),s.panel(F(x,u,.004*t),.113*t,.113*t,[c,l,u],Ii,8),s.panel(F(x,u,.006*t),.113*t,.113*t,pe([c,l,u],Math.PI/4),Ii,8)}}}var Za=(s,e)=>({refresh:s.drawTime,ice:s.sprayTime,fight:s.ringTime})[e];function bh(s,e){let t=qm(s),n;function i(a,c,l){if(!l.closeUp||l.t)return;let u=l.closeUp==="pet",h=u?[c.petX,.87*c.petScale,c.petZ]:[c.buttonX,.35,0];a.d=(u?6.15:10.2)*l.orbit[2],a.basis=lt((u?c.petTurn:0)+l.orbit[0],Math.min(88,Math.max(7,(u?24:54)+l.orbit[1]))),a.eye=F(h,a.basis[2],a.d)}function r(a,c,l,u,h,d){let f=l.kit,p=f[Wm[h]],m="b"+h,g=l.hover===m||l.pressed===m,x=l.fx,v=x?.elapsed??0,b=x?.type===["roll","refresh","ice","fight"][h]?Le(v/(Za(f,x.type)??.58)):0,S=Math.sin(Math.PI*b),_=yh(c,h)*d,y=_h(c,h),E=(c.buttonY*(g?1.27:1)+.065)*d,A=(L,I,H)=>F(y,[L,I,H],_),C=Ge(f.trim),N=g?re(C,1.65):C,R=(L,I,H=2,k=24,X=y)=>a.turn(X,L.map(([K,j])=>[K*_,j*_]),I,H===2?13:H,k),U=(L,I,H=Z)=>a.panel(L,_*I,_*I,H,re([1,1,1],g?1.48:1.06),10,t[h]),O=F(y,Mn,E);if(h===2&&(n=O),!p)return!1;let P=h===2?l.locked?mn:[.1,.26,.36]:h===3?Xm:h===1?[.13,.27,.21]:[.36,.19,.085],z=h===1&&p>1?1.37:1.15;if(a.contact(F(y,Mn,.021),_*1.87,_*1.69,.93),u||a.targets.push([m,F(O,Mn,_*(p===1?.02:.24)),_*1.19,_*z,Z]),(g||S)&&a.glow(A(0,.075,0),_*2.35,_*2.35,Z,h===2?mn:C,.42+.61*S),p===1){let L=E/_*(l.pressed===m?.48:1-.51*S);return R([[.61,0],[.65,.054],[.61,.085],[.48,.09],[0,.09]],N,2,6),R([[.57,.078],[.57,L+.026],[.53,L+.062],[0,L+.062]],Ii,0,6),R([[.55,L+.027],[.54,L+.066],[.45,L+.087],[0,L+.087]],N,2,6),R([[.45,L+.088],[0,L+.088]],P,l.locked&&h===2?8:0,6),U(A(0,L+.096,0),.59,pe(Z,h===0?Xa*le(b):.11*Math.sin(b*Xa))),!0}if(h===1){let L=f.stack;for(let I=0;I<L;I++){let H=.09+(p===3?.29:.038)*Math.sin(I*28.51)+.17*S*I/L,k=A(.017*Math.cos(I*4),.043+I*.034,0),X=pe(Z,H);a.box(k,.925*_,1.25*_,.035*_,X,I%3===0?[.55,.33,.17]:Ci,14),(I===L-1||p===3)&&a.panel(F(k,Mn,.019*_),.935*_,1.265*_,X,re([1,1,1],g?2.1:1.55),10,Ke(17))}return!0}if(R([[.47,0],[.57,.04],[.54,.098],[.48,.12],[0,.12]],N,2,12),R([[.47,.12],[.43,.151],[0,.151]],Ii,0,12),R([[.415,.149],[.402,.166],[0,.166]],P,0,12),h===0){let L=Xa*le(b);if(p===2)vh(a,A(0,.488+.54*S,0),.61*_,pe(Qt(Z,L),.22+L),Ci);else for(let I of[-1,1])vh(a,A(I*.216,.38+(.44+.17*I)*S,I*.114),.387*_,pe(Qt(Z,L*I),I*.23+L),I===1?Ci:qn)}else if(h===2){let K=function(j,oe,Q,Ee,He,ct,fe,_t=2){a.box(F(F(F(X,I,j*_),H,oe*_),k,Q*_),Ee*_,He*_,ct*_,L,fe,_t===2?13:_t)};var G=K;let L=pe(Z,.44-.41*S),[I,H,k]=L,X=A(.08*S,.34+.35*S,.03);if(p===2){K(.28,-.2,0,.19,.43,.16,[.34,.18,.085],14);for(let j=0;j<4;j++)K(.28,-.195-j*.055,.087,.16,.022,.025,C);K(.28,-.412,0,.2,.05,.175,C),K(.1,-.172,0,.052,.135,.068,C),K(.093,.05,0,.75,.224,.246,N),K(.405,.05,.01,.104,.26,.256,Ii,0),K(.068,.106,.145,.368,.14,.108,l.locked?mn:[.13,.65,.93],8),K(.06,.141,.205,.292,.032,.013,[.78,1,1],8);for(let[j,oe]of[[.137,.13],[.112,.18],[.094,.22],[.081,.255],[.059,.275]])a.turn(F(F(X,I,.28*_),k,oe*_),[[j*_,0],[j*_,.046*_],[0,.051*_]],oe<.16?N:mn,oe<.16?13:8,10);K(-.007,.248,0,.184,.046,.071,C);for(let j of[-.14,.27])K(j,.079,.14,.047,.238,.145,N);for(let[j,oe,Q]of[[-.31,.19,.124],[-.43,.083,.196],[-.503,.09,.253]])K(j,.05,0,oe,Q,Q,qn);K(-.55,.05,0,.025,.19,.17,mn,8)}else{K(.15,0,0,.83,.1,.11,qn);for(let j=0;j<3;j++)K(.47-j*.09,0,0,.036,.155,.15,N);a.box(F(X,I,-.32*_),.317*_,.317*_,.281*_,pe(L,Math.PI/4),mn,8),U(F(F(X,I,-.32*_),k,.146*_),.34,L)}n=F(F(X,I,-.54*_),H,.046*_),a.glow(n,_*.67,_*.67,Z,mn,l.locked?.86:.38)}else if(p===2){let L=-.092*Math.sin(b*4*Math.PI)*S,I=A(0,L,0);R([[.415,.161],[.459,.224],[.4,.27],[.334,.29],[.326,.46],[.297,.56],[.26,.618],[.181,.67],[.089,.69],[0,.69]],N,2,32,I),R([[.339,.338],[.337,.375],[.326,.389]],Ii,0,32,I),R([[.119,.681],[.123,.713],[.055,.737],[.055,.831],[.154,.842],[.171,.9],[.121,.938],[0,.94]],qn,2,16,I),S&&a.glow(A(0,.33,0),3*_,3*_,Z,qn,S)}else for(let L of[-1,1]){let I=pe(Z,L*(.685-.44*S)),H=A(0,.29+L*.056+.33*S,0),k=(X,K,j,oe)=>a.box(F(H,I[1],X*_),K*_,j*_,.084*_,I,oe,13);k(.124,.127,.727,Ci),k(.489,.071,.098,Ci),k(-.29,.38,.07,N),k(-.413,.069,.181,[.29,.12,.081]),k(-.536,.126,.095,N)}return!0}function o({m:a,cam:c},l,u,h,d){let f=u.fx,p=u.kit;if(!f)return;if(f.type==="refresh"&&p.deck>=2){let S=f.elapsed/p.drawTime;if(S<.32)return le(S/.32);let _=Le((S-.32-.1*d)/.38),y=le(_);if(!_)return 1;let E=yh(l,1),A=F(_h(l,1),Mn,(.12+p.stack*.034)*E);h.center=F(qa(A,h.center,y),Mn,Math.sin(Math.PI*_)*.8),h.size=de(.58*E,h.size,y);let C=h.axis,N=Qt(pe(Z,.09),Math.PI*(1-y)),R=Qt(C,Math.PI*(1-y));if(h.axis=N.map((U,O)=>Ya(qa(U,R[O],y))),_<.49){let U=[h.axis[0],re(h.axis[1],-1),re(h.axis[2],-1)];a.panel(F(h.center,U[2],l.thick*h.size*.52),l.width*h.size,l.length*h.size,U,Ci,10,Ke(17))}return 0}if(f.type!=="ice"||!n)return;let m=Le(f.elapsed/p.sprayTime),g=(u.handCards.length-d-1)*.13,x=(m-g)/.58;if(x<=0||x>=1)return;let v=f.locked?[1,.69,.27]:mn,T=F(h.center,h.axis[2],.126);for(let S=0;S<p.mist;S++){let _=x*1.45-S/p.mist*.47;if(_<0||_>1)continue;let y=S*2.4+m*.79,E=_*(.09+S%12*.076),A=F(F(qa(n,T,_),c.basis[0],E*Math.cos(y)),c.basis[1],E*Math.sin(y)),C=(1-.62*_)*Math.sin(x*Math.PI);if(a.glow(A,.21+_*.24,.21,c.basis,v,C*.63),S%6===0){let N=pe(c.basis,y);a.panel(A,.118,.026,N,v,8),a.panel(A,.026,.118,N,v,8)}S%4===0&&a.panel(A,.069,.043,pe(c.basis,y),v,8)}let b=le((x-.48)*3.5)*(1-le((x-.84)/.16));if(b){a.glow(T,2.2,2.76,h.axis,v,b*.38);let[S,_]=h.axis,y=l.width*h.size,E=l.length*h.size;for(let A of[-1,1])a.panel(F(T,S,A*y*.496),.046*b,E,h.axis,v,8),a.panel(F(T,_,A*E*.496),y,.046*b,h.axis,v,8)}}return{hand:o,camera:i,tool:r}}var Ka=[["\u7126\u7CD6\u6728\u523B","#090609","#26131a","#58271b","#a24c22","#e89948","#ffe7a7"],["\u5B54\u96C0\u94DC\u7EFF","#06090c","#101e23","#1e403d","#60756a","#c2995e","#ffedb9"],["\u51B7\u6708\u94F6\u76D0","#07060f","#1b192e","#3c3b58","#5e7990","#b4c5c1","#fff1db"],["\u8D64\u8721\u5C01\u5370","#080507","#291118","#622026","#a54432","#ee9054","#ffe8ba"]],Ym=`
 if(id==13||id==14){
  vec3 r=reflect(-v,n);
  float sky=max(0.,n.y*.5+.5);
  float slope=dot(n,normalize(vec3(-.5,.83,.33)));
  float strip=pow(max(0.,1.-abs(r.x+.32*r.z+.1)),11.);
  float stripe=pow(max(0.,1.-abs(r.x-.42*r.z-.51)),18.);
  float edge=pow(1.-abs(dot(n,v)),3.);
  float patina=.92+.08*sin(dot(P,vec3(321.,121.,273.)));
  vec3 bounce=vec3(1.,.87,.76)*(.19+.26*sky+.37*max(0.,slope));
  float reflection=metal*(.58*strip+.34*stripe+edge*.6);
  if(id==13)rgb=albedo*patina*(bounce+reflection)+vec3(.87,.71,.45)*reflection*.32+spec*.39;
  else rgb=albedo*(bounce+.1)+spec*.3;
 }
`,Zm=`
uniform vec3 inks[6];
uniform vec4 grade,finish;
uniform vec2 layoutSize;
vec2 samplePoint(vec2 frag){
 if(frag.x<finish.w*layoutSize.x||grade.x==0.)return frag/layoutSize;
 return (floor(frag/grade.y)+.5)*grade.y/layoutSize;
}
float luma(vec3 c){return dot(c,vec3(.25,.63,.12));}
vec3 gradeColor(vec3 src,vec2 frag){
 if(grade.x==0.||frag.x<finish.w*layoutSize.x)return src;
 if(finish.w>0.&&frag.x-finish.w*layoutSize.x<1.)return vec3(.96,.72,.33);
 vec3 c=max(src*grade.z,vec3(0.));
 float y=luma(c);
 // A stationary 4x4 ordered screen, evaluated on the same grid as the image.
 const int b[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
 ivec2 q=ivec2(mod(floor(frag/grade.y),4.));
 float d=(float(b[q.x+q.y*4])+.5)/16.-.5;
 float level=clamp(pow(y,.88),0.,1.)*grade.w;
 float band=clamp(floor(level+.5+finish.x*d)/grade.w,0.,1.)*5.;
 int k=min(4,int(band));
 vec3 ink=mix(inks[k],inks[k+1],band-float(k));
 float frost=smoothstep(.08,.45,src.b-src.r)*smoothstep(.22,.66,src.b);
 vec3 toned=mix(ink,c,mix(finish.y,1.,frost*.85));
 // Recover the continuous high end from pre-posterization light, including
 // colored flame tips and metal glints. Leave the dark ink floor intact.
 float peak=max(c.r,max(c.g,c.b));
 float mask=smoothstep(.57,1.09,peak)*finish.z;
 vec3 shoulder=min(c,.82)+.18*(1.-exp(-max(c-.82,vec3(0.))*5.5));
 vec3 restored=mix(toned,max(toned,shoulder),mask);
 return mix(src,restored,grade.x);
}`,xr=s=>s.swatches??Ka[s.palette].slice(1);function Mh(s){return{material:Ym,shader:Zm,apply(e,t,n,i){let{kit:r,compare:o}=s;e.uniform2f(t.layoutSize,n,i),e.uniform4f(t.grade,o==="raw"?0:r.mix,r.pixel,r.gain,r.bands-1),e.uniform4f(t.finish,r.dither,r.color,r.glints,o==="split"?r.divider/100:0),e.uniform3fv(t["inks[0]"],xr(r).flatMap(Ge))}}}var $a=s=>s.map(e=>e[0]),Ss={\u6A21\u578B\u4E0E\u684C\u6E38\u9053\u5177:[["pet","\u5B9D\u7BB1\u602A",1,$a(Ri.pet)],["rival","\u5BF9\u624B",1,$a(Ri.rival)],["roll","\u6447\u76D8",2,Pi.roll],["fight","\u5F00\u6218",2,Pi.fight],["deck","\u62BD\u724C",2,Pi.deck],["ice","\u51BB\u7ED3",2,Pi.ice]],\u8272\u76D8\u4E0E\u9AD8\u5149:[["palette","\u5370\u5237\u8272\u76D8",0,$a(Ka)],["mix","\u8272\u76D8\u5F3A\u5EA6",.88,0,1,.01],["gain","\u5165\u8272\u66DD\u5149",1.43,.45,3,.01],["bands","\u660E\u5EA6\u8272\u9636",16,4,48,1],["pixel","\u50CF\u7D20\u5C3A\u5BF8",1,1,5,1,"px"],["dither","\u6297\u8272\u5E26\u6296\u52A8",.74,0,1,.01],["glints","\u9AD8\u5149\u590D\u539F",.9,0,1,.01],["color","\u539F\u8272\u4FDD\u7559",.18,0,1,.01],["divider","\u5206\u5C4F\u4F4D\u7F6E",50,1,99,1,"%"]],\u9053\u5177\u7EC6\u8282\u4E0E\u8282\u594F:[["trim","\u91D1\u5C5E\u5305\u8FB9","#daa353"],["petLight","\u5B9D\u7BB1\u8865\u5149",1.18,.2,3,.02],["rivalLight","\u5BF9\u624B\u8865\u5149",1.38,.2,4,.02],["veil","\u6E38\u76D7\u906E\u9762",.98,0,1,.01],["stack","\u5806\u53E0\u5F20\u6570",11,4,19,1],["drawTime","\u62BD\u724C\u65F6\u957F",1,.45,2.5,.05,"s"],["sprayTime","\u55B7\u5C04\u65F6\u957F",1.15,.4,3,.05,"s"],["mist","\u51B0\u96FE\u7C92\u5B50",60,4,120,1],["ringTime","\u5F00\u6218\u524D\u594F",.55,.25,1.5,.05,"s"]]},Sh=Object.values(Ss).flat(),Xt=Object.fromEntries(Sh.map(([s,,e])=>[s,e])),Ts=[["\u70DB\u5F71",{...Xt}],["\u94DC\u7EFF",{...Xt,pet:2,rival:2,roll:1,fight:1,deck:3,ice:3,palette:1,trim:"#bf9a62",bands:14,color:.11,gain:1.51}],["\u51B7\u94F6",{...Xt,pet:3,rival:3,roll:3,fight:3,deck:2,ice:2,palette:2,trim:"#abc5d7",bands:22,color:.29,gain:1.37}],["\u516D\u89D2\u5370",{...Xt,pet:2,rival:1,roll:1,fight:1,deck:1,ice:1,palette:3,trim:"#cb8752",bands:12}],["\u539F\u7248",{...Xt,pet:0,rival:0,roll:0,fight:0,deck:0,ice:0,mix:0}]];function Th(s){if(s===void 0)return{...Xt};if(!s||typeof s!="object"||Array.isArray(s))throw Error("\u9053\u5177\u914D\u7F6E\u65E0\u6548");let e={...Xt};for(let[t,n,i,r,o,a]of Sh){if(!Object.hasOwn(s,t))continue;let c=s[t];if(!(typeof i=="string"?typeof c=="string"&&/^#[a-f\d]{6}$/i.test(c):Array.isArray(r)?Number.isInteger(c)&&c>=0&&c<r.length:Number.isFinite(c)&&c>=r&&c<=o&&(a!==1||Number.isInteger(c))))throw Error(n+" \u8D85\u51FA\u8303\u56F4");e[t]=c}if(Object.hasOwn(s,"swatches")){let t=s.swatches;if(!Array.isArray(t)||t.length!==6||!t.every(n=>typeof n=="string"&&/^#[a-f\d]{6}$/i.test(n)))throw Error("\u8BF7\u63D0\u4F9B\u516D\u4E2A\u6709\u6548\u8272\u503C");e.swatches=[...t]}return e}function Eh(s,e){for(let t of["pet","rival"]){let n=document.getElementById(t+"-source"),[,i,r,o]=Ri[t][s.kit[t]];if(n.replaceChildren(),i){let a=document.createElement("a");a.href=o,a.rel="noopener",a.target="_blank",a.textContent=r+" \xB7 CC0 \u2197",n.append(a)}n.append(e[t])}document.getElementById("modelstate").textContent=s.kit.rival?Ri.rival[s.kit.rival][0]+" \xB7 "+e.rival:"\u5185\u7F6E\u539F\u753B\u6A21\u578B \xB7 \u4E5D\u9AA8\u9ABC"}function wh(s){let e=xr(s),t=document.getElementById("inks");Array.from(t.children).forEach((n,i)=>{n.value!==e[i]&&(n.value=e[i]),n.style.backgroundColor=e[i]}),document.getElementById("reset-inks").disabled=!s.swatches}var D=s=>document.getElementById(s),Pe=D("stage");sc("table");document.querySelector("nav [aria-current]").removeAttribute("aria-current");document.querySelector(".studionav").insertAdjacentHTML("beforeend",'<a href="./reliquary/index.html#props" aria-current="page">\u9053\u5177\u4E0E\u8272\u76D8</a>');document.querySelector("nav [aria-current]").scrollIntoView({block:"nearest",inline:"nearest"});var Ph="rollbound.table.reliquary.1",Yn=[],Yt=Hs(JSON.stringify(rc)),ws={markX2:.75,markZ2:.58},V={...Yt,...ws},Lh={...Xt},xt,yr=s=>JSON.stringify({version:"RB3D-1",table:s,kit:M.kit}),tc=s=>[Hs(s),Th(JSON.parse(s).kit)];try{let s=localStorage.getItem(Ph)??localStorage.getItem("rollbound.table.laboratory.1")??localStorage.getItem("rollbound.table.audience.1")??localStorage.getItem("rollbound.table.1");s&&([V,Lh]=tc(s),!JSON.parse(s).kit&&V.markX2===Yt.markX2&&V.markZ2===Yt.markZ2&&Object.assign(V,ws))}catch{D("saved").textContent="\u672C\u673A\u8349\u7A3F\u4E0D\u53EF\u8BFB"}var gn,_r=0,Ja=0,_n=0,Se=!0,M={...$s(),kit:Lh,compare:"ink",orbit:[0,0,1],fold:0,raised:[],spinAt:-1,hover:null,pressed:null,cursor:0,t:0,play:!0,entry:!0,spin:0,bump:0},Dh,Es,As=!1;function Zt(){clearTimeout(Dh),Es=null,M.inspect=null,Se=!0}function Nh(s,e,t){M.inspect==="sample"&&!t||!t&&Es===s||(Zt(),!(!/^[hs]\d+$/.test(s)||M.fx||M.t||M.chosen>=0)&&(s[0]==="s"&&!M.slots[+s.slice(1)]||(Es=s,Dh=setTimeout(()=>{Es!==s||M.t||M.fx||M.drag||M.watch||(M.inspect=s,M.inspectX=e-Pe.getBoundingClientRect().left,As=t,Se=!0)},t?V.pressMs:V.hoverMs))))}function vr(){M.fx?.type==="roll"&&(M.fx.commit&&!M.fx.rotated&&(M.slots=Oi(M.fx.slots)),M.fx.commit||(M.slots=M.fx.slots)),M.fx?.type==="refresh"&&(M.handCards=M.fx.next,M.cycles++),M.fx?.type==="ice"&&(M.locked=!M.fx.locked),M.fx=null,M.spinAt=-1}function Uh(s){return!(s.type==="refresh"&&M.kit.deck<2)&&Za(M.kit,s.type)||_c(V,s.type,s.slots.filter(Boolean).length)}function Ct(s,e=!1){let t=M.closeUp;e?M.entry&&(M.cursor=be(V).ready,M.entry=M.play=!1):Ye(be(V).ready),M.closeUp=s==="roll"?t:null,Zt(),_n=0,M.fx={type:s,elapsed:0,paused:!1,slots:[...M.slots],commit:e,locked:M.locked},s==="refresh"&&(M.fx.hand=M.handCards,M.fx.next=Array.from({length:4},(n,i)=>vn[(9+4*M.cycles+i)%vn.length])),M.spinAt=s==="roll"?1:-1,M.chosen=-1,M.slides.clear(),M.hover=null,Se=!0}function Fh(s){let e=M.fx;if(!e)return;let t=e.slots.filter(Boolean).length,n=Uh(e);if(e.paused?e.fraction!=null&&(e.elapsed=n*e.fraction):e.elapsed+=s*V.speed,e.type==="refresh"&&M.kit.deck>=2&&(M.handCards=e.elapsed>=n*.32?e.next:e.hand),e.type==="ice"&&(M.locked=e.elapsed>=n*.82?!e.locked:e.locked),e.type==="roll"&&(e.rotated=e.elapsed>=Ui(V,t).landed,M.slots=e.rotated?Oi(e.slots):e.slots,M.fold=Math.min(1,e.elapsed*1e3/V.foldMs)),e.elapsed>=n&&!e.paused){if(e.type==="roll"&&(e.commit=!0),vr(),e.type==="fight"){Ye(be(V).ready,!0);return}It(e.type==="ice"?M.locked?"\u5DF2\u51BB\u7ED3\u624B\u724C":"\u5DF2\u89E3\u9664\u51BB\u7ED3":e.type==="refresh"?"\u5DF2\u5237\u65B0\u624B\u724C":e.type==="roll"?"\u5410\u724C\u843D\u4F4D\uFF0C\u8054\u52A8\u5B8C\u6210":"\u6548\u679C\u9884\u89C8\u7ED3\u675F")}D("fxclock").value=st(e.elapsed/n),Se=!0}D("sample").onclick=()=>{let s=M.inspect==="sample";Ye(be(V).ready),s||(M.inspect="sample")};for(let s of["link","burn","roll"])D(s).onclick=()=>Ct(s);D("fxpause").onclick=()=>{M.fx&&(M.fx.paused=!M.fx.paused,M.fx.fraction=+D("fxclock").value,Se=!0)};D("fxclock").oninput=s=>{let e=+s.target.value;M.fx||Ct(Oh),M.fx.paused=!0,M.fx.fraction=e,M.fx.elapsed=e*Uh(M.fx),Fh(0)};var Oh="roll";function Km(){M.fx&&(Oh=M.fx.type),D("sample").classList.toggle("active",M.inspect==="sample");for(let s of["link","burn","roll"])D(s).classList.toggle("active",M.fx?.type===s);D("pet-lens").classList.toggle("active",M.closeUp==="pet"),D("tool-lens").classList.toggle("active",M.closeUp==="tools"),D("frost-test").textContent=M.locked?"\u89E3\u51BB":"\u51BB\u7ED3",D("bell-test").textContent=["\u5F00\u6218","\u6309\u5370\u5F00\u6218","\u6572\u94C3\u5F00\u6218","\u53CC\u5251\u5F00\u6218"][M.kit.fight],D("fxpause").disabled=!M.fx,D("fxpause").textContent=M.fx?.paused?"\u7EE7\u7EED":"\u6682\u505C"}var Ah=0;function kh(s){let e=Ja?Math.min(.15,(s-Ja)*.001):0;_r+=e,Ja=s;let t=tl(M,V,e)||M.play||M.spinAt>=0||M.slides.size>0;if(M.play){let a=be(V);M.cursor+=e*V.speed,M.entry&&M.cursor>=a.ready&&(M.cursor=a.ready,M.play=M.entry=!1),M.cursor>=a.total&&(D("loop").checked?M.cursor=0:(M.cursor=a.total,M.play=!1)),M.t=Math.max(0,M.cursor-a.ready)}Fh(e);let n=Pe.getBoundingClientRect(),i=Math.min(window.devicePixelRatio||1,V.limit/Math.max(n.width,n.height))/V.pixel,r=Math.max(1,Math.round(n.width*i)),o=Math.max(1,Math.round(n.height*i));(Se||t||!M.t&&s-Ah>41||Pe.width!==r||Pe.height!==o)&&(Ah=s,gn.render(V,M,_r,r,o),$m(),Se=!1),requestAnimationFrame(kh)}function $m(){Km();let s=be(V),e=M.cursor;D("time").value=e,D("readout").textContent=e.toFixed(2)+" / "+s.total.toFixed(2)+" s",D("play").textContent=M.play?"\u2161 \u6682\u505C":e===s.ready?"\u25B6 \u5F00\u6218":e<s.total?"\u25B6 \u7EE7\u7EED":"\u25B6 \u91CD\u64AD",D("walk").textContent=M.watch?"\u9000\u51FA\u65C1\u89C2":"\u65C1\u89C2\u8D70\u4F4D",D("walk").classList.toggle("active",M.watch);let t=e<s.seat?"shop":e<=s.ready?"seat":e<s.name?"portrait":e<s.returnAt?"identity":e<s.rise?"":e<s.charge?"stand":"battle";for(let n of D("shots").children)n.classList.toggle("active",t===n.id);D("cue").textContent=M.fx?{roll:"\u5B9D\u7BB1\u6447\u76D8",link:"\u8054\u52A8",burn:"\u6EB6\u89E3",refresh:"\u62BD\u724C",ice:"\u51B0\u971C",fight:"\u5F00\u6218"}[M.fx.type]:M.chosen>=0?"\u653E\u724C":Wc(V,e),_r>_n&&(D("status").textContent=M.fx?"\u62D6\u52A8\u6548\u679C\u8FDB\u5EA6\u53EF\u9010\u5E27\u9884\u89C8\u3002":M.inspect==="sample"?"\u8C03\u8282\u53F3\u4FA7\u6837\u724C\u53CA\u63CF\u8FF0\u53C2\u6570\uFF0C\u70B9\u300C\u6837\u724C\u300D\u6536\u8D77\u3002":M.hover?.[0]==="b"?$c[+M.hover[1]]||"\u91D1\u5E01":M.watch?"\u65C1\u89C2\u673A\u4F4D\u4EC5\u4F9B\u8C03\u52A8\u4F5C\uFF0C\u70B9\u300C\u5546\u5E97\u300D\u56DE\u5230\u73A9\u5BB6\u89C6\u89D2\u3002":M.t?"\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u5404\u6BB5\uFF0C\u70B9\u300C\u5546\u5E97\u300D\u8FD4\u56DE\u6574\u5907\u3002":M.drag?"\u5728\u8F6E\u76D8\u4E0A\u677E\u624B\uFF0C\u653E\u5165\u6700\u8FD1\u7A7A\u4F4D\u3002":M.chosen>=0?"\u9009\u4E2D\u540E\u70B9\u8F6E\u76D8\u653E\u724C\uFF0C\u70B9\u7A7A\u767D\u5904\u53D6\u6D88\u3002":e<s.seat?"\u7559\u610F\u684C\u6CBF\u7684\u5F71\u5B50\u4E0E\u53CC\u624B\u3002":"\u70B9\u300C\u5F00\u6218\u300D\u770B\u5BF9\u624B\uFF0C\u70B9\u300C\u5168\u6BB5\u300D\u4ECE\u5165\u5EA7\u5F00\u59CB\u3002")}function Ye(s,e=!1,t=!1,n=!1){let i=be(V);M.closeUp=null,M.cursor=Math.max(0,Math.min(i.total,s)),M.play=e,M.entry=t,M.watch=n&&M.cursor<=i.ready,M.t=Math.max(0,M.cursor-i.ready),Zt(),vr(),M.fold=0,M.raised=[],M.spinAt=-1,M.spin=M.bump=0,M.chosen=-1,M.hover=null,M.drag=null,M.target=-1,M.slides.clear(),Se=!0,_n=0}D("shop").onclick=()=>Ye(0,!0,!0);D("walk").onclick=()=>M.watch?D("seat").click():Ye(0,!0,!0,!0);D("seat").onclick=()=>Ye(be(V).ready);D("home").onclick=()=>Ye(0,!0);D("portrait").onclick=()=>Ye(be(V).portrait);D("identity").onclick=()=>Ye(be(V).shown+V.read*.33);D("battle").onclick=()=>Ye(be(V).hit+.39);D("stand").onclick=()=>Ye(be(V).rise+V.rise*.68+V.stagger*1.5);D("time").oninput=s=>Ye(+s.target.value,!1,M.watch&&+s.target.value<be(V).ready,M.watch);D("play").onclick=()=>Ye(M.cursor>=be(V).total?0:M.cursor,!M.play,M.entry,M.watch&&M.entry);function nc(){let s=be(V);D("time").max=s.total;let e=[[V.walk,"\u843D\u5EA7"],[s.ready,"\u62AC\u955C"],[s.name,"\u6D6E\u5B57"],[s.rise,"\u8D77\u8EAB"],[s.hit,"\u4EA4\u6218"]];D("cues").innerHTML=e.map(([t,n])=>'<span style="left:'+Math.max(5,100*t/s.total)+'%">'+n+"</span>").join(""),Se=!0}nc();async function Jm(){let s=new Image;s.src="./keeper-study.png";let[e]=await Promise.all([Xc(),s.decode().catch(()=>null)]),t=Zc(),n=s.naturalWidth?gh(t,s):null;t.grade=Mh(M),xt=xh(t,n,M,o=>{Eh(M,o),Se=!0}),M.studio={...bh(t,M),pet:xt.pet},xt.update();let i=D("modelstate");n||(i.textContent="\u539F\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u4F7F\u7528\u539F\u59CB\u9ED1\u888D"),D("modelinput").onchange=async o=>{let a=o.target.files[0];if(!(!a||!n)){o.target.value="",i.textContent="\u52A0\u8F7D\u5E76\u7ED1\u5B9A\u9AA8\u9ABC\u2026";try{let c=await bs(await a.arrayBuffer());Zn(),M.kit.rival=0,xt.setCustom(c),xn(),Li(),i.textContent="\u672C\u6B21\u9884\u89C8 \xB7 "+a.name,D("identity").click()}catch(c){i.textContent="\u5BFC\u5165\u5931\u8D25 \xB7 "+c.message}}},D("builtin").onclick=()=>{Zn(),M.kit.rival=0,xt.setCustom(),xn(),Li(),D("identity").click()},gn=pl(sl(Pe,t,e,qc()),D("visitor-name"),vn,wr,t,e,D("viewport"),xt.rig);let r=location.hash.slice(1);!r||r==="props"?D("seat").click():r==="play"?D("home").click():["sample","link","roll","burn","walk","seat","portrait","identity","stand","battle"].includes(r)&&D(r).click(),D("loading").hidden=!0,requestAnimationFrame(kh)}function It(s,e=1.4){D("status").textContent=s,_n=_r+e}function Zn(){let s=yr(V);s!==Yn.at(-1)&&Yn.push(s),Yn.length>40&&Yn.shift(),D("undo").disabled=!1}var Rh={...V};function jm(){let s=r=>{let{seat:o,ready:a,portrait:c,name:l,shown:u,returnAt:h,rise:d,deploy:f,charge:p,hit:m,total:g}=be(r);return[0,r.walk,o,a,c,l,u,h,d,f,p,m,g]},e=s(Rh),t=s(V),n=e.findLastIndex(r=>r<=M.cursor),i=n===e.length-1?0:(M.cursor-e[n])/(e[n+1]-e[n]);M.cursor=t[n]+i*((t[n+1]??t[n])-t[n]),M.t=Math.max(0,M.cursor-t[3]),Rh={...V}}function Bh(){xt?.update(),wh(M.kit);for(let s of D("sets").children){let e=Ts[+s.dataset.suite][1];s.classList.toggle("active",!M.kit.swatches&&Object.keys(e).every(t=>M.kit[t]===e[t]))}}function xn(){Bh();try{localStorage.setItem(Ph,yr(V)),D("saved").textContent="\u5DF2\u4FDD\u5B58\u81F3\u672C\u673A"}catch{D("saved").textContent="\u8BF7\u590D\u5236\u5907\u4EFD"}M.orbit=[V.orbitYaw,V.orbitPitch,V.orbitZoom],jm(),nc()}var zh=[];function Li(){M.orbit=[V.orbitYaw,V.orbitPitch,V.orbitZoom];for(let s of zh)s();D("undo").disabled=!Yn.length,nc()}for(let[s,e]of Object.entries({...Ss,...Vc})){let t=Object.hasOwn(Ss,s),n=document.createElement("details");if(n.innerHTML="<summary>"+s+"</summary>",t&&(n.className="kit"),n.open=t&&s!=="\u9053\u5177\u7EC6\u8282\u4E0E\u8282\u594F",D("controls").append(n),s==="\u5BF9\u624B\u6A21\u578B\u4E0E\u59FF\u52BF"){let i=document.createElement("div");i.className="model",i.innerHTML='<img src="./keeper-study.png" alt="\u9ED1\u888D\u5EFA\u6A21\u539F\u56FE"><div><a href="./keeper-study.png" download>\u4E0B\u8F7D\u539F\u56FE</a><a target="_blank" rel="noopener" href="https://studio.tripo3d.ai/">\u524D\u5F80 Tripo \u2197</a><label>\u5BFC\u5165 GLB<input id="modelinput" type="file" accept=".glb"></label><button id="builtin">\u8FD8\u539F</button></div><small id="modelstate">\u5185\u7F6E\u539F\u753B\u6A21\u578B \xB7 \u4E5D\u9AA8\u9ABC</small><small>\u5BFC\u5165\u6B63\u9762 A \u59FF\u52BF\u7684\u5168\u8EAB\u6A21\u578B\uFF0C\u4F7F\u7528\u5185\u5D4C\u8D34\u56FE\u3001\u672A\u538B\u7F29 GLB\u3002\u6309\u80A9\u8098\u4F4D\u7F6E\u81EA\u52A8\u7ED1\u5B9A\uFF0C\u5C40\u90E8\u53EF\u80FD\u9700\u4FEE\u6B63\u3002\u5916\u90E8\u6A21\u578B\u4EC5\u5728\u672C\u9875\u9884\u89C8\u3002</small>',n.append(i)}for(let[i,r,o,a,c,l,u]of e){let h=document.createElement("label");h.className="param";let d=document.createElement(Array.isArray(a)?"select":"input"),f=document.createElement("output");d.tagName==="SELECT"?a.forEach((g,x)=>d.add(new Option(g,x))):a==="text"?(d.type="text",d.maxLength=24,d.autocomplete="off"):typeof o=="string"?d.type="color":Object.assign(d,{type:"range",min:a,max:c,step:l}),d.dataset.key=i,d.setAttribute("aria-label",r);let p=()=>{let g=t?M.kit:V;d.value=g[i],f.textContent=d.type==="range"?g[i]+(u||""):""},m=!1;if(d.oninput=()=>{m||Zn(),m=!0;let g=t?M.kit:V;i==="palette"&&delete M.kit.swatches,g[i]=typeof o=="string"?d.value:+d.value,p(),xn(),t&&(i==="rival"?D("identity").click():i==="divider"?D("compare").querySelector("[data-mode=split]").click():(s==="\u6A21\u578B\u4E0E\u684C\u6E38\u9053\u5177"||i==="petLight")&&M.t?D("seat").click():(i==="rivalLight"||i==="veil")&&!M.t&&D("identity").click()),s==="\u5361\u724C\u9884\u5236\u4EF6"&&!M.inspect&&D("sample").click(),s==="\u5BF9\u624B\u6A21\u578B\u4E0E\u59FF\u52BF"&&!M.t&&D("identity").click(),s==="\u6218\u6597\u4E0E\u4F53\u578B"&&!M.t&&D("stand").click()},d.onchange=()=>{m=!1},a==="text"&&(d.onfocus=()=>{M.t||D("identity").click()}),zh.push(p),h.append(r,d,f),n.append(h),i==="pet"||i==="rival"){let g=document.createElement("div");g.className="source",g.id=i+"-source",n.append(g)}}}for(let s=0;s<6;s++){let e=document.createElement("input");e.type="color",e.title="\u8C03\u6574\u7B2C "+(s+1)+" \u6863 \xB7 \u4ECE\u6697\u5230\u4EAE",e.setAttribute("aria-label",e.title);let t=!1;e.oninput=()=>{t||Zn(),t=!0;let n=[...xr(M.kit)];n[s]=e.value,M.kit.swatches=n,M.compare==="raw"&&D("compare").querySelector("[data-mode=ink]").click(),xn()},e.onchange=()=>{t=!1},D("inks").append(e)}D("reset-inks").onclick=()=>{Zn(),delete M.kit.swatches,xn()};for(let[s,[e,t]]of Ts.entries()){let n=document.createElement("button");n.textContent=e,n.dataset.suite=s,n.onclick=()=>{Zn(),vr();let i=M.kit.ice===0?Yt:ws,r=t.ice===0?Yt:ws;V.markX2===i.markX2&&V.markZ2===i.markZ2&&(V.markX2=r.markX2,V.markZ2=r.markZ2),M.kit={...t},xt?.custom&&xt.setCustom(),xn(),Li()},D("sets").append(n)}for(let s of D("compare").children)s.onclick=()=>{M.compare=s.dataset.mode;for(let e of D("compare").children)e.classList.toggle("active",e===s);Se=!0};for(let[s,e]of[["pet-lens","pet"],["tool-lens","tools"]])D(s).onclick=()=>{let t=M.closeUp===e?null:e;Ye(be(V).ready),M.closeUp=t};D("deal-test").onclick=()=>{M.locked?It("\u8BF7\u5148\u89E3\u51BB"):Ct("refresh")};D("frost-test").onclick=()=>Ct("ice");D("bell-test").onclick=()=>Ct("fight");Bh();Li();matchMedia("(orientation:landscape) and (max-height:600px)").matches&&document.querySelector("main").scrollIntoView({block:"start"});function br(s,e){Zn(),e&&(vr(),xt?.custom&&xt.setCustom(),M.kit=e),V={...V,...s},xn(),Li()}D("reset").onclick=()=>br(Yt,{...Ts.at(-1)[1]});D("undo").onclick=()=>{Yn.length&&(vr(),[V,M.kit]=tc(Yn.pop()),xn(),Li())};var Ch=[{wood:2,stain:"#c39169",paper:"#eeb670",key:"#dba670",ambient:.32,sky:"#ffff00",fire:.9,flame:"#ff9d43",gold:"#d99b45",power:.52,vignette:.92},ks,{wood:1,stain:"#da8748",paper:"#ffc16a",key:"#ffc277",ambient:.21,sky:"#b192b7",fire:2,flame:"#ff9a44",gold:"#ffca67",power:1.35,vignette:.85,saturation:.47,glow:.74}];for(let s of D("looks").children)s.onclick=()=>{let e=new Set(Ch.flatMap(t=>Object.keys(t)));br(Object.fromEntries([...e].map(t=>[t,Ch[+s.dataset.look][t]??Gc[t]])))};function Hh(){D("json").value=yr(V),D("error").textContent="",D("transfer").open||D("transfer").showModal()}async function Qm(){try{await navigator.clipboard.writeText(yr(V)),It("\u5DF2\u590D\u5236\u684C\u9762\u65B9\u6848"),D("error").textContent="\u5DF2\u590D\u5236\u684C\u9762\u65B9\u6848"}catch{Hh(),D("json").select(),D("error").textContent="\u8BF7\u590D\u5236\u5DF2\u9009\u4E2D\u7684\u6587\u672C"}}D("file").onclick=Hh;D("close").onclick=()=>D("transfer").close();D("copy").onclick=D("copy2").onclick=Qm;D("import").onclick=()=>{try{br(...tc(D("json").value)),D("transfer").close(),It("\u5DF2\u8F7D\u5165\u684C\u9762\u65B9\u6848")}catch(s){D("error").textContent=s.message}};D("download").onclick=()=>{let s=document.createElement("a");s.href=URL.createObjectURL(new Blob([yr(V)],{type:"application/json"})),s.download="ROLLBOUND-table.json",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),5e3)};D("expand").onclick=()=>{D("player").classList.add("big"),Se=!0};D("leave").onclick=()=>{D("player").classList.remove("big"),Se=!0};window.addEventListener("keydown",s=>{if(!D("transfer").open){if(s.key==="Escape"){if(M.inspect){Zt();return}M.chosen>=0?(M.chosen=M.target=-1,M.drag=null,Ie=null,_n=0,Se=!0):D("leave").click()}s.code==="Space"&&s.target===document.body&&(s.preventDefault(),D("play").click())}});function ic(){let[s,e,t]=M.orbit;V.orbitYaw===s&&V.orbitPitch===e&&V.orbitZoom===t||br({orbitYaw:s,orbitPitch:e,orbitZoom:t})}function eg(){(M.watch||M.closeUp)&&D("seat").click(),M.orbit=[Yt.orbitYaw,Yt.orbitPitch,Yt.orbitZoom],ic(),Se=!0}D("resetview").onclick=eg;D("restart").onclick=()=>{Ye(0,!0,!0),Object.assign(M,$s()),It("\u6F14\u793A\u9635\u5BB9\u5DF2\u8FD8\u539F")};function Vh(s,e,t){let n=M.handCards[s];if(!n||M.play&&!M.entry||M.t)return;let{target:i,pose:r}=gn.dropInfo(V,M,e);if(i<0){M.chosen=-1,_n=0,M.slots.includes(null)||It("\u8F6E\u76D8\u5DF2\u6EE1\uFF0C\u672A\u8D2D\u4E70");return}if(M.money<wr(n)){M.chosen=-1,It("\u91D1\u5E01\u4E0D\u8DB3");return}let o=t?r:gn.handPose(s);M.money-=wr(n),M.slots[i]=n,M.handCards.splice(s,1),o&&M.slides.set(i,{pose:o,start:_r}),M.chosen=-1,It("\u68CB\u5B50\u5DF2\u653E\u5230\u684C\u4E0A")}function tg(s,e){if(!(M.t||M.play&&!M.entry||M.fx))if(s?.[0]==="b"){if(s==="b4")return;if(s==="b3"){Ct("fight",!0);return}if(s==="b2"){Ct("ice",!0);return}if(s==="b1"&&M.locked){It("\u8BF7\u5148\u89E3\u9664\u51BB\u7ED3");return}if(M.money<1){It("\u91D1\u5E01\u4E0D\u8DB3");return}M.money--,M.chosen=-1,s==="b0"?(M.slides.clear(),Ct("roll",!0)):Ct("refresh",!0)}else if(s?.[0]==="h"){let t=+s[1];M.chosen=M.chosen===t?-1:t,M.hover=null,_n=0}else M.chosen>=0?Vh(M.chosen,e,!1):s?.[0]==="s"&&M.slots[+s.slice(1)]?(br({source:+s.slice(1)+1}),Ct("link")):M.chosen=-1}var qt=new Map,Ie,ja;function Qa(s,e){let t=Pe.getBoundingClientRect();return[(2*(s-t.left)-t.width)/t.height,1-2*(e-t.top)/t.height]}function Gh(s,e){let t=Pe.getBoundingClientRect();return gn?.pick(2*(s-t.left)/t.width-1,1-2*(e-t.top)/t.height)}function ec(){let[s,e]=qt.values();return Math.max(2,Math.hypot(s.x-e.x,s.y-e.y))}function Wh(s){M.orbit[2]=Math.round(100*Math.min(1.65,Math.max(.62,s)))/100,Se=!0}var Ih;Pe.onwheel=s=>{s.preventDefault(),!M.watch&&(Wh(M.orbit[2]*Math.exp(s.deltaY*.001)),clearTimeout(Ih),Ih=setTimeout(ic,180))};Pe.onpointerdown=s=>{if(M.watch||!gn||s.button!==0||M.fx)return;As=!1,Zt(),Pe.setPointerCapture(s.pointerId);let e=s.clientX,t=s.clientY;if(qt.set(s.pointerId,{x:e,y:t}),qt.size>1){Zt(),M.target=M.chosen=-1,Ie=null,M.drag=M.pressed=null,ja=ec();return}let n=Gh(e,t);s.pointerType!=="mouse"&&Nh(n,e,!0),Ie={x:e,y:t,id:n,orbit:[...M.orbit]},M.pressed=n,Se=!0};Pe.onpointermove=s=>{if(M.watch)return;let e=s.clientX,t=s.clientY;if(qt.has(s.pointerId)&&qt.set(s.pointerId,{x:e,y:t}),qt.size>=2){Wh(M.orbit[2]*ja/ec()),ja=ec();return}if(Ie&&qt.has(s.pointerId)){let n=e-Ie.x,i=t-Ie.y;if(Math.hypot(n,i)>6&&(Ie.moved=!0,Zt()),!Ie.moved)return;Ie.id?.[0]==="h"?(M.chosen=+Ie.id[1],_n=0,M.drag=Qa(e,t),Se=!0):(M.orbit[0]=Math.round(((Ie.orbit[0]-n*.27)%360+540)%360-180),M.orbit[1]=Math.round(Math.max(-65,Math.min(75,Ie.orbit[1]+i*.21))),Se=!0)}M.target=M.chosen>=0&&gn?gn.dropInfo(V,M,Qa(e,t)).target:-1,M.hover=Gh(e,t),!Ie&&s.pointerType==="mouse"&&Nh(M.hover,e,!1),Pe.style.cursor=M.hover?"pointer":Ie?"grabbing":"grab"};function ng(s){if(qt.delete(s.pointerId),(As||s.pointerType!=="mouse")&&Zt(),!As&&Ie&&s.type==="pointerup"){let e=Qa(s.clientX,s.clientY);Ie.moved?M.drag&&Vh(M.chosen,e,!0):tg(Ie.id,e)}s.type==="pointercancel"&&(M.chosen=-1),qt.size||ic(),M.target=-1,Ie=null,M.pressed=M.drag=M.hover=null,Se=!0}Pe.onpointerup=Pe.onpointercancel=ng;Pe.oncontextmenu=s=>s.preventDefault();Pe.onpointerleave=()=>{M.inspect!=="sample"&&Zt(),M.hover=null,M.target=-1};Pe.addEventListener("webglcontextlost",s=>{s.preventDefault(),D("loading").hidden=!1,D("loading").textContent="\u56FE\u5F62\u8BBE\u5907\u6B63\u5728\u6062\u590D\u2026"});Pe.addEventListener("webglcontextrestored",()=>location.reload());Jm().catch(s=>{D("loading").textContent=s.message,console.error(s)});
