import{M as l}from"./c-chunk-OWEUPXLK.js";var d=`
uniform vec3 uWhite, uShade; uniform float uSat, uPunch;
vec3 agx( vec3 c ) {
  const mat3 I = mat3( .842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336,
    .0792237451477643, .0791661274605434, .879142973793104 );
  c = clamp( ( log2( max( I * c, 1e-6 ) ) + 12.47393 ) / 16.5, 0., 1. ); vec3 a = c * c, b = a * a;
  return 15.5 * b * a - 40.14 * b * c + 31.96 * b - 6.868 * a * c + .4298 * a + .1191 * c - .00232;
}
vec3 agxOut( vec3 c ) {
  const mat3 O = mat3( 1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417,
    -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116 );
  return clamp( O * c, 0., 1. );
}
vec3 grade( vec3 c ) {
  c = agx( c * uWhite );
  float l = dot( c, vec3( .2126, .7152, .0722 ) );
  // contrast around the middle, on brightness so that strong colours do not burn
  float y = pow( l, uPunch ); y = mix( y, y * y * ( 3. - 2. * y )  , .38 );
  y = mix( y, pow( l, 1.42 ), .55 * ( 1. - smoothstep( .05, .42, l ) ) ); // open the deepest leaves a little
  float k = y / max( l, 1e-4 ); c *= k; l = y;
  c = max( mix( vec3( l ), c, uSat ), 0. );
  // cool, coloured shadows
  c += uShade * ( 1. - smoothstep( 0., .42, l ) ) * l;
  c = agxOut( c );
  // yellow greens: turn towards leaf green and sit a little deeper, the way film sees a lawn
  float m = max( c.r, c.g ), acid = clamp( ( min( c.r, c.g ) - c.b ) / max( m, 1e-3 ), 0., 1. ),
    green = smoothstep( -.02, .10, c.g - c.r ) , w = acid * green;
  float g = dot( c, vec3( .2126, .7152, .0722 ) );
  c = mix( c, ( vec3( g ) + ( c - g ) * vec3( .98, .96, .92 ) + vec3( -.045, .0, .012 ) * m ) * .89, w );
  // sky blues keep their colour where the film curve would wash them out
  float blue = smoothstep( .02, .16, c.b - max( c.r, c.g ) * .9 ) * smoothstep( .25, .6, g );
  c = mix( c, vec3( g ) + ( c - g ) * vec3( 1.28, 1.2, 1.2 ), blue );
  return clamp( c, 0., 1. );
}`,s={morning:{white:[.985,1,1.03],shade:[-.05,0,.11],sat:1.62,punch:1.68},day:{white:[1.03,.995,.965],shade:[-.03,0,.08],sat:1.8,punch:1.8},gold:{white:[1.03,1,.95],shade:[-.02,0,.1],sat:1.72,punch:1.76},dusk:{white:[.93,.915,.965],shade:[-.03,0,.14],sat:1.68,punch:1.72},night:{white:[1,.985,1],shade:[-.05,0,.16],sat:1.56,punch:1.58}},m=["morning","day","gold","dusk","night"];function g(a,e){let o=Math.max(0,Math.min(3,Math.floor(a))),t=Math.max(0,Math.min(1,a-o)),r=s[m[o]],u=s[m[o+1]],h=(c,n)=>c+(n-c)*t;return e.uWhite.value.set(...r.white.map((c,n)=>h(c,u.white[n]))),e.uShade.value.set(...r.shade.map((c,n)=>h(c,u.shade[n]))),e.uSat.value=h(r.sat,u.sat),e.uPunch.value=h(r.punch,u.punch),e}var p=()=>({uWhite:{value:new l(1,1,1)},uShade:{value:new l},uSat:{value:1.2},uPunch:{value:1.15}});function v(a,e){if(!a||!e)return 1;let o=a.color.r/Math.max(a.color.b,.01),t=e.y;return o<.9?4:t<.1?3:t<.3?3-(t-.1)/.2*.9:t<.45?2:t>.75?1:2-(t-.45)/.3}export{d as a,g as b,p as c,v as d};
