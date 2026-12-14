const ink='#070f25',jade='#38beb0',gold='#ffb632',light='#fff2b0'
module.exports=t=>{
 const {sin,cos,PI}=Math,T=2*PI*t,
 many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
 pair=f=>[-1,1].map(s=>`<g transform="scale(${s} 1)">${f(s)}</g>`).join(''),
 p=(d,c,a='')=>`<path d="${d}" fill="${c}" ${a}/>`,
 c=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`,
 g=(id,colors,k='linear',a='x2="0" y2="1"')=>`<${k}Gradient id="${id}" ${a}>${colors.map((v,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${v||gold}" stop-opacity="${v?1:0}"/>`).join('')}</${k}Gradient>`,
 line='stroke="#e0b461" stroke-width="2"',
 b=6*sin(T*2),look=Math.tanh(5*sin(T)*cos(T-.6)),
 open=Math.max(.006,1-Math.pow((1+cos(T*2-3.4))/2,90)*1.12),
 star='M0-15Q1-1 8 0Q1 1 0 15Q-1 1-8 0Q-1-1 0-15'
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs>
 ${g('night',['#21777c','#133756',ink],'radial','')}
 ${g('air',[light,''],'radial','')}
 ${g('jade',[jade,'#115672','#0c203b'])}
 ${g('feather',['#18304c','#217579'])}
 ${g('brass',[light,'#f5ba52','#a55a28'])}
 ${g('eye',['#ff8332',light,gold,'#df681f'],'radial','')}
 <clipPath id="lid"><ellipse cx="109" cy="329" rx="76" ry="${69*open}"/></clipPath>
 </defs><g transform="translate(640 0)">
 <rect x="-640" width="1280" height="720" fill="url(#night)"/>
 ${many(118,i=>c(i*367%1280-640,i*i*13%701,1+i%3*.45,light,`opacity="${.55+.4*sin(T*2+i)}"`))}
 ${many(4,i=>c(0,395,308+[0,16,75,82][i],'none',`${line} opacity=".42"`))}
 ${many(23,i=>Math.abs(i-11)<2?'':p(star,light,`transform="rotate(${i*10-110} 0 395) translate(0 46) scale(${(i%3? .5:1)+.14*sin(T*2+i)})"`))}
 ${p('M-65 33A65 65 0 0 0 65 33A70 70 0 0 1-65 33',light)}
 ${p(star,gold,'transform="translate(0 28) scale(1.3)"')}
 ${pair(s=>many(9,i=>`<g transform="translate(${330+i*44} 758) rotate(${18+i*5+2*sin(T+i+s)}) scale(.9 ${1.1-.06*i})">
 ${p('M0 0Q-129-192 0-482Q105-159 0 0','url(#feather)')}
 ${p('M0 0L0-482Q105-159 0 0',ink)}
 ${p('M0 0L0-455 6-192Z','#977644')}</g>`))}
 <g transform="translate(0 ${b})">
 ${p('M-343 750Q-309 423 0 365Q309 423 343 750Z','url(#jade)',line)}
 ${many(6,j=>many(7,i=>`<g transform="translate(${(i-3)*72} ${416+j*52-Math.abs(i-3)*17})">
 ${p('M-36 0L0 63 36 0 0 23Z',j%3?'#1e8487':'#d6964e')}
 ${p('M-36 0L0 42 36 0 0 16Z',ink)}
 ${p('M-36 0L0 63V42Z','#12294a')}</g>`))}
 ${pair(()=>many(6,i=>`<g transform="translate(${147+i*31} ${477+i*26}) rotate(${22-i*6})">
 ${p('M0 0Q-70 142 0 356Q84 174 0 0','url(#jade)','stroke="#102744" stroke-width="5"')}
 ${p('M0 0V356Q84 174 0 0',ink)}
 ${p('M0 52L10 173 0 271Z','#edb765')}</g>`))}
 </g>
 <g transform="translate(0 ${b}) rotate(${5*sin(T)} 0 330)">
 ${pair(s=>`
 ${p('M-1 143Q82 135 170 178L278 71 248 237Q299 338 222 437L226 462 176 465 157 504 126 494 78 533-1 570','url(#jade)',line)}
 ${p('M0 144L170 178 278 71 188 269 0 372Z','#102444')}
 ${p('M275 78L204 248 242 222Z',jade)}
 ${p('M0 144L127 173 0 292Z','url(#feather)')}
 ${many(4,i=>p('M0 0L78-61 0-22Z',i===0?gold:ink,`transform="translate(0 ${215+22*i}) scale(${1-.14*i})"`))}
 ${many(9,i=>p('M0 0Q-19 45 0 95L21 23Z',i%3?'url(#feather)':'url(#brass)',`transform="rotate(${-57+i*16} 109 329) translate(109 423) scale(1 ${.7+.23*sin(i*.7)})"`))}
 ${p('M0 341Q121 151 234 255Q269 404 99 476L0 535','url(#brass)')}
 ${p('M0 344Q121 167 226 261Q245 405 83 464L0 498','url(#jade)')}
 ${c(109,329,103,ink,line)}
 ${c(109,329,95,'none','stroke="#388393" stroke-width="4"')}
 ${c(109,329,67,'url(#feather)')}
 <g clip-path="url(#lid)">
 ${c(109,329,70,'url(#eye)')}
 ${many(40,i=>p('M108 263L110 278 111 263Z',light,`transform="rotate(${9*i+3*sin(T)} 109 329)"`))}
 <g transform="translate(${s*10*look} ${4*cos(T*2)})">
 ${c(109,329,39+2*sin(T),ink,'stroke="#fff494" stroke-width="3"')}
 ${c(109-16*s,308,9,'#ffffff')}${c(109-26*s,322,3,light)}</g></g>
 ${p('M0 358Q69 224 207 245L279 69Q182 171 78 199L0 303',ink)}
 ${p('M0 341L88 228 198 201 275 75 182 172 76 209 0 303','url(#brass)')}
 ${p('M0 303L76 209 182 172 267 82 158 170 63 197Z',jade)}
 ${p('M0 351Q87 211 221 239Q89 191 0 351',light)}
 ${p('M40 325Q109 348 178 325Q109 363 40 325',ink,`opacity="${1-open}"`)}
 `)}
 ${p('M0 336 L35 396 0 477-35 396Z',ink)}
 ${p('M0 355L23 395 0 457-23 395Z','url(#brass)')}
 ${p('M0 355L-23 395 0 457Z','#b96c2d')}
 </g>
 ${many(23,i=>{
 let x=(i%2?1:-1)*(284+i*109%328)+36*sin(T+i*11),y=180+i*83%540+55*cos(T+i*5),r=2+1.6*sin(T*3+i)
 return c(x,y,15*r,'url(#air)','opacity=".44"')+c(x,y,r,light)
 })}
 </g></svg>`
}
module.exports.colors=[ink,jade,gold,light]
module.exports.alt='A teal and gold owl blinks and tilts its head beneath a crescent moon as fireflies drift through the leaves.'
