import{b as C}from"./c-chunk-3UJTL4QK.js";import{A as ue,B as Se,Ca as ze,K as ce,Ka as O,M as P,Na as me,O as pe,P as K,Qa as I,S as Ee,T as X,Wa as He,X as G,Xa as ke,Y as Me,Z as ve,_a as qe,b as le,ca as J,cb as Re,d as ye,ea as de,fb as De,ha as be,ka as B,na as fe,q as F,ra as Te,u as W,v as ge}from"./c-chunk-OWEUPXLK.js";var he=2048,Ce=768,Ae=24,Pe=1.4;var Q=[{veil:.7,sun:[.92,.42,.32],sunC:"#fff0dc",sunI:3.7,zen:"#2f6cb4",mid:"#79a9d6",lowS:"#ffe3bd",lowA:"#b9d0e4",horS:"#ffdcb0",horA:"#d3dbe4",glow:"#ffdca6",glowI:.5,lit:["#fff3df",1.32],shade:["#93a6c4",.8],cir:["#fff4e6",1.05],fogS:"#f3e3cb",fogA:"#bccfe0",fogD:1150,mist:1,env:.82,exp:1,lamp:0,star:0,moon:0,cover:.53,cirrus:.7},{veil:.6,sun:[.42,1.15,.62],sunC:"#fff4e2",sunI:4.2,zen:"#1f5cab",mid:"#4f8fd0",lowS:"#a9cbe8",lowA:"#9cc2e4",horS:"#d5e3ec",horA:"#cbdce9",glow:"#fff3da",glowI:.26,lit:["#fffaf0",1.5],shade:["#8599b8",.88],cir:["#ffffff",1.05],fogS:"#c3d6e4",fogA:"#b5cde0",fogD:2100,mist:0,env:.85,exp:.92,lamp:0,star:0,moon:0,cover:.55,cirrus:.55},{veil:.45,sun:[.47,.33,.9],sunC:"#ffdcb0",sunI:4.3,zen:"#28609f",mid:"#76a4cd",lowS:"#fbe0b4",lowA:"#b4c8d8",horS:"#ffc98a",horA:"#dbd2ca",glow:"#ffbe70",glowI:.75,lit:["#ffe2b4",1.5],shade:["#9a93ae",.8],cir:["#ffe9c8",1.15],fogS:"#f3c288",fogA:"#c3c4cf",fogD:2300,mist:.1,env:.95,exp:1.1,lamp:.28,star:0,moon:0,cover:.55,cirrus:.95},{veil:.3,sun:[.27,.05,.96],sunC:"#ff8a58",sunI:.95,zen:"#1c3f7a",mid:"#7d7fb0",lowS:"#ff9a62",lowA:"#a78bab",horS:"#ff5f22",horA:"#7a7096",glow:"#ff7a34",glowI:.7,lit:["#ff8a5c",1.15],shade:["#6b6496",.52],cir:["#ff9d86",.95],fogS:"#93646c",fogA:"#565a84",fogD:2300,mist:.3,env:.95,exp:1.42,lamp:1,star:.22,moon:0,cover:.575,cirrus:1.35},{veil:.6,sun:[-.3,.52,.8],sunC:"#9fb8ec",sunI:.62,zen:"#050b1d",mid:"#0c1836",lowS:"#1c2d50",lowA:"#172643",horS:"#263a5e",horA:"#1f3050",glow:"#7f98cc",glowI:.05,lit:["#8fa4d0",.24],shade:["#1a2744",.55],cir:["#5c70a0",.16],fogS:"#1e2e4c",fogA:"#18253f",fogD:1400,mist:.6,env:.75,exp:1.55,lamp:1.15,star:1,moon:1,cover:.47,cirrus:.4}],Le={spring:{tint:"#ffffff",haze:1,cover:0},summer:{tint:"#ffffff",haze:1,cover:0},autumn:{tint:"#fff3e2",haze:1.15,cover:.02},winter:{tint:"#eef3ff",haze:1.3,cover:.04}},Ue=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`,j=`${Ue}
uniform vec3 uZen,uMid,uLowS,uLowA,uHorS,uHorA,uGlow,uSunC,uSunD,uMoonD,uLit,uShade,uCir,uFogS,uFogA;
uniform float uBand,uGlowI,uStar,uMoon,uCirrus,uT,uDrift0,uDrift1,uFade,uFogD,uMist,uMistY,uSnow,uHaze,uVeil;
uniform sampler2D tCloud0,tCloud1;
vec2 cloudUV(vec3 d){float t=asin(clamp(d.y,0.,1.))*.63662;return vec2(atan(d.z,d.x)*.159155,(-.35+sqrt(.1225+2.6*t))/1.3);}
vec4 cloudAt(vec3 d,float wob){vec2 q=cloudUV(d);q.y=clamp(q.y+wob*.004,.002,.998);
  vec2 a=vec2(q.x+uDrift0+wob*.0011,q.y),b=vec2(q.x+uDrift1+wob*.0011,q.y);
  vec4 A=textureLod(tCloud0,a,0.);return uFade<=0.?A:mix(A,textureLod(tCloud1,b,0.),uFade);}
float sunSide(vec3 d){return dot(normalize(d.xz+1e-5),normalize(uSunD.xz+1e-5))*.5+.5;}
vec3 skyGrad(vec3 d){
  float y=max(d.y,0.),s=sunSide(d),w=s*s*(3.-2.*s);w=mix(w*.35,w,smoothstep(.75,1.,s));w=mix(w,w*w,.35);
  vec3 low=mix(uLowA,uLowS,w),hor=mix(uHorA,uHorS,w);
  float h=y*uBand;vec3 k=mix(hor,low,smoothstep(0.,.1,h));k=mix(k,uMid,smoothstep(.04,.3,h));k=mix(k,uZen,smoothstep(.2,.85,mix(h,y,.6)));
  float q=max(dot(d,uSunD),0.);
  return k+uGlow*uGlowI*(pow(q,5.)*.16+pow(q,24.)*.26+pow(q,160.)*.55);}
vec3 cloudCol(vec4 k,vec3 behind,float y){float s=k.r*k.r*2.;vec3 q=uLit*s+uShade*(.35+.75*k.g);
  return mix(q,behind,(1.-smoothstep(.0,.2,y))*uVeil*uHaze);}
vec3 skyBare(vec3 d){d.y=max(d.y,.0005);vec3 g=skyGrad(d);vec4 k=cloudAt(d,0.);g=mix(g,uCir,k.b*uCirrus*smoothstep(.0,.12,d.y)*.8);
  return mix(g,cloudCol(k,g,d.y),k.a*smoothstep(.004,.07,d.y));}
vec3 airCol(vec3 v){float s=sunSide(v);s*=s;vec3 k=mix(uFogA,uFogS,s*s);float q=max(dot(v,uSunD),0.);return k+uGlow*uGlowI*pow(q,14.)*.22;}
float air(float d){return 1.-exp(-pow(d/uFogD,1.25));}
// shadows of the clouds sliding over far land: 1 in the sun, less in shade. Near ground is left alone.
float cloudShade(vec3 w,float d){float n=vn(w.xz*.0052+vec2(uT*.006,uT*.002))*.62+vn(w.xz*.013+vec2(uT*.011,4.))*.38;return 1.-.72*smoothstep(.42,.66,n)*smoothstep(80.,190.,d);}
// low mist that lies on the water and in the hollows
float mistAt(vec3 w,float d){float n=vn(w.xz*.021+uT*.035)*.65+vn(w.xz*.06-uT*.05)*.35;return uMist*smoothstep(16.,0.,w.y-uMistY)*smoothstep(35.,170.,d)*(.18+.75*n);}
vec3 aerial(vec3 col,vec3 w,vec3 eye){vec3 v=w-eye;float d=length(v);v/=d;vec3 a=airCol(v);
  col=mix(col,a,air(d));return mix(col,mix(a,skyGrad(normalize(vec3(v.x,.06,v.z))),.6)*1.02,clamp(mistAt(w,d)*min(1.,.13/(abs(v.y)+.02)),0.,.9));} // looking down, the layer is thin
`,Ge=`
vec3 stars(vec3 d){vec3 a=abs(d);vec2 q=a.x>a.y&&a.x>a.z?d.yz/a.x:a.y>a.z?d.xz/a.y:d.xy/a.z;float f=a.x>a.y&&a.x>a.z?1.:a.y>a.z?2.:3.;vec3 o=vec3(0.);
  for(int k=0;k<2;k++){float n=k==0?46.:120.;vec2 g=q*n+f*31.7,i=floor(g),r=vec2(h21(i),h21(i+7.7));float m=h21(i+3.1);
    float on=step(k==0?.86:.80,m);vec2 p=fract(g)-.5-(r-.5)*.7;float mag=pow(fract(m*57.3),k==0?3.:2.)*(k==0?1.:.35)+(k==0?.12:.05);
    float tw=.75+.25*sin(uT*(1.3+r.x*2.)+r.y*40.);float sz=(k==0?.045:.085)*(.6+mag);vec3 tint=mix(vec3(1.,.82,.66),vec3(.72,.84,1.),r.x);
    o+=on*tint*mag*tw*smoothstep(sz,sz*.15,length(p))*2.6;}
  float band=exp(-pow(dot(d,normalize(vec3(.62,.35,-.7)))*3.4,2.)),dust=vn(d.xz*7.+d.y*5.)*.55+vn(d.zy*17.+d.x*9.)*.3+vn(d.xy*41.)*.15;
  return o*(1.+band*.8)+vec3(.045,.052,.085)*band*smoothstep(.25,.85,dust);}`,je=`
varying vec3 vD;uniform float uInLake;uniform vec3 uSunI,uSkyUp;
${j}${Ge}
void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 D=vec3(d.x,max(d.y,.0005),d.z);vec3 g=skyGrad(normalize(D));
  vec2 q=d.xz/(y+.22);float w=(vn(q*46.)+.5*vn(q*103.)+.25*vn(q*220.)-.875);
  vec4 k=cloudAt(D,w*smoothstep(.03,.25,y));
  float a=k.a,edge=1.-abs(a*2.-1.);a=clamp(a+w*edge*.34,0.,1.);a=smoothstep(.03,.93,a);
  float ci=k.b*uCirrus*smoothstep(.015,.16,y);
  float veil=(1.-a)*(1.-ci*.6);
  if(uStar>.01)g+=stars(d)*uStar*(1.-.8*uInLake)*veil*smoothstep(.03,.3,y);
  if(uMoon>.01){float r=acos(clamp(dot(d,uMoonD),-1.,1.));vec3 t=normalize(cross(vec3(0,1,0),uMoonD)),u=cross(uMoonD,t);vec2 m=vec2(dot(d,t),dot(d,u))/.021;
    float mz=sqrt(max(0.,1.-dot(m,m))),sea=smoothstep(.38,.68,vn(m*1.7+4.)*.65+vn(m*4.3+9.)*.35);float disc=smoothstep(1.03,.95,length(m));
    vec3 face=vec3(1.,.97,.9)*(1.18-.42*sea)*(.72+.28*mz)*1.5;g=mix(g,face,disc*uMoon*(1.-a*.8));
    g+=uMoon*vec3(.46,.58,.86)*(exp(-r*34.)*.2+exp(-r*7.)*.055)*(1.-a*.35);}
  vec3 o=mix(g,uCir*(.9+.2*w),clamp(ci,0.,1.)*.85);
  float s=max(dot(d,uSunD),0.);
  o+=uSunC*(1.-uMoon)*veil*(smoothstep(.99985,.99993,s)*16.+pow(s,2600.)*4.)*smoothstep(-.012,.004,d.y);
  vec3 cl=cloudCol(k,g,y);cl+=uMoon*uLit*pow(max(dot(d,uMoonD),0.),18.)*.9*(1.-k.a*.5);
  o=mix(o,cl,a*smoothstep(.004,.07,y));
  o=mix(o,mix(uHorA,uHorS,sunSide(d)),smoothstep(0.,-.06,d.y)*.35);
  // in a lake's mirror the far bank continues downward, so rippled water never catches bare sky under the trees
  if(uInLake>.5)o=mix(o,mix(vec3(.05,.085,.03)*(uSkyUp+uSunI*.35),airCol(d),air(270.)),smoothstep(.022,.008,d.y-max(0.,uMistY-cameraPosition.y)/262.));
  gl_FragColor=vec4(o,1.);}`,$e=`varying vec2 vUv;uniform float uZ;
vec3 hh(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float perlin(vec3 p,float n){vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);float r=0.;for(int a=0;a<8;a++){vec3 o=vec3(a&1,(a>>1)&1,(a>>2)&1),g=hh(mod(i+o,n))*2.-1.;vec3 w=mix(1.-u,u,o);r+=w.x*w.y*w.z*dot(g,f-o);}return r;}
float cells(vec3 p,float n){vec3 i=floor(p),f=fract(p);float d=1.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=vec3(x,y,z),q=o+hh(mod(i+o,n)+.5)-f;d=min(d,dot(q,q));}return 1.-sqrt(d);}
void main(){vec3 p=vec3(vUv,uZ);
  float s=perlin(p*4.,4.)+.5*perlin(p*8.,8.)+.25*perlin(p*16.,16.);
  float w4=cells(p*4.,4.),w8=cells(p*8.,8.),w16=cells(p*16.,16.),w24=cells(p*24.,24.);
  gl_FragColor=vec4(clamp(s*.75+.5,0.,1.),clamp(w4*.6+w8*.28+w16*.14,0.,1.),clamp(w8*.55+w16*.3+w24*.2,0.,1.),1.);}`,Ve=`precision highp sampler3D;
varying vec2 vUv;uniform sampler3D tN;uniform vec3 uL;uniform float uRot,uCover,uSnowy;
const float RP=700.,B=1.25,TH=1.75;
vec4 tx(vec3 p){return textureLod(tN,p,0.);}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float alt(vec3 p){return length(p+vec3(0.,RP,0.))-RP;}
float dens(vec3 p,float h,bool fine){
  vec2 q=p.xz;
  float big=tx(vec3(q*.031+.37,.21)).r,mid=tx(vec3(q*.083+.11,.63)).r,sm=tx(vec3(q*.21,.47)).r;
  float cv=big*.62+mid*.5+sm*.16-.14;                       // where clouds stand
  float k=clamp((cv-(1.-uCover))/.30,0.,1.3);
  if(k<=0.)return 0.;
  float top=.14+.9*k*k+.16*sm*k;                              // thick clouds grow tall, thin ones stay small
  float y=h/top;if(y>1.15)return 0.;
  float dome=k*(1.-y*y)*smoothstep(-.01,.05,h+.05*sm*mid);
  vec3 r=vec3(q.x,p.y*1.15,q.y);
  float bill=tx(r*.36+vec3(.1,.0,.4)).g;
  float d=dome-(1.-bill)*(.62+.5*y)*.95+.12;
  if(fine){float f=tx(r*1.35).b;d-=(1.-f)*.30*(1.-clamp(d*1.2,0.,1.));}
  return clamp(d*2.4,0.,1.);}
void main(){
  float t=.35*vUv.y+.65*vUv.y*vUv.y,el=t*1.570796,az=vUv.x*6.2831853;vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));
  float cr=cos(uRot),sr=sin(uRot);mat2 rot=mat2(cr,sr,-sr,cr);
  vec3 L=uL;
  float ry=RP*d.y,t0=-ry+sqrt(ry*ry+2.*RP*B+B*B),t1=-ry+sqrt(ry*ry+2.*RP*(B+TH)+(B+TH)*(B+TH));
  float len=min(t1-t0,13.);const int N=56;float ds=len/float(N),x=t0+ds*(hash(gl_FragCoord.xy)*.7);
  float T=1.,S=0.,A=0.;const float SG=16.;
  float mu=dot(d,L),ph=mix(.62*(1.-.36)/pow(1.36-1.2*mu,1.5),.62,.62),ph2=.8+.35*pow(max(mu,0.),6.);
  for(int i=0;i<N;i++){vec3 p=d*x;float h=(alt(p)-B)/TH;vec3 w=p;w.xz=rot*w.xz;
    float q=dens(w,h,true);
    if(q>.004){float tau=0.,st=.05;vec3 lp=p;vec3 LL=normalize(vec3(L.x,max(L.y,-.06),L.z));
      for(int j=0;j<6;j++){lp+=LL*st;float lh=(alt(lp)-B)/TH;if(lh>1.2||lh<-.02)break;vec3 lw=lp;lw.xz=rot*lw.xz;tau+=dens(lw,lh,j<2)*st*SG;st*=1.7;}
      float beer=exp(-tau),soft=exp(-tau*.22)*.42+exp(-tau*.06)*.12,powder=1.-.55*exp(-q*3.2-tau*.6);
      float s=(beer*ph*1.25+soft*ph2)*mix(powder,1.,max(mu,0.)*.7);
      float amb=.25+.75*smoothstep(0.,.75,h);
      float a=1.-exp(-q*ds*SG);S+=T*a*s;A+=T*a*amb;T*=1.-a;if(T<.01)break;}
    x+=ds;}
  float cover=1.-T;if(cover>.002){S/=cover;A/=cover;}
  // cirrus: long combed streaks and thin ripples far above
  vec2 cq=d.xz/(d.y+.09);cq=rot*cq;cq=mat2(.86,.51,-.51,.86)*cq;
  vec2 wv=vec2(tx(vec3(cq*.05,.1)).r,tx(vec3(cq*.05+.5,.7)).r)-.5;cq+=wv*1.9;
  float patchy=smoothstep(.44,.72,tx(vec3(cq*.055+.2,.33)).r);
  float st=0.,am=.55;vec2 f=vec2(.05,.42);for(int i=0;i<4;i++){st+=am*tx(vec3(cq*f+float(i)*.17,.5)).r;f*=vec2(2.1,2.);am*=.55;}
  float rip=tx(vec3(cq*vec2(.5,.8),.8)).g;
  float ci=patchy*smoothstep(.44,.86,st)*(.72+.4*rip);
  // snow weather: one soft grey-white lid
  float lid=uSnowy*(.72+.28*tx(vec3(cq*.12,.9)).r);cover=max(cover,lid);S=mix(S,.42+.25*tx(vec3(cq*.2,.25)).r,uSnowy);A=mix(A,.95,uSnowy);
  gl_FragColor=vec4(sqrt(clamp(S*.5,0.,1.)),clamp(A,0.,1.),clamp(ci,0.,1.),clamp(cover,0.,1.));}`,_e="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";function Ze(a,p,s,m={}){let r={haze:1,cover:0,mistY:-6,seaHorizon:!1,shadowSize:4096,cloudTurn:.5,...m},o=k=>({value:k}),t=()=>o(new G),e={uZen:t(),uMid:t(),uLowS:t(),uLowA:t(),uHorS:t(),uHorA:t(),uGlow:t(),uSunC:t(),uLit:t(),uShade:t(),uCir:t(),uFogS:t(),uFogA:t(),uSunD:o(C(0,1,0)),uMoonD:o(C(...Q[4].sun).normalize()),uGlowI:o(0),uStar:o(0),uMoon:o(0),uCirrus:o(1),uT:s.uT,uDrift0:o(0),uDrift1:o(0),uFade:o(0),uFogD:o(600),uMist:o(0),uMistY:o(r.mistY),uSnow:o(0),uHaze:o(r.haze),uVeil:o(.7),tCloud0:o(null),tCloud1:o(null),uSunI:t(),uSkyUp:t(),uSkyDn:t(),uInLake:o(0),uBand:o(1)},f=new I({side:le,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);p.z=p.w*.99999;gl_Position=p;}",fragmentShader:je}),u=new B(new me(10,48,24),f);u.frustumCulled=!1,u.renderOrder=-10,p.add(u),u.onBeforeRender=(k,D,A)=>{e.uInLake.value=A.layers.mask===8?1:0,f.uniformsNeedUpdate=!0};let c=Ne(a,e,r.cloudTurn),w=new I({side:le,uniforms:e,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD;uniform vec3 uSkyDn;${j}
    void main(){vec3 d=normalize(vD);vec3 k=min(skyBare(normalize(vec3(d.x,abs(d.y)+.01,d.z))),vec3(3.));k=mix(k,vec3(dot(k,vec3(.3,.5,.2))),.55);
    gl_FragColor=vec4(mix(uSkyDn,k,smoothstep(-.12,.08,d.y)),1.);}`}),h=new ve;h.add(new B(new me(50,32,16),w));let x=new De(a),l=null,i=new qe("#fff",1),d=Math.min(r.shadowSize,a.capabilities.maxTextureSize),v={left:-29,right:29,top:24,bottom:-24,near:5,far:170,at:[10,0,2],...r.shadow};p.add(i,i.target),i.castShadow=!0,i.shadow.mapSize.set(d,d),i.target.position.set(...v.at),Object.assign(i.shadow.camera,{left:v.left,right:v.right,top:v.top,bottom:v.bottom,near:v.near,far:v.far}),i.shadow.bias=-35e-5,i.shadow.normalBias=.03,i.shadow.radius=2.4,i.shadow.autoUpdate=!1,p.fog=new Me("#fff",.0016);let n={exp:1,lamp:0,t:2,dir:C(0,1,0),season:"summer",snow:0,mist:0},g=new G,S=new G;function U(k){let D=typeof k=="number"?{hour:k}:k;n.t=D.hour??n.t,n.season=D.season??n.season,n.snow=D.snow??n.snow;let A=n.t,y=Math.min(3,Math.floor(A)),E=A-y,T=Q[y],H=Q[y+1],V=Le[n.season]||Le.summer,q=n.snow,R=b=>T[b]+(H[b]-T[b])*E,re=b=>g.set(T[b]).lerp(S.set(H[b]),E),se=b=>g.set(T[b][0]).multiplyScalar(T[b][1]).lerp(S.set(H[b][0]).multiplyScalar(H[b][1]),E),_=C(...T.sun).lerp(C(...H.sun),E),ne=R("sunI");if(y===3){let b=E<.5?E*2:(E-.5)*2;_=E<.5?C(...T.sun).setY(T.sun[1]-b*.13):C(...H.sun),ne=E<.5?T.sunI*(1-b):H.sunI*b}_.normalize(),n.dir=_,e.uSunD.value.copy(y===3&&E>=.5?C(...Q[3].sun).setY(-.1).normalize():_);for(let[b,N]of[["zen","uZen"],["mid","uMid"],["lowS","uLowS"],["lowA","uLowA"],["horS","uHorS"],["horA","uHorA"],["glow","uGlow"],["fogS","uFogS"],["fogA","uFogA"]])e[N].value.copy(re(b)).multiply(S.set(V.tint));e.uLit.value.copy(se("lit")),e.uShade.value.copy(se("shade")),e.uCir.value.copy(se("cir"));let Ie=Math.min(1,ne/2.5);if(e.uSunC.value.copy(re("sunC")).multiplyScalar(Math.max(Ie,T.moon+H.moon?.25:0)),q){let b=g.copy(e.uHorA.value).lerp(e.uMid.value,.35),N=b.r*.3+b.g*.5+b.b*.2;b.lerp(S.setRGB(N,N,N*1.06),.7);for(let Fe of["uZen","uMid","uLowS","uLowA","uHorS","uHorA","uFogS","uFogA","uShade"])e[Fe].value.lerp(b,q*.85);e.uLit.value.lerp(b,q*.7)}e.uBand.value=1+(y===2?E:y===3?1-E:0)*-.42,e.uGlowI.value=R("glowI")*(1-q*.85),e.uStar.value=R("star")*(1-q),e.uMoon.value=Math.max(0,R("moon")*2-1)*(1-q),e.uCirrus.value=R("cirrus")*(1-q),e.uSnow.value=q,e.uVeil.value=R("veil"),e.uFogD.value=R("fogD")/V.haze/r.haze*(1-q*.62),n.mist=e.uMist.value=R("mist")*(r.seaHorizon?.15:1),e.uHaze.value=r.seaHorizon?.75:1,r.seaHorizon&&(e.uHorA.value.lerp(e.uMid.value,.3),e.uLowA.value.lerp(e.uMid.value,.25)),i.color.copy(re("sunC")),i.intensity=ne*(1-q*.8),i.position.copy(_).multiplyScalar(80).add(i.target.position),s.uSunC2&&s.uSunC2.value.copy(i.color).multiplyScalar(i.intensity*.32),n.exp=R("exp"),n.lamp=Math.max(0,R("lamp")),s.uLamp&&(s.uLamp.value=n.lamp>.5?(n.lamp-.5)*2:0),p.environmentIntensity=R("env"),e.uSunI.value.copy(i.color).multiplyScalar(i.intensity/Math.PI);let Z=e.uSkyUp.value.copy(e.uMid.value).lerp(e.uLowA.value,.45),ie=Z.r*.3+Z.g*.5+Z.b*.2;Z.lerp(S.setRGB(ie,ie,ie),.35).multiplyScalar(R("env")*1.05),e.uSkyDn.value.copy(e.uHorA.value).lerp(e.uHorS.value,.4).multiply(S.setRGB(.34,.36,.24)),g.copy(e.uFogA.value).lerp(e.uFogS.value,.5),p.fog.color.copy(g),p.fog.density=.85/e.uFogD.value,c.light(e.uSunD.value.y<-.02&&A>3.5?e.uMoonD.value:e.uSunD.value,R("cover")+r.cover+V.cover,q);let we=l;l=x.fromScene(h,.03,.1,100),p.environment=l.texture,we&&we.dispose(),i.shadow.needsUpdate=!0}function z(k,D){D&&D.getWorldPosition(u.position),c.update(k)}function $(){h.children[0]?.geometry.dispose(),c.dispose(),l?.dispose(),x.dispose(),u.geometry.dispose(),f.dispose(),w.dispose(),i.shadow.map?.dispose(),p.remove(u,i,i.target)}return{set:U,state:n,sun:i,dome:u,uniforms:e,sky:e,pm:x,update:z,finish:c.finish,turnTo:c.turnTo,dispose:$}}function Ne(a,p,s=0){let m=new He,r=new B(new O(2,2)),o=new ve;r.frustumCulled=!1,o.add(r);let t=(y,E)=>new I({uniforms:y,vertexShader:_e,fragmentShader:E,depthTest:!1,depthWrite:!1,blending:ye}),e=(y,E,T=0)=>{let H=a.getRenderTarget(),V=a.shadowMap.enabled,q=a.autoClear;a.shadowMap.enabled=!1,a.autoClear=!1,r.material=y,a.setRenderTarget(E,T),a.render(o,m),a.setRenderTarget(H),a.shadowMap.enabled=V,a.autoClear=q},f=64,u=new Ee(f,f,f,{depthBuffer:!1});Object.assign(u.texture,{wrapS:F,wrapT:F,wrapR:F,minFilter:W,magFilter:W,generateMipmaps:!1});{let y=t({uZ:{value:0}},$e);for(let E=0;E<f;E++)y.uniforms.uZ.value=(E+.5)/f,e(y,u,E);y.dispose()}let c=()=>new K(he,Ce,{depthBuffer:!1,minFilter:W,magFilter:W,wrapS:F,generateMipmaps:!1}),w=c(),h=c(),x=t({tN:{value:u.texture},uL:{value:C(0,1,0)},uRot:{value:0},uCover:{value:.5},uSnowy:{value:0}},Ve);p.tCloud0.value=w.texture,p.tCloud1.value=h.texture;let l={dir:C(0,1,0),cover:.5,snow:0},i={dir:C(0,0,0),cover:-1,snow:-1},d=s,v=s,n=s,g=-1,S=0,U=!0,z=(y,E,T)=>{y.scissorTest=!0,y.scissor.set(Math.floor(E*he/T),0,Math.ceil(he/T)+1,Ce),e(x,y),y.scissorTest=!1},$=()=>{i.dir.copy(l.dir),i.cover=l.cover,i.snow=l.snow,x.uniforms.uL.value.copy(l.dir),x.uniforms.uCover.value=l.cover,x.uniforms.uSnowy.value=l.snow,x.uniforms.uRot.value=d*Math.PI*2},k=()=>i.dir.distanceTo(l.dir)>.02||Math.abs(i.cover-l.cover)>.004||Math.abs(i.snow-l.snow)>.02||Math.abs(d-v)>.012,D=()=>{p.uDrift0.value=d-v,p.uDrift1.value=d-n,p.uFade.value=S*S*(3-2*S)},A={light(y,E,T){if(l.dir.copy(y),l.cover=E,l.snow=T,U){U=!1,$();for(let H=0;H<8;H++)z(w,H,8);v=n=d,D()}},update(y){d+=y*9e-5,g>=0?(z(h,g,Ae),++g>=Ae&&(g=-1,S=1e-4)):S>0?(S+=y/Pe,S>=1&&([w,h]=[h,w],p.tCloud0.value=w.texture,p.tCloud1.value=h.texture,v=n,S=0)):k()&&($(),n=d,g=0),D()},turnTo(y){d=y},finish(){for(let y=0;y<400&&(g>=0||S>0||k());y++)A.update(.2)},dispose(){w.dispose(),h.dispose(),u.dispose(),x.dispose(),r.geometry.dispose()}};return A}var ee=8,Be=3,M=a=>({value:a}),L=a=>M(new G(a)),Y=null;function te(){if(Y)return Y;let a=256,p=new Float32Array(a*a),s=Math.PI*2,m=[];for(let t=0;t<46;t++){let e=2+t*.62,f=Math.sin(t*12.9898)*43758.5453,u=Math.sin(t*78.233)*12543.123,c=(f-Math.floor(f)-.5)*2.5;m.push([Math.round(e*Math.sin(c)),Math.round(e*Math.cos(c))||1,(u-Math.floor(u))*s])}for(let t=0;t<a;t++)for(let e=0;e<a;e++){let f=0;for(let[u,c,w]of m){let h=Math.sin((u*e+c*t)/a*s+w);f+=(h*.72+Math.abs(h)*-.42)/(Math.hypot(u,c)+1.5)}p[t*a+e]=f}let r=new Uint8Array(a*a*4),o=(t,e)=>p[(e+a)%a*a+(t+a)%a];for(let t=0;t<a;t++)for(let e=0;e<a;e++){let f=(t*a+e)*4,u=260;r[f]=128+Math.max(-127,Math.min(127,(o(e-1,t)-o(e+1,t))*u)),r[f+1]=128+Math.max(-127,Math.min(127,(o(e,t-1)-o(e,t+1))*u)),r[f+2]=Math.max(0,Math.min(255,128+o(e,t)*90)),r[f+3]=255}return Y=new fe(r,a,a),Object.assign(Y,{wrapS:F,wrapT:F,minFilter:ge,magFilter:W,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),Y}var oe=`
uniform sampler2D tWave;uniform vec3 uRip[${ee}];
vec2 slope(vec2 p,vec2 dir,float sp){return texture2D(tWave,p+dir*uT*sp).rg*2.-1.;}
// rings that spread and fade where something touched the water
vec2 rings(vec2 p){vec2 s=vec2(0.);for(int i=0;i<${ee};i++){float a=uT-uRip[i].z;if(a<0.||a>4.5)continue;vec2 d=p-uRip[i].xy;float r=length(d)+1e-4,f=r-a*.85;
  s+=d/r*sin(f*15.)*exp(-f*f*7.)*exp(-a*1.05)*smoothstep(0.,.12,a);}return s;}
float caustic(vec2 p,float t){p=mod(p,6.2831853)-250.;vec2 i=p;float c=1.;for(int n=0;n<4;n++){float q=t*(1.-3.5/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)/.005),p.y/(cos(i.y+q)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}`,ae=()=>{let a=Array.from({length:ee},()=>new P(0,0,-99)),p=0;return{list:a,add:(s,m,r)=>{a[p].set(s,m,r),p=(p+1)%ee}}},xe="varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}";function Je(a,p={}){let s={y:-6.4,rect:{x0:-330,x1:300,z0:20,z1:320},mirror:!0,deep:"#0c2a30",shallow:"#3d5a48",bed:"#8d7f62",calm:1,...p},m=ae(),r={...a.uniforms,tWave:M(te()),uRip:M(m.list),uDeep:L(s.deep),uShallow:L(s.shallow),uBed:L(s.bed),tMirror:M(null),uMirrorM:M(new X),uHasMirror:M(0),tShore:M(s.shoreTex||null),uShoreMap:M(new P(...s.shoreMap||[0,0,1])),uHasShore:M(s.shoreTex?1:0),uCalm:M(s.calm)},o=new I({fog:!1,uniforms:r,vertexShader:xe,fragmentShader:`varying vec3 vW;
uniform vec3 uDeep,uShallow,uBed,uShoreMap,uSunI,uSkyUp;uniform sampler2D tMirror,tShore;uniform mat4 uMirrorM;uniform float uHasMirror,uHasShore,uCalm;
${j}${oe}
void main(){
  vec3 v=vW-cameraPosition;float dist=length(v);v/=dist;vec2 p=vW.xz;
  // wind draws dark ruffled bands between sheets of still water
  float gust=smoothstep(.34,.72,vn(p*vec2(.0085,.026)+vec2(uT*.012,uT*.02))*.65+vn(p*vec2(.028,.07)-uT*.02)*.35);
  vec2 s=slope(p*.055,vec2(.3,1.),.012)*.5+slope(p*.145+.37,vec2(-.5,1.),.021)*.5;s+=slope(p*.43+.11,vec2(.6,.9),.034)*.45*smoothstep(75.,10.,dist);
  float amp=mix(.016,.105,gust*gust)*uCalm*mix(1.,.5,smoothstep(60.,260.,dist));vec2 g=s*amp;
  float sh=30.;if(uHasShore>.5){vec2 q=(p-uShoreMap.xy)/uShoreMap.z+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)sh=16.-texture2D(tShore,q).b*32.;}
  g*=mix(.35,1.,smoothstep(0.,5.,sh));g+=rings(p)*.16;
  vec3 n=normalize(vec3(g.x,1.,g.y));
  // from afar the waves blend into one, so the share of mirror must not flicker from wave to wave
  float c0=max(dot(-v,normalize(vec3(g.x*mix(1.,.1,smoothstep(4.,70.,dist)),1.,g.y*mix(1.,.1,smoothstep(4.,70.,dist))))),0.),f=.02+.98*pow(1.-c0,5.);f=mix(f,1.,.10*smoothstep(.25,.0,c0))*mix(1.,.86,gust*gust);
  vec3 r=reflect(v,n);r.y=abs(r.y)+.004;r=normalize(r);
  vec3 sk=skyBare(r);
  // small waves smear a reflection up and down, never sideways: several looks along one upright line
  if(uHasMirror>.5){vec4 m=uMirrorM*vec4(vW,1.);vec2 q=m.xy/m.w+vec2(g.x*.055,g.y*.20)*(.3+.7*smoothstep(0.,60.,dist));
    q=clamp(q,.003,.997);float st=(.0035+.030*gust*gust)*uCalm,j=h21(gl_FragCoord.xy+fract(uT*7.)*91.)-.5;vec4 a=vec4(0.);float w=0.;
    for(int i=-3;i<=3;i++){float k=1.-abs(float(i))*.22;a+=texture2D(tMirror,q+vec2(0.,(float(i)+j)*st*.55))*k;w+=k;}
    sk=mix(min(a.rgb/w,vec3(6.)),skyGrad(r),.42*smoothstep(.2,.6,c0));} // seen from high up, the open sky outweighs any one cloud
  // what the water itself looks like: dark peaty depth, sand showing through where it is shallow
  vec3 light=uSkyUp*.9+uSunI*max(uSunD.y,0.)*.75;float depth=max(sh,0.)*.24+.02;
  vec2 bp=p+v.xz/max(-v.y,.2)*depth*.7+g*.6;float peb=vn(bp*5.)*.5+vn(bp*13.)*.3+vn(bp*2.1)*.2;
  vec3 bed=uBed*(.45+.95*peb)*light;bed*=1.+caustic(bp*1.7,uT*.5)*.45*smoothstep(1.2,.1,depth)*clamp(uSunI.g,0.,1.);
  vec3 body=mix(uShallow,uDeep,smoothstep(.3,2.2,depth))*light;vec3 c=mix(bed,body,1.-exp(-depth*vec3(2.6,1.7,1.9)));
  c=mix(c,sk,clamp(f,0.,1.));
  // sun and moon laid out as a road of sparks
  vec3 ld=uMoon>.5?uMoonD:uSunD;vec3 lc=uMoon>.5?vec3(.50,.60,.82)*uMoon:uSunC*1.6;
  vec2 g2=g+(slope(p*.31,vec2(.2,1.),.05)+slope(p*.9+.2,vec2(-.7,.8),.07)*.8)*mix(.05,.12,gust);vec3 n2=normalize(vec3(g2.x,1.,g2.y)),h=normalize(ld-v);
  float sp=pow(max(dot(n2,h),0.),mix(900.,260.,smoothstep(20.,220.,dist)));c+=lc*sp*mix(5.,2.4,smoothstep(20.,220.,dist))*(.5+.5*f)*smoothstep(-.03,.05,ld.y);
  c+=lc*pow(max(dot(n,h),0.),42.)*.10*smoothstep(-.03,.05,ld.y);
  // a thread of foam that breathes at the edge
  if(sh<2.5){float w=sh+.22*sin(uT*.7+vn(p*.5)*9.)+(vn(p*3.1+uT*.15)-.5)*.5;float line=smoothstep(.30,.12,abs(w-.35))*smoothstep(.42,.75,vn(p*6.5-uT*.2)*.6+vn(p*14.)*.4);c=mix(c,(uSkyUp*1.1+uSunI*.7)*.9,line*.42);}
  c=aerial(c,vW,cameraPosition);
  gl_FragColor=vec4(c,0.);}`}),{x0:t,x1:e,z0:f,z1:u}=s.rect,c=new B(new O(e-t,u-f).rotateX(-Math.PI/2),o);c.position.set((t+e)/2,s.y,(f+u)/2);let w=s.mirror?Oe(s.y,r,c):null;return w&&a.dome.layers.enable(Be),{mesh:c,uniforms:r,y:s.y,ripple:(h,x)=>m.add(h,x,a.uniforms.uT.value),reflect:(h,x,l)=>w?.draw(h,x,l),dispose(){c.geometry.dispose(),o.dispose(),w?.dispose()}}}function Oe(a,p,s){let m=new ke,r=new K(256,384,{type:ue,generateMipmaps:!1});m.layers.set(Be);let o=new P,t=new P,e=new P,f=new X,u=new be,c=new pe,w=new pe,h=new Te,x=new X,l=new ce,i=new G;return s.geometry.computeBoundingBox(),p.tMirror.value=r.texture,{draw(d,v,n){n.updateMatrixWorld(),o.setFromMatrixPosition(n.matrixWorld),s.updateMatrixWorld(),x.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),h.setFromProjectionMatrix(x);let g=o.y>a+.05&&h.intersectsObject(s);if(p.uHasMirror.value=g?1:0,!g)return;d.getDrawingBufferSize(l);let S=Math.min(640,Math.round(l.y*.4)),U=Math.round(S*l.x/l.y);(r.width!==U||r.height!==S)&&r.setSize(U,S),f.extractRotation(n.matrixWorld),t.set(0,0,-1).applyMatrix4(f).add(o),e.set(0,1,0).applyMatrix4(f),e.y*=-1,t.y=2*a-t.y,o.y=2*a-o.y,m.position.copy(o),m.up.copy(e),m.lookAt(t),m.near=n.near,m.far=n.far,m.updateMatrixWorld(),m.projectionMatrix.copy(n.projectionMatrix),p.uMirrorM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse),u.set(e.set(0,1,0),-a+.03).applyMatrix4(m.matrixWorldInverse),c.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let z=m.projectionMatrix.elements;w.set((Math.sign(c.x)+z[8])/z[0],(Math.sign(c.y)+z[9])/z[5],-1,(1+z[10])/z[14]),c.multiplyScalar(2/c.dot(w)),z[2]=c.x,z[6]=c.y,z[10]=c.z+1,z[14]=c.w,m.projectionMatrixInverse.copy(m.projectionMatrix).invert();let $=d.getRenderTarget(),k=d.shadowMap.autoUpdate,D=d.getClearAlpha(),A=v.background;d.getClearColor(i),d.shadowMap.autoUpdate=!1,v.background=null,d.setClearColor(0,0),d.setRenderTarget(r),d.clear(),d.render(v,m),d.setRenderTarget($),d.setClearColor(i,D),d.shadowMap.autoUpdate=k,v.background=A},dispose(){r.dispose()}}}function Qe(a,p={}){let s={y:0,centre:[0,0],depth:null,reach:160,shallow:"#62d8ca",mid:"#0f9db4",deep:"#0b4f86",sand:"#efe0bd",swell:1,...p},m=ae(),r=256,o=null;if(s.depth){let l=new Uint16Array(r*r*4),i=Re.toHalfFloat;for(let d=0;d<r;d++)for(let v=0;v<r;v++){let n=s.centre[0]+((v+.5)/r-.5)*s.reach*2,g=s.centre[1]+((d+.5)/r-.5)*s.reach*2,S=(d*r+v)*4;l[S]=i(Math.max(-3,Math.min(14,s.depth(n,g)))),l[S+3]=i(1)}o=new fe(l,r,r,Se,ue),o.minFilter=o.magFilter=W,o.needsUpdate=!0}let t={...a.uniforms,tWave:M(te()),uRip:M(m.list),tDepth:M(o),uHasDepth:M(o?1:0),uMap:M(new P(s.centre[0],s.centre[1],s.reach*2)),uA:L(s.shallow),uB:L(s.mid),uC:L(s.deep),uSand:L(s.sand),uSwell:M(s.swell)},e=new I({fog:!1,uniforms:t,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 q=projectionMatrix*viewMatrix*w;q.z=min(q.z,q.w*.99998);gl_Position=q;}",fragmentShader:`varying vec3 vW;
uniform vec3 uA,uB,uC,uSand,uMap,uSunI,uSkyUp;uniform sampler2D tDepth;uniform float uHasDepth,uSwell;
${j}${oe}
void main(){
  vec3 v=vW-cameraPosition;float dist=length(v);v/=dist;vec2 p=vW.xz;
  float big=vn(p*.012+uT*.01)*.6+vn(p*.035-uT*.016)*.4,far=smoothstep(30.,600.,dist);
  vec2 s=slope(p*.021,vec2(.2,1.),.010)*.7+slope(p*.067+.4,vec2(-.4,1.),.018)*.6+slope(p*.21+.1,vec2(.7,.8),.03)*.5*smoothstep(260.,20.,dist)+slope(p*.6,vec2(-.6,.7),.05)*.35*smoothstep(40.,4.,dist);
  vec2 g=s*mix(.10,.2,big)*uSwell*mix(1.,.5,far)+rings(p)*.16;vec3 n=normalize(vec3(g.x,1.,g.y));
  float dep=14.,off=99.;if(uHasDepth>.5){vec2 q=(p-uMap.xy)/uMap.z+.5;float e=min(min(q.x,q.y),min(1.-q.x,1.-q.y));dep=mix(14.,texture2D(tDepth,clamp(q,0.,1.)).r,smoothstep(0.,.08,e));
    if(dep<4.){vec2 k=vec2(3./uMap.z,0.);vec2 sl=vec2(texture2D(tDepth,q+k.xy).r-texture2D(tDepth,q-k.xy).r,texture2D(tDepth,q+k.yx).r-texture2D(tDepth,q-k.yx).r)/6.;off=dep/max(length(sl),.03);}} // off: metres to the water's edge
  dep+=(big-.5)*min(2.6,dep*.7);                             // sandbars and weed make patches of light and dark
  vec3 light=uSkyUp*.85+uSunI*max(uSunD.y+.08,0.)*.85;float d=max(dep,0.)/max(.55,.35-v.y*.65);
  vec2 bp=p+v.xz/max(-v.y,.25)*max(dep,0.)*.6+g*1.4;
  vec3 sand=uSand*(.74+.2*vn(bp*2.)+.1*vn(bp*9.))*light;sand*=1.+min(caustic(bp*.9,uT*.55),1.2)*.75*exp(-max(dep,0.)*.35)*clamp(uSunI.g,0.,1.);
  vec3 body=mix(uA,uB,smoothstep(.3,3.2,d));body=mix(body,uC,smoothstep(2.6,11.,d))*light;
  float weed=smoothstep(.56,.72,vn(bp*.11+7.)*.7+vn(bp*.37)*.3)*smoothstep(.8,2.4,dep);body*=1.-.42*weed;
  vec3 c=mix(sand,body,1.-exp(-d*vec3(1.5,.62,.6)));
  c+=uB*light*.35*max(g.y,0.)*smoothstep(.0,.2,1.+v.y);      // light through the backs of waves
  float c0=max(dot(-v,n),0.),f=.02+.98*pow(1.-c0,5.);f*=mix(1.,.62,far);vec3 r=reflect(v,n);r.y=abs(r.y)+.02;c=mix(c,skyBare(normalize(r)),clamp(f,0.,1.));
  vec3 ld=uMoon>.5?uMoonD:uSunD;vec3 lc=uMoon>.5?vec3(.50,.60,.82)*uMoon:uSunC*1.7;vec2 g2=g+slope(p*.4,vec2(.2,1.),.06)*.13+slope(p*1.3,vec2(-.7,.8),.09)*.1;vec3 h=normalize(ld-v),n2=normalize(vec3(g2.x,1.,g2.y));
  c+=lc*pow(max(dot(n2,h),0.),mix(700.,190.,smoothstep(20.,300.,dist)))*mix(4.5,2.,far)*(.45+.55*f)*smoothstep(-.03,.05,ld.y);
  // surf: a wet lip that runs up the sand, and lace left behind it
  if(off<16.){float w=off+.9*sin(uT*.55+vn(p*.16)*7.)+(vn(p*.9)-.5)*1.1;float web=abs(vn(p*1.9+vec2(0.,uT*.12))-.5)+abs(vn(p*4.7-uT*.08)-.5)*.6;float lace=smoothstep(.26,.06,web),fine=smoothstep(.35,.7,vn(p*13.)*.6+vn(p*29.)*.4);
    float roll=5.5+2.2*sin(uT*.21+vn(p*.05)*6.);                // a low breaker that comes in and dies
    float a=smoothstep(1.1,.35,abs(w-.8))*(.55+.45*fine)+smoothstep(1.3,.0,abs(w-roll))*smoothstep(.35,.6,vn(p*.13+uT*.03))*(.3+.7*fine)*.8+smoothstep(9.,.5,w)*lace*.42;c=mix(c,(uSkyUp*1.05+uSunI*.8)*.95,clamp(a,0.,.92));}
  float cap=smoothstep(.80,.95,texture2D(tWave,p*.013+uT*.004).b+.22*big)*smoothstep(30.,90.,dist)*smoothstep(700.,250.,dist)*smoothstep(.55,.75,vn(p*vec2(.7,1.6)));c=mix(c,uSkyUp+uSunI*.6,cap*.35*uSwell);
  vec3 hz=skyGrad(normalize(vec3(v.x,.012,v.z)));c=mix(c,hz,smoothstep(500.,5200.,dist)*.86);
  gl_FragColor=vec4(c,0.);}`}),f=[0,30,80,180,400,900,2200,6e3,16e3],u=64,c=[],w=[];f.forEach((l,i)=>{for(let d=0;d<=u;d++){let v=d/u*Math.PI*2;if(c.push(Math.cos(v)*l,0,Math.sin(v)*l),i&&d<u){let n=(i-1)*(u+1)+d,g=n+u+1;w.push(n,n+1,g,n+1,g+1,g)}}});let h=new de;h.setAttribute("position",new J(c,3)),h.setIndex(w);let x=new B(h,e);return x.position.set(s.centre[0],s.y,s.centre[1]),x.frustumCulled=!1,{mesh:x,uniforms:t,y:s.y,ripple:(l,i)=>m.add(l,i,a.uniforms.uT.value),dispose(){h.dispose(),e.dispose(),o?.dispose()}}}function et(a,p,s,m={}){let{x0:r,x1:o,z0:t,z1:e}=p,f={shallow:1.05,deep:2.3,steps:!0,trees:"#24361d",lights:[[r,t+(e-t)*.5],[o,t+(e-t)*.5],[r+(o-r)*.34,t],[r+(o-r)*.72,t]],...m},u=ae(),c=l=>l.toFixed(3),w={...a.uniforms,tWave:M(te()),uRip:M(u.list),uLamps:M(0),uDepth:M(new ce(f.shallow,f.deep)),uTrees:L(f.trees),tEnv:M(null),uHasEnv:M(0)},h=new I({fog:!1,uniforms:w,vertexShader:xe,fragmentShader:`varying vec3 vW;
uniform vec3 uSunI,uSkyUp,uTrees;uniform float uLamps,uHasEnv;uniform vec2 uDepth;uniform samplerCube tEnv;
${j}${oe}
const vec4 B=vec4(${c(r)},${c(t)},${c(o)},${c(e)});const float LV=${c(s)};
float bottom(vec2 p){float k=clamp((p.x-B.x)/(B.z-B.x),0.,1.);float d=mix(uDepth.x,uDepth.y,smoothstep(.34,.72,k));
  ${f.steps?"float q=max(p.x-B.x,0.);float w=smoothstep(1.9,1.75,abs(p.y-(B.y+B.w)*.5));d=min(d,mix(9.,floor(q/.34+1.)*.26,w*step(q,1.02)));":""}return d;}
float grid(vec2 p,float n,float w){vec2 q=abs(fract(p*n)-.5);float a=max(fwidth(p.x),fwidth(p.y))*n;return smoothstep(.5-w-a,.5-w+a*.5,max(q.x,q.y))*clamp(.12/a,0.,1.);}
void main(){
  vec3 v=vW-cameraPosition;float dist=length(v);v/=dist;vec2 p=vW.xz;
  vec2 g=(slope(p*.11,vec2(.4,1.),.018)*.5+slope(p*.29+.3,vec2(-.7,.8),.03)*.5+slope(p*.71,vec2(.9,-.3),.045)*.22)*.075+rings(p)*.2;
  vec3 n=normalize(vec3(g.x,1.,g.y));vec3 t=refract(v,n,.75);
  // follow the ray to a wall, then see whether the floor comes first
  vec2 inv=1./(abs(t.xz)+1e-4),far=vec2(t.x>0.?B.z-p.x:p.x-B.x,t.z>0.?B.w-p.y:p.y-B.y);vec2 tt=far*inv;float tw=min(tt.x,tt.y),tf=tw,k=0.;bool floorHit=false;
  float st=tw/14.;for(int i=1;i<=14;i++){float q=st*float(i);if(-t.y*q>bottom(p+t.xz*q)){float a=q-st,b=q;for(int j=0;j<4;j++){float m=(a+b)*.5;if(-t.y*m>bottom(p+t.xz*m))b=m;else a=m;}tf=b;floorHit=true;break;}}
  vec3 h=vec3(p.x,0.,p.y)+t*tf;float dep=-h.y;
  vec3 plaster=vec3(.50,.73,.76);vec3 cc;float ao=1.;float edge=min(min(h.x-B.x,B.z-h.x),min(h.z-B.y,B.w-h.z));
  if(floorHit){float m=vn(h.xz*1.3)*.5+vn(h.xz*5.)*.3+vn(h.xz*17.)*.2;cc=plaster*(.9+.18*m);ao=.62+.38*smoothstep(0.,.5,edge);
    ${f.steps?"float q=h.x-B.x;if(q<1.1&&abs(h.z-(B.y+B.w)*.5)<1.9)cc=mix(cc,vec3(.05,.17,.34),smoothstep(.07,.05,abs(fract(q/.34)-.93)*.34));":""}}
  else{vec2 w=tt.x<tt.y?vec2(h.z,h.y):vec2(h.x,h.y);cc=plaster*(.86+.14*vn(w*vec2(2.,4.)));float d=bottom(h.xz);ao=.62+.38*smoothstep(0.,.5,d-dep);
    if(dep<.16){vec2 c=floor(w*26.);float r=h21(c),gr=grid(w,26.,.06);cc=mix(mix(vec3(.02,.12,.26),vec3(.07,.33,.48),r),vec3(.10,.42,.50),step(.86,h21(c+3.)));cc=mix(cc,vec3(.5,.58,.58),gr*.7);}}
  float ca=caustic(h.xz*1.75+g*2.+(floorHit?vec2(0.):vec2(dep*1.3)),uT*.55);ca=min(ca,1.6);
  float day=clamp(uSunI.g*1.2,0.,1.);vec3 light=uSkyUp*1.05+uSunI*max(uSunD.y,.08)*1.1;
  vec3 c=cc*ao*light*(.86+ca*.95*day);
  // lamps set in the walls, for the evening
  if(uLamps>.01){float s=0.,spot=0.;${f.lights.map(([l,i])=>`{vec3 q=h-vec3(${c(l)},-.55,${c(i)});float d2=dot(q,q);s+=1./(1.+d2*.55);spot+=exp(-d2*70.);}`).join("")}
    c+=cc*ao*vec3(.42,.98,1.05)*uLamps*(s*1.25+.12)*(.8+ca*.5);c+=vec3(1.,.98,.86)*spot*uLamps*5.;}
  float way=length(h-vec3(p.x,0.,p.y))+dep*.6;c*=exp(-way*vec3(.34,.055,.045));c+=vec3(.0,.20,.26)*(uSkyUp*.7+uSunI*.25+uLamps*vec3(.10,.24,.26))*(1.-exp(-way*.20));
  float c0=max(dot(-v,n),0.),fr=.02+.98*pow(1.-c0,5.);vec3 r=reflect(v,n);r.y=abs(r.y)+.01;r=normalize(r);
  vec3 up=skyBare(r);float line=.36+.10*vn(r.xz*5.)+.08*vn(r.xz*13.);up=mix(uTrees*(uSkyUp*1.1+uSunI*.35)*(.7+.6*vn(r.xz*21.)),up,smoothstep(line-.07,line+.05,r.y));if(uHasEnv>.5)up=textureCube(tEnv,vec3(-r.x,r.yz)).rgb;
  c=mix(c,up,clamp(fr,0.,1.));
  vec3 ld=uMoon>.5?uMoonD:uSunD,lc=uMoon>.5?vec3(.4,.5,.7)*uMoon:uSunC*1.6;vec2 g2=g*1.7+slope(p*1.4,vec2(.3,.8),.08)*.035;c+=lc*pow(max(dot(normalize(vec3(g2.x,1.,g2.y)),normalize(ld-v)),0.),900.)*5.;
  gl_FragColor=vec4(c,0.);}`}),x=new B(new O(o-r,e-t).rotateX(-Math.PI/2),h);return x.position.set((r+o)/2,s,(t+e)/2),{mesh:x,uniforms:w,ripple:(l,i)=>u.add(l,i,a.uniforms.uT.value),setLit(l){w.uLamps.value=l},setEnv(l){w.tEnv.value=l,w.uHasEnv.value=l?1:0},dispose(){x.geometry.dispose(),h.dispose()}}}function tt(a,p,s={}){let m={y:0,depth:.6,trees:"#2c3f22",bed:"#4a4430",...s},r=ae(),o=Array.isArray(p)?p:Array.from({length:40},(v,n)=>{let g=n/40*Math.PI*2,S=1+.09*Math.sin(g*2+1)+.05*Math.sin(g*5);return[p.x+Math.cos(g)*p.r*S,p.z+Math.sin(g)*p.r*S]}),t=o.reduce((v,n)=>v+n[0],0)/o.length,e=o.reduce((v,n)=>v+n[1],0)/o.length,f=new ze(o.map(([v,n])=>new P(v,0,n)),!0),u=72,c=[0,0,0],w=[0],h=[];for(let v=0;v<u;v++){let n=f.getPoint(v/u);c.push(n.x-t,0,n.z-e),w.push(1),h.push(0,1+(v+1)%u,1+v)}let x=new de;x.setAttribute("position",new J(c,3)),x.setAttribute("aEdge",new J(w,1)),x.setIndex(h);let l={...a.uniforms,tWave:M(te()),uRip:M(r.list),uTrees:L(m.trees),uBed:L(m.bed),uDeep:M(m.depth)},i=new I({fog:!1,uniforms:l,vertexShader:"attribute float aEdge;varying float vE;"+xe.replace("vW=w.xyz;","vW=w.xyz;vE=aEdge;"),fragmentShader:`varying vec3 vW;varying float vE;
uniform vec3 uTrees,uBed,uSunI,uSkyUp;uniform float uDeep;
${j}${oe}
void main(){vec3 v=normalize(vW-cameraPosition);vec2 p=vW.xz;vec2 g=(slope(p*.16,vec2(.4,1.),.010)*.5+slope(p*.5,vec2(-.6,.8),.016)*.35)*.05+rings(p)*.2;vec3 n=normalize(vec3(g.x,1.,g.y));
  float d=uDeep*(1.-pow(vE,3.))+.03;vec3 light=uSkyUp+uSunI*max(uSunD.y,.05);vec2 b=p+v.xz/max(-v.y,.25)*d*.7+g;
  vec3 c=uBed*(.4+.9*(vn(b*7.)*.6+vn(b*19.)*.4))*light;c+=c*min(caustic(b*2.1,uT*.45),1.)*.5*clamp(uSunI.g,0.,1.);c=mix(c,vec3(.035,.085,.055)*light,1.-exp(-d*vec3(2.6,1.7,2.1)));
  float fr=.10+.90*pow(1.-max(dot(-v,n),0.),3.);vec3 r=reflect(v,n);r.y=abs(r.y)+.01;r=normalize(r);vec3 up=skyBare(r);float line=.20+.16*vn(r.xz*4.)+.07*vn(r.xz*12.);up=mix(uTrees*(uSkyUp+uSunI*.3)*(.6+.8*vn(r.xz*19.)),up,smoothstep(line-.08,line+.05,r.y));
  c=mix(c,up,clamp(fr,0.,1.));c+=uSunC*pow(max(dot(n,normalize(uSunD-v)),0.),700.)*4.*(1.-uMoon);
  gl_FragColor=vec4(c,0.);}`}),d=new B(x,i);return d.position.set(t,m.y,e),{mesh:d,uniforms:l,ripple:(v,n)=>r.add(v,n,a.uniforms.uT.value),dispose(){x.dispose(),i.dispose()}}}export{j as a,Ze as b,Be as c,Je as d,Qe as e,et as f,tt as g};
