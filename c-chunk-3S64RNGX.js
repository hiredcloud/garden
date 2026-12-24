import{a as ft,b as ht,c as dt,d as xt}from"./c-chunk-4OCTT7HY.js";import{a as We,b as Ge,c as gt}from"./c-chunk-DB3E6LXL.js";import{a as pt,d as $e}from"./c-chunk-PZWPLMRG.js";import{c as yt}from"./c-chunk-2TFWJFST.js";import{b as Be}from"./c-chunk-DDEO42J3.js";import{A as ke,H as it,K as nt,L as Ne,M as N,N as ut,P as ce,Qa as vt,T as U,Wa as mt,Z as _e,ca as je,d as ot,da as ct,ea as st,ka as lt,m as rt,t as Ie,wa as qe,y as Pe}from"./c-chunk-OWEUPXLK.js";var Le=`
uniform highp sampler2D tDepth; uniform vec2 uNF, uP; uniform vec2 uIn;
float viewZ( float d ) { d = d * 2. - 1.; return 2. * uNF.x * uNF.y / ( uNF.y + uNF.x - d * ( uNF.y - uNF.x ) ); }
float zAt( ivec2 p ) { return viewZ( texelFetch( tDepth, clamp( p, ivec2( 0 ), ivec2( uIn ) - 1 ), 0 ).r ); }
vec3 posAt( ivec2 p ) { p = clamp( p, ivec2( 0 ), ivec2( uIn ) - 1 ); float z = viewZ( texelFetch( tDepth, p, 0 ).r );
return vec3( ( ( vec2( p ) + .5 ) / uIn * 2. - 1. ) / uP * z, -z ); }`,se=`
vec3 pack( vec3 c ) { return c / ( 1. + max( c.r, max( c.g, c.b ) ) ); }
vec3 unpack( vec3 c ) { return c / max( 1. - max( c.r, max( c.g, c.b ) ), .008 ); }`,wt=(u,m,c)=>`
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
  for ( int s = 0; s < ${u}; s ++ ) {
    float a = ( float( s ) + n1 ) * 3.14159265 / ${u}.; vec2 d = vec2( cos( a ), sin( a ) );
    vec3 dir = vec3( d, 0. ), side = normalize( cross( dir, v ) ), pn = n - side * dot( n, side ); float len = length( pn );
    vec3 o = dir - v * dot( dir, v ); float cn = clamp( dot( pn, v ) / max( len, 1e-4 ), -1., 1. ),
      gam = sign( dot( o, pn ) ) * acos( cn );
    vec2 h = vec2( cos( gam + 1.5707963 ), cos( gam - 1.5707963 ) ), low = h;
    for ( int i = 0; i < ${m}; i ++ ) {
      float f = ( float( i ) + n2 ) / ${m}.; f = f * f * .94 + .06 * f; vec2 q = d * ( f * px + 1.3 );
      for ( int k = 0; k < 2; k ++ ) {
        ivec2 at2 = at + ivec2( k == 0 ? q : -q ); vec3 w = posAt( at2 ) - p;
        float dist = length( w ), c = dot( w, v ) / max( dist, 1e-4 );
        // things far in front of the surface are not its neighbours: let them fade
        float near = clamp( 1.6 - 1.6 * dist / reach, 0., 1. );
        float base = k == 0 ? low.x : low.y, cur = k == 0 ? h.x : h.y, up = mix( base, c, near );
        ${c?"if ( up > cur ) { vec3 c2 = textureLod( tSoft, ( vec2( at2 ) + .5 ) / uIn, 0. ).rgb; c2 /= max( 1. - max( c2.r, max( c2.g, c2.b ) ), .1 ); glow += c2 * ( up - cur ) * near * max( 0., dot( n, w ) / max( dist, 1e-4 ) ); }":""}
        if ( k == 0 ) h.x = max( up, mix( cur, up, .12 ) ); else h.y = max( up, mix( cur, up, .12 ) );
      }
    }
    float h0 = -acos( clamp( h.y, -1., 1. ) ), h1 = acos( clamp( h.x, -1., 1. ) );
    h0 = gam + clamp( h0 - gam, -1.5707963, 1.5707963 ); h1 = gam + clamp( h1 - gam, -1.5707963, 1.5707963 ); float sg = sin( gam );
    open += len * .25 * ( cn + 2. * h0 * sg - cos( 2. * h0 - gam ) + cn + 2. * h1 * sg - cos( 2. * h1 - gam ) );
  }
  open = clamp( open / ${u}., 0., 1. );
  gl_FragColor = vec4( min( glow / ${u}., vec3( 4. ) ), mix( open, 1., smoothstep( 90., 160., z ) ) );
}`,bt=`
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
}`,Et=`
${Le}${se}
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
}`,kt=`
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
}`,St=`
${se}
uniform sampler2D t; uniform vec2 px; uniform float uPick; varying vec2 vUv;
vec3 g( vec2 o ) { return texture2D( t, vUv + o * px ).rgb; }
void main() {
  vec3 c = g( vec2( 0. ) ) * .25 + ( g( vec2( -1.2 ) ) + g( vec2( 1.2, -1.2 ) ) + g( vec2( -1.2, 1.2 ) ) + g( vec2( 1.2 ) ) ) * .1875;
  if ( uPick > 0. ) { c = unpack( min( c, .93 ) ); float l = max( c.r, max( c.g, c.b ) ); c *= smoothstep( 1.1, 4.5, l * uPick );
  } // only what is truly bright on film glows
  gl_FragColor = vec4( c, 1. );
}`,Ft=`
uniform sampler2D t, u; uniform vec2 px; uniform float uKeep; varying vec2 vUv;
void main() {
  vec3 c = texture2D( u, vUv ).rgb * 4. + ( texture2D( u, vUv + vec2( px.x, 0. ) ).rgb + texture2D( u,
    vUv - vec2( px.x, 0. ) ).rgb + texture2D( u, vUv + vec2( 0., px.y ) ).rgb + texture2D( u, vUv - vec2( 0., px.y ) ).rgb ) * 2.
    + texture2D( u, vUv + px ).rgb + texture2D( u, vUv - px ).rgb + texture2D( u, vUv + vec2( px.x, -px.y ) ).rgb + texture2D( u,
      vUv + vec2( -px.x, px.y ) ).rgb;
  gl_FragColor = vec4( texture2D( t, vUv ).rgb + c / 16. * uKeep, 1. );
}`,Tt=`
${se}
uniform sampler2D t; uniform vec2 uAt, uAspect; uniform float uStep, uFirst; varying vec2 vUv;
vec3 g( vec2 uv ) {
  vec4 s = texture2D( t, uv ); if ( uFirst < .5 ) return s.rgb;
  vec2 d = ( uv - uAt ) * uAspect; vec2 e = min( uv, 1. - uv );
  return s.a > 500. ? min( unpack( s.rgb ), vec3( 5. ) ) * exp( -dot( d, d ) * 16. ) * smoothstep( -.02, .06,
    min( e.x, e.y ) ) : vec3( 0. );
}
void main() { vec2 d = ( uAt - vUv ) * uStep; vec3 c = vec3( 0. ); float w = 0.;
for ( int i = 0; i < 8; i ++ ) { float k = 1. - float( i ) * .06; c += g( vUv + d * float( i ) ) * k; w += k;
} gl_FragColor = vec4( c / w, 1. ); }`,At=`
${se}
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
}`,Mt=`
${se}${ft}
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
}`;var Gt=90;function Ve(u){let m=new pt({turn:.12,step:1}),c=new WeakSet,x=[],p=[],d=0,w=new N,b=new U,z=t=>(t.index||t.attributes.position)?.count/3||0;function _(){u.traverse(t=>{if(!(c.has(t)||t.frustumCulled||!t.isMesh)){if(c.add(t),t.isSkinnedMesh)t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),t.boundingSphere=new ct(new N,t.geometry.boundingSphere.radius+t.geometry.boundingSphere.center.length()+.5),t.frustumCulled=!0,x.push(t);else if(t.isInstancedMesh&&!t.castShadow&&t.count>=12&&z(t.geometry)>250&&t.instanceMatrix.usage===it&&!t.instanceColor){t.geometry.boundingSphere||t.geometry.computeBoundingSphere();let v=t.geometry.boundingSphere;p.push({o:t,all:t.instanceMatrix.array.slice(0,t.count*16),n:t.count,r:v.radius+v.center.length(),shown:t.count,version:t.instanceMatrix.version,wide:t.layers.isEnabled(yt),key:""})}}})}function D(){for(let t=x.length;t--;){let v=x[t];if(!v.parent){x.splice(t,1),c.delete(v);continue}let g=v.skeleton?.bones[0];g&&v.boundingSphere.center.copy(w.setFromMatrixPosition(g.matrixWorld).applyMatrix4(b.copy(v.matrixWorld).invert()))}}function Q(t){let{o:v,all:g,n:E}=t,k=v.instanceMatrix;if(k.version!==t.version||v.count!==t.shown){p.splice(p.indexOf(t),1);return}let j=v.matrixWorld.elements,H=[];for(let T=0;T<E;T++){let f=T*16;m.sees(g[f+12]+j[12],g[f+13]+j[13],g[f+14]+j[14],t.r*Math.hypot(g[f],g[f+1],g[f+2]),t.wide)&&H.push(T)}let W=H.join();W!==t.key&&(t.key=W,H.forEach((T,f)=>k.array.set(g.subarray(T*16,T*16+16),f*16)),v.count=t.shown=H.length,k.needsUpdate=!0,t.version=k.version)}return{before(t){if(d++%Gt===0&&_(),D(),m.changed(t))for(let v of[...p])Q(v)},count:()=>({alive:x.length,fields:p.map(t=>[t.shown,t.n])})}}var Se={high:{px:1.9,slices:2,steps:3,bounce:!0,rays:!0,sharp:.5,ao:!0,plants:1},mid:{px:1.4,slices:1,steps:4,bounce:!0,rays:!0,sharp:.55,ao:!0,plants:.75},low:{px:.95,slices:1,steps:3,bounce:!1,rays:!1,sharp:.6,ao:!0,plants:.5}},le=[1,.8,.64,.5],zt=(u,m)=>{let c=1,x=0;for(;u>0;)c/=m,x+=c*(u%m),u=Math.floor(u/m);return x},Dt=Array.from({length:32},(u,m)=>[zt(m+1,2)-.5,zt(m+1,3)-.5]),Lt="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";function Vt(u,m,c){let x=new ce(4,4,{type:ke,samples:4}),p=new ce(4,4,{depthBuffer:!1}),d=new Uint8Array(4);x.depthTexture=new qe(4,4,Pe);let w=c({},"void main(){gl_FragColor=vec4(1.);}"),b=c({t:{value:x.depthTexture}},"uniform highp sampler2D t;void main(){gl_FragColor=vec4(texelFetch(t,ivec2(1),0).r);}");w.vertexShader="void main(){gl_Position=vec4(position.xy,-.4,1.);}",w.depthTest=w.depthWrite=!0,w.depthFunc=rt;let z=!0;try{m(w,x),m(b,p),u.readRenderTargetPixels(p,1,1,1,1,d),z=Math.abs(d[0]/255-.3)<.03}catch{z=!1}return u.setRenderTarget(null),x.depthTexture.dispose(),[x,p,w,b].forEach(_=>_.dispose()),z}function na(u,m,c,x={}){Ge();let p={quality:"high",adaptive:!1,haze:1,contact:1,bounce:1,glow:1,rays:1,...x},d=e=>new ce(4,4,{type:ke,depthBuffer:!1,...e}),w={minFilter:Ie,magFilter:Ie},b=new ce(4,4,{type:ke,samples:p.samples??2,...w});b.depthTexture=new qe(4,4,Pe);let z=d(w),_=d(w),D=d(w),Q=[d(),d()],t=[d(),d()],v=[0,1,2,3,4].map(()=>d()),g=[0,1,2,3].map(()=>d()),E=[d(),d()],k=null,j=new st;j.setAttribute("position",new je([-1,-1,0,3,-1,0,-1,3,0],3)),j.setAttribute("uv",new je([0,0,2,0,0,2],2));let H=new lt(j),W=new _e,T=new mt;H.frustumCulled=!1,W.add(H);let f=(e,a)=>new vt({uniforms:e,vertexShader:Lt,fragmentShader:/varying vec2 vUv/.test(a)?a:"varying vec2 vUv;"+a,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ot}),S=(e,a)=>{H.material=e,u.setRenderTarget(a),u.render(W,T)},o=e=>({value:e}),C=()=>o(new nt),ve=()=>o(new N),O={tDepth:o(b.depthTexture),uNF:C(),uP:C(),uIn:C()},Fe=o(0),Te=C(),G=ve(),Ae=ve(),Ke={},Re=e=>Ke[`${e.slices}${e.steps}${e.bounce}`]||=f({...O,uPhase:Fe,tSoft:o(t[1].texture),uReach:o(1.1)},wt(e.slices,e.steps,e.bounce)),me=f({...O,tAO:o(z.texture)},bt),X=f({...O,tC:o(b.texture),tAO:o(_.texture),uCam:o(new ut),uEye:ve(),uAir:ve(),uSun:G,uSunC:Ae,uHaze:o(0),uNight:o(0),uBounce:o(0),uShadeAmt:o(1),uAOon:o(!0),uDepthOk:o(!0)},Et),q=f({tNow:o(D.texture),tOld:o(null),uIn:O.uIn,uOut:Te,uShift:C(),uP:O.uP,uBack:o(new U),uFirst:o(!0),uRest:o(!1),uCap:o(8)},kt),pe=f({t:o(null),px:C(),uPick:o(0)},St),fe=f({t:o(null),u:o(null),px:C(),uKeep:o(.85)},Ft),ee=f({t:o(null),uAt:C(),uAspect:C(),uStep:o(0),uFirst:o(0)},Tt),L=f({tH:o(null),tNow:o(D.texture),uFocus:o(3),uAmount:o(0),uShift:q.uniforms.uShift,uIn:O.uIn},At),te=f({t:o(null),px:C(),uRad:o(10),uPhase:Fe},Rt),he=dt(),A=f({...he,tH:o(null),tB:o(g[0].texture),tR:o(E[0].texture),tD:o(null),uE:o(1),uNight:o(0),uTime:o(0),uSharp:o(.4),uAspect:o(1),uGlow:o(.05),uRays:o(0),uDof:o(0),uRayC:Ae,uOut:Te,uShift:q.uniforms.uShift,uIn:O.uIn,tNow:o(D.texture),uFocus:L.uniforms.uFocus,uAmount:L.uniforms.uAmount},Mt),Z=p.depth??Vt(u,S,f),Qe=Ve(m),I=4,P=4,ae=0,de=0,y=Se[p.quality],F=0,xe=0,ge=0,oe=0,R=!0,Ze=!1,Ye=null,Je=3,Me=0,ze=0,re=16,ie=0,B=0,ye=0,h=null,Ht=0,Xe=!1,et=new U,De=new U,Y=new U,He=new U,ne=new U,we=new U,J=new N,tt=new N,at=new Ne,be=new N,Ce=new Ne,Ct=new N;function ue(){let e=Math.sqrt(Math.min(1,y.px*1e6/(I*P))*le[F]),a=Math.max(2,Math.round(I*e)),i=Math.max(2,Math.round(P*e));if(a===ae&&i===de)return;ae=a,de=i,b.setSize(a,i),D.setSize(a,i);let r=Math.ceil(a/2),n=Math.ceil(i/2);z.setSize(r,n),_.setSize(r,n),O.uIn.value.set(a,i)}function Ot(){if(h&&h.parent&&Ht++%120)return;let e=null;m.traverse(a=>{a.isDirectionalLight&&a.visible&&(!e||a.castShadow)&&(e=a)}),e!==h&&(h=e),h?.castShadow&&gt(h)}function Ut(){if(!h||!h.castShadow)return;let e=h.shadow,a=e.camera;e.userRadius??=e.radius;let i=(a.right-a.left)/a.zoom/e.mapSize.x,r=Math.max(10,Math.min(4e3,Math.floor((a.far-a.near)*(p.sunSize??.011)/i)));e.radius=r+xe%We/We}function It(){let e=performance.now(),a=e-ze;ze=e,!(!p.adaptive||a>120)&&(re=re*.95+a*.05,a>21?(B+=1,ye=0):(B=Math.max(0,B-.5),ye+=1),B>40&&ie&&re>ie*.94&&re<37?(F=0,ie=0,B=-1e4,ue()):B>40&&F<le.length-1?(F++,ie=re,B=0,ue()):ye>1500&&F>0&&(F--,ye=-6e3,ue()))}function Pt(e){let a=c.projectionMatrix.elements,i=xe%(e?32:16),r=R?0:1,n=Dt[i][0]*r,l=Dt[i][1]*r,s=a[8],$=a[9];q.uniforms.uShift.value.set(n,l),a[8]-=2*n/ae,a[9]-=2*l/de,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),u.setRenderTarget(b),u.render(m,c),a[8]=s,a[9]=$,c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}function Nt(e){if(A.uniforms.uRays.value=0,!y.rays||!h||e<.02)return;J.copy(G.value).multiplyScalar(500).add(c.position),J.applyMatrix4(Y).applyMatrix4(ne);let a=-(Y.elements[2]*G.value.x+Y.elements[6]*G.value.y+Y.elements[10]*G.value.z),i=J.x*.5+.5,r=J.y*.5+.5,n=Math.max(Math.abs(J.x),Math.abs(J.y)),l=e*Math.min(1,Math.max(0,a*4))*Math.min(1,Math.max(0,(2.1-n)/.9));if(l<.01)return;let s=ee.uniforms;s.uAt.value.set(i,r),s.uAspect.value.set(Math.min(1,I/P)*1.6,Math.min(1,P/I)*1.6),s.t.value=D.texture,s.uFirst.value=1,s.uStep.value=.0135,S(ee,E[0]),s.t.value=E[0].texture,s.uFirst.value=0,s.uStep.value=.1,S(ee,E[1]),[E[0],E[1]]=[E[1],E[0]],A.uniforms.tR.value=E[0].texture,A.uniforms.uRays.value=l*p.rays*.9}function _t(e,a){let i=pe.uniforms,r=(l,s,$,V,Oe=0)=>{i.t.value=l.texture,i.px.value.set(1/s,1/$),i.uPick.value=Oe,S(pe,V)};r(e,I,P,t[0]),r(t[0],t[0].width,t[0].height,t[1]),r(t[0],t[0].width,t[0].height,v[0],a);for(let l=1;l<v.length;l++)r(v[l-1],v[l-1].width,v[l-1].height,v[l]);let n=v[4];for(let l=3;l>=0;l--){let s=fe.uniforms;s.t.value=v[l].texture,s.u.value=n.texture,s.px.value.set(1/n.width,1/n.height),S(fe,g[l]),n=g[l]}}function jt(e){if(A.uniforms.uDof.value=0,Me<=0)return;k||=[d(),d()];let a=Math.ceil(I/2),i=Math.ceil(P/2);k.forEach(r=>r.setSize(a,i)),L.uniforms.tH.value=e.texture,L.uniforms.uFocus.value=Je,L.uniforms.uAmount.value=Me,S(L,k[0]),te.uniforms.t.value=k[0].texture,te.uniforms.px.value.set(1/a,1/i),te.uniforms.uRad.value=i*.013,S(te,k[1]),A.uniforms.tD.value=k[1].texture,A.uniforms.uDof.value=1}function qt(){let e=u.getRenderTarget(),a=new _e,i=(n,l)=>Object.create(n,{material:{value:l}}),r=n=>({traverseVisible(){},traverse:l=>m.traverseVisible(s=>(s.isMesh||s.isPoints||s.isLine||s.isSprite)&&n(s,l))});try{c.updateMatrixWorld(),u.setRenderTarget(b),u.compile(r((n,l)=>n.layers.test(c.layers)&&l(n)),c,m),u.compile(r((n,l)=>n.castShadow&&n.customDepthMaterial&&l(i(n,n.customDepthMaterial))),c,a),u.setRenderTarget(D);for(let n of[y.ao&&Z&&Re(y),me,X,q,pe,fe,y.rays&&ee])n&&(H.material=n,u.compile(W,T));u.setRenderTarget(null),H.material=A,u.compile(W,T),u.getContext().flush()}finally{u.setRenderTarget(e)}}async function Bt(e=8e3){let a=performance.now();try{qt(),Be();let i=new Set(u.info.programs);for(;;){for(let r of i)r.isReady()&&i.delete(r);if(!i.size||Xe||u.getContext().isContextLost()||performance.now()-a>e)return;await new Promise(r=>setTimeout(r,25))}}catch(i){console.warn("shaders ahead of time",i)}}return $e.plants=y.plants,{warm:Bt,size(e,a){I=e,P=a,Te.value.set(e,a),Q.forEach(r=>r.setSize(e,a));let i=r=>[Math.max(2,e>>r+1),Math.max(2,a>>r+1)];t.forEach((r,n)=>r.setSize(...i(n))),v.forEach((r,n)=>r.setSize(...i(n+1))),g.forEach((r,n)=>r.setSize(...i(n+1))),E.forEach(r=>r.setSize(...i(1))),ae=0,ue(),R=!0},render(e=1,a=0,i=0){if(Ze)return;Be(),It(),Ot(),c.updateMatrixWorld(),Qe.before(c),c.matrixWorld.decompose(be,Ce,Ct),He.copy(c.matrixWorld),Y.copy(He).invert(),ne.copy(c.projectionMatrix),we.multiplyMatrices(ne,Y),et.multiplyMatrices(De,He),(be.distanceTo(tt)>3||Math.abs(Ce.dot(at))<.97)&&(R=!0);let r=!R;for(let M=0;M<16&&r;M++)Math.abs(we.elements[M]-De.elements[M])>1e-5*(1+Math.abs(we.elements[M]))&&(r=!1);oe=r?oe+1:0,h&&(G.value.copy(h.position).sub(h.target.position).normalize(),Ae.value.set(h.color.r,h.color.g,h.color.b).multiplyScalar(Math.min(1.2,h.intensity/3.5))),Ut();let n=Ye??xt(h,G.value),l=Math.max(0,1-Math.abs(n-2)/.8)+.6*Math.max(0,1-Math.abs(n)/.5);if(ht(n,he),p.look)for(let[M,Ue]of Object.entries(p.look))Array.isArray(Ue)?he[M].value.set(...Ue):he[M].value=Ue;if(Pt(oe>2),O.uNF.value.set(c.near,c.far),O.uP.value.set(ne.elements[0],ne.elements[5]),Fe.value=xe%64,y.ao&&Z){let M=Re(y);M.uniforms.uReach.value=1.1,S(M,z),S(me,_)}let s=X.uniforms,$=m.fog;s.uAOon.value=y.ao&&Z,s.uDepthOk.value=Z,s.uCam.value.setFromMatrix4(c.matrixWorld),s.uEye.value.copy(be),$?s.uAir.value.set($.color.r,$.color.g,$.color.b):s.uAir.value.set(.55,.68,.8).multiplyScalar(1-.85*Math.min(1,a)),s.uHaze.value=5e-4*p.haze*(1+1.4*l),s.uNight.value=a,s.uBounce.value=R||!y.bounce?0:.42*p.bounce,s.uShadeAmt.value=1.9*p.contact,S(X,D);let V=q.uniforms,Oe=Q[ge],Ee=Q[1-ge];ge=1-ge,V.tOld.value=Oe.texture,V.uBack.value.copy(et),V.uFirst.value=R,V.uRest.value=r,V.uCap.value=r?Math.min(48,8+oe):Z?8:1.5,S(q,Ee),_t(Ee,e),Nt(l),jt(Ee);let K=A.uniforms;K.tH.value=Ee.texture,K.uE.value=e*2.55,K.uNight.value=a,K.uTime.value=i,K.uAspect.value=I/P,K.uSharp.value=y.sharp,K.uGlow.value=(.12+.22*Math.min(1,a))*p.glow,S(A,null),De.copy(we),tt.copy(be),at.copy(Ce),R=!1,xe++},setQuality(e){if(!Se[e])return;let a=y.px*le[F],i=Se[e].px<y.px;for(y=Se[e],$e.plants=y.plants,F=0,B=ie=0;i&&F<le.length-1&&y.px*le[F]>a*1.02;)F++;ue(),R=!0},dof(e,a=0){Je=Math.max(.05,e),Me=a},setPaused(e){Ze=e,ze=0,e||(R=!0)},setScene(e,a){m=e,c=a||c,h=null,Qe=Ve(e),R=!0},setHour(e){Ye=e},set(e,a){p[e]=a},reset(){R=!0},parts:{mGather:q,mDev:A,mCompose:X,mSmooth:me,occMat:Re,R:u},info:()=>({depthOk:Z,scene:[ae,de],out:[I,P],rung:F,rest:oe}),dispose(){Xe=!0,[b,z,_,D,...Q,...t,...v,...g,...E,...k||[]].forEach(e=>e.dispose()),b.depthTexture.dispose(),j.dispose(),[...Object.values(Ke),me,X,q,pe,fe,ee,L,te,A].forEach(e=>e.dispose())}}}export{na as a};
