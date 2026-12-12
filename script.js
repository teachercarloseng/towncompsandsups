/* =====================================================================
       1. TACTILE FOLEY & MUSIC BOX AUDIO SYNTHESIZER (WEB AUDIO API)
       ===================================================================== */
    const SoundFX = (() => {
      let ctx = null;
      let muted = false;

      function boot() {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') ctx.resume();
      }

      function tone(freq, type, dur, delay = 0, vol = 0.13) {
        if (muted) return;
        boot();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + delay + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + dur + 0.02);
      }

      return {
        pageTurn() {
          tone(340, 'sine', 0.09, 0, 0.09);
          tone(480, 'triangle', 0.11, 0.04, 0.08);
        },
        typeClick() {
          tone(740, 'square', 0.035, 0, 0.05);
        },
        stamp() {
          tone(180, 'triangle', 0.11, 0, 0.18);
          tone(120, 'sine', 0.14, 0.03, 0.16);
        },
        correct() {
          tone(523.25, 'sine', 0.18, 0, 0.15);
          tone(659.25, 'sine', 0.18, 0.08, 0.15);
          tone(783.99, 'sine', 0.22, 0.16, 0.16);
          tone(1046.5, 'triangle', 0.32, 0.24, 0.14);
        },
        wrong() {
          tone(275, 'triangle', 0.18, 0, 0.14);
          tone(210, 'triangle', 0.25, 0.12, 0.14);
        },
        unlock() {
          [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, idx) => {
            tone(f, 'triangle', 0.24, idx * 0.08, 0.16);
          });
        },
        toggleMute() {
          muted = !muted;
          return muted;
        }
      };
    })();

    /* =====================================================================
       2. WATERCOLOR PETALS, STARS & PAPER MOTES PARTICLE SYSTEM
       ===================================================================== */
    const ParticleFX = (() => {
      const canvas = document.getElementById('particle-canvas');
      const ctx = canvas.getContext('2d');
      let items = [];
      const palette = ['#F6D8DF', '#D4E7F5', '#D8E8DC', '#E5DDFB', '#E9C46A', '#C85A53'];

      function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      window.addEventListener('resize', resize);
      resize();

      function burst(x = window.innerWidth / 2, y = window.innerHeight * 0.4, count = 38) {
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
          const spd = 2.8 + Math.random() * 6.2;
          items.push({
            x,
            y,
            vx: Math.cos(angle) * spd,
            vy: Math.sin(angle) * spd - 2.6,
            r: 5 + Math.random() * 6,
            color: palette[i % palette.length],
            kind: i % 3 === 0 ? 'petal' : (i % 3 === 1 ? 'star' : 'mote'),
            rot: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.12,
            alpha: 1
          });
        }
      }

      function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        items = items.filter(p => p.alpha > 0.02);
        for (const p of items) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.14;
          p.rot += p.spin;
          p.alpha -= 0.015;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#4A3F35';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          if (p.kind === 'petal') {
            ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
          } else if (p.kind === 'star') {
            for (let s = 0; s < 5; s++) {
              const a1 = (s * Math.PI * 2) / 5;
              const a2 = a1 + Math.PI / 5;
              ctx.lineTo(Math.cos(a1) * p.r, Math.sin(a1) * p.r);
              ctx.lineTo(Math.cos(a2) * (p.r * 0.45), Math.sin(a2) * (p.r * 0.45));
            }
            ctx.closePath();
          } else {
            ctx.rect(-p.r * 0.5, -p.r * 0.5, p.r, p.r);
          }
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        requestAnimationFrame(tick);
      }
      tick();
      return { burst };
    })();

    /* =====================================================================
       3. LAYERED PAPERCRAFT & WATERCOLOR DIORAMA SVG ENGINE (22 PLACES)
       ===================================================================== */
    function buildDioramaSVG({ backHill = '#CFE1D4', midLayer = '', mainLayer = '', frontLayer = '' }) {
      return `<svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyDyn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color:var(--scene-sky-top)" />
            <stop offset="100%" style="stop-color:var(--scene-sky-bot)" />
          </linearGradient>
        </defs>
        <!-- Dynamic Day/Sunset/Night Sky -->
        <rect width="240" height="120" fill="url(#skyDyn)" />
        <!-- Celestial Orb & Soft Clouds -->
        <circle cx="196" cy="24" r="13" fill="#FFF6CC" opacity="0.88" />
        <g fill="#FFFFFF" opacity="0.72">
          <ellipse cx="46" cy="24" rx="18" ry="7" />
          <ellipse cx="58" cy="22" rx="13" ry="6" />
          <ellipse cx="136" cy="18" rx="15" ry="5.5" />
        </g>
        <!-- Distant Papercraft Hills -->
        <path d="M0 84 Q55 56 120 76 Q185 52 240 74 L240 120 L0 120 Z" fill="${backHill}" stroke="#4A3F35" stroke-width="1.6" />
        ${midLayer}
        ${mainLayer}
        ${frontLayer}
      </svg>`;
    }

    const PLACES_PART_1 = [
      {
        id: 'bike_shop', name: 'Bike Shop', cost: 0,
        note: 'Shall we go to the bike shop on this street? It has the lightest and fastest bicycles!',
        svg: buildDioramaSVG({
          backHill: '#D8E8DC',
          mainLayer: `
            <rect x="48" y="34" width="144" height="66" rx="6" fill="#FBE4D2" stroke="#4A3F35" stroke-width="2"/>
            <path d="M44 36 L196 36 L186 24 L54 24 Z" fill="#C85A53" stroke="#4A3F35" stroke-width="2"/>
            <rect x="64" y="48" width="56" height="36" rx="4" fill="#D4E7F5" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="136" y="52" width="36" height="48" rx="3" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.8"/>
            <!-- Bicycle Sign & Wheels -->
            <circle cx="82" cy="72" r="9" fill="none" stroke="#4A3F35" stroke-width="2.2"/>
            <circle cx="104" cy="72" r="9" fill="none" stroke="#4A3F35" stroke-width="2.2"/>
            <path d="M82 72 L92 61 L104 72 M92 61 L88 56" fill="none" stroke="#C85A53" stroke-width="2.2" stroke-linecap="round"/>`,
          frontLayer: `<rect x="0" y="100" width="240" height="20" fill="#DDD0C0" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'city', name: 'City', cost: 0,
        note: 'The city is the biggest and most crowded place, with tall modern towers!',
        svg: buildDioramaSVG({
          backHill: '#C7D9E8',
          midLayer: `
            <rect x="30" y="32" width="34" height="72" fill="#B5CBE0" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="166" y="26" width="38" height="78" fill="#B5CBE0" stroke="#4A3F35" stroke-width="1.8"/>`,
          mainLayer: `
            <rect x="68" y="20" width="42" height="84" fill="#E5DDFB" stroke="#4A3F35" stroke-width="2"/>
            <rect x="116" y="38" width="44" height="66" fill="#F6D8DF" stroke="#4A3F35" stroke-width="2"/>
            <g fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.2">
              <rect x="76" y="28" width="9" height="9"/><rect x="92" y="28" width="9" height="9"/>
              <rect x="76" y="44" width="9" height="9"/><rect x="92" y="44" width="9" height="9"/>
              <rect x="76" y="60" width="9" height="9"/><rect x="92" y="60" width="9" height="9"/>
              <rect x="124" y="48" width="10" height="10"/><rect x="140" y="48" width="10" height="10"/>
            </g>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#8D8680" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'flower_garden', name: 'Flower Garden', cost: 0,
        note: 'It was great! The flower garden is the most beautiful and most relaxing spot in this town.',
        svg: buildDioramaSVG({
          backHill: '#C8E2CE',
          mainLayer: `
            <path d="M0 88 Q120 76 240 88 L240 120 L0 120 Z" fill="#9BC9A8" stroke="#4A3F35" stroke-width="1.8"/>
            <path d="M98 120 Q114 96 126 84 L136 84 Q128 98 134 120 Z" fill="#F3E5D0" stroke="#4A3F35" stroke-width="1.5"/>
            <!-- Blossoms -->
            <g stroke="#4A3F35" stroke-width="1.5">
              <line x1="42" y1="102" x2="42" y2="76"/><circle cx="42" cy="73" r="8" fill="#F6D8DF"/><circle cx="42" cy="73" r="3" fill="#E9C46A"/>
              <line x1="72" y1="106" x2="72" y2="82"/><circle cx="72" cy="79" r="7" fill="#E5DDFB"/><circle cx="72" cy="79" r="2.8" fill="#E9C46A"/>
              <line x1="168" y1="104" x2="168" y2="78"/><circle cx="168" cy="75" r="8" fill="#FFD166"/><circle cx="168" cy="75" r="3" fill="#C85A53"/>
              <line x1="198" y1="102" x2="198" y2="74"/><circle cx="198" cy="71" r="8.5" fill="#F6D8DF"/><circle cx="198" cy="71" r="3" fill="#E9C46A"/>
            </g>`
        })
      },
      {
        id: 'countryside', name: 'Countryside', cost: 0,
        note: 'The green countryside is calmer and much less crowded than the busy city!',
        svg: buildDioramaSVG({
          backHill: '#BFD9C3',
          midLayer: `<path d="M0 90 Q80 62 165 86 Q210 74 240 84 L240 120 L0 120 Z" fill="#A3C9A8" stroke="#4A3F35" stroke-width="1.8"/>`,
          mainLayer: `
            <path d="M0 98 Q120 82 240 96 L240 120 L0 120 Z" fill="#88B790" stroke="#4A3F35" stroke-width="1.8"/>
            <g stroke="#4A3F35" stroke-width="1.8">
              <rect x="52" y="74" width="6" height="16" fill="#8C6D53"/>
              <circle cx="55" cy="66" r="14" fill="#6E9E75"/>
              <rect x="176" y="76" width="6" height="15" fill="#8C6D53"/>
              <circle cx="179" cy="68" r="12" fill="#7FB086"/>
            </g>`
        })
      },
      {
        id: 'cinema', name: 'Cinema', cost: 6,
        note: 'Shall we go to the cinema? Watching an adventure film is more exciting than staying home!',
        svg: buildDioramaSVG({
          backHill: '#DDD6EB',
          mainLayer: `
            <rect x="44" y="28" width="152" height="74" rx="5" fill="#E5DDFB" stroke="#4A3F35" stroke-width="2"/>
            <rect x="62" y="34" width="116" height="22" rx="4" fill="#FFFDF9" stroke="#C85A53" stroke-width="2.2"/>
            <text x="120" y="49" text-anchor="middle" font-size="11" font-weight="bold" fill="#4A3F35">★ CINEMA ★</text>
            <polygon points="84,62 156,62 146,74 94,74" fill="#C85A53" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="102" y="74" width="36" height="28" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#D5C8B8" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'restaurant', name: 'Restaurant', cost: 12,
        note: 'The fancy restaurant on this street is more expensive than the small café.',
        svg: buildDioramaSVG({
          backHill: '#E6D7C8',
          mainLayer: `
            <rect x="46" y="32" width="148" height="70" rx="6" fill="#FFFDF9" stroke="#4A3F35" stroke-width="2"/>
            <path d="M42 48 Q60 58 78 48 Q96 58 114 48 Q132 58 150 48 Q168 58 186 48 L196 34 L44 34 Z" fill="#5C8D6B" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="64" y="64" width="44" height="26" rx="4" fill="#FBE4D2" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="132" y="62" width="38" height="40" fill="#D4A373" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#CFC2B2" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'bank', name: 'Bank', cost: 18,
        note: 'The stone bank has the strongest doors and the most careful guards in this town!',
        svg: buildDioramaSVG({
          backHill: '#D4DFEA',
          mainLayer: `
            <polygon points="36,42 120,18 204,42" fill="#D9CFC1" stroke="#4A3F35" stroke-width="2"/>
            <rect x="46" y="42" width="148" height="60" fill="#EFE8DC" stroke="#4A3F35" stroke-width="2"/>
            <g fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.8">
              <rect x="58" y="42" width="12" height="60"/>
              <rect x="88" y="42" width="12" height="60"/>
              <rect x="140" y="42" width="12" height="60"/>
              <rect x="170" y="42" width="12" height="60"/>
            </g>
            <rect x="108" y="66" width="24" height="36" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#C9BEB0" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'theatre', name: 'Theatre', cost: 24,
        note: 'It was great! The royal theatre is the most famous building on this street.',
        svg: buildDioramaSVG({
          backHill: '#EAD6DC',
          mainLayer: `
            <rect x="42" y="28" width="156" height="74" rx="6" fill="#F6D8DF" stroke="#4A3F35" stroke-width="2"/>
            <path d="M74 102 L74 52 Q120 34 166 52 L166 102 Z" fill="#C85A53" stroke="#4A3F35" stroke-width="2"/>
            <rect x="92" y="62" width="56" height="40" fill="#FFF6D6" stroke="#4A3F35" stroke-width="1.8"/>
            <circle cx="120" cy="36" r="8" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#D6C9B8" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'hotel', name: 'Hotel', cost: 30,
        note: 'Our lakeside hotel had the tidiest rooms and the best breakfast in this town!',
        svg: buildDioramaSVG({
          backHill: '#CFE0EC',
          mainLayer: `
            <rect x="54" y="22" width="132" height="80" rx="5" fill="#FBE4D2" stroke="#4A3F35" stroke-width="2"/>
            <rect x="86" y="12" width="68" height="14" rx="4" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.8"/>
            <text x="120" y="22" text-anchor="middle" font-size="9" font-weight="bold" fill="#4A3F35">GRAND HOTEL</text>
            <g fill="#D4E7F5" stroke="#4A3F35" stroke-width="1.4">
              <rect x="68" y="36" width="16" height="14"/><rect x="112" y="36" width="16" height="14"/><rect x="156" y="36" width="16" height="14"/>
              <rect x="68" y="58" width="16" height="14"/><rect x="156" y="58" width="16" height="14"/>
            </g>
            <rect x="106" y="72" width="28" height="30" fill="#C85A53" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#D5C8B8" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'park', name: 'Park', cost: 36,
        note: 'Shall we go to the park? On sunny mornings it is the least noisy place around!',
        svg: buildDioramaSVG({
          backHill: '#CBE2D0',
          mainLayer: `
            <rect x="0" y="88" width="240" height="32" fill="#9BC9A8" stroke="#4A3F35" stroke-width="1.8"/>
            <!-- Wooden Bench & Trees -->
            <rect x="92" y="82" width="56" height="8" rx="2" fill="#D4A373" stroke="#4A3F35" stroke-width="1.6"/>
            <line x1="98" y1="90" x2="98" y2="98" stroke="#4A3F35" stroke-width="2"/>
            <line x1="142" y1="90" x2="142" y2="98" stroke="#4A3F35" stroke-width="2"/>
            <rect x="44" y="66" width="7" height="24" fill="#8C6D53" stroke="#4A3F35" stroke-width="1.6"/>
            <circle cx="47.5" cy="56" r="17" fill="#6E9E75" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="188" y="68" width="7" height="22" fill="#8C6D53" stroke="#4A3F35" stroke-width="1.6"/>
            <circle cx="191.5" cy="58" r="15" fill="#7FB086" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'lake', name: 'Lake', cost: 42,
        note: 'Swimming in the mountain lake is colder than swimming at the sunny beach!',
        svg: buildDioramaSVG({
          backHill: '#BFD6E6',
          midLayer: `<polygon points="20,82 78,34 132,82" fill="#B8C4D4" stroke="#4A3F35" stroke-width="1.8"/>
                     <polygon points="104,82 164,38 222,82" fill="#C9D4E2" stroke="#4A3F35" stroke-width="1.8"/>`,
          mainLayer: `
            <ellipse cx="120" cy="96" rx="108" ry="20" fill="#8ECAE6" stroke="#4A3F35" stroke-width="2"/>
            <path d="M74 94 Q95 90 116 94 M130 100 Q152 96 172 100" fill="none" stroke="#FFFDF9" stroke-width="1.8" stroke-linecap="round"/>`
        })
      }
    ];

	const PLACES_PART_2 = [
      {
        id: 'beach', name: 'Beach', cost: 48,
        note: 'In summer, the sunny beach is hotter and more crowded than the quiet valley!',
        svg: buildDioramaSVG({
          backHill: '#CBE4F6',
          midLayer: `<rect x="0" y="72" width="240" height="24" fill="#5FA8D3" stroke="#4A3F35" stroke-width="1.6"/>`,
          mainLayer: `
            <path d="M0 90 Q120 82 240 92 L240 120 L0 120 Z" fill="#F7DC9C" stroke="#4A3F35" stroke-width="1.8"/>
            <line x1="78" y1="98" x2="72" y2="62" stroke="#4A3F35" stroke-width="2.4"/>
            <path d="M48 64 Q72 44 96 62 Z" fill="#C85A53" stroke="#4A3F35" stroke-width="1.8"/>
            <path d="M60 63 Q72 45 84 63 Z" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.4"/>`
        })
      },
      {
        id: 'cafe', name: 'Café', cost: 54,
        note: 'This cozy café on this street serves cheaper hot chocolate than the big hotel!',
        svg: buildDioramaSVG({
          backHill: '#E6D6C8',
          mainLayer: `
            <rect x="52" y="34" width="136" height="68" rx="6" fill="#F6D8DF" stroke="#4A3F35" stroke-width="2"/>
            <rect x="64" y="42" width="112" height="16" rx="4" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.6"/>
            <text x="120" y="53" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#4A3F35">COZY CAFÉ</text>
            <circle cx="84" cy="84" r="11" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.8"/>
            <line x1="84" y1="95" x2="84" y2="102" stroke="#4A3F35" stroke-width="2"/>
            <rect x="126" y="66" width="38" height="36" fill="#D4A373" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#D5C8B8" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'forest', name: 'Forest', cost: 60,
        note: 'Walking through the deep forest at night is more frightening than walking in the park!',
        svg: buildDioramaSVG({
          backHill: '#A3C9A8',
          midLayer: `
            <polygon points="34,94 54,36 74,94" fill="#5C8D6B" stroke="#4A3F35" stroke-width="1.8"/>
            <polygon points="164,94 186,32 208,94" fill="#5C8D6B" stroke="#4A3F35" stroke-width="1.8"/>`,
          mainLayer: `
            <rect x="0" y="92" width="240" height="28" fill="#7FB086" stroke="#4A3F35" stroke-width="1.8"/>
            <polygon points="74,98 98,28 122,98" fill="#487556" stroke="#4A3F35" stroke-width="2"/>
            <polygon points="118,98 144,24 170,98" fill="#6E9E75" stroke="#4A3F35" stroke-width="2"/>`
        })
      },
      {
        id: 'valley', name: 'Valley', cost: 66,
        note: 'The emerald valley between the tall mountains is the least crowded place on our map!',
        svg: buildDioramaSVG({
          backHill: '#B7D4C0',
          midLayer: `
            <polygon points="-10,96 58,26 124,96" fill="#9BB5C7" stroke="#4A3F35" stroke-width="1.8"/>
            <polygon points="116,96 184,24 250,96" fill="#8EAAC0" stroke="#4A3F35" stroke-width="1.8"/>`,
          mainLayer: `
            <path d="M0 90 Q120 104 240 88 L240 120 L0 120 Z" fill="#9BC9A8" stroke="#4A3F35" stroke-width="1.8"/>
            <path d="M114 94 Q122 106 106 120 L132 120 Q138 106 124 94 Z" fill="#8ECAE6" stroke="#4A3F35" stroke-width="1.5"/>`
        })
      },
      {
        id: 'book_shop', name: 'Book Shop', cost: 72,
        note: 'The quiet book shop on this street is the best place for careful readers!',
        svg: buildDioramaSVG({
          backHill: '#E3D5C5',
          mainLayer: `
            <rect x="50" y="30" width="140" height="72" rx="6" fill="#D8E8DC" stroke="#4A3F35" stroke-width="2"/>
            <rect x="66" y="38" width="108" height="16" rx="4" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.6"/>
            <text x="120" y="49" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#4A3F35">OLD BOOK SHOP</text>
            <rect x="66" y="62" width="52" height="30" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="72" y="68" width="10" height="18" fill="#C85A53"/><rect x="85" y="66" width="10" height="20" fill="#5B92BA"/><rect x="98" y="69" width="10" height="17" fill="#E9C46A"/>
            <rect x="134" y="62" width="38" height="40" fill="#8C6D53" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#D5C8B8" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'cave', name: 'Cave', cost: 78,
        note: 'Exploring a dark cave is more dangerous than visiting a sunny flower garden!',
        svg: buildDioramaSVG({
          backHill: '#B8B0A8',
          mainLayer: `
            <path d="M22 106 Q46 24 120 22 Q194 24 218 106 Z" fill="#9E958D" stroke="#4A3F35" stroke-width="2.2"/>
            <path d="M74 106 Q84 54 120 52 Q156 54 166 106 Z" fill="#3D352E" stroke="#4A3F35" stroke-width="2"/>
            <polygon points="94,55 100,68 106,54" fill="#C9C1B8"/>
            <polygon points="134,54 140,67 146,55" fill="#C9C1B8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#7D746C" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'castle', name: 'Castle', cost: 84,
        note: 'Shall we go to the castle? It is the most historical landmark in this town!',
        svg: buildDioramaSVG({
          backHill: '#C8DEC9',
          mainLayer: `
            <rect x="58" y="42" width="26" height="60" fill="#E8DFD1" stroke="#4A3F35" stroke-width="2"/>
            <polygon points="55,42 71,20 87,42" fill="#C85A53" stroke="#4A3F35" stroke-width="2"/>
            <rect x="156" y="42" width="26" height="60" fill="#E8DFD1" stroke="#4A3F35" stroke-width="2"/>
            <polygon points="153,42 169,20 185,42" fill="#C85A53" stroke="#4A3F35" stroke-width="2"/>
            <rect x="84" y="54" width="72" height="48" fill="#F4EDE2" stroke="#4A3F35" stroke-width="2"/>
            <path d="M108 102 L108 74 Q120 64 132 74 L132 102 Z" fill="#8C6D53" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#88B790" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'bridge', name: 'Bridge', cost: 90,
        note: 'The ancient stone bridge over the river is longer than the wooden bridge in the park.',
        svg: buildDioramaSVG({
          backHill: '#CBE2D0',
          midLayer: `<rect x="0" y="88" width="240" height="32" fill="#8ECAE6" stroke="#4A3F35" stroke-width="1.8"/>`,
          mainLayer: `
            <path d="M14 68 Q120 46 226 68 L226 102 L174 102 Q168 74 146 74 Q126 74 122 102 L118 102 Q114 74 94 74 Q72 74 66 102 L14 102 Z" fill="#DFD5C7" stroke="#4A3F35" stroke-width="2"/>
            <path d="M14 64 Q120 42 226 64" fill="none" stroke="#4A3F35" stroke-width="2.4"/>`
        })
      },
      {
        id: 'museum', name: 'Museum', cost: 96,
        note: 'It was great! The science museum is more modern and more exciting than a boring rainy day!',
        svg: buildDioramaSVG({
          backHill: '#D8E3EE',
          mainLayer: `
            <rect x="44" y="42" width="152" height="60" fill="#FFFDF9" stroke="#4A3F35" stroke-width="2"/>
            <path d="M76 42 Q120 12 164 42 Z" fill="#8ECAE6" stroke="#4A3F35" stroke-width="2"/>
            <rect x="64" y="56" width="24" height="28" fill="#E5DDFB" stroke="#4A3F35" stroke-width="1.6"/>
            <rect x="152" y="56" width="24" height="28" fill="#E5DDFB" stroke="#4A3F35" stroke-width="1.6"/>
            <rect x="106" y="66" width="28" height="36" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#CFC4B6" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'farm', name: 'Farm', cost: 102,
        note: 'Helping the kind farmers on the farm is more relaxing than shopping in a crowded city!',
        svg: buildDioramaSVG({
          backHill: '#CBE2D0',
          mainLayer: `
            <polygon points="56,52 106,26 156,52 156,102 56,102" fill="#C85A53" stroke="#4A3F35" stroke-width="2"/>
            <rect x="88" y="68" width="36" height="34" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.8"/>
            <line x1="88" y1="68" x2="124" y2="102" stroke="#4A3F35" stroke-width="1.6"/>
            <line x1="124" y1="68" x2="88" y2="102" stroke="#4A3F35" stroke-width="1.6"/>
            <rect x="164" y="42" width="24" height="60" rx="10" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.8"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#88B790" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      },
      {
        id: 'village', name: 'Village', cost: 108,
        note: 'Our charming village is smaller and friendlier than the giant capital city!',
        svg: buildDioramaSVG({
          backHill: '#C6DEC8',
          mainLayer: `
            <polygon points="36,64 62,42 88,64 88,102 36,102" fill="#FBE4D2" stroke="#4A3F35" stroke-width="1.8"/>
            <polygon points="94,56 122,32 150,56 150,102 94,102" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1.8"/>
            <polygon points="156,66 180,46 204,66 204,102 156,102" fill="#F6D8DF" stroke="#4A3F35" stroke-width="1.8"/>
            <rect x="114" y="76" width="16" height="26" fill="#C85A53" stroke="#4A3F35" stroke-width="1.6"/>`,
          frontLayer: `<rect x="0" y="102" width="240" height="18" fill="#9BC9A8" stroke="#4A3F35" stroke-width="1.8"/>`
        })
      }
    ];

    const PLACES = [...PLACES_PART_1, ...PLACES_PART_2].map(place => ({
      ...place,
      svg: buildTravelIllustration(place)
    }));
    const PLACE_MAP = Object.fromEntries(PLACES.map(p => [p.id, p]));

    /* Character Mood Emblem Overlay for Personality & Emotion Adjectives */
    function injectCharacterMood(baseSvg, mood) {
      if (!mood) return baseSvg;
      const icons = {
        confident: '😎', shy: '😊', nervous: '😰', embarrassed: '😳',
        careful: '🧐', kind: '🥰', selfish: '😤', brave: '🦸',
        friendly: '🤗', tidy: '✨', messy: '🎨', aggressive: '😠'
      };
      const badge = `<g transform="translate(18, 72)">
        <circle cx="18" cy="18" r="18" fill="#FFFDF9" stroke="#4A3F35" stroke-width="2.2"/>
        <text x="18" y="25" text-anchor="middle" font-size="20">${icons[mood] || '🧳'}</text>
      </g></svg>`;
      return baseSvg.replace('</svg>', badge);
    }

    /* =====================================================================
       4. UNIT 2 (YEAR 6) CHALLENGE BANK — PART A (IRREGULARS, THE LEAST, SPELLING)
       ===================================================================== */
    const QUESTIONS_PART_A = [
      // --- IRREGULARS: GOOD -> BETTER / THE BEST & BAD -> WORSE / THE WORST ---
      {
        category: 'irregular', type: 'comp', adj: 'good', answer: 'better', expr: 'On this street',
        before: 'The pastries at the small café are',
        after: 'than the snacks at the cinema!',
        places: [{ id: 'cafe', label: '5★ Bakery', win: true }, { id: 'cinema', label: '3★ Popcorn' }],
        distractors: ['gooder', 'the best'],
        stitch: ['better'], poolExtra: ['gooder', 'best', 'the'],
        hint: "'Good' is irregular! Comparative: good → better (+ than).",
        explain: "'Good' is irregular: good → better (comparative) → the best (superlative)."
      },
      {
        category: 'irregular', type: 'sup', adj: 'good', answer: 'the best', expr: 'In this town',
        before: 'It was great! The interactive science museum is',
        after: 'place to visit in this town!',
        places: [{ id: 'park', label: '4.2★' }, { id: 'museum', label: '🏆 5.0★ #1', win: true }, { id: 'bridge', label: '4.5★' }],
        distractors: ['better', 'the goodest'],
        stitch: ['the', 'best'], poolExtra: ['better', 'goodest'],
        hint: "'Good' is irregular! Superlative: good → the best.",
        explain: "'Good' becomes 'the best' in the superlative—never 'the goodest'!"
      },
      {
        category: 'irregular', type: 'comp', adj: 'bad', answer: 'worse', expr: 'On this street',
        before: 'Traffic near the busy bank is',
        after: 'than traffic in the quiet village!',
        places: [{ id: 'bank', label: 'Heavy traffic', win: true }, { id: 'village', label: 'Peaceful road' }],
        distractors: ['badder', 'the worst'],
        stitch: ['worse'], poolExtra: ['badder', 'worst', 'the'],
        hint: "'Bad' is irregular! Comparative: bad → worse (+ than).",
        explain: "'Bad' is irregular: bad → worse (comparative) → the worst (superlative)."
      },
      {
        category: 'irregular', type: 'sup', adj: 'bad', answer: 'the worst', expr: 'In this town',
        before: 'Getting lost inside a dark, wet cave was',
        after: 'experience of our school trip!',
        places: [{ id: 'forest', label: 'Muddy' }, { id: 'cave', label: '⚠️ Cold & dark', win: true }, { id: 'farm', label: 'Rainy' }],
        distractors: ['worse', 'the baddest'],
        stitch: ['the', 'worst'], poolExtra: ['worse', 'baddest'],
        hint: "'Bad' is irregular! Superlative: bad → the worst.",
        explain: "'Bad' becomes 'the worst' in the superlative!"
      },
      {
        category: 'irregular', type: 'comp', adj: 'good', answer: 'better', expr: 'Shall we go to ...?',
        before: 'Shall we go to the book shop? Its comic collection is',
        after: 'than the one at the hotel!',
        places: [{ id: 'book_shop', label: '500 Comics', win: true }, { id: 'hotel', label: '20 Magazines' }],
        distractors: ['more good', 'the best'],
        stitch: ['better'], poolExtra: ['more', 'good', 'best'],
        hint: "Irregular comparative of 'good' (+ than).",
        explain: "Use 'better' to compare two things with 'good'."
      },
      {
        category: 'irregular', type: 'sup', adj: 'bad', answer: 'the worst', expr: 'On this street',
        before: 'With broken chairs and cold soup, that old restaurant got',
        after: 'review on this street!',
        places: [{ id: 'cafe', label: '4★' }, { id: 'restaurant', label: '1★ (Lowest)', win: true }, { id: 'hotel', label: '4.5★' }],
        distractors: ['the baddest', 'worse'],
        stitch: ['the', 'worst'], poolExtra: ['baddest', 'worse'],
        hint: "Irregular superlative of 'bad': the + w_ _ _ _.",
        explain: "'Bad' changes completely to 'the worst' in the superlative."
      },

      // --- SUPERLATIVE OF INFERIORITY: THE LEAST + ADJECTIVE ---
      {
        category: 'irregular', type: 'least', adj: 'crowded', answer: 'the least crowded', expr: 'In this town',
        before: 'With only three hikers, the green valley is',
        after: 'place in this town!',
        places: [{ id: 'city', label: '5,000 people' }, { id: 'valley', label: '3 hikers (Lowest)', win: true }, { id: 'beach', label: '800 people' }],
        distractors: ['the most crowded', 'less crowded'],
        stitch: ['the', 'least', 'crowded'], poolExtra: ['most', 'crowdedest'],
        hint: "Superlative of inferiority: the + least + crowded.",
        explain: "Use 'the least + adjective' to show the lowest degree: the least crowded."
      },
      {
        category: 'irregular', type: 'least', adj: 'expensive', answer: 'the least expensive', expr: 'On this street',
        before: 'At only €2 per ticket, the village cinema is',
        after: 'entertainment on this street!',
        places: [{ id: 'theatre', label: '€25 ticket' }, { id: 'cinema', label: '€2 ticket (Lowest)', win: true }, { id: 'restaurant', label: '€18 menu' }],
        distractors: ['the most expensive', 'the expensivest'],
        stitch: ['the', 'least', 'expensive'], poolExtra: ['most', 'more'],
        hint: "Lowest price superlative: the + least + expensive.",
        explain: "'The least expensive' means the cheapest among three or more options."
      },
      {
        category: 'irregular', type: 'least', adj: 'dangerous', answer: 'the least dangerous', expr: 'In this town',
        before: 'Surrounded by soft grass and benches, the flower garden is',
        after: 'spot for little children!',
        places: [{ id: 'cave', label: 'Slippery rocks' }, { id: 'flower_garden', label: '100% Safe', win: true }, { id: 'forest', label: 'Steep trails' }],
        distractors: ['the most dangerous', 'less dangerous'],
        stitch: ['the', 'least', 'dangerous'], poolExtra: ['most', 'dangerouser'],
        hint: "Superlative of inferiority: the + least + dangerous.",
        explain: "Use 'the least dangerous' when comparing three places for the lowest level of danger."
      },
      {
        category: 'irregular', type: 'least', adj: 'boring', answer: 'the least boring', expr: 'It was great!',
        before: 'It was great! With live actors and music, the theatre was',
        after: 'activity of the weekend!',
        places: [{ id: 'bank', label: 'Long queue' }, { id: 'theatre', label: 'Thrilling show!', win: true }, { id: 'bridge', label: 'Quiet walk' }],
        distractors: ['the most boring', 'the boringest'],
        stitch: ['the', 'least', 'boring'], poolExtra: ['most', 'boringer'],
        hint: "Superlative of inferiority: the + least + boring.",
        explain: "'The least boring' uses 'the least + adjective' accurately."
      },

      // --- SPELLING RULES: -E, CVC DOUBLE CONSONANT & -Y -> -IER / -IEST ---
      {
        category: 'long', type: 'comp', adj: 'tidy', answer: 'tidier', expr: 'In this town',
        before: 'The careful librarian keeps the book shop',
        after: 'than the messy bike shop!',
        places: [{ id: 'book_shop', mood: 'tidy', label: 'Neat shelves', win: true }, { id: 'bike_shop', mood: 'messy', label: 'Tools everywhere' }],
        distractors: ['tidyer', 'the tidiest'],
        stitch: ['tid', 'ier'], poolExtra: ['yer', 'iest'],
        hint: "'Tidy' ends in consonant + -y → change y to i + -er!",
        explain: "Adjectives ending in consonant + y change -y to -ier: tidier."
      },
      {
        category: 'long', type: 'sup', adj: 'messy', answer: 'the messiest', expr: 'On this street',
        before: 'After the painting class, the farm workshop looked',
        after: 'room on this street!',
        places: [{ id: 'hotel', mood: 'tidy', label: 'Spotless' }, { id: 'farm', mood: 'messy', label: 'Paint splatters!', win: true }, { id: 'cafe', mood: 'careful', label: 'Clean' }],
        distractors: ['the messyest', 'messier'],
        stitch: ['the', 'mess', 'iest'], poolExtra: ['yest', 'ier'],
        hint: "'Messy' ends in consonant + -y → the mess_ _ _ _.",
        explain: "Change -y to -i and add -est: the messiest."
      },
      {
        category: 'long', type: 'comp', adj: 'shy', answer: 'shyer', expr: 'In this town',
        before: 'The new tourist at the museum is',
        after: 'than her confident brother!',
        places: [{ id: 'museum', mood: 'shy', label: 'Quiet visitor', win: true }, { id: 'theatre', mood: 'confident', label: 'Stage speaker' }],
        distractors: ['more shy', 'the shyest'],
        stitch: ['shy', 'er'], poolExtra: ['est', 'ier'],
        hint: "1-syllable 'shy' keeps the 'y': shy + -er!",
        explain: "'Shy' is a 1-syllable word that forms 'shyer' and 'the shyest'."
      },
      {
        category: 'long', type: 'comp', adj: 'hot', answer: 'hotter', expr: 'In this town',
        before: 'The sunny beach in July is',
        after: 'than the shady forest!',
        places: [{ id: 'beach', label: '35°C Sun', win: true }, { id: 'forest', label: '21°C Shade' }],
        distractors: ['hoter', 'the hottest'],
        stitch: ['hot', 't', 'er'], poolExtra: ['est', 'the'],
        hint: "CVC rule: h-o-t → double the 't' + -er!",
        explain: "'Hot' ends in Consonant-Vowel-Consonant, so double the 't': hotter."
      },
      {
        category: 'long', type: 'sup', adj: 'big', answer: 'the biggest', expr: 'In this town',
        before: 'With twenty towers, the royal castle is',
        after: 'building in this town!',
        places: [{ id: 'village', label: 'Small cottage' }, { id: 'castle', label: '20 Towers!', win: true }, { id: 'cafe', label: 'Cozy shop' }],
        distractors: ['the bigest', 'bigger'],
        stitch: ['the', 'big', 'g', 'est'], poolExtra: ['er', 'most'],
        hint: "CVC rule: b-i-g → double the 'g' + -est!",
        explain: "Double the final 'g' in 'big': the biggest."
      },
      {
        category: 'long', type: 'sup', adj: 'brave', answer: 'the bravest', expr: 'It was great!',
        before: 'The explorer who entered the dark cave alone was',
        after: 'person in our group!',
        places: [{ id: 'park', mood: 'nervous', label: 'Nervous' }, { id: 'cave', mood: 'brave', label: 'Heroic!', win: true }, { id: 'lake', mood: 'shy', label: 'Cautious' }],
        distractors: ['the braveest', 'braver'],
        stitch: ['the', 'brave', 'st'], poolExtra: ['est', 'r'],
        hint: "'Brave' already ends in -e → add -st (with 'the')!",
        explain: "Because 'brave' ends in -e, just add -st: the bravest."
      }
    ];

	/* =====================================================================
       5. UNIT 2 (YEAR 6) CHALLENGE BANK — PART B (ALL REMAINING ADJECTIVES)
       ===================================================================== */
    const QUESTIONS_PART_B = [
      // --- SHORT ADJECTIVES (1 SYLLABLE) ---
      {
        category: 'all', type: 'comp', adj: 'long', answer: 'longer', expr: 'In this town',
        before: "The stone bridge across the river is",
        after: "than the wooden path in the flower garden.",
        places: [{ id: 'bridge', label: '180 m long', win: true }, { id: 'flower_garden', label: '35 m path' }],
        distractors: ['more long', 'the longest'],
        stitch: ['long', 'er'], poolExtra: ['est', 'more'],
        hint: "Short 1-syllable adjective: long + -er.",
        explain: "'Long' is a short adjective, so add -er: longer."
      },
      {
        category: 'all', type: 'sup', adj: 'short', answer: 'the shortest', expr: 'On this street',
        before: "Taking the shortcut past the café is",
        after: "route to the train station on this street!",
        places: [{ id: 'park', label: '15 min walk' }, { id: 'cafe', label: '3 min shortcut!', win: true }, { id: 'bank', label: '10 min walk' }],
        distractors: ['shorter', 'the most short'],
        stitch: ['the', 'short', 'est'], poolExtra: ['er', 'most'],
        hint: "Superlative of short word: the + short + -est.",
        explain: "For short superlatives, use 'the' + adjective + -est: the shortest."
      },
      {
        category: 'all', type: 'comp', adj: 'fast', answer: 'faster', expr: 'Shall we go to ...?',
        before: "Shall we go to the bike shop? Riding a racing bike is",
        after: "than walking through the countryside!",
        places: [{ id: 'bike_shop', label: '30 km/h', win: true }, { id: 'countryside', label: '5 km/h walk' }],
        distractors: ['more fast', 'the fastest'],
        stitch: ['fast', 'er'], poolExtra: ['est', 'the'],
        hint: "1 syllable: fast + -er.",
        explain: "'Fast' becomes 'faster' when comparing two speeds."
      },
      {
        category: 'all', type: 'sup', adj: 'slow', answer: 'the slowest', expr: 'In this town',
        before: "The old tractor at the farm is",
        after: "vehicle in this town!",
        places: [{ id: 'city', label: 'Fast bus' }, { id: 'farm', label: '12 km/h tractor', win: true }, { id: 'bike_shop', label: 'Sport bike' }],
        distractors: ['slower', 'the most slow'],
        stitch: ['the', 'slow', 'est'], poolExtra: ['er', 'more'],
        hint: "Superlative: the + slow + -est.",
        explain: "'Slow' is a 1-syllable adjective: the slowest."
      },
      {
        category: 'all', type: 'comp', adj: 'light', answer: 'lighter', expr: 'On this street',
        before: "A paperback novel from the book shop is",
        after: "than a heavy stone from the cave!",
        places: [{ id: 'book_shop', label: '250 g book', win: true }, { id: 'cave', label: '4 kg rock' }],
        distractors: ['the lightest', 'more light'],
        stitch: ['light', 'er'], poolExtra: ['est', 'the'],
        hint: "Short adjective: light + -er.",
        explain: "'Light' adds -er: lighter."
      },
      {
        category: 'long', type: 'sup', adj: 'heavy', answer: 'the heaviest', expr: 'In this town',
        before: "The ancient iron door at the castle is",
        after: "gate in this town!",
        places: [{ id: 'village', label: 'Wood door' }, { id: 'castle', label: '900 kg iron!', win: true }, { id: 'bank', label: 'Steel door' }],
        distractors: ['the heavyest', 'heavier'],
        stitch: ['the', 'heav', 'iest'], poolExtra: ['yest', 'ier'],
        hint: "'Heavy' ends in consonant + -y → change y to i + -est!",
        explain: "'Heavy' becomes 'the heaviest' (-y changes to -iest)."
      },
      {
        category: 'all', type: 'comp', adj: 'strong', answer: 'stronger', expr: 'In this town',
        before: "The brick walls of the bank are",
        after: "than the wooden fences on the farm.",
        places: [{ id: 'bank', label: 'Thick stone', win: true }, { id: 'farm', label: 'Wood fence' }],
        distractors: ['the strongest', 'more strong'],
        stitch: ['strong', 'er'], poolExtra: ['est', 'the'],
        hint: "1 syllable: strong + -er.",
        explain: "Add -er to 'strong': stronger."
      },
      {
        category: 'all', type: 'sup', adj: 'weak', answer: 'the weakest', expr: 'In this town',
        before: "After climbing the steep valley, the tired hiker felt",
        after: "person in the team!",
        places: [{ id: 'castle', mood: 'brave', label: 'Energetic' }, { id: 'valley', mood: 'nervous', label: 'Exhausted', win: true }, { id: 'park', mood: 'confident', label: 'Rested' }],
        distractors: ['weaker', 'the most weak'],
        stitch: ['the', 'weak', 'est'], poolExtra: ['er', 'most'],
        hint: "Superlative: the + weak + -est.",
        explain: "'Weak' is 1 syllable: the weakest."
      },
      {
        category: 'all', type: 'comp', adj: 'small', answer: 'smaller', expr: 'In this town',
        before: "Our peaceful village is much",
        after: "than the busy capital city!",
        places: [{ id: 'village', label: '400 people', win: true }, { id: 'city', label: '900,000 people' }],
        distractors: ['the smallest', 'more small'],
        stitch: ['small', 'er'], poolExtra: ['est', 'the'],
        hint: "Short adjective: small + -er.",
        explain: "'Small' adds -er: smaller."
      },
      {
        category: 'all', type: 'sup', adj: 'cold', answer: 'the coldest', expr: 'In this town',
        before: "In January, the mountain lake is",
        after: "place to swim in this town!",
        places: [{ id: 'beach', label: '14°C' }, { id: 'lake', label: '2°C Ice water!', win: true }, { id: 'hotel', label: '26°C Pool' }],
        distractors: ['colder', 'the most cold'],
        stitch: ['the', 'cold', 'est'], poolExtra: ['er', 'most'],
        hint: "Superlative: the + cold + -est.",
        explain: "'Cold' becomes 'the coldest' in the superlative."
      },
      {
        category: 'all', type: 'sup', adj: 'tall', answer: 'the tallest', expr: 'In this town',
        before: "Standing 90 meters high, the clock tower near the museum is",
        after: "tower in this town!",
        places: [{ id: 'cinema', label: '20 m' }, { id: 'museum', label: '90 m Tower!', win: true }, { id: 'theatre', label: '35 m' }],
        distractors: ['taller', 'the most tall'],
        stitch: ['the', 'tall', 'est'], poolExtra: ['er', 'more'],
        hint: "Short adjective superlative: the + tall + -est.",
        explain: "Use 'the tallest' for 1-syllable superlatives."
      },
      {
        category: 'all', type: 'comp', adj: 'cheap', answer: 'cheaper', expr: 'On this street',
        before: "A sandwich at the corner café is",
        after: "than dinner at the luxury restaurant!",
        places: [{ id: 'cafe', label: '€4 Sandwich', win: true }, { id: 'restaurant', label: '€24 Dinner' }],
        distractors: ['more cheap', 'the cheapest'],
        stitch: ['cheap', 'er'], poolExtra: ['est', 'more'],
        hint: "'Cheap' is 1 syllable: cheap + -er.",
        explain: "'Cheap' takes -er in the comparative: cheaper."
      },
      {
        category: 'all', type: 'sup', adj: 'kind', answer: 'the kindest', expr: 'In this town',
        before: "The baker who shares free biscuits outside the café is",
        after: "neighbor in this town!",
        places: [{ id: 'bank', mood: 'careful', label: 'Polite' }, { id: 'cafe', mood: 'kind', label: 'Super generous!', win: true }, { id: 'book_shop', mood: 'friendly', label: 'Helpful' }],
        distractors: ['kinder', 'the most kind'],
        stitch: ['the', 'kind', 'est'], poolExtra: ['er', 'most'],
        hint: "'Kind' is 1 syllable: the + kind + -est.",
        explain: "'Kind' becomes 'the kindest' in the superlative."
      },
      {
        category: 'long', type: 'comp', adj: 'friendly', answer: 'friendlier', expr: 'In this town',
        before: "The tour guide at the farm is",
        after: "than the grumpy guard at the old bridge!",
        places: [{ id: 'farm', mood: 'friendly', label: 'Warm welcome!', win: true }, { id: 'bridge', mood: 'aggressive', label: 'Grumpy' }],
        distractors: ['friendlyer', 'the friendliest'],
        stitch: ['friendl', 'ier'], poolExtra: ['yer', 'iest'],
        hint: "'Friendly' ends in consonant + -y → change y to i + -er!",
        explain: "Change -y to -i and add -er: friendlier."
      },

      // --- LONG ADJECTIVES (2+ SYLLABLES: more ... / the most ...) ---
      {
        category: 'long', type: 'sup', adj: 'historical', answer: 'the most historical', expr: 'In this town',
        before: "Built 800 years ago, the stone castle is",
        after: "monument in this town!",
        places: [{ id: 'cinema', label: 'Built 2020' }, { id: 'castle', label: 'Built 1226!', win: true }, { id: 'hotel', label: 'Built 1995' }],
        distractors: ['more historical', 'the historicalest'],
        stitch: ['the', 'most', 'historical'], poolExtra: ['more', 'historicalest'],
        hint: "Long adjective (4 syllables) → the + most + historical.",
        explain: "Long adjectives use 'the most' in the superlative: the most historical."
      },
      {
        category: 'long', type: 'comp', adj: 'modern', answer: 'more modern', expr: 'On this street',
        before: "The glass science museum is",
        after: "than the old stone bridge!",
        places: [{ id: 'museum', label: '2025 Design', win: true }, { id: 'bridge', label: '16th Century' }],
        distractors: ['moderner', 'the most modern'],
        stitch: ['more', 'modern'], poolExtra: ['most', 'moderner'],
        hint: "'Modern' (2 syllables) uses 'more': more + modern.",
        explain: "'Modern' takes 'more' in comparatives: more modern."
      },
      {
        category: 'long', type: 'comp', adj: 'beautiful', answer: 'more beautiful', expr: 'It was great!',
        before: "It was great! The colorful flower garden is",
        after: "than the grey city parking lot!",
        places: [{ id: 'flower_garden', label: 'Blooming roses', win: true }, { id: 'city', label: 'Concrete street' }],
        distractors: ['beautifuler', 'the most beautiful'],
        stitch: ['more', 'beautiful'], poolExtra: ['most', 'beautifuler'],
        hint: "Long adjective → more + beautiful.",
        explain: "'Beautiful' has 3 syllables, so use 'more beautiful'."
      },
      {
        category: 'long', type: 'sup', adj: 'exciting', answer: 'the most exciting', expr: 'Shall we go to ...?',
        before: "Shall we go to the adventure park? Riding the zip-line is",
        after: "activity of the holidays!",
        places: [{ id: 'book_shop', label: 'Quiet reading' }, { id: 'park', label: 'Zip-line thrill!', win: true }, { id: 'lake', label: 'Boat ride' }],
        distractors: ['more exciting', 'the excitingest'],
        stitch: ['the', 'most', 'exciting'], poolExtra: ['more', 'excitingest'],
        hint: "Long superlative → the + most + exciting.",
        explain: "Use 'the most' before long adjectives: the most exciting."
      },
      {
        category: 'long', type: 'sup', adj: 'famous', answer: 'the most famous', expr: 'In this town',
        before: "Everyone around the world knows our royal theatre—it is",
        after: "stage in this town!",
        places: [{ id: 'bike_shop', label: 'Local shop' }, { id: 'theatre', label: 'World-famous!', win: true }, { id: 'farm', label: 'Country barn' }],
        distractors: ['more famous', 'the famousest'],
        stitch: ['the', 'most', 'famous'], poolExtra: ['more', 'famousest'],
        hint: "2-syllable adjective 'famous' → the + most + famous.",
        explain: "'Famous' uses 'more famous' and 'the most famous'."
      },
      {
        category: 'long', type: 'comp', adj: 'relaxing', answer: 'more relaxing', expr: 'It was great!',
        before: "Reading a book beside the quiet lake is",
        after: "than shopping in a noisy city!",
        places: [{ id: 'lake', label: 'Gentle waves', win: true }, { id: 'city', label: 'Loud horns' }],
        distractors: ['relaxinger', 'the most relaxing'],
        stitch: ['more', 'relaxing'], poolExtra: ['most', 'relaxinger'],
        hint: "Long adjective → more + relaxing.",
        explain: "Use 'more relaxing' to compare two activities."
      },
      {
        category: 'long', type: 'comp', adj: 'frightening', answer: 'more frightening', expr: 'In this town',
        before: "Walking in the dark forest at midnight is",
        after: "than visiting the sunny beach!",
        places: [{ id: 'forest', label: 'Spooky shadows', win: true }, { id: 'beach', label: 'Sunny waves' }],
        distractors: ['frighteninger', 'the most frightening'],
        stitch: ['more', 'frightening'], poolExtra: ['most', 'frighteninger'],
        hint: "3-syllable adjective → more + frightening.",
        explain: "'Frightening' is a long adjective: more frightening."
      },
      {
        category: 'long', type: 'comp', adj: 'confident', answer: 'more confident', expr: 'It was great!',
        before: "On the theatre stage, the lead actor felt",
        after: "than the shy beginner!",
        places: [{ id: 'theatre', mood: 'confident', label: 'Bold speaker', win: true }, { id: 'cinema', mood: 'shy', label: 'Quiet seat' }],
        distractors: ['confidenter', 'the most confident'],
        stitch: ['more', 'confident'], poolExtra: ['most', 'confidenter'],
        hint: "3-syllable adjective → more + confident.",
        explain: "Use 'more' before long adjectives like 'confident': more confident."
      },
      {
        category: 'long', type: 'sup', adj: 'nervous', answer: 'the most nervous', expr: 'In this town',
        before: "Before entering the steep underground cave, Leo was",
        after: "explorer in the group!",
        places: [{ id: 'park', mood: 'friendly', label: 'Calm' }, { id: 'cave', mood: 'nervous', label: 'Shaking knees!', win: true }, { id: 'castle', mood: 'brave', label: 'Fearless' }],
        distractors: ['more nervous', 'the nervousest'],
        stitch: ['the', 'most', 'nervous'], poolExtra: ['more', 'nervousest'],
        hint: "2-syllable 'nervous' → the + most + nervous.",
        explain: "'Nervous' forms its superlative with 'the most': the most nervous."
      },
      {
        category: 'long', type: 'comp', adj: 'embarrassed', answer: 'more embarrassed', expr: 'In this town',
        before: "When he spilled juice at the quiet restaurant, Tom felt",
        after: "than his laughing friend!",
        places: [{ id: 'restaurant', mood: 'embarrassed', label: 'Blushing red!', win: true }, { id: 'park', mood: 'friendly', label: 'Smiling' }],
        distractors: ['embarrasseder', 'the most embarrassed'],
        stitch: ['more', 'embarrassed'], poolExtra: ['most', 'embarrasseder'],
        hint: "Long adjective → more + embarrassed.",
        explain: "'Embarrassed' is a long adjective, so use 'more embarrassed'."
      },
      {
        category: 'long', type: 'sup', adj: 'careful', answer: 'the most careful', expr: 'In this town',
        before: "Checking every map and compass at the museum, Clara is",
        after: "traveler on our trip!",
        places: [{ id: 'farm', mood: 'messy', label: 'Forgetful' }, { id: 'museum', mood: 'careful', label: '100% Prepared!', win: true }, { id: 'beach', mood: 'shy', label: 'Relaxed' }],
        distractors: ['more careful', 'the carefullest'],
        stitch: ['the', 'most', 'careful'], poolExtra: ['more', 'carefullest'],
        hint: "2-syllable 'careful' → the + most + careful.",
        explain: "'Careful' takes 'the most' in the superlative: the most careful."
      },
      {
        category: 'long', type: 'comp', adj: 'aggressive', answer: 'more aggressive', expr: 'In this town',
        before: "The noisy watchdog outside the farm was",
        after: "than the gentle sheep in the valley!",
        places: [{ id: 'farm', mood: 'aggressive', label: 'Loud barking', win: true }, { id: 'valley', mood: 'friendly', label: 'Gentle sheep' }],
        distractors: ['aggressiver', 'the most aggressive'],
        stitch: ['more', 'aggressive'], poolExtra: ['most', 'aggressiver'],
        hint: "3-syllable adjective → more + aggressive.",
        explain: "Use 'more' with long adjectives: more aggressive."
      },
      {
        category: 'long', type: 'sup', adj: 'selfish', answer: 'the most selfish', expr: 'On this street',
        before: "Refusing to share the last bench in the park was",
        after: "action on this street!",
        places: [{ id: 'cafe', mood: 'kind', label: 'Sharing' }, { id: 'park', mood: 'selfish', label: 'Won’t share!', win: true }, { id: 'book_shop', mood: 'friendly', label: 'Welcoming' }],
        distractors: ['more selfish', 'the selfishest'],
        stitch: ['the', 'most', 'selfish'], poolExtra: ['more', 'selfishest'],
        hint: "2-syllable 'selfish' → the + most + selfish.",
        explain: "'Selfish' uses 'the most' in the superlative: the most selfish."
      }
    ];

    const QUESTIONS = [...QUESTIONS_PART_A, ...QUESTIONS_PART_B];

    /* =====================================================================
       6. POSTCARD PROOFREADER DECK (MODE 4: SPOT & FIX GRAMMAR MISTAKES)
       ===================================================================== */
    const PROOFREADER_CARDS = [
      {
        adj: 'historical', expr: 'In this town', isValid: false,
        text: "Shall we go to the castle? It is <u style='color:#C85A53;'>more historicaler</u> than the cinema in this town!",
        places: [{ id: 'castle', label: '13th Century', win: true }, { id: 'cinema', label: 'Modern' }],
        answer: 'more historical',
        options: ['more historical', 'the most historical', 'historicaler'],
        explain: "Never combine 'more' and '-er'! Use 'more historical' for long adjectives."
      },
      {
        adj: 'good', expr: 'On this street', isValid: true,
        text: "It was great! The cozy café on this street serves <u style='color:#1E6B43;'>the best</u> hot chocolate in town!",
        places: [{ id: 'cafe', label: '5★ #1 Café', win: true }, { id: 'restaurant', label: '4★' }, { id: 'hotel', label: '4.5★' }],
        answer: 'the best',
        options: ['the best', 'better', 'the goodest'],
        explain: "Approved! 'The best' is the exact irregular superlative of 'good'."
      },
      {
        adj: 'bad', expr: 'In this town', isValid: false,
        text: "Getting stuck in the rainy forest was <u style='color:#C85A53;'>the baddest</u> day of our holiday!",
        places: [{ id: 'beach', label: 'Sunny' }, { id: 'forest', label: 'Stormy!', win: true }, { id: 'park', label: 'Cloudy' }],
        answer: 'the worst',
        options: ['the worst', 'worse', 'more bad'],
        explain: "'Bad' is irregular! Its superlative is 'the worst', never 'the baddest'."
      },
      {
        adj: 'crowded', expr: 'The least + adjective', isValid: true,
        text: "The emerald valley is <u style='color:#1E6B43;'>the least crowded</u> place in this town on Sunday mornings.",
        places: [{ id: 'city', label: 'Packed' }, { id: 'valley', label: 'Peaceful (Lowest)', win: true }, { id: 'beach', label: 'Busy' }],
        answer: 'the least crowded',
        options: ['the least crowded', 'the most crowded', 'less crowded'],
        explain: "Approved! 'The least + adjective' is used accurately for the lowest degree."
      },
      {
        adj: 'cheap', expr: 'On this street', isValid: false,
        text: "Buying a postcard at the book shop is <u style='color:#C85A53;'>more cheap</u> than buying one at the museum!",
        places: [{ id: 'book_shop', label: '€1 Card', win: true }, { id: 'museum', label: '€5 Card' }],
        answer: 'cheaper',
        options: ['cheaper', 'the cheapest', 'more cheaper'],
        explain: "'Cheap' is a 1-syllable adjective, so use 'cheaper' instead of 'more cheap'."
      },
      {
        adj: 'tidy', expr: 'On this street', isValid: false,
        text: "The new hotel has <u style='color:#C85A53;'>the tidyest</u> rooms on this street!",
        places: [{ id: 'farm', label: 'Muddy' }, { id: 'hotel', label: 'Spotless!', win: true }, { id: 'bike_shop', label: 'Oily' }],
        answer: 'the tidiest',
        options: ['the tidiest', 'tidier', 'the most tidy'],
        explain: "Remember to change -y to -i before adding -est: 'the tidiest'!"
      },
      {
        adj: 'good', expr: 'Shall we go to ...?', isValid: false,
        text: "Shall we go to the flower garden? Its spring colors are <u style='color:#C85A53;'>gooder</u> than the grey bank!",
        places: [{ id: 'flower_garden', label: 'Colorful!', win: true }, { id: 'bank', label: 'Grey stone' }],
        answer: 'better',
        options: ['better', 'the best', 'more good'],
        explain: "'Good' is irregular: use 'better' (+ than), never 'gooder'!"
      },
      {
        adj: 'relaxing', expr: 'It was great!', isValid: true,
        text: "It was great! Watching sunset by the lake was <u style='color:#1E6B43;'>more relaxing</u> than shopping in the city.",
        places: [{ id: 'lake', label: 'Calm sunset', win: true }, { id: 'city', label: 'Busy traffic' }],
        answer: 'more relaxing',
        options: ['more relaxing', 'the most relaxing', 'relaxinger'],
        explain: "Approved! 'More relaxing' is the accurate comparative for a long adjective."
      }
    ];

	/* =====================================================================
       7. ATELIER STATE, PROGRESS & 5-MODE CONTROLLER
       ===================================================================== */
    const STORAGE_KEY = 'storybook_travel_atelier_y6_v1';
    const State = {
      buttons: 0,
      focus: 'all',
      mode: 'quiz',
      deck: [],
      roundIdx: 0,
      totalRounds: 10,
      score: 0,
      streak: 0,
      sessionSeals: 0,
      answered: false,
      stitchSelected: [],
      stitchPoolItems: [],
      expressTimer: null,
      expressTimeLeft: 100
    };

    const STAMPED = new Set();

    function loadProgress() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.buttons === 'number') State.buttons = parsed.buttons;
          if (Array.isArray(parsed.stamped)) parsed.stamped.forEach(s => STAMPED.add(s));
        }
      } catch (e) {}
    }

    function saveProgress() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ buttons: State.buttons, stamped: [...STAMPED] }));
      } catch (e) {}
    }

    function getUnlockedCount() {
      return PLACES.filter(p => State.buttons >= p.cost).length;
    }

    function updateHeaderUI() {
      document.getElementById('btn-count').textContent = State.buttons;
      const unlocked = getUnlockedCount();
      document.getElementById('unlocked-count').textContent = unlocked;
      document.getElementById('modal-unlocked-count').textContent = unlocked;
    }

    function setAtmosphere(theme) {
      SoundFX.pageTurn();
      document.body.className = 'theme-' + theme;
      document.querySelectorAll('.atm-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.getElementById('atm-' + theme);
      if (activeBtn) activeBtn.classList.add('active');
    }

    function setGrammarFocus(focus) {
      SoundFX.pageTurn();
      State.focus = focus;
      document.querySelectorAll('.focus-pill').forEach(p => p.classList.remove('active'));
      const activePill = document.getElementById('focus-' + focus);
      if (activePill) activePill.classList.add('active');
    }

    function renderHeroDioramas() {
      const featured = ['castle', 'flower_garden', 'bridge', 'lake', 'village'];
      document.getElementById('hero-diorama-strip').innerHTML = featured
        .map(id => `<div class="mini-diorama-card" title="${PLACE_MAP[id].name}">${PLACE_MAP[id].svg}</div>`)
        .join('');
    }

    function showScreen(screenId) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(screenId).classList.add('active');
    }

    function goHome() {
      clearInterval(State.expressTimer);
      SoundFX.pageTurn();
      showScreen('screen-home');
    }

    function toggleSound() {
      const isMuted = SoundFX.toggleMute();
      document.getElementById('sound-icon').textContent = isMuted ? '🔇' : '🔊';
      document.getElementById('sound-label').textContent = isMuted ? 'Muted' : 'Audio On';
      if (!isMuted) SoundFX.pageTurn();
    }

    /* --- PASSPORT & FIELD GUIDE MODALS --- */
    function openPassportModal() {
      SoundFX.pageTurn();
      const grid = document.getElementById('passport-grid');
      grid.innerHTML = PLACES.map(p => {
        const unlocked = State.buttons >= p.cost;
        return `
          <div class="passport-card ${unlocked ? '' : 'locked'}" onclick="clickPassportCard('${p.id}')">
            <div style="width:100%; height:72px; border-radius:10px; overflow:hidden; border:1.5px solid var(--ink-sepia);">
              ${p.svg}
            </div>
            <strong style="font-family:var(--font-display); font-size:0.95rem;">${p.name}</strong>
            <span style="font-size:0.76rem; font-weight:800; color:var(--ink-muted);">
              ${unlocked ? (STAMPED.has(p.id) ? '✅ Stamped' : '✨ New! Tap to stamp') : `🔒 ${p.cost} Seals`}
            ${unlocked && STAMPED.has(p.id) ? `<button type="button" class="pg-open" onclick="event.stopPropagation();openPostcardPlayground('${p.id}')">🎮 Explore postcard</button>` : ''}
            </span>
          </div>`;
      }).join('');
      document.getElementById('modal-passport').classList.add('open');
    }

    /* --- PLAYABLE POSTCARDS: open a sealed postcard and play with the objects inside --- */
    const POSTCARD_TOYS = {
      bike_shop: {
        layer: `<g class="toy toy-bike" data-toy="bike">
          <circle cx="14" cy="106" r="8" fill="none" stroke="#4A3F35" stroke-width="2.2"/>
          <circle cx="40" cy="106" r="8" fill="none" stroke="#4A3F35" stroke-width="2.2"/>
          <path d="M14 106 L26 90 L40 106 M26 90 L36 82 L40 106 M22 90 L14 106" fill="none" stroke="#C85A53" stroke-width="2.4" stroke-linecap="round"/>
        </g>`,
        toys: [{ id: 'bike', label: '🚲 Move the bicycle' }]
      },
      castle: {
        layer: `<g class="toy toy-door" data-toy="door">
          <rect x="108" y="74" width="24" height="28" fill="#8C6D53" stroke="#4A3F35" stroke-width="1.8"/>
          <circle cx="128" cy="90" r="1.6" fill="#E9C46A"/>
        </g>`,
        toys: [{ id: 'door', label: '🚪 Open the door' }]
      },
      cinema: {
        layer: `<g class="toy toy-marquee" data-toy="lights">
          <circle class="toy-bulb" cx="70" cy="32" r="3" fill="#FFD166" stroke="#4A3F35" stroke-width="1"/>
          <circle class="toy-bulb" cx="96" cy="32" r="3" fill="#FFD166" stroke="#4A3F35" stroke-width="1"/>
          <circle class="toy-bulb" cx="120" cy="32" r="3" fill="#FFD166" stroke="#4A3F35" stroke-width="1"/>
          <circle class="toy-bulb" cx="144" cy="32" r="3" fill="#FFD166" stroke="#4A3F35" stroke-width="1"/>
          <circle class="toy-bulb" cx="170" cy="32" r="3" fill="#FFD166" stroke="#4A3F35" stroke-width="1"/>
        </g>`,
        toys: [{ id: 'lights', label: '💡 Light the marquee' }]
      },
      flower_garden: {
        layer: `<g class="toy toy-bees" data-toy="bees">
          <ellipse cx="60" cy="56" rx="5" ry="3.6" fill="#FFD166" stroke="#4A3F35" stroke-width="1.4"/>
          <path d="M57 52 Q60 42 64 52" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1"/>
          <ellipse cx="150" cy="48" rx="5" ry="3.6" fill="#FFD166" stroke="#4A3F35" stroke-width="1.4"/>
          <path d="M147 44 Q150 34 154 44" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1"/>
        </g>`,
        toys: [{ id: 'bees', label: '🐝 Call the bees' }]
      },
      countryside: {
        layer: `<g class="toy toy-apples" data-toy="apples">
          <circle cx="48" cy="64" r="3.5" fill="#C85A53" stroke="#4A3F35" stroke-width="1.2"/>
          <circle cx="62" cy="60" r="3.5" fill="#C85A53" stroke="#4A3F35" stroke-width="1.2"/>
          <circle cx="56" cy="74" r="3.5" fill="#C85A53" stroke="#4A3F35" stroke-width="1.2"/>
        </g>`,
        toys: [{ id: 'apples', label: '🍎 Shake the tree' }]
      },
      beach: {
        layer: `<g class="toy toy-ball" data-toy="ball">
          <circle cx="186" cy="98" r="8" fill="#C85A53" stroke="#4A3F35" stroke-width="1.6"/>
          <path d="M179 98 Q186 90 193 98" fill="none" stroke="#FFFDF9" stroke-width="1.6"/>
        </g>`,
        toys: [{ id: 'ball', label: '🏐 Bounce the ball' }]
      },
      city: {
        layer: `<g class="toy toy-car" data-toy="car"><rect x="6" y="100" width="26" height="10" rx="3" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.4"/><circle cx="12" cy="111" r="3" fill="#4A3F35"/><circle cx="26" cy="111" r="3" fill="#4A3F35"/></g>`,
        toys: [{ id: 'car', label: '🚗 Start the car' }]
      },
      cafe: {
        layer: `<g class="toy toy-steam" data-toy="steam"><path d="M82 62 Q76 52 82 42 Q88 32 82 22" fill="none" stroke="#4A3F35" stroke-width="1.6" stroke-linecap="round"/><path d="M96 62 Q90 52 96 42" fill="none" stroke="#4A3F35" stroke-width="1.6" stroke-linecap="round"/></g>`,
        toys: [{ id: 'steam', label: '☕ Warm the chocolate' }]
      },
      restaurant: {
        layer: `<g class="toy toy-swing" data-toy="lamp"><line x1="120" y1="40" x2="120" y2="54" stroke="#4A3F35" stroke-width="1.4"/><circle cx="120" cy="60" r="6" fill="#FFD166" stroke="#4A3F35" stroke-width="1.4"/></g>`,
        toys: [{ id: 'lamp', label: '🏮 Swing the lantern' }]
      },
      bank: {
        layer: `<g class="toy toy-coin" data-toy="coin"><circle cx="150" cy="96" r="6" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.4"/></g>`,
        toys: [{ id: 'coin', label: '🪙 Toss a coin' }]
      },
      theatre: {
        layer: `<g class="toy toy-curtain" data-toy="curtain"><rect x="74" y="40" width="22" height="62" fill="#8E2F3B" stroke="#4A3F35" stroke-width="1.4"/></g>`,
        toys: [{ id: 'curtain', label: '🎭 Open the curtains' }]
      },
      hotel: {
        layer: `<g class="toy toy-windows" data-toy="windows"><rect x="112" y="36" width="16" height="14" fill="#FFD166" stroke="#4A3F35" stroke-width="1.2"/><rect x="156" y="58" width="16" height="14" fill="#FFD166" stroke="#4A3F35" stroke-width="1.2"/></g>`,
        toys: [{ id: 'windows', label: '💡 Switch on the lights' }]
      },
      park: {
        layer: `<g class="toy toy-kite" data-toy="kite"><path d="M204 20 L210 28 L204 38 L198 28 Z" fill="#E5DDFB" stroke="#4A3F35" stroke-width="1.4"/><line x1="204" y1="38" x2="196" y2="62" stroke="#4A3F35" stroke-width="1"/></g>`,
        toys: [{ id: 'kite', label: '🪁 Fly the kite' }]
      },
      lake: {
        layer: `<g class="toy toy-fish" data-toy="fish"><path d="M100 104 Q108 96 116 104 Q108 112 100 104 Z" fill="#E9C46A" stroke="#4A3F35" stroke-width="1.2"/><circle cx="106" cy="103" r="1" fill="#4A3F35"/></g>`,
        toys: [{ id: 'fish', label: '🐟 Make the fish jump' }]
      },
      forest: {
        layer: `<g class="toy toy-owl" data-toy="owl"><ellipse cx="160" cy="88" rx="7" ry="8" fill="#B8926A" stroke="#4A3F35" stroke-width="1.4"/><circle cx="157" cy="86" r="2" fill="#FFF6CC"/><circle cx="163" cy="86" r="2" fill="#FFF6CC"/></g>`,
        toys: [{ id: 'owl', label: '🦉 Wake the owl' }]
      },
      valley: {
        layer: `<g class="toy toy-bird" data-toy="bird"><path d="M60 40 Q66 34 72 40 Q78 34 84 40" fill="none" stroke="#4A3F35" stroke-width="1.6" stroke-linecap="round"/></g>`,
        toys: [{ id: 'bird', label: '🐦 Call the bird' }]
      },
      book_shop: {
        layer: `<g class="toy toy-book" data-toy="book"><rect x="200" y="96" width="18" height="12" rx="1" fill="#5B92BA" stroke="#4A3F35" stroke-width="1.2"/></g>`,
        toys: [{ id: 'book', label: '📖 Turn the pages' }]
      },
      cave: {
        layer: `<g class="toy toy-bat" data-toy="bat"><path d="M112 40 Q116 36 120 40 Q124 36 128 40 Q124 46 120 43 Q116 46 112 40 Z" fill="#4A3F35"/></g>`,
        toys: [{ id: 'bat', label: '🦇 Wake the bats' }]
      },
      bridge: {
        layer: `<g class="toy toy-boat" data-toy="boat"><path d="M30 104 L54 104 L50 110 L34 110 Z" fill="#C85A53" stroke="#4A3F35" stroke-width="1.2"/></g>`,
        toys: [{ id: 'boat', label: '⛵ Sail under the bridge' }]
      },
      museum: {
        layer: `<g class="toy toy-spin" data-toy="globe"><circle cx="186" cy="92" r="9" fill="#8ECAE6" stroke="#4A3F35" stroke-width="1.6"/><path d="M186 83 Q180 92 186 101 Q192 92 186 83" fill="none" stroke="#4A3F35" stroke-width="1"/></g>`,
        toys: [{ id: 'globe', label: '🌍 Spin the globe' }]
      },
      farm: {
        layer: `<g class="toy toy-spin" data-toy="pinwheel"><line x1="200" y1="84" x2="200" y2="102" stroke="#4A3F35" stroke-width="1.4"/><circle cx="200" cy="80" r="7" fill="#F6D8DF" stroke="#4A3F35" stroke-width="1.2"/></g>`,
        toys: [{ id: 'pinwheel', label: '🌀 Turn the weather vane' }]
      },
      village: {
        layer: `<g class="toy toy-steam" data-toy="smoke"><circle cx="60" cy="34" r="3" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1"/><circle cx="64" cy="26" r="4" fill="#FFFDF9" stroke="#4A3F35" stroke-width="1"/></g>`,
        toys: [{ id: 'smoke', label: '💨 Light the fireplace' }]
      }
    };

    const PG = { id: null, used: new Set(), done: false };

    (function injectPlaygroundStyles() {
      const s = document.createElement('style');
      s.textContent = `
        .pg-sheet{max-width:720px}
        .pg-stage{border-radius:18px;overflow:hidden;border:3px solid var(--ink);background:linear-gradient(#cbe4f6,#fff7e8)}
        .pg-stage svg{width:100%;height:auto;display:block}
        .pg-stage .toy{cursor:pointer;transition:transform .8s cubic-bezier(.3,1.3,.5,1),opacity .6s}
        .pg-stage .toy:hover{filter:drop-shadow(0 0 4px #E9C46A)}
        .pg-stage .toy-door{transform-box:fill-box;transform-origin:left center}
        .pg-stage .toy-door.on{transform:scaleX(.12)}
        .pg-stage .toy-bike{transition:transform 1s ease-in-out}
        .pg-stage .toy-bike.on{transform:translateX(150px)}
        .pg-stage .toy-marquee.on .toy-bulb{animation:pgBlink .5s steps(2,start) infinite}
        .pg-stage .toy-apples.on{transform:translateY(42px);opacity:0}
        .pg-stage .toy-car{transition:transform 1.2s ease-in-out}
        .pg-stage .toy-car.on{transform:translateX(190px)}
        .pg-stage .toy-steam.on{animation:pgRise 1.4s ease-in-out infinite}
        .pg-stage .toy-swing{transform-box:fill-box;transform-origin:top center}
        .pg-stage .toy-swing.on{animation:pgSwing 1.2s ease-in-out infinite alternate}
        .pg-stage .toy-coin{transform-box:fill-box;transform-origin:center}
        .pg-stage .toy-coin.on{animation:pgBounce .6s ease-in-out infinite}
        .pg-stage .toy-curtain{transform-box:fill-box;transform-origin:left center;transition:transform 1s ease}
        .pg-stage .toy-curtain.on{transform:scaleX(.1)}
        .pg-stage .toy-windows.on{animation:pgBlink 1.2s steps(2,start) infinite}
        .pg-stage .toy-kite{transform-box:fill-box;transform-origin:center}
        .pg-stage .toy-kite.on{animation:pgFloat 2s ease-in-out infinite alternate}
        .pg-stage .toy-fish{transform-box:fill-box;transform-origin:center}
        .pg-stage .toy-fish.on{animation:pgJump .9s ease-in-out infinite}
        .pg-stage .toy-owl.on{animation:pgBlink 1.6s steps(2,start) infinite}
        .pg-stage .toy-bird.on{animation:pgFly 1.6s ease-in-out infinite alternate}
        .pg-stage .toy-book{transform-box:fill-box;transform-origin:center}
        .pg-stage .toy-book.on{animation:pgWiggle .45s ease-in-out infinite alternate}
        .pg-stage .toy-bat.on{animation:pgFly 1s ease-in-out infinite alternate}
        .pg-stage .toy-boat{transition:transform 1.8s ease-in-out}
        .pg-stage .toy-boat.on{transform:translateX(170px)}
        .pg-stage .toy-spin{transform-box:fill-box;transform-origin:center}
        .pg-stage .toy-spin.on{animation:pgSpin 1.6s linear infinite}
        .pg-stage .toy-bees.on{animation:pgFly 1.4s ease-in-out infinite alternate}
        .pg-stage .toy-ball{transform-box:fill-box;transform-origin:center}
        .pg-stage .toy-ball.on{animation:pgBounce .7s ease-in-out infinite}
        .pg-toys{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}
        .pg-toy-btn{background:#FFF3B0;font-weight:800}
        .pg-toy-btn.used{background:#D4EFDF}
        .pg-status{text-align:center;font-weight:700}
        .pg-note{text-align:center;color:#7b6d60;font-style:italic}
        .pg-open{margin-top:6px;background:#E5DDFB;font-size:.8rem;padding:6px 10px}
        @keyframes pgBlink{0%,100%{opacity:1}50%{opacity:.15}}
        @keyframes pgFly{from{transform:translate(0,0)}to{transform:translate(18px,-14px)}}
        @keyframes pgBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px)}}
        @keyframes pgRise{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-16px);opacity:.2}}
        @keyframes pgSwing{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
        @keyframes pgFloat{from{transform:translate(0,0)}to{transform:translate(-10px,-12px)}}
        @keyframes pgJump{0%,100%{transform:translateY(0)}50%{transform:translateY(-22px) rotate(-20deg)}}
        @keyframes pgWiggle{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
        @keyframes pgSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @media (prefers-reduced-motion: reduce){.pg-stage .toy,.pg-stage .toy *{animation:none!important;transition:none!important}}
      `;
      document.head.appendChild(s);
    })();

    function withToyLayer(svg, layer) {
      return svg.replace('</svg>', `${layer}</svg>`);
    }

    function openPostcardPlayground(id) {
      const p = PLACE_MAP[id];
      if (!p) return;
      if (!STAMPED.has(id) || State.buttons < p.cost) return;
      const cfg = PostcardWorkshop.create(p);
      const toys = cfg.toys;
      PG.id = id;
      PG.scene = cfg;
      PG.used = PostcardWorkshop.used(id);
      PG.done = toys.every(t => PG.used.has(t.id));
      document.getElementById('modal-playground')?.remove();
      SoundFX.pageTurn();

      const overlay = document.createElement('div');
      overlay.id = 'modal-playground';
      overlay.className = 'modal-overlay open';
      overlay.innerHTML = `
        <div class="modal-sheet pg-sheet">
          <div class="modal-top"><h2>🎮 ${p.name}</h2><button type="button" id="pg-close">✕ Close</button></div>
          <div class="pg-stage" id="pg-stage">${cfg.svg}</div>
          <div class="pg-toolbar"><button type="button" id="pg-hints">◎ Highlight objects</button><button type="button" id="pg-reset">↺ Reset scene</button></div>
          <div class="pg-toys">${toys.map(t => `<button type="button" class="pg-toy-btn ${PG.used.has(t.id) ? 'used' : ''}" data-pg="${t.id}">${t.label}</button>`).join('')}</div>
          <p class="pg-status" id="pg-status">🧭 Discoveries: <strong>${PG.used.size}/${toys.length}</strong> · Saved in your passport</p>
          <p class="pg-mission"><strong>Your postcard adventure:</strong> ${cfg.mission || 'Explore the objects hidden in this destination.'}</p>
          <p class="pg-detail" id="pg-detail" role="status" aria-live="polite">Touch objects or use the buttons below. Some secrets need another discovery first. ${id === 'bike_shop' ? 'Click the red bicycle to ride, or drag it along the pavement.' : ''}</p>
          <p class="pg-note">🧭 ${p.note}</p>
        </div>`;

      overlay.addEventListener('click', e => {
        if (e.target === overlay || e.target.id === 'pg-close') return closePostcardPlayground();
        if (e.target.id === 'pg-hints') {
          const active = overlay.querySelector('#pg-stage').classList.toggle('show-hints');
          e.target.setAttribute('aria-pressed', String(active));
          e.target.textContent = active ? '◎ Hide highlights' : '◎ Highlight objects';
          return;
        }
        if (e.target.id === 'pg-reset') return openPostcardPlayground(id);
        const btn = e.target.closest('[data-pg]');
        if (btn) {
          const r = btn.getBoundingClientRect();
          return playPostcardToy(btn.dataset.pg, r.left + r.width / 2, r.top);
        }
        if (e.target.closest('#pg-stage')) {
          const stage = overlay.querySelector('#pg-stage');
          if (stage.dataset.dragged) { delete stage.dataset.dragged; return; }
          const toy = e.target.closest('[data-toy]');
          if (toy) playPostcardToy(toy.dataset.toy, e.clientX, e.clientY);
        }
      });
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', p.name + ' interactive postcard');
      overlay.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.stopPropagation(); closePostcardPlayground(); }
        if (e.key === 'Tab') {
          const controls = [...overlay.querySelectorAll('button,[tabindex="0"]')];
          const first = controls[0], last = controls[controls.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      document.body.appendChild(overlay);
      PostcardWorkshop.bind(overlay.querySelector('#pg-stage'), (toy, dragged) => playPostcardToy(toy, undefined, undefined, dragged));
      overlay.querySelector('#pg-close').focus();
    }

    function closePostcardPlayground() {
      document.getElementById('modal-playground')?.remove();
      PG.id = null;
      document.querySelector('#passport-grid .pg-open')?.focus();
      SoundFX.pageTurn();
    }

    function playPostcardToy(toyId, x, y, dragged = false) {
      const stage = document.getElementById('pg-stage');
      if (!stage || !PG.id) return;
      const cfg = PG.scene;
      if (!cfg || !cfg.toys.some(t => t.id === toyId)) return;
      const total = cfg.toys.length;
      const reaction = dragged ? 'The bicycle follows your hand along the pavement.' : PostcardWorkshop.activate(stage, cfg, toyId);
      document.getElementById('pg-detail').textContent = typeof reaction === 'string' ? reaction : (reaction?.description || 'Explore another object.');
      if (!reaction || reaction.blocked) { SoundFX.typeClick(); return; }
      SoundFX.stamp();
      PG.used.add(toyId);
      PostcardWorkshop.save(PG.id, PG.used);
      const btn = document.querySelector(`#modal-playground [data-pg="${toyId}"]`);
      if (btn) btn.classList.add('used');

      // Reward: discovering every toy in the postcard
      if (!PG.done && PG.used.size === total) {
        PG.done = true;
        SoundFX.unlock();
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ParticleFX.burst(window.innerWidth / 2, window.innerHeight * 0.4, 60);
      }
      const status = document.getElementById('pg-status');
      if (status) {
        status.innerHTML = PG.done
          ? '🏅 <strong>Postcard explored!</strong> All discoveries saved. Keep playing!'
          : `🧭 Discoveries: <strong>${PG.used.size}/${total}</strong> · Saved in your passport`;
      }
    }

    /* --- TAP REACTIONS: repeat taps on a sealed postcard pop a sticker, shake the page and build a combo --- */
    const TAP_STICKERS = ['🎈', '⭐', '🦋', '🌈', '🎉', '🌸', '🪁', '🧸'];
    const tapCombo = { id: null, count: 0, timer: null };

    function playCardReaction(id, p) {
      const card = document.querySelector(`.passport-card[onclick*="'${id}'"]`);
      if (!card) return;
      clearTimeout(tapCombo.timer);
      tapCombo.count = tapCombo.id === id ? tapCombo.count + 1 : 1;
      tapCombo.id = id;
      tapCombo.timer = setTimeout(() => { tapCombo.id = null; tapCombo.count = 0; }, 1800);

      const r = card.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 3;

      // Floating sticker that drifts up and fades out
      const sticker = document.createElement('span');
      sticker.textContent = TAP_STICKERS[Math.floor(Math.random() * TAP_STICKERS.length)];
      sticker.style.cssText = `position:fixed;left:${cx}px;top:${cy}px;font-size:30px;pointer-events:none;z-index:9998;`;
      document.body.appendChild(sticker);
      const drift = (Math.random() - 0.5) * 120;
      sticker.animate([
        { transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
        { transform: `translate(calc(-50% + ${drift}px),-130px) scale(1.3)`, opacity: 0 }
      ], { duration: 900, easing: 'ease-out' }).onfinish = () => sticker.remove();

      // Combo: every 3+ taps in a row gives a bigger sound, burst and banner
      const combo = tapCombo.count;
      if (combo >= 3) {
        SoundFX.correct();
        ParticleFX.burst(cx, cy, 10 + combo * 3);
      } else {
        SoundFX.typeClick();
      }
      const badge = combo >= 3
        ? `<span style="font-weight:900;">🔥 Combo x${combo}!</span> `
        : '';
      document.getElementById('passport-speech').innerHTML =
        `${badge}🧭 <strong>${p.name}:</strong> “${p.note}”`;
    }

    function clickPassportCard(id) {
      const p = PLACE_MAP[id];
      const banner = document.getElementById('passport-speech');
      if (State.buttons < p.cost) {
        SoundFX.wrong();
        const lockedCard = document.querySelector(`.passport-card[onclick*="'${id}'"]`);
        if (lockedCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          lockedCard.animate([
            { transform: 'translateX(0)' }, { transform: 'translateX(-7px)' },
            { transform: 'translateX(7px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(0)' }
          ], { duration: 320 });
        }
        banner.innerHTML = `🔒 <strong>${p.name}</strong> unlocks at <strong>${p.cost} Wax Seals</strong> (you have ${State.buttons}). Keep exploring!`;
        return;
      }
      SoundFX.stamp();
      const isFirstStamp = !STAMPED.has(id);
      STAMPED.add(id);
      saveProgress();
      banner.innerHTML = `🧭 <strong>${p.name} Postcard:</strong> “${p.note}”`;
      if (isFirstStamp) showStampReveal(p);
      else playCardReaction(id, p);
      // Stamp reward: the card 'thumps' down like a rubber stamp and bursts into particles.
      const card = document.querySelector(`.passport-card[onclick*="'${id}'"]`);
      if (card && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        card.animate([
          { transform: 'scale(1.25) rotate(-6deg)', opacity: 0.4 },
          { transform: 'scale(0.92) rotate(2deg)', opacity: 1, offset: 0.6 },
          { transform: 'scale(1) rotate(0deg)' }
        ], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
        const r = card.getBoundingClientRect();
        ParticleFX.burst(r.left + r.width / 2, r.top + r.height / 2, 30);
      }
    }

    /* --- FIRST-STAMP REVEAL: a full-screen reward for each newly sealed destination --- */
    function showStampReveal(p) {
      const total = PLACES.length;
      const done = STAMPED.size;
      const complete = done === total;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(30,27,75,0.72);backdrop-filter:blur(4px);cursor:pointer;';
      overlay.innerHTML = `
        <div style="position:relative;background:#FFFDF7;border-radius:22px;padding:22px;max-width:360px;width:100%;text-align:center;border:4px solid #E9B949;box-shadow:0 20px 60px rgba(0,0,0,.35);">
          <div style="font-weight:900;letter-spacing:.08em;color:#4F46E5;font-size:.85rem;">${complete ? '🏆 PASSPORT COMPLETE!' : '✨ NEW STAMP!'}</div>
          <div style="margin:10px auto;border-radius:14px;overflow:hidden;border:2px solid #1E1B4B;">${p.svg}</div>
          <div style="font-size:1.4rem;font-weight:900;color:#1E1B4B;">${p.name}</div>
          <p style="color:#3B3A5C;font-size:.95rem;line-height:1.4;margin:8px 0;">${complete ? 'You stamped all 22 destinations! You are a legendary explorer.' : p.note}</p>
          <div style="font-weight:800;color:#0F766E;">Stamped: ${done}/${total}</div>
          <div style="margin:8px 0 14px;height:10px;border-radius:99px;background:#E0E7FF;overflow:hidden;"><div style="height:100%;width:${(done / total) * 100}%;background:linear-gradient(90deg,#4F46E5,#14B8A6,#E9B949);"></div></div>
          <div class="reveal-stamp" style="position:absolute;top:58px;right:14px;padding:6px 12px;border:3px solid #C85A53;border-radius:8px;color:#C85A53;font-weight:900;transform:rotate(-12deg);background:rgba(255,253,247,.9);">STAMPED</div>
          <button type="button" style="font:inherit;font-weight:900;padding:10px 22px;border:0;border-radius:999px;background:#4F46E5;color:#fff;cursor:pointer;">Wonderful!</button>
        </div>`;

      const close = () => {
        overlay.remove();
        SoundFX.pageTurn();
        openPassportModal();
      };
      overlay.addEventListener('click', close);
      document.body.appendChild(overlay);

      const stampEl = overlay.querySelector('.reveal-stamp');
      if (!reduceMotion && stampEl) {
        stampEl.animate([
          { transform: 'scale(2.2) rotate(-20deg)', opacity: 0 },
          { transform: 'scale(0.9) rotate(-12deg)', opacity: 1, offset: 0.6 },
          { transform: 'scale(1) rotate(-12deg)' }
        ], { duration: 480, delay: 200, easing: 'cubic-bezier(.2,.9,.3,1.2)', fill: 'both' });
      }

      if (complete) SoundFX.unlock();
      else SoundFX.correct();
      if (!reduceMotion) ParticleFX.burst(window.innerWidth / 2, window.innerHeight * 0.4, complete ? 60 : 40);
    }

    function openGuideModal() {
      SoundFX.pageTurn();
      document.getElementById('modal-guide').classList.add('open');
    }

    function closeModal(id) {
      SoundFX.pageTurn();
      document.getElementById(id).classList.remove('open');
    }

    function closeModalOnOverlay(e, id) {
      if (e.target.id === id) closeModal(id);
    }

    /* --- DECK BUILDER WITH GRAMMAR FOCUS --- */
    function shuffle(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function getFilteredStandardQuestions(count) {
      let pool = QUESTIONS;
      if (State.focus === 'irregular') {
        const primary = QUESTIONS.filter(q => q.category === 'irregular');
        const secondary = QUESTIONS.filter(q => q.category !== 'irregular');
        return shuffle([...shuffle(primary).slice(0, Math.min(count - 2, primary.length)), ...shuffle(secondary).slice(0, 2)]).slice(0, count);
      }
      if (State.focus === 'long') {
        const primary = QUESTIONS.filter(q => q.category === 'long');
        const secondary = QUESTIONS.filter(q => q.category !== 'long');
        return shuffle([...shuffle(primary).slice(0, Math.min(count - 2, primary.length)), ...shuffle(secondary).slice(0, 2)]).slice(0, count);
      }
      const irr = shuffle(pool.filter(q => q.category === 'irregular')).slice(0, 3);
      const rest = shuffle(pool.filter(q => q.category !== 'irregular')).slice(0, count - 3);
      return shuffle([...irr, ...rest]);
    }

    function getProofreaderDeck(count) {
      const base = shuffle(PROOFREADER_CARDS);
      const result = [];
      for (let i = 0; i < count; i++) {
        result.push({ ...base[i % base.length], _sub: 'proofreader' });
      }
      return result;
    }

    function buildDeck(mode) {
      if (mode === 'proofreader') {
        return getProofreaderDeck(10);
      }
      if (mode === 'express') {
        const std = getFilteredStandardQuestions(9);
        const prf = getProofreaderDeck(3);
        return [
          { ...std[0], _sub: 'quiz' },
          { ...std[1], _sub: 'stitch' },
          { ...std[2], _sub: 'typewriter' },
          { ...prf[0], _sub: 'proofreader' },
          { ...std[3], _sub: 'quiz' },
          { ...std[4], _sub: 'stitch' },
          { ...std[5], _sub: 'typewriter' },
          { ...prf[1], _sub: 'proofreader' },
          { ...std[6], _sub: 'quiz' },
          { ...std[7], _sub: 'stitch' },
          { ...std[8], _sub: 'typewriter' },
          { ...prf[2], _sub: 'proofreader' }
        ];
      }
      return getFilteredStandardQuestions(10).map(q => ({ ...q, _sub: mode }));
    }

    function startMode(mode) {
      SoundFX.pageTurn();
      clearInterval(State.expressTimer);
      State.mode = mode;
      State.totalRounds = mode === 'express' ? 12 : 10;
      State.deck = buildDeck(mode);
      State.roundIdx = 0;
      State.score = 0;
      State.streak = 0;
      State.sessionSeals = 0;

      const labels = {
        quiz: '🏞️ Postcard Duel & Podium',
        stitch: '🏷️ Stamp & Patch Atelier',
        typewriter: "⌨️ Traveler's Typewriter",
        proofreader: '🔍 Postcard Proofreader',
        express: '🧭 Grand Atlas Express'
      };
      document.getElementById('mode-badge').textContent = labels[mode];
      document.getElementById('total-rounds-num').textContent = State.totalRounds;
      document.getElementById('compass-timer-wrap').classList.toggle('visible', mode === 'express');

      showScreen('screen-game');
      renderRound();
    }

    function replayCurrentMode() {
      startMode(State.mode);
    }

    /* --- ROUND RENDERING --- */
    function renderRound() {
      clearInterval(State.expressTimer);
      State.answered = false;
      const q = State.deck[State.roundIdx];
      const subMode = q._sub || State.mode;

      document.getElementById('round-num').textContent = State.roundIdx + 1;
      document.getElementById('streak-num').textContent = State.streak;
      document.getElementById('base-adj-label').textContent = q.adj;

      const cueMap = {
        comp: '⚖️ Compare 2 places (+ than)',
        sup: '👑 Superlative (#1 • the ...)',
        least: '🌿 Inferiority Superlative (the least ...)'
      };
      document.getElementById('grammar-cue-label').textContent =
        subMode === 'proofreader' ? '🔍 Inspect Tourist Postcard' : (cueMap[q.type] || 'Compare & Superlative');

      const exprEl = document.getElementById('expression-ribbon');
      if (q.expr) {
        exprEl.textContent = '💬 ' + q.expr;
        exprEl.classList.add('visible');
      } else {
        exprEl.classList.remove('visible');
      }

      const fb = document.getElementById('feedback-banner');
      fb.className = 'feedback-strip';

      // Render Diorama Stage
      const stage = document.getElementById('diorama-stage');
      if (q.places.length === 2) {
        stage.innerHTML = `
          ${renderPlaceCard(q.places[0], '', false)}
          <div class="vs-medallion">VS</div>
          ${renderPlaceCard(q.places[1], '', false)}`;
      } else {
        stage.innerHTML = q.places
          .map((item, idx) => {
            const ribbon = idx === 1 ? (q.type === 'least' ? '🌿 Lowest' : '👑 #1') : '';
            return renderPlaceCard(item, ribbon, q.type === 'least');
          })
          .join('');
      }

      // Toggle Sub-mode Panels
      document.getElementById('ui-quiz').style.display = subMode === 'quiz' ? 'grid' : 'none';
      document.getElementById('ui-stitch').style.display = subMode === 'stitch' ? 'flex' : 'none';
      document.getElementById('ui-typewriter').style.display = subMode === 'typewriter' ? 'flex' : 'none';
      document.getElementById('ui-proofreader').style.display = subMode === 'proofreader' ? 'flex' : 'none';

      if (subMode === 'proofreader') {
        document.getElementById('sentence-display').innerHTML =
          `Read the tourist postcard below: is the underlined grammar <strong>correct</strong> or a <strong>mistake</strong>?`;
        renderProofreaderUI(q);
      } else {
        document.getElementById('sentence-display').innerHTML =
          `${q.before} <span class="blank-slot" id="sentence-blank">?</span> ${q.after}`;
        if (subMode === 'quiz') renderQuizUI(q);
        if (subMode === 'stitch') renderStitchUI(q);
        if (subMode === 'typewriter') renderTypewriterUI(q);
      }

      if (State.mode === 'express') startExpressTimer();
    }

    function renderPlaceCard(item, ribbonText, isLeast) {
      const place = PLACE_MAP[item.id] || PLACES[0];
      const svgWithMood = injectCharacterMood(place.svg, item.mood);
      return `
        <div class="place-card ${item.win ? 'highlight-winner' : ''}">
          ${ribbonText ? `<span class="podium-ribbon ${isLeast ? 'least-ribbon' : ''}">${ribbonText}</span>` : ''}
          <div class="diorama-viewport">${svgWithMood}</div>
          <div class="place-title">${place.name}</div>
          <span class="place-stat-badge">${item.label}</span>
        </div>`;
    }

    /* --- MODE 1: POSTCARD DUEL & PODIUM --- */
    function renderQuizUI(q) {
      const choices = shuffle([q.answer, ...q.distractors]);
      document.getElementById('ui-quiz').innerHTML = choices
        .map(opt => `<button class="stamp-choice-btn" onclick="submitQuiz(this, '${opt.replace(/'/g, "\\'")}')">${opt}</button>`)
        .join('');
    }

    function submitQuiz(btn, chosen) {
      if (State.answered) return;
      const q = State.deck[State.roundIdx];
      const isCorrect = chosen.toLowerCase() === q.answer.toLowerCase();
      document.querySelectorAll('.stamp-choice-btn').forEach(b => {
        b.disabled = true;
        if (b.textContent.toLowerCase() === q.answer.toLowerCase()) b.classList.add('is-correct');
      });
      if (!isCorrect) btn.classList.add('is-wrong');
      finalizeAnswer(isCorrect);
    }

    /* --- MODE 2: STAMP & PATCH ATELIER --- */
    function joinPatches(arr) {
      const spaced = new Set(['the', 'more', 'most', 'least']);
      return arr.map(t => (spaced.has(t) ? t + ' ' : t)).join('').trim();
    }

    function renderStitchUI(q) {
      State.stitchSelected = [];
      const scrambled = shuffle([...q.stitch, ...q.poolExtra]);
      State.stitchPoolItems = scrambled.map((text, idx) => ({ idx, text, used: false }));
      document.getElementById('btn-check-stitch').disabled = false;
      refreshStitchBoard();
    }

    function refreshStitchBoard() {
      const tray = document.getElementById('stitch-tray');
      const pool = document.getElementById('stitch-pool');
      const blank = document.getElementById('sentence-blank');

      if (State.stitchSelected.length === 0) {
        tray.innerHTML = `<span style="color:var(--ink-muted); font-weight:700;">Tap word &amp; spelling stamps below to assemble your answer...</span>`;
        if (blank && !State.answered) blank.textContent = '?';
      } else {
        tray.innerHTML = State.stitchSelected
          .map((item, pos) => `<button class="patch-chip placed" onclick="removeStitchAt(${pos})" ${State.answered ? 'disabled' : ''}>${item.text}</button>`)
          .join('');
        if (blank && !State.answered) blank.textContent = joinPatches(State.stitchSelected.map(i => i.text));
      }

      pool.innerHTML = State.stitchPoolItems
        .map(item => `<button class="patch-chip" onclick="pickStitchItem(${item.idx})" ${item.used || State.answered ? 'disabled' : ''}>${item.text}</button>`)
        .join('');
    }

    function pickStitchItem(idx) {
      if (State.answered) return;
      const item = State.stitchPoolItems.find(i => i.idx === idx);
      if (!item || item.used) return;
      SoundFX.stamp();
      item.used = true;
      State.stitchSelected.push(item);
      refreshStitchBoard();
    }

    function removeStitchAt(pos) {
      if (State.answered) return;
      SoundFX.pageTurn();
      const [removed] = State.stitchSelected.splice(pos, 1);
      if (removed) removed.used = false;
      refreshStitchBoard();
    }

    function undoStitchTile() {
      if (State.answered || State.stitchSelected.length === 0) return;
      removeStitchAt(State.stitchSelected.length - 1);
    }

    function checkStitchAnswer() {
      if (State.answered) return;
      const q = State.deck[State.roundIdx];
      const built = joinPatches(State.stitchSelected.map(i => i.text));
      if (!built) return;
      document.getElementById('btn-check-stitch').disabled = true;
      const isCorrect = built.toLowerCase() === q.answer.toLowerCase();
      finalizeAnswer(isCorrect);
      refreshStitchBoard();
    }

    /* --- MODE 3: TRAVELER'S TYPEWRITER --- */
    function renderTypewriterUI(q) {
      const input = document.getElementById('typewriter-input');
      const hintBox = document.getElementById('typewriter-hint-box');
      input.value = '';
      input.disabled = false;
      document.getElementById('btn-check-typewriter').disabled = false;
      hintBox.classList.remove('visible');
      hintBox.textContent = '💡 ' + q.hint;
      setTimeout(() => input.focus(), 60);
    }

    function toggleTypewriterHint() {
      SoundFX.pageTurn();
      document.getElementById('typewriter-hint-box').classList.toggle('visible');
    }

    function checkTypewriterAnswer() {
      if (State.answered) return;
      const input = document.getElementById('typewriter-input');
      const typed = input.value.trim().replace(/\s+/g, ' ');
      if (!typed) return;
      const q = State.deck[State.roundIdx];
      input.disabled = true;
      document.getElementById('btn-check-typewriter').disabled = true;
      const isCorrect = typed.toLowerCase() === q.answer.toLowerCase();
      finalizeAnswer(isCorrect);
    }

    document.getElementById('typewriter-input').addEventListener('input', () => SoundFX.typeClick());
    document.getElementById('typewriter-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') checkTypewriterAnswer();
    });

    /* --- MODE 4: POSTCARD PROOFREADER --- */
    function renderProofreaderUI(q) {
      document.getElementById('proofreader-card').innerHTML = `“${q.text}”`;
      const verdictRow = document.getElementById('proofreader-verdict-row');
      verdictRow.style.display = 'flex';
      verdictRow.querySelectorAll('button').forEach(b => (b.disabled = false));
      const fixBox = document.getElementById('proofreader-fix-box');
      fixBox.classList.remove('visible');
    }

    function submitProofreaderVerdict(userSaysValid) {
      if (State.answered) return;
      const q = State.deck[State.roundIdx];
      const verdictBtns = document.getElementById('proofreader-verdict-row').querySelectorAll('button');
      verdictBtns.forEach(b => (b.disabled = true));

      if (q.isValid) {
        finalizeAnswer(userSaysValid === true);
        return;
      }

      if (userSaysValid === true) {
        finalizeAnswer(false);
        return;
      }

      // User rightly spotted a mistake -> reveal correction options
      SoundFX.stamp();
      const fixBox = document.getElementById('proofreader-fix-box');
      const fixOpts = document.getElementById('proofreader-fix-options');
      fixOpts.innerHTML = shuffle(q.options)
        .map(opt => `<button class="stamp-choice-btn" onclick="submitProofreaderFix(this, '${opt.replace(/'/g, "\\'")}')">${opt}</button>`)
        .join('');
      fixBox.classList.add('visible');
    }

    function submitProofreaderFix(btn, chosen) {
      if (State.answered) return;
      const q = State.deck[State.roundIdx];
      const isCorrect = chosen.toLowerCase() === q.answer.toLowerCase();
      document.querySelectorAll('#proofreader-fix-options .stamp-choice-btn').forEach(b => {
        b.disabled = true;
        if (b.textContent.toLowerCase() === q.answer.toLowerCase()) b.classList.add('is-correct');
      });
      if (!isCorrect) btn.classList.add('is-wrong');
      finalizeAnswer(isCorrect);
    }

    /* --- MODE 5: EXPRESS COMPASS TIMER --- */
    function startExpressTimer() {
      State.expressTimeLeft = 100;
      const fill = document.getElementById('compass-timer-fill');
      fill.style.width = '100%';
      State.expressTimer = setInterval(() => {
        State.expressTimeLeft -= 1.15;
        fill.style.width = Math.max(0, State.expressTimeLeft) + '%';
        if (State.expressTimeLeft <= 0) {
          clearInterval(State.expressTimer);
          if (!State.answered) finalizeAnswer(false);
        }
      }, 240);
    }

    /* --- ANSWER EVALUATION & REWARD SYSTEM --- */
    function finalizeAnswer(isCorrect) {
      State.answered = true;
      clearInterval(State.expressTimer);
      const q = State.deck[State.roundIdx];
      const blank = document.getElementById('sentence-blank');
      const fb = document.getElementById('feedback-banner');
      const prevUnlocked = getUnlockedCount();

      if (blank) {
        blank.textContent = q.answer;
        blank.classList.add(isCorrect ? 'ok' : 'err');
      }

      if (isCorrect) {
        State.score += 1;
        State.streak += 1;
        const earned = State.mode === 'express' && State.streak >= 3 ? 3 : 2;
        State.buttons += earned;
        State.sessionSeals += earned;
        saveProgress();
        updateHeaderUI();

        const nowUnlocked = getUnlockedCount();
        if (nowUnlocked > prevUnlocked) {
          SoundFX.unlock();
          ParticleFX.burst(window.innerWidth / 2, window.innerHeight * 0.36, 56);
        } else {
          SoundFX.correct();
          ParticleFX.burst();
        }

        fb.className = 'feedback-strip visible ok';
        document.getElementById('feedback-title').textContent =
          nowUnlocked > prevUnlocked
            ? `🎉 New Place Unlocked in Passport! (+${earned} Wax Seals)`
            : `🏵️ Splendid! It was great! (+${earned} Wax Seals)`;
        document.getElementById('feedback-msg').textContent = q.explain;
      } else {
        State.streak = 0;
        SoundFX.wrong();
        fb.className = 'feedback-strip visible err';
        document.getElementById('feedback-title').textContent =
          `🧭 Check the Field Guide — Correct form: “${q.answer}”`;
        document.getElementById('feedback-msg').textContent = q.explain;
      }

      document.getElementById('streak-num').textContent = State.streak;
      document.getElementById('btn-next-round').textContent =
        State.roundIdx === State.totalRounds - 1 ? 'View Expedition Results 🏆' : 'Next Destination →';
    }

    function nextRound() {
      SoundFX.pageTurn();
      State.roundIdx += 1;
      if (State.roundIdx >= State.totalRounds) {
        document.getElementById('sum-score').textContent = `${State.score}/${State.totalRounds}`;
        document.getElementById('sum-seals').textContent = `+${State.sessionSeals} 🏵️`;
        document.getElementById('sum-unlocked').textContent = `${getUnlockedCount()}/22`;
        ParticleFX.burst(window.innerWidth / 2, window.innerHeight * 0.36, 52);
        showScreen('screen-summary');
      } else {
        renderRound();
      }
    }

    // Boot Storybook Travel Atelier
    loadProgress();
    updateHeaderUI();
    renderHeroDioramas();
