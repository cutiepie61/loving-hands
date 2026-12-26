// Shared look of every study model: soft studio light and tissue-like surfaces (moist organs, dry bone, striped muscle).
import * as T from 'three';
// One renderer for all study viewers, so a phone never holds many graphics contexts.
let R=null,env=null;
export function renderer(){
  if(R)return R;
  R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  R.outputColorSpace=T.SRGBColorSpace;R.localClippingEnabled=true;R.setClearColor(0,0);
  R.domElement.addEventListener('webglcontextlost',()=>{R=null;env=null});
  return R;
}
// A small photo studio (three light panels in a grey room), blurred into an environment map.
export function studio(r){
  const s=new T.Scene();
  const room=new T.Mesh(new T.BoxGeometry(12,8,12),new T.MeshBasicMaterial({color:'#8b8790',side:T.BackSide}));s.add(room);
  const panel=(w,h,x,y,z,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k*.98),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  panel(5,4,-4,3,4,6);panel(3,5,5,1,3,3);panel(6,3,0,3.9,-2,4);panel(4,2,0,-3.8,2,1.2);
  const g=new T.PMREMGenerator(r),t=g.fromScene(s,.02).texture;g.dispose();s.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});return t;
}
export function light(scene,r){
  if(r===R)env??=studio(r);
  scene.environment=r===R?env:studio(r);scene.environmentIntensity=.75;
  scene.add(new T.HemisphereLight(0xffffff,0xc9aeb4,.55));
  const k=new T.DirectionalLight(0xfff3e6,1.7);k.position.set(-1.4,2.2,2.6);const f=new T.DirectionalLight(0xdfe8ff,.5);f.position.set(3,.5,-2);scene.add(k,f);
}
const NOISE=`
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
varying vec3 vP;uniform vec3 uFq;uniform float uAm,uBu;uniform float uT;uniform vec3 uO;uniform vec4 uFl;uniform vec3 uFc;float gN;`;
const KIND={ // frequency (per unit), colour variation, bump, roughness, clear coat
  bone:[[260,120,260],.2,.0006,.72,0],muscle:[[520,46,520],.42,.0011,.5,.35],wet:[[150,150,150],.26,.0007,.42,.6],nerve:[[190,190,190],.2,.0008,.5,.4],vessel:[[220,220,220],.16,.0004,.4,.6],skin:[[420,420,420],.12,.0003,.65,.1],glass:[[1,1,1],0,0,.12,1],flat:[[1,1,1],0,0,.6,.15]};
export const kindOf=s=>s==='bone'?'bone':s==='muscle'?'muscle':s==='vessel'?'vessel':s==='nerve'?'nerve':s==='skin'?'skin':s==='sense'?'flat':'wet';
export const clock={value:0};
// size: how large one model unit is compared with a metre-scaled body (1 for the body, about 0.02 for the micro models)
export function tissue(color,kind='wet',{size=1,flow,...o}={}){
  const [fq,am,bu,ro,cc]=KIND[kind],m=new T.MeshPhysicalMaterial({color,roughness:ro,metalness:0,clearcoat:cc,clearcoatRoughness:.35,side:T.DoubleSide,...o});
  const u=m.userData.u={uFq:{value:new T.Vector3(...fq).multiplyScalar(size)},uAm:{value:am},uBu:{value:bu/size},uT:clock,uO:{value:new T.Vector3()},uFl:{value:new T.Vector4(0,0,0,0)},uFc:{value:new T.Color('#ffd0b0')}};
  if(flow){u.uO.value.set(...flow.o);u.uFl.value.set(flow.k,flow.s,flow.a,flow.p||6);if(flow.c)u.uFc.value.set(flow.c)}
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE)
      .replace('#include <color_fragment>','#include <color_fragment>\ngN=0.5;if(uAm>0.){gN=vn(vP*uFq)*.62+vn(vP*uFq*2.7+7.)*.38;diffuseColor.rgb*=1.+(gN-.5)*uAm*1.6;}')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(uBu>0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(gN)*r1+dFdy(gN)*r2)*uBu;normal=normalize(abs(dt)*normal-gr);}`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(uFl.z>0.){float w=max(0.,sin(distance(vP,uO)*uFl.x-uT*uFl.y));totalEmissiveRadiance+=uFc*pow(w,uFl.w)*uFl.z;}`)};
  m.customProgramCacheKey=()=>'tissue2';
  return m;
}
export const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
