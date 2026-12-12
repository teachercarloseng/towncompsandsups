/* Two-step treasure hunt: read evidence, then unlock with grammar. */
const TreasureHunt = (() => {
  const missions = [
    { icon:'🚲', story:'Your crew needs a fast getaway bike. Follow the numbers, not your first guess!', ids:['bike_shop','village','city'], values:[18,32,25], unit:'km/h', adj:'fast', form:'the fastest', wrong:['the most fast','faster'], clue:'Find the place with the fastest bike.', sentence:'This bike is ___ of the three.', help:'The highest speed wins. For three bikes, use the + adjective + -est.' },
    { icon:'🌉', story:'A secret message is waiting across the river. Find the longest crossing!', ids:['bridge','park','countryside'], values:[140,280,190], unit:'m of bridge', adj:'long', form:'the longest', wrong:['longer','the most long'], clue:'Which place has the longest bridge?', sentence:'This bridge is ___ of the three.', help:'Choose the highest number of metres. Long → the longest.' },
    { icon:'🎟️', story:'Your crew has a tiny budget. Save coins for the treasure chest!', ids:['museum','cinema','theatre'], values:[12,5,9], unit:'coins / ticket', adj:'cheap', form:'cheaper', wrong:['the cheapest','more cheap'], clue:'Find a ticket cheaper than 9 coins.', sentence:'This ticket is ___ than the 9-coin ticket.', help:'Choose a price below 9. With than, use the comparative: cheap → cheaper.' },
    { icon:'🧁', story:'The treasure guardian loves cake. Pick the bakery with the best reviews!', ids:['cafe','restaurant','hotel'], values:[3,5,4], unit:'★ bakery rating', adj:'good', form:'the best', wrong:['the goodest','better'], clue:'Where is the best-rated bakery?', sentence:'This bakery is ___ of the three.', help:'Five stars is the highest rating. Good is irregular: good → better → the best.' },
    { icon:'🏰', story:'Final lock! Your crew must reach the oldest landmark to reveal the treasure.', ids:['castle','bank','book_shop'], values:[450,120,75], unit:'years old', adj:'old', form:'older', wrong:['the oldest','more old'], clue:'Find a landmark older than 120 years.', sentence:'This landmark is ___ than the 120-year-old building.', help:'Choose an age above 120. With than: old → older.' }
  ];
  let deck = [], index = 0, phase = 'place', usedHint = false, reward = 0;
  const el = id => document.getElementById(id);
  function start() {
    clearInterval(State.expressTimer);
    SoundFX.pageTurn();
    deck = missions.map(m => ({ ...m, choices:shuffle(m.ids.map((id,i) => ({id,value:m.values[i]}))) }));
    index = 0; reward = 0; phase = 'place';
    showScreen('screen-treasure');
    render();
  }
  function render() {
    phase = 'place'; usedHint = false;
    const m = deck[index];
    el('quest-content').hidden = false;
    el('quest-result').hidden = true;
    el('quest-map').innerHTML = deck.map((mission,i) => `<div class="quest-node ${i < index ? 'found' : i === index ? 'current' : ''}" aria-label="Lock ${i+1}${i < index ? ' unlocked' : ''}">${i < index ? '🔑' : mission.icon}<br>${i+1}/5</div>`).join('');
    el('quest-story').textContent = m.story;
    el('quest-clue').textContent = m.clue;
    el('quest-places').innerHTML = m.choices.map((p,i) => `<button class="quest-place" data-choice="${i}">${PLACE_MAP[p.id].svg}<strong>${PLACE_MAP[p.id].name}</strong><span>${p.value} ${m.unit}</span></button>`).join('');
    el('quest-places').querySelectorAll('button').forEach((button,i) => button.addEventListener('click',() => pick(i,button)));
    el('quest-answers').innerHTML = '';
    el('quest-message').textContent = '1. Tap a destination. 2. Unlock it with the right English form.';
    el('quest-hint').disabled = false;
    el('quest-next').hidden = true;
  }
  function pick(i,button) {
    if (phase !== 'place') return;
    const m = deck[index], value = m.choices[i].value;
    const correct = index === 2 ? value < 9 : index === 4 ? value > 120 : value === Math.max(...m.values);
    if (!correct) {
      SoundFX.wrong();
      el('quest-message').textContent = 'Not this destination. Compare the numbers and try another — no keys lost!';
      return;
    }
    phase = 'grammar';
    SoundFX.stamp();
    el('quest-places').querySelectorAll('button').forEach(b => { b.disabled = true; });
    button.classList.add('selected');
    el('quest-clue').textContent = m.sentence;
    el('quest-message').textContent = 'Destination found! Choose the English form to open the lock.';
    shuffle([m.form,...m.wrong]).forEach(form => {
      const b = document.createElement('button');
      b.className = 'stamp-choice-btn'; b.textContent = form;
      b.addEventListener('click',() => answer(form,b));
      el('quest-answers').appendChild(b);
    });
  }
  function answer(form,button) {
    if (phase !== 'grammar') return;
    const m = deck[index];
    if (form !== m.form) {
      SoundFX.wrong(); button.classList.add('is-wrong'); button.disabled = true;
      el('quest-message').textContent = `Try again! ${m.help}`;
      usedHint = true;
      return;
    }
    phase = 'done'; button.classList.add('is-correct');
    el('quest-answers').querySelectorAll('button').forEach(b => { b.disabled = true; });
    const earned = usedHint ? 2 : 3;
    reward += earned; State.buttons += earned; saveProgress(); updateHeaderUI();
    SoundFX.correct();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ParticleFX.burst();
    el('quest-clue').textContent = m.sentence.replace('___',m.form);
    el('quest-message').textContent = `🔑 Key ${index+1} found! +${earned} seals. ${m.help}`;
    el('quest-map').children[index].className = 'quest-node found';
    el('quest-map').children[index].textContent = `🔑 ${index+1}/5`;
    el('quest-hint').disabled = true;
    el('quest-next').hidden = false;
    el('quest-next').textContent = index === 4 ? '🎁 Open the treasure!' : 'Next lock →';
  }
  function hint() {
    if (phase === 'done') return;
    usedHint = true;
    el('quest-message').textContent = `💡 ${deck[index].help} You can still earn 2 seals!`;
  }
  function next() {
    if (phase !== 'done') return;
    index++;
    if (index < deck.length) { SoundFX.pageTurn(); render(); return; }
    el('quest-content').hidden = true;
    el('quest-result').hidden = false;
    el('quest-reward').textContent = `5 keys collected · +${reward} seals earned`;
    SoundFX.unlock();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ParticleFX.burst(window.innerWidth/2,window.innerHeight*.4,55);
  }
  return {start,hint,next};
})();
