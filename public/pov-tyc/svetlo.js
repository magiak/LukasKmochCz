// Jedna tyč pro celou stránku. Kreslí ji shader ve skutečných rozměrech (mm):
// rukojeť ±160, diody 190 až 690 od středu po 6,94, špička 707.
const FRAG=`#version 300 es
precision highp float;precision highp sampler2DArray;
uniform vec2 uRes,uC,uM;uniform float uPx,uR,uA,uW,uTau,uFix,uPaint,uGain,uL0,uL1,uMix,uUse,uTap,uTapU,uMe,uCut,uT;
uniform sampler2DArray uPic;uniform sampler2D uLed;out vec4 o;
const float IN=.27536,TAU=6.2831853,P=6.9444;
float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 pic(float th,float row,float lod){vec2 q=vec2(th,(row+.5)/72.);vec3 a=textureLod(uPic,vec3(q,uL0),lod).rgb;return uMix>0.?mix(a,textureLod(uPic,vec3(q,uL1),lod).rgb,uMix):a;}
float age(float th){float d=uW<0.?-1.:1.,b=fract((uA-th)*2.*d)*.5;return mix(exp(-b/max(.0001,abs(uW)*uTau)),1.,uFix);}
vec3 rodLed(float u,float j){vec3 a=pic(u<0.?uA+.5:uA,j,0.),b=texelFetch(uLed,ivec2(u<0.?71-int(j):72+int(j),0),0).rgb;return mix(a,b,uUse);}
vec3 rodSoft(float u){float f=clamp((abs(u)-190.)/P,0.,71.);vec3 a=pic(u<0.?uA+.5:uA,f,3.),b=texture(uLed,vec2((u<0.?71.-f:72.+f)/144.+.0035,.5)).rgb;return mix(a,b,uUse);}
float hw(float a){return a>697.?9.5*sqrt(max(0.,1.-pow((a-697.)/10.,2.))):mix(17.5,9.5,ss(120.,163.,a));}
void main(){
 vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uPx,p=px-uC;float s=uR/690.,r=length(p),rho=r/uR;
 vec3 c=vec3(0.);
 if(rho<1.9){
 float th=atan(p.x,-p.y)/TAU,pit=P*s;
 // obraz ve vzduchu
 vec3 air=vec3(0.);
 if(uPaint>.004){
  float f=(rho-IN)/(1.-IN)*72.,aa=1./(pit*uPx);
  if(f>0.&&f<72.){float j=floor(f),rj=(IN+(j+.5)/72.*(1.-IN)),n=floor(TAU*rj*uR/pit+.5),k=floor(fract(th)*n),tk=(k+.5)/n;
   float d=length(vec2(f-j-.5,fract(th)*n-k-.5)),dots=ss(1.9,3.4,pit*uPx);
   vec3 q=pic(tk,j,0.),sm=q;if(dots<1.)sm=mix(pic(th,max(0.,floor(f-.5)),0.),pic(th,min(71.,floor(f-.5)+1.),0.),fract(f-.5));
   vec3 dt=(q+q*q*.35*ss(.34,.0,d))*(ss(.47+aa,.40-aa,d)+.10*(1.-d))*age(tk);
   air+=mix(sm*.72*age(th),dt,dots);}
  float rr=clamp(f,2.,69.),out1=f<0.?exp(f*pit/46.):f>72.?exp(-(f-72.)*pit/70.):1.;
  air+=pic(th,rr,5.)*age(th)*out1*(f>0.&&f<72.?.10:.17);
  air*=uPaint;
 }
 // tyč
 vec2 ax=vec2(sin(uA*TAU),-cos(uA*TAU)),pe=vec2(-ax.y,ax.x);float u=dot(p,ax)/s,v=dot(p,pe)/s,a=abs(u),w=hw(a),sh=1.;
 if(uCut>0.)sh=ss(-uCut-90.,-uCut,u);
 float e=1.2/(s*uPx),body=a<707.?ss(e,-e,abs(v)-w):0.;
 vec3 rod=vec3(0.);float led=0.;
 vec3 soft=rodSoft(u);
 float tap=uTap<0.?0.:exp(-pow((abs(u-uTapU)-uTap)/70.,2.))*ss(1500.,500.,uTap);
 vec2 me=px-uM;float near=uMe*exp(-dot(me,me)/14000.);
 if(body>0.){
  float t=clamp(v/w,-1.,1.),nz=sqrt(1.-t*t);vec3 N=vec3(pe*t,nz);vec3 L=normalize(vec3(-.45,-.62,.64));
  float df=max(dot(N,L),0.),hl=pow(max(dot(N,normalize(L+vec3(0,0,1.))),0.),60.),rim=pow(1.-nz,2.2);
  if(a<161.){
   // rukojeť: matně černá, hrany chytají světlo
   vec3 lit=rodSoft(sign(u)*200.),amb=pic(atan(pe.x*sign(t),-pe.y*sign(t))/TAU,6.,5.)*uPaint;
   rod=vec3(.020,.020,.024)+vec3(.085,.085,.095)*df+vec3(.30)*hl+vec3(.20,.20,.23)*rim*(.35+.65*df);
   rod+=(lit*exp(-(161.-a)/30.)*.75+amb*.55)*(.18+rim*1.3);
   float g=ss(28.,31.,a)*ss(108.,105.,a),gr=abs(fract(a/7.)-.5)*2.;rod*=1.-.55*g*ss(.55,.25,gr)*ss(1.2,2.4,pit*uPx/2.);
   rod=mix(rod,vec3(.0),ss(1.1+e,.7,a));rod+=vec3(.16)*ss(1.,.0,abs(a-1.9)/(.6+e))*(.3+df);
   float st=ss(2.1+e,1.6,length(vec2(u-17.,v)));rod=mix(rod,vec3(.55,1.,.72),st);
  }else if(a<696.){
   float f=(a-190.)/P,strip=ss(6.2+e,6.2-e,abs(v))*step(186.,a)*step(a,694.);
   rod=vec3(.030,.030,.036)+vec3(.05)*df+soft*(.16+.5*rim)+vec3(.16)*rim*df+vec3(.35)*pow(max(0.,1.-abs(t+.62)*9.),2.)*.5;
   rod=mix(rod,vec3(.014,.014,.018)+soft*.13,strip);
   if(f>0.&&f<72.){float j=floor(f);vec2 q=vec2((f-j-.5)*P,v);float bx=max(abs(q.x),abs(q.y));rod=mix(rod,vec3(.10,.10,.115),ss(2.7+e,2.7-e,bx)*.7);}
  }else rod=vec3(.05)+vec3(.12)*df+vec3(.2)*rim+soft*.35*rim;
 }
 c=air*(1.-body*.94)+rod*body*sh;
 // diody
 float f=(a-190.)/P;vec3 l=vec3(0.);
 if(f>-3.&&f<75.&&abs(v)<60.){float j0=floor(f);for(float i=-2.;i<=2.;i++){float j=j0+i;if(j<0.||j>71.)continue;
   vec3 q=rodLed(u,j);float cu=190.+(j+.5)*P,bo=near+tap;vec2 d=vec2(a-cu,v);q=mix(q,vec3(1.),clamp(bo*.75,0.,.9));
   float R=2.75*(1.+bo*.5),m=ss(R+e,R-e*.5,length(d)),lum=max(q.r,max(q.g,q.b));
   l+=q*(m*1.15+.55*exp(-dot(d,d)/16.)+.10*exp(-dot(d,d)/120.));
   l+=vec3(.75)*lum*ss(1.7+e,.4,length(d));}
 }
 float en=ss(70.,260.,a)*ss(790.,640.,a);
 l+=mix(soft,vec3(1.),clamp(near*.4+tap*.6,0.,1.))*en*(.30*exp(-v*v/260.)+.11/(1.+v*v/900.))*(1.+near*.8+tap*1.4);
 c+=l*sh;
 c*=uGain;
 }
 c=c/(1.+max(vec3(0.),c-1.)*.6);
 c=vec3(.0275,.0275,.0345)+c*.985+(hash(gl_FragCoord.xy+uT)-.5)/200.;
 o=vec4(c,1.);
}`;
const VERT=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;

const C=720,H=72;
function makeLight(cv,layers){
 const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)return null;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VERT));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);gl.bindVertexArray(gl.createVertexArray());
 const U=new Proxy({},{get:(o,k)=>o[k]??=gl.getUniformLocation(pr,k)});
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,8,gl.RGBA8,C,H,layers);
 gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const led=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,led);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,144,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(576));
 for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.uniform1i(U.uPic,0);gl.uniform1i(U.uLed,1);
 gl.clearColor(.0275,.0275,.0345,1);gl.clear(gl.COLOR_BUFFER_BIT);
 return{gl,U,
  layer(i,src){gl.activeTexture(gl.TEXTURE0);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,C,H,1,gl.RGBA,gl.UNSIGNED_BYTE,src)},
  mips(){gl.activeTexture(gl.TEXTURE0);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)},
  leds(d){gl.activeTexture(gl.TEXTURE1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,144,1,gl.RGBA,gl.UNSIGNED_BYTE,d)},
  size(w,h,px){if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.uniform2f(U.uRes,w,h);gl.uniform1f(U.uPx,px)},
  draw(q){for(const k in q){const v=q[k];Array.isArray(v)?gl.uniform2f(U[k],v[0],v[1]):gl.uniform1f(U[k],v)}gl.drawArrays(gl.TRIANGLES,0,3)}};
}
