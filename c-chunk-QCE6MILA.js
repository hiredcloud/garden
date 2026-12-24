import{a as ht,b as dt,c as xt,d as gt}from"./c-chunk-4OCTT7HY.js";import{a as We,b as Ge,c as yt}from"./c-chunk-DB3E6LXL.js";import{a as pt,d as $e}from"./c-chunk-PZWPLMRG.js";import{c as wt}from"./c-chunk-2TFWJFST.js";import{b as mt,c as ft}from"./c-chunk-6UK5HQJ3.js";import{A as Te,H as rt,K as it,L as _e,M as $,N as nt,P as ve,Qa as lt,T as j,Wa as vt,Z as je,ca as qe,d as at,da as ut,ea as ct,ka as st,m as ot,t as Pe,wa as Be,y as Ne}from"./c-chunk-OWEUPXLK.js";var Le=`
uniform highp sampler2D tDepth; uniform vec2 uNF, uP; uniform vec2 uIn;
float viewZ( float d ) { d = d * 2. - 1.; return 2. * uNF.x * uNF.y / ( uNF.y + uNF.x - d * ( uNF.y - uNF.x ) ); }
float zAt( ivec2 p ) { return viewZ( texelFetch( tDepth, clamp( p, ivec2( 0 ), ivec2( uIn ) - 1 ), 0 ).r ); }
vec3 posAt( ivec2 p ) { p = clamp( p, ivec2( 0 ), ivec2( uIn ) - 1 ); float z = viewZ( texelFetch( tDepth, p, 0 ).r );
return vec3( ( ( vec2( p ) + .5 ) / uIn * 2. - 1. ) / uP * z, -z ); }`,me=`
vec3 pack( vec3 c ) { return c / ( 1. + max( c.r, max( c.g, c.b ) ) ); }
vec3 unpack( vec3 c ) { return c / max( 1. - max( c.r, max( c.g, c.b ) ), .008 ); }`,bt=(c,f,s)=>`
${Le}
uniform sampler2D tSoft; uniform float uPhase, uReach;
void main() {
  ivec2 at = ivec2( gl_FragCoord.xy ) * 2; vec3 p = posAt( at ); float z = -p.z;
  if ( z > 160. ) { gl_FragColor = vec4( 0., 0., 0., 1. ); return; }
  vec3 r = posAt( at + ivec2( 1, 0 ) ), l = posAt( at - ivec2( 1, 0 ) ), t = posAt( at + ivec2( 0, 1 ) ),
    b = posAt( at - ivec2( 0, 1 ) );
  ivec2 last = ivec2( uIn ) - 2; // at the rim one neighbour is missing: use the other
  vec3 dx = at.x < 1 || ( at.x < last.x && abs( r.z - p.z ) < abs( p.z - l.z ) ) ? r - p : p - l,
    dy = at.y < 1 || ( at.y < last.y && abs( t.z - p.z ) < abs( p.z - b.z ) ) ? t - p : p - b;
  vec3 n = normalize( cross( dx, dy ) ), v = normalize( -p ); p += n * z * .0012;
  float reach = uReach * ( 1. + z * .03 ), px = min( reach * uP.y * .5 / z * uIn.y, uIn.y * .16 );
  vec2 g = gl_FragCoord.xy + 5.588238 * uPhase;
  float n1 = fract( 52.9829189 * fract( dot( g, vec2( .06711056, .00583715 ) ) ) ), n2 = fract( n1 * 7.13 + uPhase * .618034 );
  float open = 0.; vec3 glow = vec3( 0. );
  if ( px < 2. ) { gl_FragColor = vec4( 0., 0., 0., 1. ); return; }
  for ( int s = 0; s < ${c}; s ++ ) {
    float a = ( float( s ) + n1 ) * 3.14159265 / ${c}.; vec2 d = vec2( cos( a ), sin( a ) );
    vec3 dir = vec3( d, 0. ), side = normalize( cross( dir, v ) ), pn = n - side * dot( n, side ); float len = length( pn );
    vec3 o = dir - v * dot( dir, v ); float cn = clamp( dot( pn, v ) / max( len, 1e-4 ), -1., 1. ),
      gam = sign( dot( o, pn ) ) * acos( cn );
    vec2 h = vec2( cos( gam + 1.5707963 ), cos( gam - 1.5707963 ) ), low = h;
    for ( int i = 0; i < ${f}; i ++ ) {
      float f = ( float( i ) + n2 ) / ${f}.; f = f * f * .94 + .06 * f; vec2 q = d * ( f * px + 1.3 );
      for ( int k = 0; k < 2; k ++ ) {
        ivec2 at2 = at + ivec2( k == 0 ? q : -q ); vec3 w = posAt( at2 ) - p;
        float dist = length( w ), c = dot( w, v ) / max( dist, 1e-4 );
        // things far in front of the surface are not its neighbours: let them fade
        float near = clamp( 1.6 - 1.6 * dist / reach, 0., 1. );
        float base = k == 0 ? low.x : low.y, cur = k == 0 ? h.x : h.y, up = mix( base, c, near );
        ${s?"if ( up > cur ) { vec3 c2 = textureLod( tSoft, ( vec2( at2 ) + .5 ) / uIn, 0. ).rgb; c2 /= max( 1. - max( c2.r, max( c2.g, c2.b ) ), .1 ); glow += c2 * ( up - cur ) * near * max( 0., dot( n, w ) / max( dist, 1e-4 ) ); }":""}
        if ( k == 0 ) h.x = max( up, mix( cur, up, .12 ) ); else h.y = max( up, mix( cur, up, .12 ) );
      }
    }
    float h0 = -acos( clamp( h.y, -1., 1. ) ), h1 = acos( clamp( h.x, -1., 1. ) );
    h0 = gam + clamp( h0 - gam, -1.5707963, 1.5707963 ); h1 = gam + clamp( h1 - gam, -1.5707963, 1.5707963 ); float sg = sin( gam );
    open += len * .25 * ( cn + 2. * h0 * sg - cos( 2. * h0 - gam ) + cn + 2. * h1 * sg - cos( 2. * h1 - gam ) );
  }
  open = clamp( open / ${c}., 0., 1. );
  gl_FragColor = vec4( min( glow / ${c}., vec3( 4. ) ), mix( open, 1., smoothstep( 90., 160., z ) ) );
}`,Et=`
${Le}
uniform sampler2D tAO;
void main() {
  ivec2 at = ivec2( gl_FragCoord.xy ), top = textureSize( tAO, 0 ) - 1; float z = zAt( at * 2 ), w = 1.;
  vec4 s = texelFetch( tAO, at, 0 );
  float gx = zAt( at * 2 + ivec2( 2, 0 ) ) - zAt( at * 2 - ivec2( 2, 0 ) ),
    gy = zAt( at * 2 + ivec2( 0, 2 ) ) - zAt( at * 2 - ivec2( 0, 2 ) ); vec2 slope = clamp( vec2( gx, gy ) * .5, -.06 * z, .06 * z );
  const ivec2 K[8] = ivec2[8]( ivec2( 1, 0 ), ivec2( -1, 1 ), ivec2( 0, -1 ), ivec2( 1, 2 ), ivec2( -2, 0 ), ivec2( 1, -2 ),
    ivec2( 2, 1 ), ivec2( -1, -1 ) );
  for ( int i = 0; i < 8; i ++ ) { ivec2 q = clamp( at + K[i], ivec2( 0 ), top );
  float d = abs( zAt( q * 2 ) - z - dot( slope, vec2( K[i] ) ) ), k = exp( -d * 40. / ( .4 + z * .35 ) );
  s += texelFetch( tAO, q, 0 ) * k; w += k; }
  gl_FragColor = s / w;
}`,kt=`
${Le}${me}
uniform sampler2D tC, tAO; uniform mat3 uCam; uniform vec3 uEye, uAir, uSun, uSunC; uniform float uHaze, uNight, uBounce, uShadeAmt;
uniform bool uAOon, uDepthOk;
void main() {
  ivec2 at = ivec2( gl_FragCoord.xy ); vec4 s = texelFetch( tC, at, 0 ); vec3 c = clamp( s.rgb, 0., 60. );
  if ( any( isnan( s.rgb ) ) ) c = vec3( 0. ); // one bad pixel would spread through the gathered frames
  float d = texelFetch( tDepth, at, 0 ).r, z = viewZ( d );
  if ( uAOon && z < 160. ) {
    // four nearest half-size pixels, weighted by how well their distance agrees: no halos round leaves
    vec2 h = ( vec2( at ) - .5 ) * .5; ivec2 b = ivec2( floor( h + .25 ) ), top = textureSize( tAO, 0 ) - 1; vec4 a = vec4( 0. );
    float w = 1e-5;
    for ( int j = 0; j < 2; j ++ ) for ( int i = 0; i < 2; i ++ ) {
      ivec2 q = clamp( b + ivec2( i, j ), ivec2( 0 ), top ); vec2 f = 1. - abs( vec2( at ) * .5 - vec2( q ) ) * .85;
      float k = max( f.x * f.y, .02 ) / ( .002 + abs( zAt( q * 2 ) - z ) / z ); a += texelFetch( tAO, q, 0 ) * k; w += k;
    }
    a /= w; float l = dot( c, vec3( .3, .59, .11 ) ), open = a.a;
    // how much of this pixel is sky light: solid things say so in alpha, leaves are judged by brightness.
    // Sunny ground keeps a little contact shadow too, or pots would seem to float.
    float sky = s.a > .985 ? 1. - .55 * smoothstep( .25, 1.1, l ) : mix( .38, 1., s.a );
    vec3 tint = c / max( max( c.r, max( c.g, c.b ) ), 1e-4 );
    // light bounces inside a corner too, so pale corners close up less than dark ones, and keep their colour
    vec3 A = tint * min( 1., .35 + l * .5 ), many = max( vec3( open ),
      ( ( ( open * ( 2.0404 * A - .3324 ) ) + ( -4.7951 * A + .6417 ) ) * open + ( 2.7552 * A + .6903 ) ) * open );
    c *= mix( vec3( 1. ), pow( many, vec3( uShadeAmt ) ), sky );
    c += a.rgb * tint * min( 1., .06 + l * 2. ) * uBounce;
  }
  if ( uDepthOk && d < .999999 ) { // air: thicker low down and towards the sun
    vec3 dir = uCam * vec3( ( gl_FragCoord.xy / uIn * 2. - 1. ) / uP, -1. ); float t = z * length( dir ); dir = normalize( dir );
    float k = dir.y * t / 26., od = uHaze * exp( -max( uEye.y, -4. ) / 26. ) * max( 0.,
      t - 22. - max( uEye.y, 0. ) * 1.4 ) * ( abs( k ) < .001 ? 1. : ( 1. - exp( -k ) ) / k );
    float s1 = max( dot( dir, uSun ), 0. ); c = mix( c, uAir + uSunC * ( .10 * s1 * s1 + .35 * pow( s1, 14. ) ), 1. - exp( -od ) );
  } else z = 9999.;
  gl_FragColor = vec4( pack( c ), min( z, 9999. ) );
}`,St=`
uniform highp sampler2D tNow, tOld; uniform vec2 uIn, uOut, uShift, uP; uniform mat4 uBack; uniform bool uFirst, uRest;
uniform float uCap;
varying vec2 vUv;
vec3 yc( vec3 c ) { return vec3( .25 * c.r + .5 * c.g + .25 * c.b, .5 * ( c.r - c.b ), -.25 * c.r + .5 * c.g - .25 * c.b ); }
vec3 rgb( vec3 c ) { float t = c.x - c.z; return vec3( t + c.y, c.x + c.z, t - c.y ); }
vec4 old( vec2 uv ) { // sharp history while moving (Catmull-Rom in five reads)
  vec2 p = uv * uOut, c = floor( p - .5 ) + .5, f = p - c, w0 = f * ( -.5 + f * ( 1. - .5 * f ) ),
    w1 = 1. + f * f * ( -2.5 + 1.5 * f ), w2 = f * ( .5 + f * ( 2. - 1.5 * f ) ), w3 = f * f * ( -.5 + .5 * f ), w12 = w1 + w2;
  vec2 a = ( c - 1. ) / uOut, b = ( c + w2 / w12 ) / uOut, d = ( c + 2. ) / uOut;
  vec4 m = texture2D( tOld, b ); float k = w12.x * w12.y, ka = w12.x * w0.y, kb = w0.x * w12.y, kc = w3.x * w12.y, kd = w12.x * w3.y;
  vec3 s = m.rgb * k + texture2D( tOld, vec2( b.x, a.y ) ).rgb * ka + texture2D( tOld, vec2( a.x, b.y ) ).rgb * kb + texture2D( tOld,
    vec2( d.x, b.y ) ).rgb * kc + texture2D( tOld, vec2( b.x, d.y ) ).rgb * kd;
  return vec4( max( s / ( k + ka + kb + kc + kd ), 0. ), m.a );
}
void main() {
  vec2 q = vUv * uIn + uShift; ivec2 c = ivec2( floor( q ) ), top = ivec2( uIn ) - 1;
  vec3 now = vec3( 0. ), m1 = vec3( 0. ), m2 = vec3( 0. ), lo = vec3( 9. ), hi = vec3( -9. ); float w = 0., best = 1e9, big = 0.;
  vec2 bestAt = q; float sharp = .8 + 1.5 * ( uOut.y / uIn.y - 1. );
  for ( int j = -1; j <= 1; j ++ ) for ( int i = -1; i <= 1; i ++ ) {
    ivec2 t = clamp( c + ivec2( i, j ), ivec2( 0 ), top ); vec4 s = texelFetch( tNow, t, 0 );
    vec2 d = vec2( c + ivec2( i, j ) ) + .5 - q; float k = exp( -2. * sharp * dot( d, d ) ); vec3 y = yc( s.rgb );
    now += y * k; w += k; big = max( big, k ); m1 += y; m2 += y * y; lo = min( lo, y ); hi = max( hi, y );
    if ( s.a < best ) { best = s.a; bestAt = vec2( t ) + .5; }
  }
  now /= w; m1 /= 9.; vec3 dev = sqrt( max( m2 / 9. - m1 * m1, 0. ) );
  // where was this point in the last frame? the nearest surface around decides, so edges travel with the thing in front
  vec2 uv = vUv; if ( ! uRest ) { vec2 g = ( bestAt - uShift ) / uIn; vec4 e = uBack * vec4( ( g * 2. - 1. ) / uP * best, -best, 1. );
  uv += e.xy / e.w * .5 + .5 - g; }
  vec4 h = uRest ? texelFetch( tOld, ivec2( gl_FragCoord.xy ), 0 ) : old( uv ); float n = h.a * 64.;
  if ( uFirst || any( lessThan( uv, vec2( 0. ) ) ) || any( greaterThan( uv, vec2( 1. ) ) ) ) n = 0.;
  vec3 y = yc( h.rgb );
  // has something moved here? compare the neighbourhood averages: shifting the grid barely changes them, a moving leaf does
  vec2 mv = ( vec2( c ) + .5 - uShift ) / uIn - vUv, o = .8 / uIn;
  vec3 soft = texture2D( tOld, uv + mv + o ).rgb + texture2D( tOld, uv + mv - o ).rgb + texture2D( tOld,
    uv + mv + vec2( o.x, -o.y ) ).rgb + texture2D( tOld, uv + mv + vec2( -o.x, o.y ) ).rgb;
  float moved = smoothstep( .16, .6, length( yc( soft * .25 ) - m1 ) / ( length( dev ) + .012 ) );
  float room = uRest ? mix( 2.6, .8, moved ) : .85;
  vec3 a = max( m1 - dev * room, lo - dev * ( room - 1. ) ), b = min( m1 + dev * room, hi + dev * ( room - 1. ) );
  vec3 mid = .5 * ( a + b ), ext = .5 * ( b - a ) + 1e-4, off = y - mid, u = abs( off / ext );
  float over = max( u.x, max( u.y, u.z ) ); if ( over > 1. ) y = mid + off / over;
  n = min( n, mix( uCap, 1.8, moved ) ); float k = max( big, .06 );
  gl_FragColor = vec4( max( rgb( mix( y, now, k / ( n + k ) ) ), 0. ), min( n + k, 64. ) / 64. );
}`,Ft=`
${me}
uniform sampler2D t; uniform vec2 px; uniform float uPick; varying vec2 vUv;
vec3 g( vec2 o ) { return texture2D( t, vUv + o * px ).rgb; }
void main() {
  vec3 c = g( vec2( 0. ) ) * .25 + ( g( vec2( -1.2 ) ) + g( vec2( 1.2, -1.2 ) ) + g( vec2( -1.2, 1.2 ) ) + g( vec2( 1.2 ) ) ) * .1875;
  if ( uPick > 0. ) { c = unpack( min( c, .93 ) ); float l = max( c.r, max( c.g, c.b ) ); c *= smoothstep( 1.1, 4.5, l * uPick );
  } // only what is truly bright on film glows
  gl_FragColor = vec4( c, 1. );
}`,Tt=`
uniform sampler2D t, u; uniform vec2 px; uniform float uKeep; varying vec2 vUv;
void main() {
  vec3 c = texture2D( u, vUv ).rgb * 4. + ( texture2D( u, vUv + vec2( px.x, 0. ) ).rgb + texture2D( u,
    vUv - vec2( px.x, 0. ) ).rgb + texture2D( u, vUv + vec2( 0., px.y ) ).rgb + texture2D( u, vUv - vec2( 0., px.y ) ).rgb ) * 2.
    + texture2D( u, vUv + px ).rgb + texture2D( u, vUv - px ).rgb + texture2D( u, vUv + vec2( px.x, -px.y ) ).rgb + texture2D( u,
      vUv + vec2( -px.x, px.y ) ).rgb;
  gl_FragColor = vec4( texture2D( t, vUv ).rgb + c / 16. * uKeep, 1. );
}`,At=`
${me}
uniform sampler2D t; uniform vec2 uAt, uAspect; uniform float uStep, uFirst; varying vec2 vUv;
vec3 g( vec2 uv ) {
  vec4 s = texture2D( t, uv ); if ( uFirst < .5 ) return s.rgb;
  vec2 d = ( uv - uAt ) * uAspect; vec2 e = min( uv, 1. - uv );
  return s.a > 500. ? min( unpack( s.rgb ), vec3( 5. ) ) * exp( -dot( d, d ) * 16. ) * smoothstep( -.02, .06,
    min( e.x, e.y ) ) : vec3( 0. );
}
void main() { vec2 d = ( uAt - vUv ) * uStep; vec3 c = vec3( 0. ); float w = 0.;
for ( int i = 0; i < 8; i ++ ) { float k = 1. - float( i ) * .06; c += g( vUv + d * float( i ) ) * k; w += k;
} gl_FragColor = vec4( c / w, 1. ); }`,Mt=`
${me}
uniform sampler2D tH; uniform highp sampler2D tNow; uniform float uFocus, uAmount; uniform vec2 uShift, uIn; varying vec2 vUv;
void main() { float z = texture2D( tNow, vUv + uShift / uIn ).a;
gl_FragColor = vec4( unpack( min( texture2D( tH, vUv ).rgb, .95 ) ), clamp( ( z - uFocus ) / z * uAmount, -1., 1. ) ); }`,Rt=`
uniform sampler2D t; uniform vec2 px; uniform float uRad, uPhase; varying vec2 vUv;
void main() {
  vec4 m = texture2D( t, vUv ); float own = abs( m.a ), w = 1.,
    turn = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy + 5.588238 * uPhase, vec2( .06711056, .00583715 ) ) ) );
    vec3 c = m.rgb; float cover = max( -m.a, 0. );
  for ( int i = 1; i < 30; i ++ ) {
    float r = sqrt( float( i ) / 30. ), a = float( i ) * 2.39996 + turn;
    vec4 s = texture2D( t, vUv + vec2( cos( a ), sin( a ) ) * r * uRad * px ); float b = abs( s.a );
    if ( s.a > m.a ) b = min( b, own * 1.5 ); // what lies behind may not spill over what is in front
    float k = smoothstep( r - .12, r + .12, b + .04 ); float l = max( s.r, max( s.g, s.b ) ); c += s.rgb * k * ( 1. + l * .25 );
    w += k * ( 1. + l * .25 ); cover = max( cover, s.a < 0. ? b * k : 0. );
  }
  gl_FragColor = vec4( c / w, cover );
}`,zt=`
${me}${ht}
uniform sampler2D tH, tB, tR, tD; uniform float uE, uNight, uTime, uSharp, uAspect, uGlow, uRays, uDof; uniform vec3 uRayC;
uniform vec2 uOut, uShift, uIn; uniform highp sampler2D tNow; uniform float uFocus, uAmount; varying vec2 vUv;
float hash( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
void main() {
  ivec2 at = ivec2( gl_FragCoord.xy ), top = ivec2( uOut ) - 1; vec3 m = texelFetch( tH, at, 0 ).rgb;
  if ( uSharp > 0. ) { // a little bite, never past what the neighbours already show
    vec3 a = texelFetch( tH, max( at - ivec2( 1, 0 ), ivec2( 0 ) ), 0 ).rgb,
      b = texelFetch( tH, min( at + ivec2( 1, 0 ), top ), 0 ).rgb, c = texelFetch( tH, max( at - ivec2( 0, 1 ), ivec2( 0 ) ), 0 ).rgb,
      d = texelFetch( tH, min( at + ivec2( 0, 1 ), top ), 0 ).rgb;
    vec3 lo = min( m, min( min( a, b ), min( c, d ) ) ), hi = max( m, max( max( a, b ), max( c, d ) ) );
    m = clamp( m + ( m - ( a + b + c + d ) * .25 ) * uSharp, lo, hi );
  }
  vec3 c = unpack( min( m, .99 ) );
  if ( uDof > 0. ) { vec4 d = texture2D( tD, vUv ); vec2 q = vUv * uIn + uShift - .5, f = fract( q );
  ivec2 b = ivec2( floor( q ) ), t2 = ivec2( uIn ) - 1; float k = 0., w = 0.;
    for ( int i = 0; i < 16; i ++ ) { // blur starts a pixel outside a sharp thing, so its clean edge survives
      ivec2 o = ivec2( i & 3, i >> 2 ) - 1; vec2 g = max( 2. - abs( vec2( o ) - f ), 0. );
      float z = texelFetch( tNow, clamp( b + o, ivec2( 0 ), t2 ), 0 ).a, s = g.x * g.y;
      k += s * smoothstep( .04, .3, max( d.a, abs( z - uFocus ) / z * uAmount ) ); w += s;
    }
    k /= w; c = mix( c, d.rgb, k * smoothstep( .35, .95, k ) ); }
  c += texture2D( tB, vUv ).rgb * uGlow;
  if ( uRays > 0. ) c += texture2D( tR, vUv ).rgb * uRayC * uRays * ( 1. - .75 * smoothstep( .2, .8,
    dot( c, vec3( .3, .59, .11 ) ) ) ); // on dark things more than on sky
  vec2 v = ( vUv - .5 ) * vec2( min( uAspect, 1.4 ), min( 1. / uAspect, 1.4 ) );
  c *= 1. - .16 * smoothstep( .25, 1.1, length( v ) * 1.25 );
  c = grade( c * uE );
  float n = hash( gl_FragCoord.xy + fract( uTime ) * 61. ) + hash( gl_FragCoord.yx + fract( uTime * 1.37 ) * 83. ) - 1.;
  gl_FragColor = vec4( c + n * mix( .009, .005, dot( c, vec3( .33 ) ) ), 1. );
}`;var Lt=90;function Ve(c){let f=new pt({turn:.12,step:1}),s=new WeakSet,w=[],p=[],x=0,S=new $,F=new j,U=a=>(a.index||a.attributes.position)?.count/3||0;function W(){c.traverse(a=>{if(!(s.has(a)||a.frustumCulled||!a.isMesh)){if(s.add(a),a.isSkinnedMesh)a.geometry.boundingSphere||a.geometry.computeBoundingSphere(),a.boundingSphere=new ut(new $,a.geometry.boundingSphere.radius+a.geometry.boundingSphere.center.length()+.5),a.frustumCulled=!0,w.push(a);else if(a.isInstancedMesh&&!a.castShadow&&a.count>=12&&U(a.geometry)>250&&a.instanceMatrix.usage===rt&&!a.instanceColor){a.geometry.boundingSphere||a.geometry.computeBoundingSphere();let m=a.geometry.boundingSphere;p.push({o:a,all:a.instanceMatrix.array.slice(0,a.count*16),n:a.count,r:m.radius+m.center.length(),shown:a.count,version:a.instanceMatrix.version,wide:a.layers.isEnabled(wt),key:""})}}})}function I(){for(let a=w.length;a--;){let m=w[a];if(!m.parent){w.splice(a,1),s.delete(m);continue}let b=m.skeleton?.bones[0];b&&m.boundingSphere.center.copy(S.setFromMatrixPosition(b.matrixWorld).applyMatrix4(F.copy(m.matrixWorld).invert()))}}function Y(a){let{o:m,all:b,n:T}=a,A=m.instanceMatrix;if(A.version!==a.version||m.count!==a.shown){p.splice(p.indexOf(a),1);return}let G=m.matrixWorld.elements,P=[];for(let z=0;z<T;z++){let h=z*16;f.sees(b[h+12]+G[12],b[h+13]+G[13],b[h+14]+G[14],a.r*Math.hypot(b[h],b[h+1],b[h+2]),a.wide)&&P.push(z)}let K=P.join();K!==a.key&&(a.key=K,P.forEach((z,h)=>A.array.set(b.subarray(z*16,z*16+16),h*16)),m.count=a.shown=P.length,A.needsUpdate=!0,a.version=A.version)}return{before(a){if(x++%Lt===0&&W(),I(),f.changed(a))for(let m of[...p])Y(m)},count:()=>({alive:w.length,fields:p.map(a=>[a.shown,a.n])})}}var Ae={high:{px:1.9,slices:2,steps:3,bounce:!0,rays:!0,sharp:.5,ao:!0,plants:1},mid:{px:1.4,slices:1,steps:4,bounce:!0,rays:!0,sharp:.55,ao:!0,plants:.75},low:{px:.95,slices:1,steps:3,bounce:!1,rays:!1,sharp:.6,ao:!0,plants:.5}},fe=[1,.8,.64,.5],Dt=(c,f)=>{let s=1,w=0;for(;c>0;)s/=f,w+=s*(c%f),c=Math.floor(c/f);return w},Ht=Array.from({length:32},(c,f)=>[Dt(f+1,2)-.5,Dt(f+1,3)-.5]),Vt="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";function Kt(c,f,s){let w=new ve(4,4,{type:Te,samples:4}),p=new ve(4,4,{depthBuffer:!1}),x=new Uint8Array(4);w.depthTexture=new Be(4,4,Ne);let S=s({},"void main(){gl_FragColor=vec4(1.);}"),F=s({t:{value:w.depthTexture}},"uniform highp sampler2D t;void main(){gl_FragColor=vec4(texelFetch(t,ivec2(1),0).r);}");S.vertexShader="void main(){gl_Position=vec4(position.xy,-.4,1.);}",S.depthTest=S.depthWrite=!0,S.depthFunc=ot;let U=!0;try{f(S,w),f(F,p),c.readRenderTargetPixels(p,1,1,1,1,x),U=Math.abs(x[0]/255-.3)<.03}catch{U=!1}return c.setRenderTarget(null),w.depthTexture.dispose(),[w,p,S,F].forEach(W=>W.dispose()),U}function ua(c,f,s,w={}){Ge();let p={quality:"high",adaptive:!1,haze:1,contact:1,bounce:1,glow:1,rays:1,...w},x=e=>new ve(4,4,{type:Te,depthBuffer:!1,...e}),S={minFilter:Pe,magFilter:Pe},F=new ve(4,4,{type:Te,samples:p.samples??2,...S});F.depthTexture=new Be(4,4,Ne);let U=x(S),W=x(S),I=x(S),Y=[x(),x()],a=[x(),x()],m=[0,1,2,3,4].map(()=>x()),b=[0,1,2,3].map(()=>x()),T=[x(),x()],A=null,G=new ct;G.setAttribute("position",new qe([-1,-1,0,3,-1,0,-1,3,0],3)),G.setAttribute("uv",new qe([0,0,2,0,0,2],2));let P=new st(G),K=new je,z=new vt;P.frustumCulled=!1,K.add(P);let h=(e,t)=>new lt({uniforms:e,vertexShader:Vt,fragmentShader:/varying vec2 vUv/.test(t)?t:"varying vec2 vUv;"+t,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:at}),M=(e,t)=>{P.material=e,c.setRenderTarget(t),c.render(K,z)},o=e=>({value:e}),N=()=>o(new it),pe=()=>o(new $),_={tDepth:o(F.depthTexture),uNF:N(),uP:N(),uIn:N()},Me=o(0),Re=N(),Q=pe(),ze=pe(),Ke={},De=e=>Ke[`${e.slices}${e.steps}${e.bounce}`]||=h({..._,uPhase:Me,tSoft:o(a[1].texture),uReach:o(1.1)},bt(e.slices,e.steps,e.bounce)),he=h({..._,tAO:o(U.texture)},Et),te=h({..._,tC:o(F.texture),tAO:o(W.texture),uCam:o(new nt),uEye:pe(),uAir:pe(),uSun:Q,uSunC:ze,uHaze:o(0),uNight:o(0),uBounce:o(0),uShadeAmt:o(1),uAOon:o(!0),uDepthOk:o(!0)},kt),L=h({tNow:o(I.texture),tOld:o(null),uIn:_.uIn,uOut:Re,uShift:N(),uP:_.uP,uBack:o(new j),uFirst:o(!0),uRest:o(!1),uCap:o(8)},St),de=h({t:o(null),px:N(),uPick:o(0)},Ft),xe=h({t:o(null),u:o(null),px:N(),uKeep:o(.85)},Tt),ae=h({t:o(null),uAt:N(),uAspect:N(),uStep:o(0),uFirst:o(0)},At),Z=h({tH:o(null),tNow:o(I.texture),uFocus:o(3),uAmount:o(0),uShift:L.uniforms.uShift,uIn:_.uIn},Mt),oe=h({t:o(null),px:N(),uRad:o(10),uPhase:Me},Rt),ge=xt(),D=h({...ge,tH:o(null),tB:o(b[0].texture),tR:o(T[0].texture),tD:o(null),uE:o(1),uNight:o(0),uTime:o(0),uSharp:o(.4),uAspect:o(1),uGlow:o(.05),uRays:o(0),uDof:o(0),uRayC:ze,uOut:Re,uShift:L.uniforms.uShift,uIn:_.uIn,tNow:o(I.texture),uFocus:Z.uniforms.uFocus,uAmount:Z.uniforms.uAmount},zt),J=p.depth??Kt(c,M,h),Qe=Ve(f),q=4,B=4,re=0,ye=0,E=Ae[p.quality],R=0,we=0,be=0,ie=0,H=!0,Ze=!1,Ye=null,Je=3,He=0,Ce=0,ne=16,ue=0,V=0,Ee=0,d=null,Ct=0,ke=!1,Xe=new j,Oe=new j,X=new j,Ue=new j,ce=new j,Se=new j,ee=new $,et=new $,tt=new _e,Fe=new $,Ie=new _e,Ot=new $;function se(){let e=Math.sqrt(Math.min(1,E.px*1e6/(q*B))*fe[R]),t=Math.max(2,Math.round(q*e)),u=Math.max(2,Math.round(B*e));if(t===re&&u===ye)return;re=t,ye=u,F.setSize(t,u),I.setSize(t,u);let r=Math.ceil(t/2),l=Math.ceil(u/2);U.setSize(r,l),W.setSize(r,l),_.uIn.value.set(t,u)}function Ut(){if(d&&d.parent&&Ct++%120)return;let e=null;f.traverse(t=>{t.isDirectionalLight&&t.visible&&(!e||t.castShadow)&&(e=t)}),e!==d&&(d=e),d?.castShadow&&yt(d)}function It(){if(!d||!d.castShadow)return;let e=d.shadow,t=e.camera;e.userRadius??=e.radius;let u=(t.right-t.left)/t.zoom/e.mapSize.x,r=Math.max(10,Math.min(4e3,Math.floor((t.far-t.near)*(p.sunSize??.011)/u)));e.radius=r+we%We/We}function Pt(){let e=performance.now(),t=e-Ce;Ce=e,!(!p.adaptive||t>120)&&(ne=ne*.95+t*.05,t>21?(V+=1,Ee=0):(V=Math.max(0,V-.5),Ee+=1),V>40&&ue&&ne>ue*.94&&ne<37?(R=0,ue=0,V=-1e4,se()):V>40&&R<fe.length-1?(R++,ue=ne,V=0,se()):Ee>1500&&R>0&&(R--,Ee=-6e3,se()))}function Nt(e){let t=s.projectionMatrix.elements,u=we%(e?32:16),r=H?0:1,l=Ht[u][0]*r,v=Ht[u][1]*r,n=t[8],y=t[9];L.uniforms.uShift.value.set(l,v),t[8]-=2*l/re,t[9]-=2*v/ye,s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),c.setRenderTarget(F),c.render(f,s),t[8]=n,t[9]=y,s.projectionMatrixInverse.copy(s.projectionMatrix).invert()}function _t(e){if(D.uniforms.uRays.value=0,!E.rays||!d||e<.02)return;ee.copy(Q.value).multiplyScalar(500).add(s.position),ee.applyMatrix4(X).applyMatrix4(ce);let t=-(X.elements[2]*Q.value.x+X.elements[6]*Q.value.y+X.elements[10]*Q.value.z),u=ee.x*.5+.5,r=ee.y*.5+.5,l=Math.max(Math.abs(ee.x),Math.abs(ee.y)),v=e*Math.min(1,Math.max(0,t*4))*Math.min(1,Math.max(0,(2.1-l)/.9));if(v<.01)return;let n=ae.uniforms;n.uAt.value.set(u,r),n.uAspect.value.set(Math.min(1,q/B)*1.6,Math.min(1,B/q)*1.6),n.t.value=I.texture,n.uFirst.value=1,n.uStep.value=.0135,M(ae,T[0]),n.t.value=T[0].texture,n.uFirst.value=0,n.uStep.value=.1,M(ae,T[1]),[T[0],T[1]]=[T[1],T[0]],D.uniforms.tR.value=T[0].texture,D.uniforms.uRays.value=v*p.rays*.9}function jt(e,t){let u=de.uniforms,r=(v,n,y,i,g=0)=>{u.t.value=v.texture,u.px.value.set(1/n,1/y),u.uPick.value=g,M(de,i)};r(e,q,B,a[0]),r(a[0],a[0].width,a[0].height,a[1]),r(a[0],a[0].width,a[0].height,m[0],t);for(let v=1;v<m.length;v++)r(m[v-1],m[v-1].width,m[v-1].height,m[v]);let l=m[4];for(let v=3;v>=0;v--){let n=xe.uniforms;n.t.value=m[v].texture,n.u.value=l.texture,n.px.value.set(1/l.width,1/l.height),M(xe,b[v]),l=b[v]}}function qt(e){if(D.uniforms.uDof.value=0,He<=0)return;A||=[x(),x()];let t=Math.ceil(q/2),u=Math.ceil(B/2);A.forEach(r=>r.setSize(t,u)),Z.uniforms.tH.value=e.texture,Z.uniforms.uFocus.value=Je,Z.uniforms.uAmount.value=He,M(Z,A[0]),oe.uniforms.t.value=A[0].texture,oe.uniforms.px.value.set(1/t,1/u),oe.uniforms.uRad.value=u*.013,M(oe,A[1]),D.uniforms.tD.value=A[1].texture,D.uniforms.uDof.value=1}async function Bt(e){let t=new je,u=(i,g)=>Object.create(i,{material:{value:g}}),r=[],l=[new Set,new Set],v=i=>({traverseVisible(){},traverse:g=>i.forEach(g)}),n=(i,g,C,O)=>{let k=[].concat(C).map(le=>le.uuid).join()+g.type+!!g.isInstancedMesh+!!g.instanceColor+!!g.receiveShadow;l[i].has(k)||(l[i].add(k),r.push([i?u(g,C):g,O,F]))};s.updateMatrixWorld(),f.traverseVisible(i=>{(i.isMesh||i.isPoints||i.isLine||i.isSprite)&&(i.layers.test(s.layers)&&n(0,i,i.material,f),i.castShadow&&i.customDepthMaterial&&n(1,i,i.customDepthMaterial,t))});let y=(i,g)=>{let C=c.getRenderTarget();try{c.setRenderTarget(i),g()}finally{c.setRenderTarget(C)}};for(let i=0;i<r.length&&!ke;i++){let[g,C,O]=r[i];y(O,()=>c.compile(v([g]),s,C)),i%3===2&&(c.getContext().flush(),e?.(.5*(i/r.length),"start "+(i+1)+" of "+r.length),await new Promise(k=>setTimeout(k,0)))}if(!ke){for(let i of[E.ao&&J&&De(E),he,te,L,de,xe,E.rays&&ae])i&&y(I,()=>{P.material=i,c.compile(K,z)});y(null,()=>{P.material=D,c.compile(K,z)}),c.getContext().flush()}}async function $t(e=6e4,t){let u=performance.now(),r=-1;try{await Bt(t),await ft(v=>t?.(.5+v*.2,"paint "+Math.round(v*100)+"%"));let l=new Set(c.info.programs);for(;;){for(let y of l)y.isReady()&&l.delete(y);let v=c.info.programs.length,n=v-l.size;if(n!==r&&(r=n,t?.(.7+.3*(n/v),n+" of "+v)),!l.size||ke||c.getContext().isContextLost()||performance.now()-u>e)return;await new Promise(y=>setTimeout(y,25))}}catch(l){console.warn("shaders ahead of time",l)}}return $e.plants=E.plants,{warm:$t,size(e,t){q=e,B=t,Re.value.set(e,t),Y.forEach(r=>r.setSize(e,t));let u=r=>[Math.max(2,e>>r+1),Math.max(2,t>>r+1)];a.forEach((r,l)=>r.setSize(...u(l))),m.forEach((r,l)=>r.setSize(...u(l+1))),b.forEach((r,l)=>r.setSize(...u(l+1))),T.forEach(r=>r.setSize(...u(1))),re=0,se(),H=!0},render(e=1,t=0,u=0){if(Ze)return;mt(),Pt(),Ut(),s.updateMatrixWorld(),Qe.before(s),s.matrixWorld.decompose(Fe,Ie,Ot),Ue.copy(s.matrixWorld),X.copy(Ue).invert(),ce.copy(s.projectionMatrix),Se.multiplyMatrices(ce,X),Xe.multiplyMatrices(Oe,Ue),(Fe.distanceTo(et)>3||Math.abs(Ie.dot(tt))<.97)&&(H=!0);let r=!H;for(let k=0;k<16&&r;k++)Math.abs(Se.elements[k]-Oe.elements[k])>1e-5*(1+Math.abs(Se.elements[k]))&&(r=!1);ie=r?ie+1:0,d&&(Q.value.copy(d.position).sub(d.target.position).normalize(),ze.value.set(d.color.r,d.color.g,d.color.b).multiplyScalar(Math.min(1.2,d.intensity/3.5))),It();let l=Ye??gt(d,Q.value),v=Math.max(0,1-Math.abs(l-2)/.8)+.6*Math.max(0,1-Math.abs(l)/.5);if(dt(l,ge),p.look)for(let[k,le]of Object.entries(p.look))Array.isArray(le)?ge[k].value.set(...le):ge[k].value=le;if(Nt(ie>2),_.uNF.value.set(s.near,s.far),_.uP.value.set(ce.elements[0],ce.elements[5]),Me.value=we%64,E.ao&&J){let k=De(E);k.uniforms.uReach.value=1.1,M(k,U),M(he,W)}let n=te.uniforms,y=f.fog;n.uAOon.value=E.ao&&J,n.uDepthOk.value=J,n.uCam.value.setFromMatrix4(s.matrixWorld),n.uEye.value.copy(Fe),y?n.uAir.value.set(y.color.r,y.color.g,y.color.b):n.uAir.value.set(.55,.68,.8).multiplyScalar(1-.85*Math.min(1,t)),n.uHaze.value=5e-4*p.haze*(1+1.4*v),n.uNight.value=t,n.uBounce.value=H||!E.bounce?0:.42*p.bounce,n.uShadeAmt.value=1.9*p.contact,M(te,I);let i=L.uniforms,g=Y[be],C=Y[1-be];be=1-be,i.tOld.value=g.texture,i.uBack.value.copy(Xe),i.uFirst.value=H,i.uRest.value=r,i.uCap.value=r?Math.min(48,8+ie):J?8:1.5,M(L,C),jt(C,e),_t(v),qt(C);let O=D.uniforms;O.tH.value=C.texture,O.uE.value=e*2.55,O.uNight.value=t,O.uTime.value=u,O.uAspect.value=q/B,O.uSharp.value=E.sharp,O.uGlow.value=(.12+.22*Math.min(1,t))*p.glow,M(D,null),Oe.copy(Se),et.copy(Fe),tt.copy(Ie),H=!1,we++},setQuality(e){if(!Ae[e])return;let t=E.px*fe[R],u=Ae[e].px<E.px;for(E=Ae[e],$e.plants=E.plants,R=0,V=ue=0;u&&R<fe.length-1&&E.px*fe[R]>t*1.02;)R++;se(),H=!0},dof(e,t=0){Je=Math.max(.05,e),He=t},setPaused(e){Ze=e,Ce=0,e||(H=!0)},setScene(e,t){f=e,s=t||s,d=null,Qe=Ve(e),H=!0},setHour(e){Ye=e},set(e,t){p[e]=t},reset(){H=!0},parts:{mGather:L,mDev:D,mCompose:te,mSmooth:he,occMat:De,R:c},info:()=>({depthOk:J,scene:[re,ye],out:[q,B],rung:R,rest:ie}),dispose(){ke=!0,[F,U,W,I,...Y,...a,...m,...b,...T,...A||[]].forEach(e=>e.dispose()),F.depthTexture.dispose(),G.dispose(),[...Object.values(Ke),he,te,L,de,xe,ae,Z,oe,D].forEach(e=>e.dispose())}}}export{ua as a};
