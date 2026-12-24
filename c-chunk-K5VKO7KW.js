import{a as st,b as lt,c as vt,d as mt}from"./c-chunk-4OCTT7HY.js";import{a as Pe,b as _e,c as pt}from"./c-chunk-DB3E6LXL.js";import{a as ct,d as Ie}from"./c-chunk-PZWPLMRG.js";import{c as ft}from"./c-chunk-2TFWJFST.js";import{A as xe,H as Xe,K as et,L as Ce,M as I,N as tt,P as oe,Qa as ut,T as D,Wa as nt,Z as at,ca as Oe,d as Ye,da as ot,ea as rt,ka as it,m as Je,t as De,wa as Ue,y as He}from"./c-chunk-OWEUPXLK.js";var Ne=`
uniform highp sampler2D tDepth; uniform vec2 uNF, uP; uniform vec2 uIn;
float viewZ( float d ) { d = d * 2. - 1.; return 2. * uNF.x * uNF.y / ( uNF.y + uNF.x - d * ( uNF.y - uNF.x ) ); }
float zAt( ivec2 p ) { return viewZ( texelFetch( tDepth, clamp( p, ivec2( 0 ), ivec2( uIn ) - 1 ), 0 ).r ); }
vec3 posAt( ivec2 p ) { p = clamp( p, ivec2( 0 ), ivec2( uIn ) - 1 ); float z = viewZ( texelFetch( tDepth, p, 0 ).r );
return vec3( ( ( vec2( p ) + .5 ) / uIn * 2. - 1. ) / uP * z, -z ); }`,re=`
vec3 pack( vec3 c ) { return c / ( 1. + max( c.r, max( c.g, c.b ) ) ); }
vec3 unpack( vec3 c ) { return c / max( 1. - max( c.r, max( c.g, c.b ) ), .008 ); }`,ht=(v,p,i)=>`
${Ne}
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
  for ( int s = 0; s < ${v}; s ++ ) {
    float a = ( float( s ) + n1 ) * 3.14159265 / ${v}.; vec2 d = vec2( cos( a ), sin( a ) );
    vec3 dir = vec3( d, 0. ), side = normalize( cross( dir, v ) ), pn = n - side * dot( n, side ); float len = length( pn );
    vec3 o = dir - v * dot( dir, v ); float cn = clamp( dot( pn, v ) / max( len, 1e-4 ), -1., 1. ),
      gam = sign( dot( o, pn ) ) * acos( cn );
    vec2 h = vec2( cos( gam + 1.5707963 ), cos( gam - 1.5707963 ) ), low = h;
    for ( int i = 0; i < ${p}; i ++ ) {
      float f = ( float( i ) + n2 ) / ${p}.; f = f * f * .94 + .06 * f; vec2 q = d * ( f * px + 1.3 );
      for ( int k = 0; k < 2; k ++ ) {
        ivec2 at2 = at + ivec2( k == 0 ? q : -q ); vec3 w = posAt( at2 ) - p;
        float dist = length( w ), c = dot( w, v ) / max( dist, 1e-4 );
        // things far in front of the surface are not its neighbours: let them fade
        float near = clamp( 1.6 - 1.6 * dist / reach, 0., 1. );
        float base = k == 0 ? low.x : low.y, cur = k == 0 ? h.x : h.y, up = mix( base, c, near );
        ${i?"if ( up > cur ) { vec3 c2 = textureLod( tSoft, ( vec2( at2 ) + .5 ) / uIn, 0. ).rgb; c2 /= max( 1. - max( c2.r, max( c2.g, c2.b ) ), .1 ); glow += c2 * ( up - cur ) * near * max( 0., dot( n, w ) / max( dist, 1e-4 ) ); }":""}
        if ( k == 0 ) h.x = max( up, mix( cur, up, .12 ) ); else h.y = max( up, mix( cur, up, .12 ) );
      }
    }
    float h0 = -acos( clamp( h.y, -1., 1. ) ), h1 = acos( clamp( h.x, -1., 1. ) );
    h0 = gam + clamp( h0 - gam, -1.5707963, 1.5707963 ); h1 = gam + clamp( h1 - gam, -1.5707963, 1.5707963 ); float sg = sin( gam );
    open += len * .25 * ( cn + 2. * h0 * sg - cos( 2. * h0 - gam ) + cn + 2. * h1 * sg - cos( 2. * h1 - gam ) );
  }
  open = clamp( open / ${v}., 0., 1. );
  gl_FragColor = vec4( min( glow / ${v}., vec3( 4. ) ), mix( open, 1., smoothstep( 90., 160., z ) ) );
}`,dt=`
${Ne}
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
}`,xt=`
${Ne}${re}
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
}`,gt=`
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
}`,yt=`
${re}
uniform sampler2D t; uniform vec2 px; uniform float uPick; varying vec2 vUv;
vec3 g( vec2 o ) { return texture2D( t, vUv + o * px ).rgb; }
void main() {
  vec3 c = g( vec2( 0. ) ) * .25 + ( g( vec2( -1.2 ) ) + g( vec2( 1.2, -1.2 ) ) + g( vec2( -1.2, 1.2 ) ) + g( vec2( 1.2 ) ) ) * .1875;
  if ( uPick > 0. ) { c = unpack( min( c, .93 ) ); float l = max( c.r, max( c.g, c.b ) ); c *= smoothstep( 1.1, 4.5, l * uPick );
  } // only what is truly bright on film glows
  gl_FragColor = vec4( c, 1. );
}`,bt=`
uniform sampler2D t, u; uniform vec2 px; uniform float uKeep; varying vec2 vUv;
void main() {
  vec3 c = texture2D( u, vUv ).rgb * 4. + ( texture2D( u, vUv + vec2( px.x, 0. ) ).rgb + texture2D( u,
    vUv - vec2( px.x, 0. ) ).rgb + texture2D( u, vUv + vec2( 0., px.y ) ).rgb + texture2D( u, vUv - vec2( 0., px.y ) ).rgb ) * 2.
    + texture2D( u, vUv + px ).rgb + texture2D( u, vUv - px ).rgb + texture2D( u, vUv + vec2( px.x, -px.y ) ).rgb + texture2D( u,
      vUv + vec2( -px.x, px.y ) ).rgb;
  gl_FragColor = vec4( texture2D( t, vUv ).rgb + c / 16. * uKeep, 1. );
}`,wt=`
${re}
uniform sampler2D t; uniform vec2 uAt, uAspect; uniform float uStep, uFirst; varying vec2 vUv;
vec3 g( vec2 uv ) {
  vec4 s = texture2D( t, uv ); if ( uFirst < .5 ) return s.rgb;
  vec2 d = ( uv - uAt ) * uAspect; vec2 e = min( uv, 1. - uv );
  return s.a > 500. ? min( unpack( s.rgb ), vec3( 5. ) ) * exp( -dot( d, d ) * 16. ) * smoothstep( -.02, .06,
    min( e.x, e.y ) ) : vec3( 0. );
}
void main() { vec2 d = ( uAt - vUv ) * uStep; vec3 c = vec3( 0. ); float w = 0.;
for ( int i = 0; i < 8; i ++ ) { float k = 1. - float( i ) * .06; c += g( vUv + d * float( i ) ) * k; w += k;
} gl_FragColor = vec4( c / w, 1. ); }`,Et=`
${re}
uniform sampler2D tH; uniform highp sampler2D tNow; uniform float uFocus, uAmount; uniform vec2 uShift, uIn; varying vec2 vUv;
void main() { float z = texture2D( tNow, vUv + uShift / uIn ).a;
gl_FragColor = vec4( unpack( min( texture2D( tH, vUv ).rgb, .95 ) ), clamp( ( z - uFocus ) / z * uAmount, -1., 1. ) ); }`,kt=`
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
}`,St=`
${re}${st}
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
}`;var Nt=90;function je(v){let p=new ct({turn:.12,step:1}),i=new WeakSet,x=[],s=[],d=0,y=new I,w=new D,R=t=>(t.index||t.attributes.position)?.count/3||0;function P(){v.traverse(t=>{if(!(i.has(t)||t.frustumCulled||!t.isMesh)){if(i.add(t),t.isSkinnedMesh)t.geometry.boundingSphere||t.geometry.computeBoundingSphere(),t.boundingSphere=new ot(new I,t.geometry.boundingSphere.radius+t.geometry.boundingSphere.center.length()+.5),t.frustumCulled=!0,x.push(t);else if(t.isInstancedMesh&&!t.castShadow&&t.count>=12&&R(t.geometry)>250&&t.instanceMatrix.usage===Xe&&!t.instanceColor){t.geometry.boundingSphere||t.geometry.computeBoundingSphere();let c=t.geometry.boundingSphere;s.push({o:t,all:t.instanceMatrix.array.slice(0,t.count*16),n:t.count,r:c.radius+c.center.length(),shown:t.count,version:t.instanceMatrix.version,wide:t.layers.isEnabled(ft),key:""})}}})}function H(){for(let t=x.length;t--;){let c=x[t];if(!c.parent){x.splice(t,1),i.delete(c);continue}let g=c.skeleton?.bones[0];g&&c.boundingSphere.center.copy(y.setFromMatrixPosition(g.matrixWorld).applyMatrix4(w.copy(c.matrixWorld).invert()))}}function V(t){let{o:c,all:g,n:b}=t,E=c.instanceMatrix;if(E.version!==t.version||c.count!==t.shown){s.splice(s.indexOf(t),1);return}let _=c.matrixWorld.elements,N=[];for(let C=0;C<b;C++){let f=C*16;p.sees(g[f+12]+_[12],g[f+13]+_[13],g[f+14]+_[14],t.r*Math.hypot(g[f],g[f+1],g[f+2]),t.wide)&&N.push(C)}let Z=N.join();Z!==t.key&&(t.key=Z,N.forEach((C,f)=>E.array.set(g.subarray(C*16,C*16+16),f*16)),c.count=t.shown=N.length,E.needsUpdate=!0,t.version=E.version)}return{before(t){if(d++%Nt===0&&P(),H(),p.changed(t))for(let c of[...s])V(c)},count:()=>({alive:x.length,fields:s.map(t=>[t.shown,t.n])})}}var qe={high:{px:1.9,slices:2,steps:3,bounce:!0,rays:!0,sharp:.5,ao:!0,plants:1},mid:{px:1.4,slices:1,steps:4,bounce:!0,rays:!0,sharp:.55,ao:!0,plants:.75},low:{px:.95,slices:1,steps:3,bounce:!1,rays:!1,sharp:.6,ao:!0,plants:.5}},Ft=[1,.8,.64,.5],Rt=(v,p)=>{let i=1,x=0;for(;v>0;)i/=p,x+=i*(v%p),v=Math.floor(v/p);return x},At=Array.from({length:32},(v,p)=>[Rt(p+1,2)-.5,Rt(p+1,3)-.5]),jt="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";function qt(v,p,i){let x=new oe(4,4,{type:xe,samples:4}),s=new oe(4,4,{depthBuffer:!1}),d=new Uint8Array(4);x.depthTexture=new Ue(4,4,He);let y=i({},"void main(){gl_FragColor=vec4(1.);}"),w=i({t:{value:x.depthTexture}},"uniform highp sampler2D t;void main(){gl_FragColor=vec4(texelFetch(t,ivec2(1),0).r);}");y.vertexShader="void main(){gl_Position=vec4(position.xy,-.4,1.);}",y.depthTest=y.depthWrite=!0,y.depthFunc=Je;let R=!0;try{p(y,x),p(w,s),v.readRenderTargetPixels(s,1,1,1,1,d),R=Math.abs(d[0]/255-.3)<.03}catch{R=!1}return v.setRenderTarget(null),x.depthTexture.dispose(),[x,s,y,w].forEach(P=>P.dispose()),R}function Xt(v,p,i,x={}){_e();let s={quality:"high",adaptive:!1,haze:1,contact:1,bounce:1,glow:1,rays:1,...x},d=e=>new oe(4,4,{type:xe,depthBuffer:!1,...e}),y={minFilter:De,magFilter:De},w=new oe(4,4,{type:xe,samples:s.samples??2,...y});w.depthTexture=new Ue(4,4,He);let R=d(y),P=d(y),H=d(y),V=[d(),d()],t=[d(),d()],c=[0,1,2,3,4].map(()=>d()),g=[0,1,2,3].map(()=>d()),b=[d(),d()],E=null,_=new rt;_.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3)),_.setAttribute("uv",new Oe([0,0,2,0,0,2],2));let N=new it(_),Z=new at,C=new nt;N.frustumCulled=!1,Z.add(N);let f=(e,a)=>new ut({uniforms:e,vertexShader:jt,fragmentShader:/varying vec2 vUv/.test(a)?a:"varying vec2 vUv;"+a,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Ye}),k=(e,a)=>{N.material=e,v.setRenderTarget(a),v.render(Z,C)},o=e=>({value:e}),A=()=>o(new et),ie=()=>o(new I),T={tDepth:o(w.depthTexture),uNF:A(),uP:A(),uIn:A()},ge=o(0),ye=A(),q=ie(),be=ie(),Be={},$e=e=>Be[`${e.slices}${e.steps}${e.bounce}`]||=f({...T,uPhase:ge,tSoft:o(t[1].texture),uReach:o(1.1)},ht(e.slices,e.steps,e.bounce)),we=f({...T,tAO:o(R.texture)},dt),ue=f({...T,tC:o(w.texture),tAO:o(P.texture),uCam:o(new tt),uEye:ie(),uAir:ie(),uSun:q,uSunC:be,uHaze:o(0),uNight:o(0),uBounce:o(0),uShadeAmt:o(1),uAOon:o(!0),uDepthOk:o(!0)},xt),B=f({tNow:o(H.texture),tOld:o(null),uIn:T.uIn,uOut:ye,uShift:A(),uP:T.uP,uBack:o(new D),uFirst:o(!0),uRest:o(!1),uCap:o(8)},gt),Ee=f({t:o(null),px:A(),uPick:o(0)},yt),ke=f({t:o(null),u:o(null),px:A(),uKeep:o(.85)},bt),ne=f({t:o(null),uAt:A(),uAspect:A(),uStep:o(0),uFirst:o(0)},wt),$=f({tH:o(null),tNow:o(H.texture),uFocus:o(3),uAmount:o(0),uShift:B.uniforms.uShift,uIn:T.uIn},Et),Y=f({t:o(null),px:A(),uRad:o(10),uPhase:ge},kt),ce=vt(),z=f({...ce,tH:o(null),tB:o(g[0].texture),tR:o(b[0].texture),tD:o(null),uE:o(1),uNight:o(0),uTime:o(0),uSharp:o(.4),uAspect:o(1),uGlow:o(.05),uRays:o(0),uDof:o(0),uRayC:be,uOut:ye,uShift:B.uniforms.uShift,uIn:T.uIn,tNow:o(H.texture),uFocus:$.uniforms.uFocus,uAmount:$.uniforms.uAmount},St),J=s.depth??qt(v,k,f),We=je(p),O=4,U=4,X=0,se=0,M=qe[s.quality],W=0,le=0,ve=0,ee=0,S=!0,Ge=!1,Le=null,Ve=3,Se=0,Fe=0,te=0,me=0,h=null,Tt=0,Ke=new D,Re=new D,K=new D,Ae=new D,ae=new D,pe=new D,Q=new I,Qe=new I,Ze=new Ce,fe=new I,Te=new Ce,zt=new I;function he(){let e=Math.sqrt(Math.min(1,M.px*1e6/(O*U))*Ft[W]),a=Math.max(2,Math.round(O*e)),u=Math.max(2,Math.round(U*e));if(a===X&&u===se)return;X=a,se=u,w.setSize(a,u),H.setSize(a,u);let r=Math.ceil(a/2),m=Math.ceil(u/2);R.setSize(r,m),P.setSize(r,m),T.uIn.value.set(a,u)}function Mt(){if(h&&h.parent&&Tt++%120)return;let e=null;p.traverse(a=>{a.isDirectionalLight&&a.visible&&(!e||a.castShadow)&&(e=a)}),e!==h&&(h=e),h?.castShadow&&pt(h)}function Dt(){if(!h||!h.castShadow)return;let e=h.shadow,a=e.camera;e.userRadius??=e.radius;let u=(a.right-a.left)/a.zoom/e.mapSize.x,r=Math.max(10,Math.min(4e3,Math.floor((a.far-a.near)*(s.sunSize??.011)/u)));e.radius=r+le%Pe/Pe}function Ht(){let e=performance.now(),a=e-Fe;Fe=e,!(!s.adaptive||a>120)&&(a>21?(te+=1,me=0):(te=Math.max(0,te-.5),me+=1),te>40&&W<Ft.length-1?(W++,te=0,he()):me>1500&&W>0&&(W--,me=-6e3,he()))}function Ct(e){let a=i.projectionMatrix.elements,u=le%(e?32:16),r=S?0:1,m=At[u][0]*r,l=At[u][1]*r,n=a[8],j=a[9];B.uniforms.uShift.value.set(m,l),a[8]-=2*m/X,a[9]-=2*l/se,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),v.setRenderTarget(w),v.render(p,i),a[8]=n,a[9]=j,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function Ot(e){if(z.uniforms.uRays.value=0,!M.rays||!h||e<.02)return;Q.copy(q.value).multiplyScalar(500).add(i.position),Q.applyMatrix4(K).applyMatrix4(ae);let a=-(K.elements[2]*q.value.x+K.elements[6]*q.value.y+K.elements[10]*q.value.z),u=Q.x*.5+.5,r=Q.y*.5+.5,m=Math.max(Math.abs(Q.x),Math.abs(Q.y)),l=e*Math.min(1,Math.max(0,a*4))*Math.min(1,Math.max(0,(2.1-m)/.9));if(l<.01)return;let n=ne.uniforms;n.uAt.value.set(u,r),n.uAspect.value.set(Math.min(1,O/U)*1.6,Math.min(1,U/O)*1.6),n.t.value=H.texture,n.uFirst.value=1,n.uStep.value=.0135,k(ne,b[0]),n.t.value=b[0].texture,n.uFirst.value=0,n.uStep.value=.1,k(ne,b[1]),[b[0],b[1]]=[b[1],b[0]],z.uniforms.tR.value=b[0].texture,z.uniforms.uRays.value=l*s.rays*.9}function Ut(e,a){let u=Ee.uniforms,r=(l,n,j,G,ze=0)=>{u.t.value=l.texture,u.px.value.set(1/n,1/j),u.uPick.value=ze,k(Ee,G)};r(e,O,U,t[0]),r(t[0],t[0].width,t[0].height,t[1]),r(t[0],t[0].width,t[0].height,c[0],a);for(let l=1;l<c.length;l++)r(c[l-1],c[l-1].width,c[l-1].height,c[l]);let m=c[4];for(let l=3;l>=0;l--){let n=ke.uniforms;n.t.value=c[l].texture,n.u.value=m.texture,n.px.value.set(1/m.width,1/m.height),k(ke,g[l]),m=g[l]}}function It(e){if(z.uniforms.uDof.value=0,Se<=0)return;E||=[d(),d()];let a=Math.ceil(O/2),u=Math.ceil(U/2);E.forEach(r=>r.setSize(a,u)),$.uniforms.tH.value=e.texture,$.uniforms.uFocus.value=Ve,$.uniforms.uAmount.value=Se,k($,E[0]),Y.uniforms.t.value=E[0].texture,Y.uniforms.px.value.set(1/a,1/u),Y.uniforms.uRad.value=u*.013,k(Y,E[1]),z.uniforms.tD.value=E[1].texture,z.uniforms.uDof.value=1}return Ie.plants=M.plants,{size(e,a){O=e,U=a,ye.value.set(e,a),V.forEach(r=>r.setSize(e,a));let u=r=>[Math.max(2,e>>r+1),Math.max(2,a>>r+1)];t.forEach((r,m)=>r.setSize(...u(m))),c.forEach((r,m)=>r.setSize(...u(m+1))),g.forEach((r,m)=>r.setSize(...u(m+1))),b.forEach(r=>r.setSize(...u(1))),X=0,he(),S=!0},render(e=1,a=0,u=0){if(Ge)return;Ht(),Mt(),i.updateMatrixWorld(),We.before(i),i.matrixWorld.decompose(fe,Te,zt),Ae.copy(i.matrixWorld),K.copy(Ae).invert(),ae.copy(i.projectionMatrix),pe.multiplyMatrices(ae,K),Ke.multiplyMatrices(Re,Ae),(fe.distanceTo(Qe)>3||Math.abs(Te.dot(Ze))<.97)&&(S=!0);let r=!S;for(let F=0;F<16&&r;F++)Math.abs(pe.elements[F]-Re.elements[F])>1e-5*(1+Math.abs(pe.elements[F]))&&(r=!1);ee=r?ee+1:0,h&&(q.value.copy(h.position).sub(h.target.position).normalize(),be.value.set(h.color.r,h.color.g,h.color.b).multiplyScalar(Math.min(1.2,h.intensity/3.5))),Dt();let m=Le??mt(h,q.value),l=Math.max(0,1-Math.abs(m-2)/.8)+.6*Math.max(0,1-Math.abs(m)/.5);if(lt(m,ce),s.look)for(let[F,Me]of Object.entries(s.look))Array.isArray(Me)?ce[F].value.set(...Me):ce[F].value=Me;if(Ct(ee>2),T.uNF.value.set(i.near,i.far),T.uP.value.set(ae.elements[0],ae.elements[5]),ge.value=le%64,M.ao&&J){let F=$e(M);F.uniforms.uReach.value=1.1,k(F,R),k(we,P)}let n=ue.uniforms,j=p.fog;n.uAOon.value=M.ao&&J,n.uDepthOk.value=J,n.uCam.value.setFromMatrix4(i.matrixWorld),n.uEye.value.copy(fe),j?n.uAir.value.set(j.color.r,j.color.g,j.color.b):n.uAir.value.set(.55,.68,.8).multiplyScalar(1-.85*Math.min(1,a)),n.uHaze.value=5e-4*s.haze*(1+1.4*l),n.uNight.value=a,n.uBounce.value=S||!M.bounce?0:.42*s.bounce,n.uShadeAmt.value=1.9*s.contact,k(ue,H);let G=B.uniforms,ze=V[ve],de=V[1-ve];ve=1-ve,G.tOld.value=ze.texture,G.uBack.value.copy(Ke),G.uFirst.value=S,G.uRest.value=r,G.uCap.value=r?Math.min(48,8+ee):J?8:1.5,k(B,de),Ut(de,e),Ot(l),It(de);let L=z.uniforms;L.tH.value=de.texture,L.uE.value=e*2.55,L.uNight.value=a,L.uTime.value=u,L.uAspect.value=O/U,L.uSharp.value=M.sharp,L.uGlow.value=(.12+.22*Math.min(1,a))*s.glow,k(z,null),Re.copy(pe),Qe.copy(fe),Ze.copy(Te),S=!1,le++},setQuality(e){qe[e]&&(M=qe[e],Ie.plants=M.plants,W=0,he(),S=!0)},dof(e,a=0){Ve=Math.max(.05,e),Se=a},setPaused(e){Ge=e,Fe=0,e||(S=!0)},setScene(e,a){p=e,i=a||i,h=null,We=je(e),S=!0},setHour(e){Le=e},set(e,a){s[e]=a},reset(){S=!0},parts:{mGather:B,mDev:z,mCompose:ue,mSmooth:we,occMat:$e,R:v},info:()=>({depthOk:J,scene:[X,se],out:[O,U],rung:W,rest:ee}),dispose(){[w,R,P,H,...V,...t,...c,...g,...b,...E||[]].forEach(e=>e.dispose()),w.depthTexture.dispose(),_.dispose(),[...Object.values(Be),we,ue,B,Ee,ke,ne,$,Y,z].forEach(e=>e.dispose())}}}export{Xt as a};
