/* Interactions use the real 480 × 300 artwork, not a second floating scene. */
const PostcardWorkshop = (() => {
  const memoryKey = 'travel_postcard_discoveries_v2';
  let discoveries = {};
  try { discoveries = JSON.parse(localStorage.getItem(memoryKey) || '{}') || {}; } catch (_) {}
  const P = d => `path[d="${d}"]`;
  const R = (x,y,w,h) => `rect[x="${x}"][y="${y}"][width="${w}"][height="${h}"]`;
  const G = transform => `g[transform="${transform}"]`;
  const item = (id,label,selectors,action,description) => ({id,label,selectors,action,description});
  const plans = {
    bike_shop: [
      item('bike','Ride the red bicycle',[G('translate(106 260) scale(1.1)')],'ride','The bicycle rolls along the pavement. Drag it left or right!'),
      item('shutter','Open the workshop',[R(113,181,128,60), ...Array.from({length:9},(_,i)=>`line[x1="117"][y1="${187+i*6}"]`)],'shutter','The roller shutter rises into its housing.')
    ],
    city: [
      item('streetlights','Light the boulevard',[],'light','The streetlamps cast warm pools of light along the boulevard.'),
      item('windows','Wake up the skyline',['[data-light-window]'],'light','Warm lights appear behind the office windows.')
    ],
    flower_garden: [
      item('door','Open the conservatory',[P('M217 205 V175 Q231 155 245 175 V205 Z')],'door','The conservatory door opens onto a warm glasshouse.'),
      item('roses','Rustle the rose pergola',[P('M66 218 Q51 175 79 154 Q111 134 136 163 L137 215')],'rustle','The roses sway on their wooden pergola.')
    ],
    countryside: [
      item('windmill','Turn the windmill sails',['line[x1="96"][y1="163"]','line[x1="104"][y1="200"]'],'windmill','The sails turn around the windmill axle.'),
      item('orchard','Shake the orchard tree',[G('translate(243 229) scale(0.7)')],'tree','Leaves rustle on the orchard tree.')
    ],
    cinema: [
      item('marquee','Switch on the marquee',['ellipse[cy="204"][rx="1.8"]'],'marquee','The bulbs chase along the edge of the real marquee.'),
      item('doors','Open the cinema doors',[R(207,210,29,31),R(245,210,29,31)],'door','The central entrance opens for the next screening.')
    ],
    restaurant: [
      item('lantern','Light the terrace lantern',[],'lantern','The lantern hangs from the pergola above the table.'),
      item('vines','Rustle the terrace vines',[P('M98 191 Q170 167 237 190 Q290 170 368 190')],'rustle','The climbing vines sway along the pergola, not in mid-air.')
    ],
    bank: [
      item('door','Open the bank entrance',[P('M226 240 V190 Q241 171 256 190 V240 Z'),'line[x1="241"][y1="186"]'],'door','The bronze entrance opens between the stone columns.'),
      item('lamps','Light the entrance lamps',[],'light','Both lamps illuminate the bank steps.')
    ],
    theatre: [
      item('curtains','Draw the auditorium curtains',[P('M225 184 Q234 197 227 219 Z'),P('M244 184 Q236 197 242 219 Z')],'curtains','The velvet curtains part inside the central arched window.'),
      item('lamps','Light the theatre steps',[],'light','The lamps beside the staircase glow for opening night.')
    ],
    hotel: [
      item('rooms','Switch on the guest rooms',['[data-light-window]'],'light','Guest-room lights glow behind the balcony railings.'),
      item('door','Open the hotel entrance',[P('M218 244 V220 Q240 199 262 220 V244 Z'),'line[x1="240"][y1="216"]'],'door','The entrance opens beneath the covered porch.')
    ],
    park: [
      item('oak','Shake the old oak',[G('translate(64 266) scale(1.85)')],'tree','The oak rocks gently from its rooted trunk.'),
      item('lamp','Light the path lamp',[],'light','A warm pool of light marks the park path.')
    ],
    lake: [
      item('boat','Sail across the lake',[G('translate(274 239)')],'sail','The sailboat glides across open water and leaves a wake.'),
      item('water','Make ripples on the lake',[],'ripples','Ripples spread on the water beside the boat.')
    ],
    beach: [
      item('parasol','Tilt the beach parasol',[P('M-51 -58 Q0 -106 51 -58 Z'),P('M-18 -58 Q0 -106 18 -58 Z')],'parasol','The canopy tilts around the top of its pole.'),
      item('palm','Rustle the palm fronds',[P('M409 160 Q368 120 339 148 Q377 142 407 166 Q434 119 469 136 Q438 138 409 166 Q457 151 480 175 Q440 159 409 170 Q385 149 363 178 Q389 164 409 172 Z')],'rustle','The fronds move from their attachment to the palm trunk.')
    ],
    cafe: [
      item('chocolate','Warm the hot chocolate',[],'steam','Steam rises from a cup resting on the outdoor table.'),
      item('awning','Lift the striped awning',[P('M180 185 H300 L310 198 H170 Z'),...Array.from({length:7},(_,i)=>P(`M${181+i*17} 185 h8 l3 13 h-11 Z`))],'awning','The striped canopy folds back against the café wall.')
    ],
    forest: [
      item('owl','Wake the woodland owl',[],'owl','The owl opens its eyes on a branch of the broadleaf tree.'),
      item('tree','Shake the tall pine',[G('translate(419 281) scale(1.8)')],'tree','The pine sways gently above the forest floor.')
    ],
    valley: [
      item('stream','Follow the winding stream',[],'ripples','A trail of ripples follows the stream through the valley.'),
      item('flowers','Sway the meadow flowers',['path[d^="M332 290"]','ellipse[cx="332"][cy="274"]'],'rustle','The meadow flowers sway beside the riverbank.')
    ],
    book_shop: [
      item('book','Turn the reading-book page',[],'book','The illustrated book rests on the reading bench.'),
      item('door','Open the bookshop door',[R(282,204,29,40)],'door','The shop door opens beside the book display.')
    ],
    cave: [
      item('torch','Light the cave torch',[],'torch','A torch fixed beside the cave mouth reveals its warm glow.'),
      item('bats','Wake the roosting bats',[],'bats','The bats flutter inside the cave entrance, then settle back.')
    ],
    castle: [
      item('gate','Open the castle gate',[P('M220 236 V194 Q241 167 262 194 V236 Z')],'gate','The oak gate opens inside the stone archway.'),
      item('flags','Flutter the tower flags',[P('M128 39 L149 44 L128 50 Z'),P('M353 39 L374 44 L353 50 Z')],'flag','The banners flutter from their flagpoles.')
    ],
    bridge: [
      item('boat','Send a boat under the arch',[],'bridgeboat','The little boat crosses the river under the central arch.'),
      item('river','Make river ripples',[],'ripples','The current ripples beneath the stone bridge.')
    ],
    museum: [
      item('orbits','Turn the atom sculpture',['g[fill="none"][stroke="#af9462"]'],'spin','The orbital rings turn around the sculpture’s nucleus, on its pedestal.'),
      item('door','Open the glass entrance',[R(336,208,28,36),'line[x1="350"][y1="208"]'],'door','The glass entrance opens at the foot of the rotunda.')
    ],
    farm: [
      item('barn','Open the barn doors',[R(150,173,71,65),'line[x1="185"][y1="173"]',P('M151 175 L220 237 M220 175 L151 237')],'gate','The timber barn doors open beneath their lintel.'),
      item('weathercock','Turn the barn weather vane',[],'weathercock','The weather vane turns on a fixed post at the barn roof ridge.')
    ],
    village: [
      item('chimney','Light the cottage fireplace',[],'smoke','Smoke rises from the existing terracotta cottage chimney.'),
      item('well','Lower the well bucket',[],'bucket','The bucket descends on a rope inside the village well.')
    ]
  };
  const additions = {
    restaurant: '<g data-object="lantern"><path d="M207 190v13" stroke="#5d5540" stroke-width="2"/><path d="M200 204h14l-2 17h-10z" fill="#e5bb72" stroke="#665a42" stroke-width="1.5"/><path d="M199 204q8-9 16 0m-12 1v14m8-14v14" fill="none" stroke="#665a42"/><ellipse class="glow" cx="207" cy="214" rx="24" ry="30" fill="#ffdd88" opacity="0"/></g>',
    cafe: '<g data-object="chocolate"><ellipse cx="134" cy="248" rx="10" ry="2" fill="#a99576"/><path d="M127 237h13l-2 10h-9z" fill="#fff0d2" stroke="#806d52"/><path d="M140 239q8-2 6 4q-1 3-7 1" fill="none" stroke="#806d52" stroke-width="2"/><ellipse cx="133.5" cy="237" rx="6.5" ry="2" fill="#674737"/><g class="steam" opacity="0" stroke="#fff4de" stroke-width="2" fill="none"><path d="M131 231q-5-6 0-12t0-12M137 231q5-6 0-12"/></g></g>',
    forest: '<g data-object="owl"><path d="M99 208h27" stroke="#68583f" stroke-width="3"/><path d="M108 206q-8-10-5-21l4 3q8-5 15 0l4-3q4 14-7 21z" fill="#977451" stroke="#594d3b"/><path d="M106 192q4-6 8 0q4-6 8 0v9h-16z" fill="#d8c098"/><g class="owl-eyes"><circle cx="110" cy="194" r="3" fill="#fff0bb"/><circle cx="119" cy="194" r="3" fill="#fff0bb"/><circle cx="110" cy="194" r="1.3" fill="#293d38"/><circle cx="119" cy="194" r="1.3" fill="#293d38"/></g><path d="M112 198h5l-2.5 4z" fill="#c99845"/><path d="M109 206v3m10-3v3" stroke="#5c4936" stroke-width="2"/></g>',
    book_shop: '<g data-object="book"><path d="M352 251q11-4 21 0q11-4 21 0v13q-11-4-21 0q-11-4-21 0z" fill="#496d73" stroke="#3d554e"/><path d="M354 250q10-3 19 1q10-4 19-1v11q-10-3-19 1q-10-4-19-1z" fill="#f4e6c7"/><g class="page"><path d="M373 251q10-4 19-1v11q-10-3-19 1z" fill="#fff3d5"/><path d="M377 253h11m-11 3h9m-9 3h10" stroke="#ac9670" stroke-width=".7"/></g><path d="M358 253h10m-10 3h8m-8 3h10M373 251v11" stroke="#ac9670" stroke-width=".7"/></g>',
    cave: '<g data-object="torch"><path d="M171 207l6 26" stroke="#624e38" stroke-width="4"/><path d="M166 211l12-3m-10 7l12-3" stroke="#8b8065" stroke-width="2"/><path class="flame" d="M167 206q-8-9 1-20q0 7 5 9q3-8 4-9q8 16-2 20z" fill="#ffbd5f" stroke="#ac693f" opacity=".18"/><ellipse class="glow" cx="175" cy="207" rx="38" ry="43" fill="#ffc36a" opacity="0"/></g><g data-object="bats" fill="#59605d" stroke="#172b2d" stroke-width="1"><path d="M204 174q-9-10-16-4l5 8l6-1l5 4l5-4l6 1l5-8q-7-6-16 4z"/><path d="M255 173q-8-9-14-3l4 7l6-1l4 4l4-4l6 1l4-7q-6-6-14 3z"/></g>',
    bridge: '<g data-object="boat"><ellipse class="wake" cx="238" cy="259" rx="30" ry="3" fill="none" stroke="#d9ece2" opacity=".6"/><path d="M215 252h46l-7 9h-32z" fill="#94604b" stroke="#574d3c" stroke-width="1.5"/><path d="M220 252h36m-18 0v-30m-2 2l-14 22h14z" stroke="#806d50" fill="#f3e1bb"/><path d="M240 227l12 18h-12z" fill="#d5b88c"/></g>',
    farm: '<g data-object="weathercock"><path d="M185 83v-25m-15 7h30" stroke="#4c6259" stroke-width="2"/><g class="vane"><path d="M177 63q-8-2-7-9l5 3q2-8 9-4l5 6l5-1l-2 6h-9l-3 3z" fill="#b99b5e" stroke="#5e6148"/><path d="M169 65l-6-3v6zM198 62v6" stroke="#5e6148" fill="#b99b5e"/></g></g>',
    village: '<g data-object="chimney"><rect x="235" y="132" width="11" height="8" fill="#a58b73"/><g class="smoke" fill="#eee8d5" opacity="0"><ellipse cx="240" cy="127" rx="6" ry="5"/><ellipse cx="243" cy="117" rx="8" ry="6"/><ellipse cx="238" cy="104" rx="11" ry="8"/></g></g><g data-object="well"><path d="M183 232v12" stroke="#665b42"/><g class="bucket"><path d="M177 244q6-9 12 0" fill="none" stroke="#77674c"/><path d="M176 244h14l-2 11h-10z" fill="#af9270" stroke="#665b42"/><path d="M180 246v7m6-7v7" stroke="#d5bb8a"/></g></g>'
  };
  // Each destination has a two-step miniature story with artwork anchored to its landscape.
  const object = (id,label,x,y,base,result,motion,description,requires=null) => ({id,label,x,y,base,result,motion,description,requires});
  const shadow = (x,y,r=14) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="3" fill="#324e40" opacity=".18"/>`;
  const leaf = '<path d="M0 0q-15-17-3-25q15 9 3 25m0 0q16-20 23-10q-5 14-23 10" fill="#72955c" stroke="#496d49"/>';
  const bird = '<path d="M-10 0q-1-10 8-10q10 0 12 10l-5 5h-12z" fill="#cf9c5d" stroke="#645444"/><path d="M-5-2q7-7 11 2" fill="#916d4c"/><circle cx="5" cy="-6" r="1.2" fill="#263e39"/><path d="M10-5l6 2-6 2M-4 5v4m6-4v4" stroke="#645444" fill="#e3bf70"/>';
  const flower = '<path d="M0 0v-22m0 12l-9-6m9 1l8-6" stroke="#54784c" stroke-width="2"/><g transform="translate(0 -24)" fill="#d69ba7" stroke="#af7486"><ellipse rx="5" ry="11"/><ellipse rx="11" ry="5"/><circle r="3" fill="#f7d888"/></g>';
  const adventures = {
    bike_shop: {mission:'Repair, ride, and ring: discover the workshop’s tiny visitor.', objects:[
      object('pump','Pump up the spare tyre',84,259,shadow(0,4)+'<ellipse cx="0" cy="-16" rx="12" ry="15" fill="#425951" stroke="#d5c5a1" stroke-width="3"/><ellipse cx="0" cy="-16" rx="7" ry="10" fill="#a9b5a0"/><path d="M18 0v-28m-7 0h14m-13 28h15M18-13q15-8 7-20q-7-4-16 7" fill="none" stroke="#77654a" stroke-width="3"/>','<ellipse cx="0" cy="-16" rx="12" ry="15" fill="none" stroke="#f4ce79" stroke-width="3"/><path d="M-5-17l4 4 7-9" fill="none" stroke="#edf0c9" stroke-width="2"/>','pump','The tyre is firm again. The pump handle slides and the pressure gauge rises.'),
      object('bell','Ring the handlebar bell',154,226,'<path d="M-9 1h18M-7 0q0-12 7-12t7 12" fill="#c5a264" stroke="#605c45" stroke-width="1.5"/><path d="M0 2v5" stroke="#54685d" stroke-width="2"/>','<g class="pc-moving" transform="translate(160 29)">'+bird+'</g><path d="M-14-8q-8-5-9-13m37 13q8-5 9-13" fill="none" stroke="#e6c47d" stroke-width="2"/>','ring','Ding! A robin lands on the bicycle rack beside the workshop.','pump') ]},
    city: {mission:'Bring the boulevard to life and find its rooftop garden.', objects:[
      object('tram','Send the tram down the boulevard',174,276,shadow(0,3,32)+'<path d="M-34-24h63q6 0 6 6v17h-69z" fill="#a85f4e" stroke="#4c5e53" stroke-width="2"/><path d="M-28-20h52v11h-52z" fill="#c5d8cf"/><path d="M-12-20v11m17-11v11m17-11v11M-30-5h57M0-24v-8l9-4 9 4" stroke="#d9c7a2" fill="none"/><circle cx="-21" r="4" fill="#344d49"/><circle cx="22" r="4" fill="#344d49"/>','<path d="M-80 3h150" stroke="#d9c7a2" stroke-dasharray="7 8"/>','tram','The streetcar rolls along its lane. Tap again for the return journey.'),
      object('roofgarden','Unfold the rooftop garden',302,110,'<rect x="-17" y="-4" width="34" height="5" fill="#b69369"/><path d="M-12-4v-10m10 10v-14m10 14v-8" stroke="#678363" stroke-width="2"/>','<g class="pc-moving"><path d="M-15-4v-18m15 18v-27m13 27v-20" stroke="#628257" stroke-width="2"/><g transform="translate(-15 -16) scale(.55)">'+leaf+'</g><g transform="translate(0 -25) scale(.7)">'+leaf+'</g><g transform="translate(13 -19) scale(.55)">'+leaf+'</g><path d="M-20-4h40v7h-40z" fill="#c18562"/></g>','grow','Above the traffic, a secret roof garden unfolds into green leaves.','tram') ]},
    flower_garden: {mission:'Water the parterre, then invite a pollinator into the blooms.', objects:[
      object('watering','Water the flower bed',150,250,shadow(0,4)+'<path d="M-10-17h20v18h-20zM10-11l17-8 3 4-20 11" fill="#789b8b" stroke="#44695a" stroke-width="1.5"/><path d="M-10-14q-16-9-16 3q0 8 16 6M-5-17v-6h10v6" fill="none" stroke="#44695a" stroke-width="2"/>','<g class="pc-moving" stroke="#acd5da" stroke-width="2"><path d="M25-10l8 8m-3-13l12 12m-7-17l17 17"/></g><g transform="translate(-56 26)">'+flower+'</g><g transform="translate(-35 22)">'+flower+'</g>','water','Cool drops reach the soil. Two tall blossoms rise out of the parterre.'),
      object('butterfly','Invite the butterfly',93,220,'<path d="M-3-4q-13-16-17-4q-2 8 12 10q-11 13 1 15l7-13q7 16 14 10q6-8-7-12q17-10 8-16q-7-3-18 10z" fill="#cfa16c" stroke="#806047"/><path d="M-2-7v20m0-20l-4-6m4 6l4-6" stroke="#5b5945"/>','<g class="pc-moving" transform="translate(32 -38) scale(.8)"><path d="M-8 0q-11-21 1-21l7 16q8-21 16-13q6 8-12 19q13 13 4 15l-8-12q-13 14-15 4z" fill="#bd9fc4" stroke="#776681"/><path d="M0-8v15" stroke="#59654d"/></g>','flutter','A second butterfly emerges from the flowers and circles the watered bed.','watering') ]},
    countryside: {mission:'Harvest the orchard and coax its shy resident out of the grass.', objects:[
      object('apples','Pick the orchard apples',243,203,'<g fill="#bd654d" stroke="#77513e"><circle cx="-13" cy="-12" r="4"/><circle cx="7" cy="-22" r="4"/><circle cx="13" cy="-5" r="4"/></g>','<g class="pc-moving"><path d="M-17 22h34l-4 12h-26z" fill="#b79561" stroke="#725b40"/><path d="M-17 24l34 8m-34 0l34-8" stroke="#d8bd86"/><g fill="#bf684d"><circle cx="-7" cy="22" r="4"/><circle cx="2" cy="20" r="4"/><circle cx="10" cy="23" r="4"/></g></g>','harvest','Ripe apples tumble into the woven basket beneath the rooted orchard tree.'),
      object('hedgehog','Peek inside the hedgerow',173,273,shadow(0,3)+'<path d="M-18 2q0-15 16-15q12 0 16 15" fill="#5c7a52"/><path d="M-12 2l-5-9m13 9l-2-15m12 15l6-9" stroke="#8ca26b" stroke-width="2"/>','<g class="pc-moving"><path d="M-13 0l-3-6 7 1-2-8 8 5 4-9 4 10 7-4-1 10 9 4-5 4h-24z" fill="#8e7656" stroke="#66583f"/><path d="M8-2l12 5-11 3" fill="#d6bb91"/><circle cx="13" cy="1" r="1.3" fill="#354b40"/></g>','peek','A hedgehog noses out of the hedgerow to inspect your harvest.','apples') ]},
    cinema: {mission:'Feed the projector and discover the miniature picture show.', objects:[
      object('reel','Thread the film reel',126,229,'<circle cy="-5" r="9" fill="#b1b6a6" stroke="#54665a" stroke-width="2"/><g fill="#53675d"><circle cy="-10" r="2"/><circle cx="5" cy="-4" r="2"/><circle cx="-5" cy="-4" r="2"/></g><path d="M0 4v7" stroke="#9a865b"/>','<path class="pc-moving" d="M10-5h20v18h-24" fill="none" stroke="#675e4a" stroke-width="4" stroke-dasharray="3 2"/>','reel','The reel spins in the ticket-booth display. A strip of film feeds into the projector.'),
      object('screen','Start the tiny picture show',352,228,'<path d="M-9-8h18v16h-18z" fill="#445f59" stroke="#d1b58a"/><path d="M-3-5l8 5-8 5z" fill="#e8c18b"/>','<g class="pc-moving"><rect x="-153" y="-64" width="80" height="34" rx="2" fill="#f1e3bd" stroke="#887650" stroke-width="2"/><path d="M-147-33l18-23 17 23 16-17 17 17" fill="#819a7d"/><circle cx="-89" cy="-53" r="5" fill="#d7aa66"/><path d="M-123-34q13-17 25 0" fill="none" stroke="#f8f0d3"/></g>','show','A mountain adventure plays in the marquee display: your own pocket cinema.','reel') ]},
    restaurant: {mission:'Prepare the terrace table and meet a very polite dinner guest.', objects:[
      object('cloche','Lift the serving dome',256,248,'<ellipse cy="2" rx="16" ry="3" fill="#c7c8b4"/><path d="M-14 0q0-17 14-17t14 17z" fill="#c5c6b0" stroke="#778473"/><circle cy="-19" r="2" fill="#ad965e"/>','<ellipse cy="1" rx="12" ry="3" fill="#f5e5c1"/><path d="M-8-2q6-8 16 0" fill="#c88051"/><g transform="translate(0 -2) scale(.22)">'+leaf+'</g>','lift','The silver dome lifts to reveal a freshly prepared supper on the terrace table.'),
      object('cat','Invite the terrace cat',293,271,shadow(0,4)+'<path d="M-8 2v-13l5 5q4-3 8 0l5-5v13" fill="#887c68" stroke="#5a5e49"/><path d="M-4-2h2m5 0h2" stroke="#e1cb9a" stroke-width="2"/>','<g class="pc-moving"><path d="M-9 2q-5-17 4-19l4 5 5-5q8 3 5 19zM9 2q17-11 9-19" fill="#b9a184" stroke="#675f4c" stroke-width="2"/><path d="M-4-8h2m5 0h2" stroke="#394d43" stroke-width="2"/><path d="M-6 3h12" stroke="#d6c7a4"/></g>','cat','The terrace cat stretches, curls its tail, and takes a seat beside supper.','cloche') ]},
    bank: {mission:'Turn the combination wheel and uncover the bank’s commemorative coin.', objects:[
      object('dial','Turn the vault dial',241,213,'<circle r="10" fill="#b7a373" stroke="#655e46" stroke-width="2"/><circle r="6" fill="none" stroke="#e5d3a5"/><path d="M0-8v5M-8 0h3m13 0h-3M0 8v-3" stroke="#5b624c"/>','<path d="M-4 0l3 3 6-7" fill="none" stroke="#fbefc3" stroke-width="2"/>','dial','The brass combination wheel turns. The small display safe clicks open.'),
      object('coin','Reveal the commemorative coin',90,259,shadow(0,3)+'<path d="M-13-13h26v15h-26z" fill="#6d7964" stroke="#b6a16e"/><path d="M-13-9h26M0-13v15" stroke="#b6a16e"/>','<g class="pc-moving"><circle cy="-12" r="11" fill="#dbb367" stroke="#8e7145" stroke-width="2"/><circle cy="-12" r="8" fill="none" stroke="#f2d9a0"/><path d="M0-18l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#f3db9e"/></g>','coin','A star-minted souvenir coin rises from the locked display box.','dial') ]},
    theatre: {mission:'Choose a mask and bring a miniature performer to the balcony stage.', objects:[
      object('mask','Turn the comedy mask',119,152,'<path d="M-8-8h16v10q-8 12-16 0z" fill="#d7bb82" stroke="#9d7c54"/><path d="M-5-3h3m4 0h3M-4 3q4 5 8 0" fill="none" stroke="#715a46"/>','<path d="M-6-4q3-4 5 0m2 0q3-4 5 0M-4 3q4 6 8 0" fill="none" stroke="#754e44" stroke-width="2"/>','mask','The comedy mask changes expression. The balcony puppet is ready for its entrance.'),
      object('puppet','Perform the balcony bow',235,210,'<path d="M-5 4h10v-8h-10z" fill="#995e50"/><circle cy="-8" r="4" fill="#d5b98e"/>','<g class="pc-moving"><path d="M-6-1l-8 6m20-6l8 6M-4 3l-4 8m12-8l4 8" stroke="#ac7e59" stroke-width="2"/><path d="M-6-4h12v9h-12z" fill="#789488"/><circle cy="-9" r="5" fill="#dec49a"/><path d="M-6-12l6-9 6 9z" fill="#a06461"/></g>','bow','The little actor steps into the balcony window and bows to an imaginary audience.','mask') ]},
    hotel: {mission:'Pack for an alpine outing and discover the hotel’s mountain guide.', objects:[
      object('case','Unpack the traveller’s case',183,264,shadow(0,3)+'<rect x="-14" y="-18" width="28" height="20" rx="3" fill="#a57956" stroke="#665b43"/><path d="M-6-18v-5h12v5m-16 0v20m20-20v20" stroke="#dbc194" fill="none"/>','<path d="M-12-16h24v12h-24z" fill="#efe1bb"/><path d="M-10-6l8-8 7 8 5-5" stroke="#7d9676" fill="none"/><path d="M-3-3l3 2 4-2" stroke="#b1714f"/>','unpack','The suitcase opens to reveal a folded alpine map, ready for a mountain walk.'),
      object('guide','Call the mountain guide',305,258,'<path d="M-7 0q0-10 7-10t7 10zM-10 0h20" fill="#baa369" stroke="#665e43"/><circle cy="-12" r="2" fill="#d7bd85"/>','<g class="pc-moving" transform="translate(24 5)"><path d="M-6-4h12v15h-12z" fill="#698879"/><circle cy="-10" r="5" fill="#dec49a"/><path d="M-8-13h16l-4-6h-7z" fill="#897356"/><path d="M-3 11l-3 10m9-10l3 10M7 0l9 4v17" stroke="#5c6450" stroke-width="2"/></g>','guide','A miniature mountain guide arrives beneath the covered porch with a walking staff.','case') ]},
    park: {mission:'Offer an acorn, then let the bandstand play its secret concert.', objects:[
      object('squirrel','Offer the squirrel an acorn',141,276,shadow(0,3)+'<path d="M-4 0q-5-10 0-10t5 10z" fill="#bb9261"/><path d="M-7-7q7-8 14 0z" fill="#736745"/>','<g class="pc-moving"><path d="M-9 0q-16-25-5-30q16-5 10 15q12-5 16 7l-3 9z" fill="#ad7e57" stroke="#775b43"/><circle cx="7" cy="-10" r="4" fill="#ba8d60"/><circle cx="9" cy="-11" r="1" fill="#304c3e"/><path d="M4-6l-5 3" stroke="#604d39"/></g>','feed','A squirrel scampers down from the oak and gathers the acorn beside the path.'),
      object('music','Start the bandstand concert',366,185,'<path d="M-6 0v-18h12v18m-12-14h12" stroke="#9c8054" fill="none" stroke-width="2"/><ellipse cx="-9" cy="1" rx="4" ry="2" fill="#9c8054"/><ellipse cx="3" cy="1" rx="4" ry="2" fill="#9c8054"/>','<g class="pc-moving" fill="#dfbd73"><path d="M-24-12v-16h8v12q-8 7-8 0m44-3v-18h8v14q-8 7-8 0M-4-26v-15h8v11q-8 7-8 0"/></g>','music','Golden notes drift from the bandstand. The squirrel has become your first audience member.','squirrel') ]},
    lake: {mission:'Cast a gentle line and watch the lake’s secret silver visitor.', objects:[
      object('rod','Cast from the lakeshore',113,267,shadow(0,3)+'<path d="M0 0l19-49q30 0 38 20" stroke="#957651" stroke-width="2" fill="none"/><path d="M57-29v30" stroke="#e6dbc0" fill="none"/><circle cx="57" cy="2" r="3" fill="#c77756"/>','<g class="pc-moving"><ellipse cx="57" cy="3" rx="18" ry="4" fill="none" stroke="#e5efcf"/><ellipse cx="57" cy="3" rx="26" ry="6" fill="none" stroke="#e5efcf" opacity=".6"/></g>','cast','The float settles beyond the shore. Concentric ripples spread across the open water.'),
      object('fish','Watch the silver fish leap',214,277,'<path d="M-18 0q18-6 36 0" fill="none" stroke="#d6e7ce" stroke-width="2"/>','<g class="pc-moving"><path d="M-13-4q13-15 26 0q-13 11-26 0l-7-6v12z" fill="#b7d1bb" stroke="#618885"/><circle cx="7" cy="-6" r="1.5" fill="#3b625b"/><path d="M-4-10l4-6 4 6" fill="#86aaa0"/></g>','jump','A silver fish leaps clear of the lake, then dives back without taking the hook.','rod') ]},
    beach: {mission:'Excavate a sandcastle and find the resident of a spiral shell.', objects:[
      object('sandcastle','Build the buried sandcastle',240,269,shadow(0,5,26)+'<path d="M-22 3q20-17 44 0z" fill="#cfb98b"/><path d="M-29-6l4-12 8 3-4 12zM-25-18l5-12" fill="#a77c56" stroke="#796c49"/>','<g class="pc-moving"><path d="M-20 3v-17h10v-10h20v10h10v17z" fill="#eddbab" stroke="#b89f70"/><path d="M-20-14v-5h5v5m5-10v-5h5v5m10 0v-5h5v5m10 10v-5h-5v5M-4 3v-9q4-5 8 0v9" fill="#bda475"/><path d="M0-28v-13l12 4-12 5" stroke="#877151" fill="#b87355"/></g>','build','Turrets, a tiny flag and a carved gateway rise from the sand. Tap to rebuild.'),
      object('shell','Meet the spiral-shell resident',310,277,'<path d="M-10 0q-2-14 9-15q15 0 12 13q-2 10-13 5q-6-4-1-8q5-3 7 2" fill="#e3c49b" stroke="#a88a68" stroke-width="1.5"/>','<g class="pc-moving"><path d="M-4 2l-10 5m10-4l-8 8M5 3l10 6m-9-7l10 1" stroke="#b07a57" stroke-width="2"/><path d="M-6 2q5-8 12 0v4h-12z" fill="#ca9670"/><path d="M-3 1v-5m6 5v-5" stroke="#a16e50"/><circle cx="-3" cy="-4" r="1.5" fill="#354f44"/><circle cx="3" cy="-4" r="1.5" fill="#354f44"/></g>','crab','A tiny hermit crab peeks out and explores the sand beside your new castle.','sandcastle') ]},
    cafe: {mission:'Stir a special drink and reveal a little pastry surprise.', objects:[
      object('spoon','Stir the chocolate',343,248,'<ellipse cy="1" rx="10" ry="2" fill="#b8a280"/><path d="M-8-10h16l-2 10h-12z" fill="#ecdfbd" stroke="#826e51"/><ellipse cy="-10" rx="8" ry="2" fill="#694a36"/><path d="M2-9l4-12" stroke="#baa778" stroke-width="2"/>','<g class="pc-moving"><path d="M-5-10q4-4 10 0q-6 3-8 0" fill="none" stroke="#ead4a4" stroke-width="1.5"/><path d="M-3-16q-4-5 0-10m7 10q4-5 0-10" fill="none" stroke="#fff0ce"/></g>','stir','Cream curls into a heart on the chocolate. A sweet scent drifts over the deck.'),
      object('pastry','Open the pastry tin',158,251,'<rect x="-10" y="-8" width="20" height="9" rx="2" fill="#74978a" stroke="#4e6d5b"/><path d="M-12-8h24" stroke="#c8b889" stroke-width="2"/>','<g class="pc-moving"><path d="M-9-3q-3-9 5-11q4-6 8 0q8 2 5 11q-5-7-9-4q-4-3-9 4z" fill="#d6a366" stroke="#a77949"/><path d="M-4-12l-1 5m9-5l1 5" stroke="#efd0a0"/></g>','pastry','The bakery tin opens to reveal a warm croissant for your heart-topped chocolate.','spoon') ]},
    forest: {mission:'Wake a mushroom circle and discover the forest’s quiet night lights.', objects:[
      object('mushrooms','Tap the mushroom circle',317,281,shadow(0,4,18)+'<path d="M-8 0v-8m17 8v-11" stroke="#e4d6ac" stroke-width="3"/><path d="M-17-8q8-16 17 0zM1-11q8-15 16 0z" fill="#b3735c" stroke="#795b48"/><g fill="#eedfc0"><circle cx="-10" cy="-12" r="1.5"/><circle cx="9" cy="-15" r="1.5"/></g>','<g class="pc-moving" fill="#d9eab0"><circle cx="-12" cy="-16" r="2"/><circle cx="12" cy="-23" r="2"/><circle cy="-33" r="2"/></g>','spores','The mossy mushroom circle releases a cloud of luminous spores.'),
      object('fireflies','Find the firefly lantern',249,236,'<path d="M-8 0q8-10 16 0m-12 0l-4-8m12 8l4-8" fill="none" stroke="#719569" stroke-width="2"/>','<g class="pc-moving" fill="#e9eaa1" stroke="#b8ce82"><circle cx="-12" cy="-22" r="2.5"/><circle cx="8" cy="-38" r="2.5"/><circle cx="25" cy="-16" r="2.5"/><circle cx="-32" cy="-43" r="2.5"/><circle cx="3" cy="-61" r="2.5"/></g>','fireflies','Fireflies emerge from the ferns and trace a secret constellation above the forest path.','mushrooms') ]},
    valley: {mission:'Move a rain cloud and reveal the valley’s hidden rainbow.', objects:[
      object('cloud','Release the mountain rain',254,83,'<path d="M-30 0q-8-12 7-16q4-19 20-9q13-14 23 2q20-1 16 18z" fill="#f0eddf" stroke="#b4c5b8"/>','<g class="pc-moving" stroke="#b3d5dc" stroke-width="2"><path d="M-18 8l-5 15m18-15l-5 15m18-15l-5 15m18-15l-5 15"/></g>','rain','A small rain cloud drifts over the stream and showers the mountain meadow.'),
      object('rainbow','Find the rainbow in the mist',265,239,'<ellipse rx="16" ry="4" fill="#d0e5d5" opacity=".6"/>','<g class="pc-moving" fill="none" stroke-width="4" opacity=".8"><path d="M-62-28a62 62 0 0 1 124 0" stroke="#c88d88"/><path d="M-57-28a57 57 0 0 1 114 0" stroke="#e0c27e"/><path d="M-52-28a52 52 0 0 1 104 0" stroke="#a9bf89"/><path d="M-47-28a47 47 0 0 1 94 0" stroke="#8bb7bb"/></g>','rainbow','Sunlight catches the rain: a soft rainbow arches across the winding valley.','cloud') ]},
    book_shop: {mission:'Choose a book and release the story hidden in its pages.', objects:[
      object('secretbook','Pull the gold-spined book',199,233,'<rect x="-3" y="-9" width="6" height="12" fill="#c2a266" stroke="#725c41"/><path d="M-2-6h4m-4 6h4" stroke="#edd7a3"/>','<g class="pc-moving"><path d="M-14-10q7-4 14 0q7-4 14 0v17q-7-4-14 0q-7-4-14 0z" fill="#eee1b8" stroke="#8c7552"/><path d="M0-10v17m-11-12h8m-8 4h7m7-4h9m-9 4h7" stroke="#ad986d"/></g>','bookpull','A gold-spined volume slides from the window shelf and opens to an illustrated woodland tale.'),
      object('storybird','Release the paper bird',374,254,'<path d="M-6-3l6-5 7 5-7 5z" fill="#e8d9b6" stroke="#ae956d"/>','<g class="pc-moving"><path d="M0 0l-20-17 12 22 8-5 16-19-5 22z" fill="#f1e3bd" stroke="#b59d72"/><path d="M0 0l5-10m-5 10l-8 5" stroke="#c8b183"/></g>','paperbird','A folded paper bird lifts from the reading bench, carrying the story into the street.','secretbook') ]},
    cave: {mission:'Explore a mineral seam and uncover a sleeping crystal geode.', objects:[
      object('crystals','Illuminate the mineral seam',292,214,'<path d="M-7 5l-3-16 7-9 7 8-2 17M5 5l2-11 7-5 4 8-5 8" fill="#718d8c" stroke="#4c6b68"/><path d="M-3-20l1 25m16-16l-4 15" stroke="#b1c1ad"/>','<g class="pc-moving" fill="#b6d8cb" stroke="#e3e4b9"><path d="M-7 5l-3-16 7-9 7 8-2 17M5 5l2-11 7-5 4 8-5 8"/><path d="M-14-14l-5-5m33-4l4-6M0-27v-6" fill="none"/></g>','crystals','The mineral seam catches a pale green light, revealing facets inside the cave wall.'),
      object('geode','Split the secret geode',230,246,shadow(0,3)+'<path d="M-14 0l3-15 16-5 12 12-4 12z" fill="#849185" stroke="#5d7168"/><path d="M-11-15l13 8 11-1" fill="none" stroke="#a3ab92"/>','<g class="pc-moving"><path d="M-16 2l-6-13 11-9 8 10-2 13M6 3l-2-15 10-8 11 10-7 13" fill="#556c68" stroke="#a9bba2"/><path d="M-17-9l4-7 3 9m19-3l5-5 4 8M-11 0l3-5 2 6m14-1l4-6 4 5" fill="#c2abc9" stroke="#e0c5dc"/></g>','geode','The stone parts to reveal a secret amethyst chamber. Its crystal teeth glitter in the seam’s light.','crystals') ]},
    castle: {mission:'Inspect the royal shield, then reveal a visitor on the castle wall.', objects:[
      object('shield','Turn the royal shield',241,156,'<path d="M-10-12h20v16q-10 12-20 0z" fill="#8a6260" stroke="#d4b37c" stroke-width="2"/><path d="M0-10v21m-9-11h18" stroke="#d4b37c" stroke-width="2"/>','<path d="M-5 1l2-8 3 5 3-5 2 8z" fill="#f2d28a"/><circle cy="4" r="2" fill="#f2d28a"/>','shield','The shield rotates to reveal a tiny golden crown: the wall guardian’s invitation.'),
      object('dragon','Wake the wall guardian',292,128,'<path d="M-12 3q9-12 24 0" fill="#819780" stroke="#536d5a"/>','<g class="pc-moving"><path d="M-16 3q-3-12 6-12l3-7 5 8q9-2 13 5l9 5-8 4h-25zM-7-7l-8-17 15 12M8 3q14-6 11-16" fill="#759581" stroke="#456955" stroke-width="1.5"/><circle cx="8" cy="-2" r="1.5" fill="#e6d39a"/><path d="M-10 3l-3 6m12-6l3 6" stroke="#456955"/></g>','dragon','A friendly moss-green dragon uncurls on the castle battlement. It guards stories, not gold.','shield') ]},
    bridge: {mission:'Skip a stone through the arch and discover the river’s resident.', objects:[
      object('skipping','Skip the smooth river stone',71,268,shadow(0,3)+'<ellipse rx="9" ry="4" fill="#a3aa91" stroke="#6e826e"/>','<g class="pc-moving" fill="none" stroke="#dbe9cb"><ellipse cx="53" cy="-1" rx="12" ry="3"/><ellipse cx="107" cy="1" rx="15" ry="4"/><ellipse cx="156" cy="4" rx="19" ry="5"/></g>','skip','The smooth stone bounces three times across the river beneath the central arch.'),
      object('otter','Find the river otter',304,278,'<path d="M-14 0q14-5 28 0" fill="none" stroke="#c7ddc5" stroke-width="2"/>','<g class="pc-moving"><path d="M-16 0q2-11 14-8l5-4q10 0 11 9q8 0 12 5q-14 5-28 2z" fill="#9b7b58" stroke="#665e47"/><circle cx="8" cy="-7" r="1.3" fill="#314c40"/><path d="M8-3l9 2m-9-2l8-4" stroke="#d7c39a"/><path d="M-6 2l8-4" stroke="#665e47"/></g>','otter','An otter surfaces in the quiet water and rolls beside the ripples you made.','skipping') ]},
    museum: {mission:'Launch the pocket rocket and uncover a prehistoric exhibit.', objects:[
      object('rocket','Launch the pocket rocket',350,139,'<path d="M-6 0v-18q6-12 12 0v18l-6-3z" fill="#d9d9bd" stroke="#758b7c"/><circle cy="-16" r="3" fill="#86b5b6"/><path d="M-6-5l-5 8 5-1m12-7l5 8-5-1" fill="#b67e60"/>','<g class="pc-moving"><path d="M-4 0l4 15 4-15" fill="#e1b165"/><path d="M-9 8q-8 7 0 11q10-4 18 0q8-4 0-11" fill="#e5e1ce"/></g>','rocket','The rotunda’s model rocket lifts from its launch pad with a little puff of exhaust.'),
      object('fossil','Excavate the fossil display',174,261,shadow(0,3,23)+'<rect x="-22" y="-9" width="44" height="13" rx="2" fill="#b9a381" stroke="#85795a"/><path d="M-16-4h9m9 2h11" stroke="#d9c39a"/>','<g class="pc-moving" fill="none" stroke="#f0ddae" stroke-width="2"><path d="M-15-2q14-8 28 0M-8-6v9m6-11v10m6-10v9m6-7v6M-15-2l-5-5m33 5l5-4"/><circle cx="17" cy="-6" r="4"/></g>','fossil','The sand brushes away, revealing the delicate skeleton of a prehistoric sea creature.','rocket') ]},
    farm: {mission:'Grow the vegetable patch and welcome a chick into the farmyard.', objects:[
      object('carrots','Harvest the carrot patch',306,274,shadow(0,3,25)+'<path d="M-20 0h40" stroke="#8d7653" stroke-width="5"/><g transform="translate(-12 0) scale(.45)">'+leaf+'</g><g transform="translate(0 0) scale(.45)">'+leaf+'</g><g transform="translate(12 0) scale(.45)">'+leaf+'</g>','<g class="pc-moving" fill="#cb9257" stroke="#a27344"><path d="M-16-1l4 19 4-19M-4-1l4 19 4-19M8-1l4 19 4-19"/></g>','carrots','Three orange carrots lift out of the soil, with fresh green tops still attached.'),
      object('chick','Hatch the farmyard egg',245,265,shadow(0,3)+'<path d="M-7 0q-3-16 7-17q10 1 7 17q-7 5-14 0z" fill="#eadcba" stroke="#b19f76"/>','<g class="pc-moving"><path d="M-8 1l-2-6 6 2 4-5 4 5 6-2-2 6z" fill="#ecdfbe" stroke="#ac9c73"/><circle cy="-10" r="7" fill="#e5c676"/><circle cx="3" cy="-12" r="1.2" fill="#4d5943"/><path d="M6-10l5 2-5 2M-3 0v5m6-5v5" stroke="#b48a4f" fill="#cda265"/></g>','hatch','The warm egg cracks and a tiny chick peeks out into the vegetable garden.','carrots') ]},
    village: {mission:'Ring the village bell and uncover a message inside the well.', objects:[
      object('bellrope','Ring the village bell',282,155,'<path d="M-5-4q0-11 5-11t5 11l3 2h-16z" fill="#b39d68" stroke="#7e7653"/><path d="M0-2v16" stroke="#a38b63" stroke-width="1.5"/>','<path class="pc-moving" d="M-10-8q-5-3-6-9m26 9q5-3 6-9" fill="none" stroke="#debd77" stroke-width="2"/>','villagebell','The bell swings inside its tower. A village tradition says the well remembers every visitor.'),
      object('message','Unroll the well’s secret message',194,265,'<path d="M-6-5h12v8h-12z" fill="#d7bf91" stroke="#9e8158"/><path d="M-6-3h12" stroke="#af9066"/>','<g class="pc-moving"><path d="M-18-27h36v25h-36z" fill="#eee0b7" stroke="#b49a6d"/><path d="M-14-21h28m-28 5h21m-21 5h26" stroke="#b0a078"/><path d="M-2-6l2-4 2 4 5 1-4 3h-6l-4-3z" fill="#bc9657"/></g>','message','A rolled map from the well unfolds: a star marks your place in the village’s story.','bellrope') ]}
  };
  function create(place) {
    const svg = new DOMParser().parseFromString(place.svg,'image/svg+xml').documentElement;
    svg.removeAttribute('role');
    svg.setAttribute('aria-label', `${place.name} interactive postcard`);
    const ns = 'http://www.w3.org/2000/svg';
    if (additions[place.id]) {
      const fragment = new DOMParser().parseFromString(`<svg xmlns="${ns}">${additions[place.id]}</svg>`,'image/svg+xml').documentElement;
      [...fragment.children].forEach(n => svg.insertBefore(document.importNode(n,true),svg.lastElementChild));
    }
    const story = adventures[place.id];
    if (story) {
      const layer = document.createElementNS(ns,'g');
      layer.setAttribute('class','pc-story-layer');
      layer.innerHTML = story.objects.map(o => `<g data-object="${o.id}" transform="translate(${o.x} ${o.y})"><g class="pc-base">${o.base}</g><g class="pc-result" aria-hidden="true">${o.result}</g></g>`).join('');
      svg.insertBefore(layer,svg.lastElementChild);
    }
    const toys = [...plans[place.id].map(t => ({...t})), ...(story ? story.objects.map(o => ({...o, selectors:[`[data-object="${o.id}"]`], action:'story'})) : [])];
    for (const t of toys) {
      let nodes = t.selectors.flatMap(s => [...svg.querySelectorAll(s)]);
      const objectNames = {chocolate:'chocolate',lantern:'lantern',owl:'owl',book:'book',torch:'torch',bats:'bats',boat:'boat',weathercock:'weathercock',chimney:'chimney',well:'well'};
      if (!nodes.length && objectNames[t.id]) nodes = [...svg.querySelectorAll(`[data-object="${objectNames[t.id]}"]`)];
      if (t.id === 'lamps' || t.id === 'lamp' || t.id === 'streetlights') {
        nodes = [...svg.querySelectorAll('[data-light-fixture]')];
      }
      if (['water','stream','river'].includes(t.id)) {
        const points = place.id==='valley' ? [[247,215],[265,239],[265,272]] : place.id==='bridge' ? [[170,270],[300,281]] : [[210,254],[335,270]];
        nodes = points.map(([x,y])=>{
          const g=document.createElementNS(ns,'g');
          g.innerHTML=`<ellipse cx="${x}" cy="${y}" rx="15" ry="3" fill="none" stroke="#e5f5ea" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="23" ry="5" fill="none" stroke="#e5f5ea" opacity=".5"/>`;
          svg.insertBefore(g,svg.lastElementChild); return g;
        });
      }
      if (t.id==='curtains') {
        svg.querySelectorAll(P('M225 185 Q234 196 227 216')+','+P('M244 185 Q236 196 242 216')).forEach(n=>n.remove());
        const g=document.createElementNS(ns,'g');
        g.innerHTML='<path d="M225 184q9 13 2 35h9v-35z" fill="#873f49" stroke="#d1a072"/><path d="M244 184q-8 13-2 35h-7v-35z" fill="#873f49" stroke="#d1a072"/>';
        const railing=svg.querySelector('line[x1="166"][y1="205"]');
        (railing?.parentNode || svg).insertBefore(g,railing || svg.lastElementChild); nodes=[g];
      }
      if(t.id==='flowers') nodes=[...svg.querySelectorAll('ellipse')].filter(n=>Number(n.getAttribute('cx'))>=332 && Number(n.getAttribute('cy'))>=274 && Number(n.getAttribute('rx'))===4);
      if (!nodes.length) continue;
      nodes=[...new Set(nodes)];
      const parent=nodes[0].parentNode;
      const group=document.createElementNS(ns,'g');
      group.setAttribute('data-toy',t.id); group.setAttribute('class',`pc-object pc-${t.action}`);
      group.setAttribute('role','button'); group.setAttribute('tabindex','0'); group.setAttribute('aria-label',t.label); group.setAttribute('aria-pressed','false');
      const title=document.createElementNS(ns,'title'); title.textContent=t.label; group.appendChild(title);
      parent.insertBefore(group,nodes[0]);
      if(['door','gate','shutter'].includes(t.action)) {
        const recess=nodes[0].cloneNode(true); recess.removeAttribute('filter'); recess.setAttribute('fill','#263e39'); recess.setAttribute('stroke','#c7b991'); parent.insertBefore(recess,group);
      }
      nodes.forEach(n=>group.appendChild(n));
      if (place.id==='castle' && t.id==='gate') {
        const detail=document.createElementNS(ns,'g');
        detail.innerHTML='<path d="M227 197v37m7-43v43m7-48v48m7-43v43m7-37v37" stroke="#aa9167" stroke-width="1"/><path d="M223 207h36m-36 20h36" stroke="#262f29" stroke-width="3"/><circle cx="253" cy="218" r="3" fill="none" stroke="#d2b073" stroke-width="1.5"/>';
        group.appendChild(detail);
      }
      if (t.action==='light') {
        // Keep the frames and mullions untouched; only the actual glass is dimmed.
        group.querySelectorAll('[data-light-window]').forEach(n=>{
          n.dataset.originalFill=n.getAttribute('fill') || '';
          n.setAttribute('fill','#50656a');
        });
        group.querySelectorAll('.art-lamp-glass').forEach(n=>n.setAttribute('fill','#53645d'));
      }
      if(t.action==='windmill') group.style.transformOrigin='120px 179px';
      if(t.action==='parasol') group.style.transformOrigin='0px -73px';
      if(t.action==='tree') {group.style.transformBox='fill-box';group.style.transformOrigin='50% 100%';}
    }
    return {svg:new XMLSerializer().serializeToString(svg),toys:toys.filter(t=>svg.querySelector(`[data-toy="${t.id}"]`)),id:place.id,mission:story?.mission || ''};
  }
  function used(id) { return new Set(Array.isArray(discoveries[id]) ? discoveries[id] : []); }
  function save(id,set) { discoveries[id]=[...set];try {localStorage.setItem(memoryKey,JSON.stringify(discoveries));}catch(_){} }
  function activate(stage,scene,id) {
    const t=scene.toys.find(t=>t.id===id),g=stage.querySelector(`[data-toy="${id}"]`);
    if(!t||!g)return '';
    if (t.requires && !stage.querySelector(`[data-toy="${t.requires}"]`)?.dataset.discovered) {
      const prerequisite = scene.toys.find(o=>o.id===t.requires);
      return {blocked:true,description:`A secret is waiting here. First: ${prerequisite.label.toLowerCase()}.`};
    }
    g.dataset.discovered = 'true';
    const active=g.classList.toggle('on'); g.setAttribute('aria-pressed',String(active));
    g.getAnimations().forEach(a=>a.cancel());
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate=(target,frames,options={})=>{if(!reduce)target.animate(frames,{duration:1100,easing:'ease-in-out',...options});};
    switch(t.action) {
      case 'door': case 'gate': g.style.transformBox='fill-box';g.style.transformOrigin='left center';g.style.transform=active?'scaleX(.12) skewY(-6deg)':'none';break;
      case 'shutter': g.style.transformBox='fill-box';g.style.transformOrigin='center top';g.style.transform=active?'scaleY(.08)':'none';break;
      case 'awning':g.style.transformBox='fill-box';g.style.transformOrigin='center top';g.style.transform=active?'scaleY(.12)':'none';break;
      case 'curtains': {const paths=g.querySelectorAll('path');paths.forEach((p,i)=>{p.style.transformBox='fill-box';p.style.transformOrigin=i?'right':'left';p.style.transform=active?'scaleX(.2)':'none';});break;}
                   case 'light': {
        g.querySelectorAll('[data-light-window]').forEach(n=>n.setAttribute('fill',active?'#ffe6a1':'#50656a'));
        g.querySelectorAll('.art-lamp-glass').forEach(n=>n.setAttribute('fill',active?'#ffe6a1':'#53645d'));
        g.querySelectorAll('.art-lamp-glow').forEach((n,i)=>{
          n.setAttribute('opacity',active?'.9':'0');
          if(active)animate(n,[{opacity:.35},{opacity:'.95'},{opacity:'.7'},{opacity:'.95'}],{delay:i*120,duration:1700});
        });
        break;
      }
      case 'marquee':g.querySelectorAll('rect,path,ellipse').forEach((n,i)=>{if(!n.dataset.originalFill)n.dataset.originalFill=n.getAttribute('fill')||'';n.setAttribute('fill',active?'#ffe6a1':n.dataset.originalFill); if(active)animate(n,[{opacity:.3},{opacity:1},{opacity:.3},{opacity:1}],{delay:i*35,duration:1600});});break;
      case 'ride': {
        const offset=Number(g.dataset.offset || 0)>70 ? 0 : 145;
        g.dataset.offset=String(offset);
        g.style.transform='';
        g.setAttribute('transform',`translate(${offset} 0)`);
        const wheels=g.querySelectorAll('ellipse[rx="14"]');
        wheels.forEach(w=>{w.style.transformBox='fill-box';w.style.transformOrigin='center';animate(w,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:900});});
        break;
      }
      case 'story': {
        const base=g.querySelector('.pc-base'), result=g.querySelector('.pc-result');
        g.classList.add('revealed');
        result.setAttribute('aria-hidden','false');
        const moving=g.querySelector('.pc-moving') || result;
        const visit=Number(g.dataset.visits || 0)+1;
        g.dataset.visits=String(visit);
        // Local coordinates preserve every object's original artwork transform.
        const pulse=()=>animate(moving,[{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}]);
        switch(t.motion) {
          case 'tram': base.setAttribute('transform',`translate(${visit%2?135:0} 0)`); break;
          case 'pump': animate(base,[{transform:'translateY(0)'},{transform:'translateY(4px)'},{transform:'translateY(0)'}]);break;
          case 'ring': case 'villagebell': case 'mask': case 'dial': case 'reel':
            base.style.transformBox='fill-box';base.style.transformOrigin='center';
            animate(base,[{transform:'rotate(0deg)'},{transform:`rotate(${t.motion==='dial'||t.motion==='reel'?360:18}deg)`},{transform:'rotate(0deg)'}]);pulse();break;
          case 'grow':case 'build':case 'hatch':case 'geode':case 'fossil':case 'unpack':case 'message':
            animate(moving,[{transform:'translateY(8px)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:900});break;
          case 'lift': base.setAttribute('transform',`translate(0 ${visit%2?-23:-17})`);break;
          case 'harvest':case 'carrots': animate(moving,[{transform:'translateY(-20px)'},{transform:'translateY(0)'}],{duration:900});break;
          case 'water':case 'rain':case 'spores': animate(moving,[{transform:'translateY(-6px)',opacity:.2},{transform:'translateY(12px)',opacity:1},{transform:'translateY(20px)',opacity:.2}],{duration:1700});break;
          case 'flutter':case 'paperbird': animate(moving,[{transform:'translate(0,0)'},{transform:'translate(30px,-28px)'},{transform:'translate(0,0)'}],{duration:2600});break;
          case 'rocket': animate(base,[{transform:'translateY(0)'},{transform:'translateY(-60px)'},{transform:'translateY(0)'}],{duration:2200});break;
          case 'jump': animate(moving,[{transform:'translateY(0)'},{transform:'translateY(-32px) rotate(-12deg)'},{transform:'translateY(0)'}],{duration:1600});break;
          case 'show':case 'fireflies':case 'music': animate(moving,[{opacity:.4,transform:'translateY(0)'},{opacity:1,transform:'translateY(-12px)'},{opacity:.7,transform:'translateY(0)'}],{duration:2300});break;
          case 'bow': animate(moving,[{transform:'rotate(0deg)'},{transform:'rotate(15deg)'},{transform:'rotate(0deg)'}]);break;
          case 'bookpull':base.setAttribute('transform','translate(0 -10)');pulse();break;
          default:pulse();
        }
        return {description:t.description,blocked:false};
      }
      case 'sail':g.style.transform=active?'translate(-95px, 5px)':'none';break;
      case 'bridgeboat':g.style.transform=active?'translate(90px, 10px)':'none';break;
      case 'windmill':animate(g,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:2400});break;
      case 'parasol':g.style.transform=active?'rotate(-12deg)':'none';break;
      case 'spin':g.style.transformBox='fill-box';g.style.transformOrigin='center';animate(g,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:2200});break;
      case 'tree':animate(g,[{transform:'rotate(0deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(2deg)'},{transform:'rotate(-1deg)'},{transform:'rotate(0deg)'}]);break;
      case 'rustle':case 'flag':g.style.transformBox='fill-box';g.style.transformOrigin=t.action==='flag'?'left center':'center';animate(g,[{transform:'skewX(0deg)'},{transform:'skewX(-5deg)'},{transform:'skewX(4deg)'},{transform:'skewX(0deg)'}]);break;
      case 'ripples':g.querySelectorAll('g').forEach(n=>{n.style.transformBox='fill-box';n.style.transformOrigin='center';animate(n,[{transform:'scale(.4)',opacity:.3},{transform:'scale(1.7)',opacity:0}],{duration:1800});});break;
      case 'steam':case 'smoke': {const n=g.querySelector('.steam,.smoke'); n.style.opacity=active?'1':'0';animate(n,[{transform:'translateY(5px)',opacity:0},{transform:'translateY(-8px)',opacity:1},{transform:'translateY(-18px)',opacity:0}],{duration:2000});break;}
      case 'torch':case 'lantern':g.querySelector('.glow').style.opacity=active?'.28':'0';if(t.action==='torch')g.querySelector('.flame').style.opacity=active?'1':'.18';break;
      case 'owl':g.querySelector('.owl-eyes').style.opacity=active?'1':'.2';animate(g,[{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'}]);break;
      case 'book': {const page=g.querySelector('.page');page.style.transformOrigin='373px 251px';animate(page,[{transform:'scaleX(1)'},{transform:'scaleX(-1)'},{transform:'scaleX(1)'}],{duration:1400});break;}
      case 'bats':animate(g,[{transform:'translate(0,0)'},{transform:'translate(8px,12px)'},{transform:'translate(-9px,23px)'},{transform:'translate(0,0)'}],{duration:1800});break;
      case 'weathercock':{const vane=g.querySelector('.vane');vane.style.transformOrigin='185px 60px';vane.style.transform=active?'scaleX(-1)':'none';break;}
      case 'bucket': {const bucket=g.querySelector('.bucket');bucket.style.transform=active?'translateY(8px)':'none';g.querySelector('path').setAttribute('d',active?'M183 232v20':'M183 232v12');break;}
    }
    return t.description;
  }
  function bind(stage,onDiscover) {
    stage.addEventListener('keydown',e=>{const g=e.target.closest('[data-toy]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onDiscover(g.dataset.toy);}});
    // Transparent hit areas make thin spokes, ropes and tiny secrets touchable.
    stage.querySelectorAll('[data-toy]').forEach(g=>{
      try {
        const b=g.getBBox();
        const hit=document.createElementNS('http://www.w3.org/2000/svg','rect');
        hit.setAttribute('x',b.x-7);hit.setAttribute('y',b.y-7);
        hit.setAttribute('width',Math.max(24,b.width+14));hit.setAttribute('height',Math.max(24,b.height+14));
        hit.setAttribute('class','pc-hit');hit.setAttribute('fill','transparent');
        g.insertBefore(hit,g.querySelector('title')?.nextSibling || g.firstChild);
      } catch (_) {}
    });
    let drag=null;
    stage.addEventListener('pointerdown',e=>{
      const g=e.target.closest('[data-toy="bike"]');
      if(!g || e.button>0)return;
      delete stage.dataset.dragged;
      drag={g,x:e.clientX,start:Number(g.dataset.offset||0),moved:false,pointer:e.pointerId};
    });
    stage.addEventListener('pointermove',e=>{
      if(!drag || e.pointerId!==drag.pointer)return;
      const svg=stage.querySelector('svg');
      const matrix=svg.getScreenCTM();
      if(!matrix)return;
      const dx=(e.clientX-drag.x)/matrix.a;
      if(Math.abs(dx)<4&&!drag.moved)return;
      if(!drag.moved) {stage.setPointerCapture(e.pointerId);drag.g.getAnimations().forEach(a=>a.cancel());}
      drag.moved=true;
      const x=Math.max(-65,Math.min(220,drag.start+dx));
      drag.g.style.transform='';drag.g.setAttribute('transform',`translate(${x} 0)`);drag.g.dataset.offset=String(x);
      e.preventDefault();
    });
    const finish=e=>{
      if(!drag || e.pointerId!==drag.pointer)return;
      if(drag.moved) {
        stage.dataset.dragged='true';
        if(e.type!=='pointercancel')onDiscover('bike',true);
        setTimeout(()=>{delete stage.dataset.dragged;},0);
      }
      if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
      drag=null;
    };
    stage.addEventListener('pointerup',finish);
    stage.addEventListener('pointercancel',finish);
  }
  return {create,activate,used,save,bind};
})();
