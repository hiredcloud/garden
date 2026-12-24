import{C as S,G as y,P as M,db as n,u as h,wa as C,x as v}from"./c-chunk-OWEUPXLK.js";var D=32,F=`
  float shadowTap( sampler2DShadow m, vec2 uv, float z, vec2 o ) { return textureLod( m, vec3( uv + o, z ), 0.0 ); }
  float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius,
    vec4 shadowCoord ) {
    vec3 c = shadowCoord.xyz / shadowCoord.w; c.z += shadowBias;
    // fade out at the rim of the map instead of stopping at a line
    vec2 e = min( c.xy, 1.0 - c.xy ); float inside = min( e.x, e.y );
    if ( inside <= 0.0 || c.z > 1.0 ) return 1.0;
    vec2 px = 1.0 / shadowMapSize; float k = floor( shadowRadius ), phase = fract( shadowRadius ), r = shadowRadius;
    float turn = PI2 * interleavedGradientNoise( gl_FragCoord.xy + 5.588238 * floor( phase * ${D}.0 + 0.5 ) );
    if ( k >= 10.0 ) {
      // Is something blocking the sun from a little way up, or from high up? The higher the blocker, the wider the soft edge.
      float near = 0.0, far = 0.0;
      for ( int i = 0; i < 4; i ++ ) {
        vec2 o = vogelDiskSample( i, 4, turn ) * px;
        near += shadowTap( shadowMap, c.xy, c.z - 1.6 / k, o * 3.0 );
        far += shadowTap( shadowMap, c.xy, c.z - 5.0 / k, o * 7.0 );
      }
      r = mix( mix( 1.15, 2.6, min( 1.0, 2.0 - near * 0.5 ) ), 5.5, min( 1.0, 1.2 - far * 0.3 ) );
    }
    float s = 0.0, lift = k >= 10.0 ? 0.12 / k : 0.0;
    for ( int i = 0; i < 10; i ++ ) { vec2 o = vogelDiskSample( i, 10, turn ) * r;
    s += shadowTap( shadowMap, c.xy, c.z - length( o ) * lift, o * px ); }
    return mix( 1.0, mix( 1.0, s * 0.1, smoothstep( 0.0, 0.02, inside ) ), shadowIntensity );
  }
`;function f(e,t,i){let o=n[e],a=o.indexOf(t);if(a<0)throw new Error(`picture: three's ${e} chunk changed, cannot patch it`);n[e]=o.slice(0,a)+i+o.slice(a+t.length)}function _(e,t,i,o){let a=n[e],r=a.indexOf(t),s=a.indexOf(i,r);if(r<0||s<0)throw new Error(`picture: three's ${e} chunk changed, cannot patch it`);n[e]=a.slice(0,r)+o+a.slice(s)}var T=!1;function k(){T||(T=!0,_("shadowmap_pars_fragment","float getShadow( sampler2DShadow","#elif defined( SHADOWMAP_TYPE_VSM )",F+`
	`),f("lights_physical_fragment","material.roughness += geometryRoughness;",`
    { vec3 du = dFdx( normal ), dv = dFdy( normal );
    float spread = min( 0.6 * ( dot( du, du ) + dot( dv, dv ) ), 0.22 ), a = material.roughness * material.roughness;
      material.roughness = sqrt( sqrt( a * a + spread ) ); }`),f("map_fragment","texture2D( map, vMapUv )","texture2D( map, vMapUv, -0.55 )"),f("alphatest_fragment",`diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;`,`
    #ifdef USE_MAP
      { vec2 t = vec2( textureSize( map, 0 ) ), x = dFdx( vMapUv ) * t, y = dFdy( vMapUv ) * t;
      diffuseColor.a *= 1.0 + 0.18 * max( 0.0, 0.5 * log2( max( dot( x, x ), dot( y, y ) ) ) ); }
    #endif
    diffuseColor.a = clamp( ( diffuseColor.a - alphaTest ) / max( fwidth( diffuseColor.a ), 0.0001 ) + 0.5, 0.0, 1.0 );
    if ( diffuseColor.a < 0.01 ) discard;`),f("alphatest_fragment","if ( diffuseColor.a < alphaTest ) discard;",`
    #if defined( DEPTH_PACKING ) && defined( USE_MAP )
      { vec2 t = vec2( textureSize( map, 0 ) ), x = dFdx( vMapUv ) * t, y = dFdy( vMapUv ) * t;
      diffuseColor.a *= 1.25 + 0.2 * max( 0.0, 0.5 * log2( max( dot( x, x ), dot( y, y ) ) ) ); }
    #endif
    if ( diffuseColor.a < alphaTest ) discard;`),f("opaque_fragment",`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif`,`
#ifdef OPAQUE
  diffuseColor.a = 1.0;
  #ifdef STANDARD
    { const vec3 W = vec3( 0.3, 0.59, 0.11 );
    float sunny = dot( reflectedLight.directDiffuse + reflectedLight.directSpecular + totalEmissiveRadiance, W );
      diffuseColor.a = clamp( 1.0 - sunny / max( dot( outgoingLight, W ), 0.0001 ), 0.0, 1.0 ); }
  #endif
#endif`))}k();function A(e){let t=e.shadow,i=t.camera;if(t.map)return;let o=t.mapSize.x,a=Math.min(t.mapSize.y,Math.ceil(o*(i.top-i.bottom)/(i.right-i.left)/64)*64);t.mapSize.y=a;let r=new M(o,a,{format:S,generateMipmaps:!1});r.texture.name="sun.shadowColour",r.depthTexture=new C(o,a,v),Object.assign(r.depthTexture,{name:"sun.shadow",compareFunction:y,minFilter:h,magFilter:h}),t.map=r,t.camera.updateProjectionMatrix()}function P(e,t,i,o,a,r){let s=e.shadow.camera,c=a*2/e.shadow.mapSize.x*64,d=r||e.position.clone().sub(e.target.position).normalize(),p=d.clone().set(0,1,0).cross(d).normalize(),u=d.clone().cross(p),l=d.clone().set(t,i,o),m=Math.round(l.dot(p)/c)*c,x=Math.round(l.dot(u)/c)*c,g=`${m.toFixed(3)},${x.toFixed(3)},${a},${d.x.toFixed(4)},${d.y.toFixed(4)},${d.z.toFixed(4)}`;if(e.userData.aim===g)return!1;e.userData.aim=g;let w=p.multiplyScalar(m).addScaledVector(u,x).addScaledVector(d,l.dot(d)),z=e.position.distanceTo(e.target.position)||80;return e.target.position.copy(w),e.position.copy(w).addScaledVector(d,z),Object.assign(s,{left:-a,right:a,top:a,bottom:-a}),s.updateProjectionMatrix(),e.updateMatrixWorld(),e.target.updateMatrixWorld(),e.shadow.needsUpdate=!0,!0}export{D as a,k as b,A as c,P as d};
