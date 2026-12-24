import{E as r,Ta as u,c as i}from"./c-chunk-OWEUPXLK.js";function m(e,n){e.uniforms.uT=n.uT,e.uniforms.uWind=n.uWind,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  { vec3 o=vec3(0.);
  #ifdef USE_INSTANCING
  o=instanceMatrix[3].xyz;
  #endif
  float k=uWind*min(transformed.y*transformed.y*.012+transformed.y*.02,.16); float ph=o.x*.6+o.z*.5;
  transformed.x+=k*(sin(uT*1.1+ph+transformed.y*.4)+.35*sin(uT*3.7+transformed.x*5.+ph));
  transformed.z+=k*.7*cos(uT*.9+ph+transformed.x*2.); }`)}function f(e,n={}){let o=new u({depthPacking:r,side:i,...n});return o.onBeforeCompile=t=>m(t,e),o}export{m as a,f as b};
