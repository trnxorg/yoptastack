// Изометрическая проекция трёх модулей. Размеры в координатах SVG.
const fs = require('node:fs');
const path = require('node:path');
const металл = [
  ['#9fa4ac','#f4f6fb','#c2c7d1','#979faa','#dee1e7','#898d96','#474d57','#898e97','#ccd0d7','#7a7e86'],
  ['#144bb9','#298cff','#085bff','#1241da','#477eff','#0a39b9','#011e7a','#052b9e','#1464ef','#00195c'],
  ['#a60b14','#ff5649','#ff2e27','#e31010','#ff7560','#df1516','#790410','#ae0511','#ed252a','#65050f']
];
const палитра = [
  ['#f9fbff','#d2d4d8','#a0a6b1','#ffffff','#393e48'],
  ['#0097ff','#0456ff','#0b2583','#59ceff','#011441'],
  ['#ff6455','#fc241d','#8a0509','#ffaba0','#410008']
];
const ряд = (n, f) => Array.from({length:n}, (_,i)=>f(i)).join("");
const градиент = (id, точки, угол='')=>`<linearGradient id="${id}" ${угол}>${точки.map(([x,c])=>`<stop offset="${x}%" stop-color="${c}"/>`).join("")}</linearGradient>`;
const контур = "M-234 -12 L-26 -116 Q0 -129 26 -116 L234 -12 Q258 0 234 12 L26 116 Q0 129 -26 116 L-234 12 Q-258 0-234-12Z";
const торец = d=>`M-246 0v${d}q0 6 12 12l208 104q26 13 52 0l208-104q12-6 12-12V0q0 6-12 12L26 116q-26 13-52 0L-234 12Q-246 6-246 0Z`;
function слой(i) {
 const [свет,краска,тень,блик,щель] = палитра[i];
 const винты = [[0,-101],[0,101],[-202,0],[202,0]].map(([x,y])=>`
   <g transform="translate(${x} ${y}) scale(1 .5)">
     <circle r="8" fill="#fff" opacity=".42" cy="1"/>
     <circle r="7.5" fill="#454953"/>
     <circle r="6" fill="url(#винт)"/>
     <path d="M-3 0l1.5-2.7h3L3 0 1.5 2.7h-3z" fill="#333740"/>
   </g>`).join("");
 return `
 <g transform="translate(340 ${150+i*106})">
  <use href="#плоскость" fill="${щель}" y="50" transform="scale(.947 1)"/>
  <path d="${торец(39)}" transform="translate(0 6)" fill="url(#борт${i})"/>
  <path d="${торец(37)}" transform="translate(0 9)" fill="#000" opacity=".45"/>
  <path d="${торец(42)}" fill="url(#борт${i})"/>
  <path d="${торец(2)}" transform="translate(0 34)" fill="${щель}" opacity=".82"/>
  <path d="${торец(1)}" transform="translate(0 36)" fill="${блик}" opacity=".64"/>
  <path d="${торец(1.1)}" transform="translate(0 40)" fill="${блик}" opacity=".52"/>
  <path d="${торец(32)}" fill="url(#отблеск)"/>
  <g transform="matrix(1 .5 0 1 -224 21)">
   ${ряд(25,j=>`<rect x="${j*4+1}" y="1" width="2" height="17" rx="1" fill="${блик}" opacity=".52"/><rect x="${j*4}" width="2.4" height="17" rx="1" fill="${щель}"/>`)}
   <rect x="121" y="3" width="39" height="10" rx="4" fill="${щель}"/>
   <rect x="124" y="5" width="33" height="5" rx="2" fill="${свет}" filter="url(#свечение)"/>
   <rect x="124" y="5" width="33" height="5" rx="2" fill="#fff" opacity=".95"/>
  </g>
  <g transform="matrix(1 -.5 0 1 51 106)">
   <text x="0" y="15" font-family="Consolas, monospace" font-weight="bold" font-size="14" letter-spacing="2" fill="${i?'#fff':щель}" opacity=".92">${['HTML','CSS','JS'][i]}</text>
   ${ряд(13,j=>`<path d="M${103+j*5} 3v13" stroke="${щель}" stroke-width="2.2" stroke-linecap="round"/><path d="M${104+j*5} 3v13" stroke="${блик}" opacity=".54"/>`)}
  </g>
  <use href="#плоскость" fill="url(#крышка${i})" stroke="${блик}" stroke-width="1.6"/>
  <use href="#плоскость" fill="none" transform="scale(.978)" stroke="${тень}" opacity=".39"/>
  <use href="#плоскость" fill="none" transform="translate(0 1) scale(.977)" stroke="${блик}" opacity=".83"/>
  ${i ? `<use href="#плоскость" fill="#030512" opacity=".83" filter="url(#тень)" transform="translate(0 -20) scale(.91 .8)" clip-path="url(#рамка)"/>` : `
   <use href="#плоскость" fill="url(#насечка)" opacity=".16"/>
   ${винты}
   <g transform="matrix(1 .5 -1 .5 10 -6)">
     <use href="#буква" x="2" y="2" fill="#fff"/>
     <use href="#буква" fill="#10131a"/>
     <use href="#буква" x="2" y="2" fill="url(#графит)"/>
   </g>`}
 </g>`;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 552" width="680" height="552">
<defs>
 <path id="плоскость" d="${контур}"/>
 <clipPath id="рамка"><use href="#плоскость"/></clipPath>
 <path id="буква" d="M-56-41H56V-18H-56ZM-56-6H38V17H-56ZM-56 29H56V52H-56ZM-41-79H-15V-54H-41ZM10-79H36V-54H10Z"/>
 <pattern id="насечка" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(26.56)">
  <path d="M0 0h2" stroke="#656973" stroke-width=".6"/>
 </pattern>
 ${градиент('винт',[[0,'#71747c'],[60,'#d7dbe1'],[100,'#fff']],'x2="100%" y2="100%"')}
 ${градиент('графит',[[0,'#11141a'],[60,'#373a41'],[100,'#15161b']])}
 ${ряд(3,i=>градиент('борт'+i,[0,2,6,44,48,50,53,88,98,100].map((p,j)=>[p,металл[i][j]]))+градиент('крышка'+i,[0,53,100].map((p,j)=>[p,палитра[i][j]]),'x1="20%" y1="5%" x2="75%" y2="91%"'))}
 <linearGradient id="отблеск" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".45"/><stop offset=".17" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-opacity=".16"/></linearGradient>
 <filter id="тень" x="-50%" y="-60%" width="200%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
 <filter id="свечение" x="-90%" y="-200%" width="280%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>
<g stroke="#8894a4" stroke-width=".8" opacity=".43" fill="none">
 <path d="M94 74v394m492-394v394M340 0v552" stroke-dasharray="3 6"/>
 <path d="M23 115l612 306M23 397 635 91M50 290l290 145 290-145M50 238l290-145 290 145" opacity=".65"/>
 ${[[94,74],[586,74],[94,468],[586,468]].map(([x,y])=>`<path d="M${x-6} ${y}h12m-6-6v12" stroke="#e3e9ff" stroke-width="1.5"/>`).join("")}
</g>
<use href="#плоскость" fill="#fa1115" filter="url(#тень)" opacity=".24" transform="translate(340 419) scale(.88 .91)"/>
${[2,1,0].map(слой).join("")}
</svg>`.replace(/[ \t]+$/gm, "");
fs.writeFileSync(path.join(__dirname,'главная','стек.svg'),svg);
// Выносной заголовок README с той же геометрией, что у главной.
const заголовок = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 348" width="1200" height="348" role="img" aria-labelledby="название">
<title id="название">Ёптастек — веб-разработка на русском языке</title>
<defs>
  <pattern id="сетка" width="38" height="38" patternUnits="userSpaceOnUse">
    <path d="M38 0H0V38" stroke="#b6c9ff" stroke-opacity=".11" fill="none"/>
  </pattern>
  <radialGradient id="свет"><stop stop-color="#34415c"/><stop offset="1" stop-color="#0b0c0f"/></radialGradient>
  <linearGradient id="плавно"><stop offset=".4" stop-color="black"/><stop offset=".84" stop-color="white"/></linearGradient>
  <mask id="переход"><rect width="1200" height="348" fill="url(#плавно)"/></mask>
  <clipPath id="контур"><rect width="1200" height="348" rx="22"/></clipPath>
</defs>
<g clip-path="url(#контур)">
  <rect width="1200" height="348" fill="#0b0c0f"/>
  <ellipse cx="929" cy="174" rx="395" ry="316" fill="url(#свет)"/>
  <rect width="1200" height="348" fill="url(#сетка)" mask="url(#переход)"/>
  <g font-family="Arial, Helvetica, sans-serif" fill="#f6f7fa">
    <text x="60" y="167" font-size="111" font-weight="700" letter-spacing="-6">Ёптастек</text>
    <text x="66" y="222" font-size="31" fill="#c6c9d2" letter-spacing="-.9">Веб-разработка на русском языке</text>
  </g>
  <path fill="#f6f7fa" d="M68 273h54v5H68z"/><path fill="#347cff" d="M126 273h54v5h-54z"/><path fill="#ff5149" d="M184 273h54v5h-54z"/>
  ${svg.replace('width="680" height="552"', 'x="726" y="12" width="400" height="324"')}
</g>
</svg>`;
fs.mkdirSync(path.join(__dirname, 'assets'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'assets', 'обложка.svg'), заголовок);
