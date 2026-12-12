/* Independent destination compositions; only materials and small details are shared. */
function buildTravelIllustration(place) {
  const id = `art-${place.id}`;
  const ref = name => `url(#${id}-${name})`;
  const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const ellipse = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const line = (x1, y1, x2, y2, stroke, width = 1, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const trees = (x, y, s = 1, pine = false) => {
    const foliage = pine
      ? path('M0 -96 L-18 -58 L-9 -61 L-27 -29 L-16 -33 L-35 -1 Q0 8 35 -1 L17 -33 L27 -29 L10 -61 L18 -58 Z', ref('pine')) + path('M0 -88 L-8 -57 L0 -60 L-15 -28 L0 -32 L-22 -3 L0 2 Z', '#88ad83', 'opacity=".35"')
      : ellipse(0, -57, 32, 38, ref('leaves')) + ellipse(-23, -42, 23, 26, ref('leaves')) + ellipse(23, -40, 22, 25, ref('leaves')) + ellipse(-10, -73, 18, 17, '#a4ba83', 'opacity=".5"') + path('M-26 -28 Q0 -10 30 -30 Q13 -3 -10 -10 Z', '#345a46', 'opacity=".35"');
    return `<g transform="translate(${x} ${y}) scale(${s})">${ellipse(4, 3, 36, 7, '#254939', 'opacity=".16"')}${path('M-5 1 L-3 -55 L3 -55 L6 1 Z', ref('bark'))}${path('M0 -21 L-19 -44 M1 -30 L20 -49', 'none', 'stroke="#695740" stroke-width="3"')}${foliage}</g>`;
  };
  const windowPane = (x, y, w = 22, h = 34, arch = false, lit = false) => {
    const shape = arch ? path(`M${x} ${y+h} V${y+w/2} A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2} V${y+h} Z`, lit ? ref('light') : ref('glass'), 'data-light-window="true" stroke="#e6d8be" stroke-width="3"') : rect(x, y, w, h, lit ? ref('light') : ref('glass'), 'data-light-window="true" stroke="#e6d8be" stroke-width="3"');
    return shape + line(x+w/2, y+2, x+w/2, y+h, '#c5b79c', 1.5) + line(x, y+h*.58, x+w, y+h*.58, '#c5b79c', 1.5) + rect(x-4, y+h+1, w+8, 4, '#b5a68a') + path(`M${x+3} ${y+5} L${x+w-4} ${y+5} L${x+3} ${y+h-7} Z`, '#fff', 'opacity=".16"');
  };
  const flowers = (x, y, count = 8) => Array.from({length: count}, (_, i) => {
    const xx = x+i*8, yy = y+(i%3)*3;
    return path(`M${xx} ${yy+10} Q${xx-3} ${yy+3} ${xx} ${yy-6}`, 'none', 'stroke="#56734b" stroke-width="1.3"') + ellipse(xx, yy-6, 4, 3, ['#d88c9a','#f4d18b','#b3a2d0'][i%3]) + ellipse(xx, yy-6, 1.2, 1.2, '#fae7b6');
  }).join('');
  const lamp = (x,y) => `<g class="art-lamp" data-light-fixture="true">${ellipse(x,y-71,16,19,ref('haze'),'class="art-lamp-glow" opacity="0"')}${line(x,y,x,y-61,'#394b4b',3)}${path(`M${x-8} ${y-63} L${x-5} ${y-79} L${x+5} ${y-79} L${x+8} ${y-63} Z`,'#53645d','class="art-lamp-glass" stroke="#394b4b" stroke-width="2"')}${path(`M${x-10} ${y-80} Q${x} ${y-91} ${x+10} ${y-80} Z`,'#394b4b')}${ellipse(x,y,7,2,'#394b4b')}</g>`;
  const bench = (x,y) => `<g transform="translate(${x} ${y})">${rect(0,-20,56,5,'#a27d52','rx="1"')}${rect(0,-13,56,5,'#b68a58','rx="1"')}${rect(-3,-4,62,5,'#8a6645','rx="1"')}${line(5,0,3,14,'#40534c',3)}${line(51,0,53,14,'#40534c',3)}${line(6,-22,6,-3,'#40534c',2)}${line(50,-22,50,-3,'#40534c',2)}</g>`;
  const mountains = `<g>${path('M-30 189 L78 76 L154 156 L218 48 L324 170 L397 91 L520 191 Z', ref('mountain'))}${path('M78 76 L51 114 L76 102 L88 115 L101 104 Z','#e2ebdf','opacity=".8"')}${path('M218 48 L179 104 L209 91 L222 104 L233 86 L254 103 Z','#eef0df')}${path('M218 49 L231 92 L267 112 L323 170 L266 146 Z','#657e81','opacity=".4"')}${path('M397 91 L373 119 L393 111 L406 122 L416 113 Z','#e6eddf')}</g>`;
  const water = `${path('M0 206 Q110 176 240 195 Q340 175 480 200 L480 300 L0 300 Z',ref('water'))}${Array.from({length: 22},(_,i) => line((i*71)%470,207+(i*13)%85,(i*71)%470+18+(i%4)*12,207+(i*13)%85,'#d4eee8',1+(i%2)*.5,'opacity=".45"')).join('')}`;
  const sign = (x,y,w,text) => `${rect(x,y,w,20,'#324b4e','rx="2" stroke="#bdab79" stroke-width="1.5"')}<text x="${x+w/2}" y="${y+13.5}" text-anchor="middle" fill="#faebc9" font-family="Georgia,serif" font-size="9" letter-spacing="1.6">${String(text).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</text>`;
  const paving = `${path('M0 245 Q180 228 480 240 L480 300 L0 300 Z',ref('paving'))}${Array.from({length:5},(_,i) => path(`M0 ${254+i*12} Q220 ${238+i*14} 480 ${250+i*12}`,'none','stroke="#9eaa9c" stroke-width=".8" opacity=".4"')).join('')}${Array.from({length:18},(_,i) => line(i*30-30,246,i*40-70,300,'#9eaa9c',.8,'opacity=".3"')).join('')}`;
  const masonry = (x,y,w,h,color='#eee0c5',step=12) => {
    let detail = '';
    for(let row=0;row<h/step;row++) {
      const yy=y+row*step;
      detail += line(x,yy,x+w,yy,color,.7,'opacity=".35"');
      for(let xx=x+(row%2?step:step*2);xx<x+w;xx+=step*2) detail+=line(xx,yy,xx,Math.min(yy+step,y+h),color,.6,'opacity=".3"');
    }
    return detail;
  };
  const railing = (x,y,w,h=14) => {
    let detail = line(x,y,x+w,y,'#455457',2)+line(x,y+h,x+w,y+h,'#455457',2);
    for(let xx=x;xx<=x+w;xx+=7) detail+=line(xx,y,xx,y+h,'#455457',1);
    return detail;
  };
  const bicycle = (x,y,s=1,color='#ad614d') => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#3e5553" stroke-width="2">${ellipse(0,0,14,14,'none')}${ellipse(48,0,14,14,'none')}${path('M0 0 L17 -25 L30 0 H0 L13 -18 H38 L48 0 M30 0 L38 -29 H45','none',`stroke="${color}" stroke-width="2.5"`)}${line(13,-25,24,-25,'#354a46',3)}${line(0,0,0,-12,'#b8c1b6',.7)}${line(48,0,38,-9,'#b8c1b6',.7)}${ellipse(30,0,3,3,'#b6b79d')}</g>`;
  const defs = `<defs>
    <linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="var(--scene-sky-top,#9dcad9)"/><stop offset="1" stop-color="var(--scene-sky-bot,#f3e9cf)"/></linearGradient>
    <linearGradient id="${id}-mountain" x2=".7" y2="1"><stop stop-color="#a2b9b8"/><stop offset="1" stop-color="#768f86"/></linearGradient>
    <linearGradient id="${id}-ground" x2="0" y2="1"><stop stop-color="#9eaf7e"/><stop offset="1" stop-color="#527b59"/></linearGradient>
    <linearGradient id="${id}-leaves" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#b7c98a"/><stop offset=".4" stop-color="#6f9560"/><stop offset="1" stop-color="#365f4c"/></linearGradient>
    <linearGradient id="${id}-pine" x2="1" y2=".4"><stop stop-color="#789a78"/><stop offset="1" stop-color="#2d594c"/></linearGradient>
    <linearGradient id="${id}-bark"><stop stop-color="#a18c64"/><stop offset="1" stop-color="#554936"/></linearGradient>
    <linearGradient id="${id}-water" x2="0" y2="1"><stop stop-color="#a5c9c1"/><stop offset=".45" stop-color="#75afa9"/><stop offset="1" stop-color="#427e83"/></linearGradient>
    <linearGradient id="${id}-roof" x2="0" y2="1"><stop stop-color="#9f8f80"/><stop offset="1" stop-color="#576663"/></linearGradient>
    <linearGradient id="${id}-glass" x2=".8" y2="1"><stop stop-color="#47666a"/><stop offset=".5" stop-color="#86aaad"/><stop offset="1" stop-color="#bed0bf"/></linearGradient>
    <linearGradient id="${id}-light" x2="0" y2="1"><stop stop-color="#f9e0a0"/><stop offset="1" stop-color="#b9945e"/></linearGradient>
    <linearGradient id="${id}-door"><stop stop-color="#52665c"/><stop offset="1" stop-color="#293d38"/></linearGradient>
    <linearGradient id="${id}-wallShade"><stop stop-color="#fff8df" stop-opacity=".27"/><stop offset=".55" stop-color="#fff8df" stop-opacity="0"/><stop offset="1" stop-color="#37443c" stop-opacity=".22"/></linearGradient>
    <linearGradient id="${id}-paving" x2="0" y2="1"><stop stop-color="#cecbb8"/><stop offset="1" stop-color="#a4afa0"/></linearGradient>
    <linearGradient id="${id}-stone" x2="1" y2=".5"><stop stop-color="#e8ddc3"/><stop offset=".6" stop-color="#bcb69e"/><stop offset="1" stop-color="#8f998b"/></linearGradient>
    <radialGradient id="${id}-haze"><stop stop-color="#fff1c7" stop-opacity=".65"/><stop offset="1" stop-color="#fff1c7" stop-opacity="0"/></radialGradient>
    <filter id="${id}-grain"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" seed="7"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".075"/></feComponentTransfer><feBlend in="SourceGraphic" mode="soft-light"/></filter>
  </defs>`;
  let background = rect(0,0,480,300,ref('sky')) + ellipse(362,60,110,100,ref('haze')) + ellipse(362,60,19,19,'#fff4ce','class="art-sun" opacity=".9"') + path('M371 42 A19 19 0 1 0 376 75 A17 17 0 0 1 371 42 Z','#fff4da','class="art-moon"');
  background += `<g fill="#fff9e9" opacity=".42">${path('M20 55 Q31 40 52 48 Q65 27 90 45 Q110 43 124 57 Z','#fff9e9')}${path('M235 35 Q251 22 267 30 Q284 12 302 32 Q323 27 335 38 Z','#fff9e9')}${ellipse(156,80,49,5,'#fff9e9')}</g>`;
  background += path('M0 164 Q54 117 116 146 Q176 102 243 140 Q317 105 379 139 Q430 118 480 151 V300 H0 Z','#8eae9b','opacity=".55"') + path('M0 192 Q80 148 174 175 Q258 143 349 163 Q419 144 480 170 V300 H0 Z','#83a38c','opacity=".65"');
  let scene = '';
  const natural = ['lake','valley','cave','forest','beach','countryside','park','flower_garden','bridge'];
  if(natural.includes(place.id)) {
    if(['lake','valley','cave','bridge'].includes(place.id)) scene += mountains;
    scene += path('M0 222 Q117 177 233 202 Q348 171 480 206 V300 H0 Z',ref('ground'));
    switch(place.id) {
      case 'lake':
        scene += water + path('M0 214 Q57 218 85 241 Q120 262 165 300 H0 Z','#77915f') + path('M480 216 Q425 231 410 262 L377 300 H480 Z','#597858');
        scene += trees(30,241,1.3,true)+trees(73,244,.8,true)+trees(453,249,1.2,true);
        scene += `<g transform="translate(274 239)">${path('M-30 0 Q0 22 32 0 Z','#7c5640','stroke="#574c3c" stroke-width="1.5"')}${line(0,-52,0,0,'#5f6759',2)}${path('M-2 -50 L-27 -5 H-2 Z','#f9ecd0')}${path('M2 -43 L21 -6 H2 Z','#e5cdaa')}</g>`;
        break;
      case 'valley':
        scene += path('M0 177 Q80 160 209 240 L280 300 H0 Z','#648664')+path('M480 168 Q385 176 263 247 L231 300 H480 Z','#87a171');
        scene += path('M241 192 Q222 219 255 234 Q301 253 212 300 H292 Q335 251 277 232 Q242 217 251 192 Z',ref('water'));
        for(let i=0;i<14;i++) scene+=trees(24+i*31,221+(i%4)*11,.26+(i%3)*.1,true);
        scene += flowers(12,276,14)+flowers(332,280,14);
        break;
      case 'forest':
        scene += path('M230 191 Q224 230 152 300 H283 Q272 241 246 191 Z','#b1ab82');
        for(let i=0;i<15;i++) scene+=trees(14+i*33,211+(i%3)*10,.58+(i%4)*.1,true);
        scene += trees(30,280,1.8,true)+trees(105,268,1.4)+trees(419,281,1.8,true)+trees(472,293,1.6);
        scene += ellipse(94,285,27,10,'#748272')+ellipse(367,277,22,9,'#8f9d81')+flowers(299,279,7);
        break;
      case 'beach':
        scene += rect(0,151,480,149,ref('water'))+path('M0 241 Q169 190 480 236 V300 H0 Z','#e2d0a6')+path('M0 231 Q189 185 480 226 L480 234 Q186 196 0 240 Z','#f9f0d9','opacity=".85"');
        scene += `<g transform="translate(135 252)">${ellipse(0,6,53,8,'#aa996d','opacity=".25"')}${line(0,0,0,-73,'#796445',3)}${path('M-51 -58 Q0 -106 51 -58 Z','#b86e59','stroke="#7c6e52" stroke-width="1"')}${path('M-18 -58 Q0 -106 18 -58 Z','#f2dfb5')}${path('M-32 4 L22 4 L35 -24 L-20 -24 Z','#f5e5c4','stroke="#7c6e52" stroke-width="2"')}${line(-28,4,-35,12,'#7c6e52',2)}${line(22,4,29,12,'#7c6e52',2)}</g>`;
        scene += path('M406 274 Q392 207 409 158','none','stroke="#887750" stroke-width="9"')+path('M409 160 Q368 120 339 148 Q377 142 407 166 Q434 119 469 136 Q438 138 409 166 Q457 151 480 175 Q440 159 409 170 Q385 149 363 178 Q389 164 409 172 Z','#537d60');
        scene += path('M280 263 Q285 257 290 263 L285 266 Z','#f6e7c4')+ellipse(310,277,4,2,'#b99e7b');
        break;
      case 'cave':
        scene += path('M65 244 Q41 189 87 131 L166 101 L232 111 L293 98 L361 145 L408 245 Z',ref('stone'),'stroke="#7d8a78" stroke-width="2"');
        scene += path('M155 246 Q138 175 182 151 Q249 118 297 170 L321 246 Z','#283e3b')+path('M182 245 Q164 184 201 166 Q251 143 286 180 L299 245 Z','#172b2d');
        scene += path('M88 134 L160 171 L167 104 M296 103 L276 160 L357 149 M74 193 L146 193 M327 200 L394 216','none','stroke="#6e7c70" stroke-width="3" opacity=".6"');
        scene += path('M155 246 Q217 224 321 246 L367 300 H105 Z','#a6a58a')+trees(31,246,.9,true)+trees(438,245,.85,true)+ellipse(102,261,24,11,'#879280')+ellipse(350,262,30,13,'#929c87')+flowers(13,278,9);
        break;
      case 'bridge':
        scene += water;
        scene += path('M-10 207 Q235 136 490 204 L490 244 H411 Q404 194 370 197 Q340 196 332 244 H283 Q273 184 236 185 Q196 185 184 244 H136 Q127 198 96 198 Q64 199 56 244 H-10 Z',ref('stone'),'stroke="#798779" stroke-width="2"');
        scene += path('M-10 193 Q235 125 490 191 L490 206 Q235 141 -10 208 Z','#d8d4ba','stroke="#8c9580" stroke-width="1.5"');
        for(let i=0;i<27;i++){const x=i*19;const y=193-44*Math.sin(i/26*Math.PI);scene+=line(x,y-1,x,y+13,'#8d9683',1);}
        scene += path('M0 256 Q60 240 83 300 H0 Z','#65845e')+trees(27,262,1.1)+trees(448,208,.55)+flowers(1,284,8);
        break;
      case 'countryside':
        scene += path('M0 229 Q113 175 480 219 V300 H0 Z','#8da970')+path('M0 266 Q208 203 480 240 V300 H0 Z','#6c935e');
        for(let i=0;i<7;i++) scene+=path(`M${-80+i*88} 300 Q${105+i*36} 222 ${330+i*20} 221`,'none','stroke="#b9c288" stroke-width="3" opacity=".65"');
        // Low thatched cottage, orchard and distant windmill, not a miniature shop.
        scene += path('M274 230 V180 L307 157 L350 180 V230 Z','#eee0ba')+path('M260 184 Q277 157 307 148 Q337 153 362 183 L351 191 Q306 169 270 192 Z','#a49763','stroke="#7a7951" stroke-width="2"');
        for(let i=0;i<12;i++)scene+=path(`M${269+i*7} 183 l5 -12`,'none','stroke="#d3be83" stroke-width="1"');
        scene+=rect(307,202,15,28,'#747a58')+windowPane(280,198,17,18)+windowPane(330,198,15,18)+rect(333,157,9,23,'#b8a68a');
        scene+=path('M106 213 L112 173 L129 173 L136 213 Z','#d5c8a5')+path('M108 174 L120 158 L133 174 Z','#697f70')+line(96,163,145,195,'#ddd8bf',3)+line(104,200,138,159,'#ddd8bf',3)+ellipse(120,179,3,3,'#796d53');
        scene+=trees(243,229,.7)+trees(366,230,.8)+trees(36,273,1.2);
        scene += path('M0 261 L195 241','none','stroke="#d0c29e" stroke-width="4"');
        for(let i=0;i<8;i++)scene+=line(i*27,265-i*2.7,i*27,247-i*2.7,'#c7b692',3);
        break;
      case 'flower_garden': {
        // Formal botanical garden: glass conservatory, parterres and rose pergola.
        scene+=path('M161 205 V148 L231 103 L301 148 V205 Z',ref('glass'),'stroke="#e1ddc5" stroke-width="3"')+path('M157 149 L231 98 L305 149','none','stroke="#f3e8cd" stroke-width="4"');
        for(let x=171;x<300;x+=20)scene+=line(x,150,x,204,'#e1ddc5',2);
        for(let y=162;y<204;y+=17)scene+=line(162,y,300,y,'#d5dac5',1.5);
        for(let x=177;x<294;x+=18)scene+=line(231,104,x,147,'#d9ddc7',1.2);
        scene+=path('M217 205 V175 Q231 155 245 175 V205 Z',ref('door'),'stroke="#efdfbf" stroke-width="3"');
        scene+=path('M217 205 L181 300 H287 L246 205 Z','#dbc9a7')+path('M0 241 H480 V256 H0 Z','#d6c4a1');
        for(const bed of [[24,224,140,20],[310,224,144,20],[8,281,152,28],[319,281,152,28]]) {
          const [x,y,w,h]=bed;
          scene+=ellipse(x+w/2,y,w/2,h/2,'#416e50','stroke="#9fa776" stroke-width="4"');
          for(let row=0;row<3;row++)scene+=flowers(x+12+row*3,y-h/3+row*7,Math.floor((w-24)/8));
        }
        scene+=path('M65 226 V156 H137 V226 M61 159 H141 M73 151 H132','none','stroke="#c3b996" stroke-width="5"');
        scene+=path('M66 218 Q51 175 79 154 Q111 134 136 163 L137 215','none','stroke="#63865d" stroke-width="8"')+flowers(70,155,9)+trees(427,201,.75);
        break;
      }
      case 'park': {
        // Informal lakeside park: sweeping path, bandstand and mature oak.
        scene+=path('M0 222 Q83 191 191 217 Q263 237 322 229 L348 264 Q242 261 162 243 Q67 224 0 264 Z',ref('water'));
        scene+=path('M480 210 Q320 201 291 243 Q271 275 114 300 H257 Q329 274 335 246 Q354 220 480 231 Z',ref('paving'));
        scene+=ellipse(369,205,65,13,'#73876b','opacity=".4"')+path('M314 198 L366 181 L419 198 L408 212 H324 Z','#c6c9ae');
        for(const x of [325,347,387,408])scene+=rect(x,150,4,48,'#ece2c7')+line(x-2,155,x+6,155,'#a99f84',2);
        scene+=path('M308 150 L366 110 L426 150 Z',ref('roof'),'stroke="#5c7164" stroke-width="2"')+path('M332 146 L366 121 L401 146 Z','#829c87')+railing(326,183,82,15)+ellipse(366,110,4,4,'#c6ae75');
        scene+=trees(64,266,1.85)+trees(222,196,.65)+trees(464,240,.95)+bench(231,269)+lamp(305,277);
        scene+=path('M101 246 Q111 238 123 246 Q110 253 101 246 Z','#f0e9d4')+path('M120 245 Q116 233 122 232 Q127 232 126 239','none','stroke="#eee5ce" stroke-width="3"')+flowers(357,287,13);
        break;
      }
    }
  } else {
    scene += path('M0 220 Q206 197 480 218 V300 H0 Z',ref('ground'));
    scene += paving;
    if(place.id==='hotel') scene+=path('M0 163 Q180 149 480 175 V238 Q280 216 0 236 Z',ref('water'))+mountains;
    else if(['bike_shop','cinema','book_shop'].includes(place.id)) {
      scene+=rect(0,156,69,86,'#b7b7a4')+rect(413,128,67,114,'#a6b6b1');
      scene+=masonry(0,156,69,86)+masonry(413,128,67,114);
      for(const x of [12,40,428,457])scene+=windowPane(x,174,16,28);
    } else scene+=trees(20,222,.75)+trees(451,225,.85);
    if(place.id==='city') {
      for(let i=0;i<7;i++) {
        const x=27+i*63,y=91+(i%3)*25,h=150-(i%3)*25;
        scene += rect(x+41,y-7,15,h,'#697d7b')+rect(x,y,42,h,ref('glass'),'stroke="#728c89" stroke-width="1"')+rect(x-2,y-5,46,5,'#d8d6bf');
        for(let yy=y+9;yy<y+h-8;yy+=14)for(let xx=x+6;xx<x+38;xx+=12)scene+=rect(xx,yy,7,8,(xx+yy)%3===0?'#eed8a2':'#c0d4ce','data-light-window="true" opacity=".65"');
        scene+=line(x+22,y,x+22,y+h,'#e1e4ce',1.5);
      }
      scene+=path('M0 261 H480 V283 H0 Z','#657874')+path('M22 271 H97 M146 271 H221 M270 271 H345 M394 271 H469','none','stroke="#e8dbc0" stroke-width="2"')+trees(31,262,.6)+trees(438,261,.6)+lamp(119,257)+lamp(357,257);
    } else if(place.id==='castle') {
      scene += path('M84 247 L110 213 L370 213 L403 247 Z','#879582')+rect(139,133,202,103,ref('stone'));
      for(let x=139;x<341;x+=20)scene+=rect(x,122,12,19,'#c8c6ad');
      scene += rect(207,105,68,129,ref('stone'))+path('M200 106 L241 69 L282 106 Z',ref('roof'));
      for(const x of [100,325]) {
        scene+=rect(x,111,55,130,ref('stone'))+ellipse(x+27.5,111,27.5,7,'#ded9bc')+path(`M${x-7} 110 L${x+27} 59 L${x+62} 110 Z`,ref('roof'))+windowPane(x+19,135,17,31,true)+windowPane(x+19,186,17,30,true);
        scene+=line(x+27,59,x+27,39,'#7a7860',1.5)+path(`M${x+28} 39 L${x+49} 44 L${x+28} 50 Z`,'#b66d55');
      }
      scene += path('M220 236 V194 Q241 167 262 194 V236 Z',ref('door'),'stroke="#9d9e84" stroke-width="5"')+windowPane(230,122,22,33,true);
      for(let y=151;y<232;y+=12)scene+=line(155,y,207,y,'#8b9783',.8,'opacity=".4"')+line(275,y,325,y,'#8b9783',.8,'opacity=".4"');
      scene+=path('M221 237 L194 300 H291 L261 237 Z',ref('paving'))+trees(46,249,.9,true)+trees(429,248,1,true);
    } else if(place.id==='bank') {
      // Neoclassical bank: rusticated plinth, six columns and sculpted pediment.
      scene+=ellipse(244,256,170,15,'#53635a','opacity=".2"')+rect(107,132,267,108,ref('stone'))+masonry(107,132,267,108,'#7e887b',15);
      scene+=path('M92 129 L241 65 L390 129 Z','#dfd6b9','stroke="#9a9c87" stroke-width="2"')+path('M121 121 L241 80 L361 121 Z','#a7ae9a')+ellipse(241,106,17,13,'#d4cfb2')+path('M230 106 l11 -12 l11 12 l-11 7 Z','#919d86');
      scene+=rect(97,129,287,11,'#eee1c3')+sign(180,141,120,'ROYAL BANK');
      for(const x of [124,165,206,266,307,348]) {
        scene+=rect(x,162,12,72,ref('stone'))+rect(x-5,155,22,7,'#e7ddc1')+rect(x-4,231,20,8,'#aeb39c');
        for(let dx=3;dx<12;dx+=3)scene+=line(x+dx,164,x+dx,229,'#8f9a89',.7);
      }
      scene+=path('M226 240 V190 Q241 171 256 190 V240 Z',ref('door'),'stroke="#c1b391" stroke-width="3"')+line(241,186,241,238,'#bda473',2);
      for(const x of [145,287])scene+=windowPane(x,178,15,43,true);
      for(let i=0;i<4;i++)scene+=rect(97-i*6,240+i*5,287+i*12,5,i%2?'#aab19b':'#d5d0b7');
      scene+=lamp(66,267)+lamp(415,267);
    } else if(place.id==='museum') {
      // Contemporary science museum: cantilevered copper wing and glass rotunda.
      scene+=ellipse(245,251,181,16,'#4b6460','opacity=".18"')+path('M81 148 L281 113 L294 221 L94 239 Z','#bd9473')+path('M79 146 L281 110 L306 123 L104 160 Z','#e0bc97')+path('M281 113 L306 123 L316 230 L294 221 Z','#8b725e');
      for(let i=0;i<12;i++)scene+=line(94+i*16,150-i*2.8,105+i*16,233-i*1.5,'#f1d1aa',1,'opacity=".45"');
      scene+=path('M134 166 L265 142 L269 169 L137 193 Z',ref('glass'),'stroke="#738f91" stroke-width="2"');
      for(let i=0;i<7;i++)scene+=line(143+i*18,164-i*3,146+i*18,190-i*3,'#cadbd5',1.5);
      scene+=path('M293 138 Q350 105 406 142 V235 Q351 258 293 232 Z',ref('glass'),'stroke="#769693" stroke-width="2"')+ellipse(350,139,57,14,'#c0d2c7');
      for(const x of [302,321,350,379,398])scene+=path(`M${x} 143 V234`,'none','stroke="#dbe1d1" stroke-width="2"');
      scene+=path('M295 174 Q350 195 404 176 M295 206 Q350 226 404 206','none','stroke="#dbe1d1" stroke-width="2"')+rect(336,208,28,36,ref('door'))+line(350,208,350,243,'#c4d4c8',1.5);
      scene+=sign(106,204,142,'SCIENCE MUSEUM')+path('M332 246 L304 281 H402 L364 245 Z','#d6d6c1');
      scene+=`<g transform="translate(73 256)">${ellipse(0,0,24,7,'#8b9987')}${path('M0 -8 V-54','none','stroke="#7c8e83" stroke-width="4"')}<g fill="none" stroke="#af9462" stroke-width="2"><ellipse cx="0" cy="-40" rx="25" ry="10" transform="rotate(-35 0 -40)"/><ellipse cx="0" cy="-40" rx="25" ry="10" transform="rotate(35 0 -40)"/><ellipse cx="0" cy="-40" rx="10" ry="24"/></g>${ellipse(0,-40,4,4,'#d6ba7c')}</g>`+flowers(401,277,9);
    } else if(place.id==='farm') {
      scene+=path('M102 238 V144 L185 89 L269 144 V238 Z','#a66750','stroke="#785e49" stroke-width="2"')+path('M90 145 L185 81 L280 145 L274 153 L185 94 L97 153 Z',ref('roof'));
      for(let x=113;x<263;x+=12)scene+=line(x,150,x,236,'#d99b73',1,'opacity=".5"');
      scene+=rect(150,173,71,65,'#e2d4b6','stroke="#f4e6c8" stroke-width="3"')+line(185,173,185,238,'#9d8a67',2)+path('M151 175 L220 237 M220 175 L151 237','none','stroke="#a7926e" stroke-width="3"')+windowPane(174,119,22,27,true);
      scene+=rect(290,116,48,123,ref('stone'))+path('M285 117 Q314 72 343 117 Z',ref('roof'))+ellipse(314,237,24,5,'#939c82');
      scene+=trees(413,244,1)+path('M0 277 L124 259 M352 258 L480 274','none','stroke="#cbbb96" stroke-width="4"');
      for(let i=0;i<5;i++)scene+=line(i*26,280-i*4,i*26,258-i*4,'#cbbb96',4)+line(364+i*27,263+i*3,364+i*27,240+i*3,'#cbbb96',4);
    } else if(place.id==='village') {
      // Three genuinely different homes around a village well and bell tower.
      scene+=path('M53 244 V161 L95 118 L137 161 V244 Z','#e7dcc2')+path('M45 165 L95 109 L145 165','none','stroke="#58665c" stroke-width="9"');
      scene+=path('M95 121 V243 M56 165 H134 M56 206 H134 M58 167 L92 204 M132 167 L99 204','none','stroke="#846e52" stroke-width="4"')+windowPane(66,177,18,22)+windowPane(108,177,18,22)+rect(83,219,25,25,ref('door'));
      scene+=rect(177,169,89,74,'#c8aa8d')+path('M165 173 L189 143 H255 L279 173 Z','#b97858')+rect(235,132,11,24,'#ab9680')+windowPane(187,187,22,26)+windowPane(233,187,22,26)+rect(212,214,16,29,'#6f7960');
      scene+=path('M307 243 V175 Q339 144 380 175 V243 Z','#c6ceae')+path('M297 178 Q339 124 391 178 Z','#877d5b')+windowPane(315,186,19,29,true)+windowPane(354,186,19,29,true)+rect(338,215,14,28,ref('door'));
      scene+=rect(271,122,23,104,'#d4cbb2')+path('M267 125 L282 92 L298 125 Z','#697d6e')+windowPane(278,140,9,19,true)+ellipse(283,173,7,7,'#f1e5c9')+path('M283 169 v5 h4','none','stroke="#596b61" stroke-width="1"');
      scene+=ellipse(183,270,24,9,'#9eaa91')+rect(162,257,43,12,ref('stone'))+ellipse(183,256,22,6,'#66796b')+path('M160 257 V226 H206 V257','none','stroke="#8d7956" stroke-width="3"')+path('M153 227 L183 207 L213 227 Z','#a16f50')+line(184,227,184,254,'#827858',1.5);
      scene+=trees(429,264,.95)+flowers(37,261,11)+flowers(306,261,10);
    } else if(place.id==='theatre') {
      // Belle Époque opera house, with a domed auditorium behind the ornate facade.
      scene+=path('M146 129 Q153 56 241 51 Q329 56 337 129 Z','#668e84','stroke="#536d69" stroke-width="2"');
      for(const x of [177,206,241,276,305])scene+=path(`M241 53 Q${x} 80 ${x} 128`,'none','stroke="#b4bb99" stroke-width="1.5"');
      scene+=rect(232,40,18,15,'#b8a679')+ellipse(241,39,4,6,'#d6b679');
      scene+=rect(98,145,284,98,'#cfae95')+rect(142,120,198,123,'#e7cdb0')+masonry(98,145,44,98)+masonry(340,145,42,98);
      scene+=path('M136 122 H346 L336 109 H151 Z','#d9be99')+rect(148,153,186,8,'#f3dfbd')+sign(171,124,141,'ROYAL THEATRE');
      for(const x of [157,205,253,301])scene+=rect(x,166,8,67,'#f1dbb6')+rect(x-3,161,14,6,'#b8996e')+rect(x-3,231,14,7,'#b8996e');
      for(const x of [174,222,270])scene+=windowPane(x,170,25,63,true,true)+path(`M${x+3} 185 Q${x+12} 196 ${x+5} 216 M${x+22} 185 Q${x+14} 196 ${x+20} 216`,'none','stroke="#9b5551" stroke-width="5"');
      for(const x of [109,349])scene+=windowPane(x,169,20,44,true)+ellipse(x+10,152,8,8,'#d6b778');
      scene+=railing(166,205,142,13)+path('M95 244 H386 L413 267 H68 Z','#bcbba3');
      for(let i=0;i<4;i++)scene+=line(90-i*7,247+i*5,391+i*7,247+i*5,'#eee0bf',2);
      scene+=path('M225 244 L202 285 H280 L257 244 Z','#9c5350')+lamp(59,277)+lamp(420,277);
    } else if(place.id==='bike_shop') {
      // Converted industrial workshop: sawtooth roof, brick pier and roller shutter.
      scene+=ellipse(241,249,161,13,'#485b52','opacity=".2"')+path('M96 241 V143 L174 96 V142 L252 96 V142 L332 96 L366 119 V241 Z','#ac7d60','stroke="#786c57" stroke-width="2"');
      scene+=masonry(98,146,265,95,'#e5b590',10)+path('M97 140 L174 97 V140 Z',ref('glass'))+path('M180 140 L252 97 V140 Z',ref('glass'))+path('M259 140 L332 97 V140 Z',ref('glass'));
      for(const x of [122,146,204,228,282,306])scene+=line(x,129,x,140,'#d2d9c7',1.5);
      scene+=path('M91 143 L175 91 M175 143 L253 91 M253 143 L334 91','none','stroke="#4d6460" stroke-width="5"')+rect(113,181,128,60,'#536c68','stroke="#d8c6a6" stroke-width="4"');
      for(let y=187;y<241;y+=6)scene+=line(117,y,237,y,'#8ba29a',1);
      scene+=rect(260,181,82,60,ref('glass'),'stroke="#dac4a1" stroke-width="4"')+line(301,183,301,239,'#c5c2a8',3)+sign(131,151,200,'CYCLE & CO. • WORKSHOP');
      scene+=bicycle(274,226,.8,'#e0b46a')+bicycle(106,260,1.1)+bicycle(206,265,.9,'#597c80')+rect(352,215,22,28,'#46685a')+flowers(351,214,4);
      scene+=path('M317 262 H377 M326 257 V267 M340 257 V267 M354 257 V267 M368 257 V267','none','stroke="#6a7c74" stroke-width="3"');
    } else if(place.id==='cinema') {
      // Art Deco picture palace: stepped tower, vertical neon and deep marquee.
      scene+=rect(104,125,270,118,'#c5c4b1')+rect(152,103,173,140,'#e0d8bd')+rect(194,80,91,163,'#d4c4a0')+rect(208,65,63,18,'#eee0b8')+rect(217,55,45,12,'#b8ac87');
      for(const x of [163,178,302,317])scene+=rect(x,113,4,66,'#a19a7a');
      scene+=rect(220,84,39,88,'#415e60','rx="17" stroke="#cda968" stroke-width="2"');
      for(const [i,letter] of [...'CINEMA'].entries())scene+=`<text x="240" y="100" dy="${i*12}" text-anchor="middle" fill="#f5d394" font-family="Arial,sans-serif" font-size="10" font-weight="bold">${letter}</text>`;
      scene+=rect(160,205,162,38,ref('door'));
      for(const x of [169,207,245,283])scene+=rect(x,210,29,31,ref('glass'),'stroke="#c3b58f" stroke-width="2"');
      scene+=path('M128 178 H347 L369 196 H107 Z','#947650')+rect(107,196,262,14,'#eee0b8','stroke="#a58a5d" stroke-width="2"')+sign(137,179,203,'THE PICTURE HOUSE');
      for(let x=115;x<366;x+=10)scene+=ellipse(x,204,1.8,1.8,'#ffe8a5');
      for(const x of [115,341])scene+=rect(x,218,22,23,'#476369','stroke="#d4b785" stroke-width="2"')+path(`M${x+3} 237 L${x+11} 222 L${x+19} 237 Z`,'#daa86e');
      scene+=path('M153 246 L133 279 H344 L323 246 Z','#b4ad95')+lamp(82,265)+lamp(398,265);
    } else if(place.id==='restaurant') {
      // Mediterranean villa: terracotta roof, arcaded loggia and vine-covered terrace.
      scene+=path('M106 239 V127 H301 V239 Z','#e7c89f')+path('M301 145 H362 V239 H301 Z','#d7b088')+path('M90 130 L122 91 H284 L315 130 Z','#b47455')+path('M294 147 L317 119 H357 L375 147 Z','#a9674d');
      for(let y=100;y<130;y+=6)scene+=line(122-(y-100)*.7,y,284+(y-100)*.7,y,'#e0a078',1);
      scene+=rect(266,79,13,28,'#c3a381')+windowPane(133,145,29,35,true)+windowPane(244,145,29,35,true);
      for(const x of [128,187,246])scene+=path(`M${x} 239 V208 Q${x+20} 180 ${x+40} 208 V239 Z`,ref('glass'),'stroke="#f5dcaf" stroke-width="5"');
      scene+=sign(164,155,69,'BISTRO')+path('M99 191 H370 M106 189 V253 M360 189 V253','none','stroke="#786e4e" stroke-width="5"');
      for(let x=111;x<362;x+=19)scene+=line(x,185,x+7,196,'#887956',3);
      scene+=path('M98 191 Q170 167 237 190 Q290 170 368 190','none','stroke="#5d7c51" stroke-width="9"')+flowers(113,185,10)+flowers(273,185,10);
      for(const x of [146,256,347]) {
        scene+=ellipse(x,252,24,6,'#e5d7b7')+line(x,254,x,272,'#6a725d',2);
        for(const dx of [-31,29])scene+=path(`M${x+dx} 271 V249 h13 v22 M${x+dx} 258 h13`,'none','stroke="#7b7054" stroke-width="2"');
      }
      scene+=rect(86,245,17,20,'#b88260')+trees(95,245,.45)+rect(376,246,18,22,'#b88260')+trees(385,246,.5);
    } else if(place.id==='hotel') {
      // Alpine grand hotel: mansard roof, projecting bays, balconies and porte-cochère.
      scene+=ellipse(241,258,181,15,'#536457','opacity=".2"')+rect(88,145,72,99,'#cabfa9')+rect(320,145,72,99,'#c0bca8')+rect(153,103,174,141,'#e8d9bd');
      scene+=path('M141 104 L165 64 H315 L339 104 Z','#687c76')+path('M76 147 L94 124 H153 V147 Z','#74867b')+path('M327 147 V124 H384 L404 147 Z','#647a72');
      for(const x of [174,226,278])scene+=path(`M${x} 92 V77 L${x+13} 67 L${x+26} 77 V92 Z`,'#e1cdaa')+windowPane(x+7,78,12,13);
      for(const y of [118,158])for(const x of [169,210,251,292])scene+=windowPane(x,y,22,29,false,true)+railing(x-4,y+25,30,11);
      for(const x of [103,130,338,366])for(const y of [158,198])scene+=windowPane(x,y,15,27,false,true);
      scene+=rect(150,151,180,5,'#baa98a')+rect(150,190,180,5,'#baa98a')+sign(184,197,115,'GRAND HOTEL');
      scene+=path('M218 244 V220 Q240 199 262 220 V244 Z',ref('door'),'stroke="#d2b788" stroke-width="4"')+line(240,216,240,244,'#c7af7e',2);
      scene+=path('M182 220 H299 L318 237 H164 Z','#4f746a','stroke="#b8ad89" stroke-width="2"')+rect(172,237,5,22,'#d9ccb0')+rect(305,237,5,22,'#d9ccb0');
      scene+=path('M211 258 L185 300 H295 L268 258 Z','#d9ceb1')+lamp(66,267)+lamp(417,267)+flowers(96,251,8)+flowers(333,251,8);
    } else if(place.id==='cafe') {
      // Small octagonal café pavilion: copper cupola, wraparound glazing and deck.
      scene+=path('M0 267 Q87 247 480 278 V300 H0 Z',ref('water'))+path('M101 254 L174 239 H332 L381 266 H104 Z','#b8a17b');
      for(let y=253;y<268;y+=5)scene+=line(109,y,366,y,'#8c805f',1);
      scene+=path('M144 236 V153 L184 134 H295 L336 154 V236 L297 251 H184 Z','#e2d5b5');
      scene+=path('M132 155 L177 107 H303 L347 156 L296 143 H184 Z','#71998b','stroke="#506f64" stroke-width="2"')+path('M205 110 Q211 74 241 70 Q270 74 278 110 Z','#628b7d')+ellipse(241,69,4,5,'#c8ac71');
      for(const [x,w] of [[151,25],[187,31],[226,31],[265,29],[303,25]])scene+=windowPane(x,166,w,67,false,true);
      scene+=path('M146 157 H332','none','stroke="#d6bc8a" stroke-width="5"')+sign(196,144,89,'BOTANIQUE');
      scene+=path('M180 185 H300 L310 198 H170 Z','#b97864');
      for(let x=181;x<300;x+=17)scene+=path(`M${x} 185 h8 l3 13 h-11 Z`,'#f2e2c0');
      for(const x of [134,343])scene+=ellipse(x,250,18,5,'#e5d8b7')+line(x,250,x,269,'#536c5b',2)+path(`M${x-24} 266 v-18 h10 v18 M${x+21} 266 v-18 h10 v18`,'none','stroke="#6d795e" stroke-width="2"');
      scene+=rect(183,237,17,17,'#be8e6c')+flowers(182,236,4)+rect(281,237,17,17,'#be8e6c')+flowers(280,236,4)+railing(108,271,267,12);
    } else if(place.id==='book_shop') {
      // Narrow Flemish bookshop: stepped gable, projecting bay and full book displays.
      scene+=path('M151 244 V128 H165 V113 H179 V97 H194 V81 H209 V66 H267 V81 H282 V97 H297 V113 H312 V128 H326 V244 Z','#9d7863','stroke="#6c6555" stroke-width="2"');
      scene+=masonry(153,130,171,113,'#d1ac8c',10)+path('M151 128 H166 V113 H180 V97 H195 V81 H210 V66 H266 V81 H281 V97 H296 V113 H311 V128 H326','none','stroke="#e3d3b4" stroke-width="4"');
      scene+=windowPane(223,89,28,36,true)+ellipse(237,76,3,3,'#c5ab77');
      scene+=path('M186 174 V139 L201 130 H274 L291 139 V174 L275 181 H201 Z','#48675f','stroke="#cfba92" stroke-width="2"');
      for(const x of [194,218,243,268])scene+=windowPane(x,141,17,29);
      scene+=sign(168,184,140,'BOOKS & STORIES')+rect(167,209,100,34,'#ead4a3','stroke="#405b52" stroke-width="4"')+rect(282,204,29,40,ref('door'))+windowPane(287,209,19,24);
      for(const y of [213,230]) {
        scene+=rect(172,y+10,90,2,'#79654b');
        for(let i=0;i<16;i++)scene+=rect(173+i*5.5,y-(i%3),4,10+(i%3),['#9a5d4d','#6f8980','#bfa063','#6d7085'][i%4]);
      }
      scene+=line(216,207,216,242,'#446253',3)+path('M162 203 H272','none','stroke="#ccba97" stroke-width="4"');
      scene+=rect(119,228,27,34,'#4b6256','stroke="#c7b790" stroke-width="2"')+path('M124 237 H141 M124 244 H138 M124 251 H141','none','stroke="#e0d9bb" stroke-width="1.5"')+line(118,267,124,224,'#786e52',2)+line(149,267,141,224,'#786e52',2)+bench(344,270)+lamp(92,266);
    }
  }
  const foreground = path('M0 299 Q42 283 88 299 M400 300 Q451 277 480 293 V300 Z','#3d654f','opacity=".75"') + `<g stroke="#65845a" stroke-width="1.2" opacity=".7">${Array.from({length:18},(_,i)=>path(`M${(i*29)%480} 299 l-3 -8 m3 8 l4 -12`,'none')).join('')}</g>`;
  return `<svg class="travel-illustration" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${place.name} — detailed landscape illustration"><title>${place.name}</title>${defs}<g filter="${ref('grain')}">${background}${scene}${foreground}</g><rect width="480" height="300" fill="#172b46" class="art-night-tint" pointer-events="none"/></svg>`;
}
