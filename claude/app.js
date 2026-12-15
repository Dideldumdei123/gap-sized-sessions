// Gap-sized sessions: clickable prototype. Nothing is stored or sent.
const $ = (s, root = document) => root.querySelector(s);
const screenEl = $('#screen');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Set sizes: one item per minute, about two thirds from friends.
const GAPS = {
  few: { label: 'About 3 minutes', friends: 2, reels: 1 },
  ten: { label: 'About 10 minutes', friends: 7, reels: 3 },
  twenty: { label: 'About 20 minutes', friends: 14, reels: 6 }
};

const COLOURS = { Mia: '#b4532f', David: '#b4532f', Luis: '#566175', William: '#8a6414', Leo: '#24506b', Priya: '#7d4c74', Sam: '#8a6414', Noor: '#3f6d7a', Jonas: '#2f4a6b', Ella: '#3f7a63', Kai: '#2f6068', Ines: '#4a7a3e' };
const face = n => `<span class="face" style="background:${COLOURS[n]}" aria-hidden="true">${n[0]}</span>`;
const ICON = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3.5 14.8 3.5 8.9A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.5C20.5 14.8 12 20 12 20z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
  reel: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="4"/><path d="M10 8.5v7l5.5-3.5z"/></svg>'
};

let S;
function reset() {
  S = {
    bus: 'About 10 min', time: '10:40', likes: new Set(),
    threads: [
      { who: 'David', unread: true, log: [{ t: 'Are you still coming on Friday?' }] },
      { who: 'Luis', unread: true, log: [{ t: 'Hey, anyone going out tonight?' }] },
      { who: 'William', log: [{ t: 'See you at the library at 2' }, { me: true, t: 'On my way' }] }
    ]
  };
  show('home');
}

// ---------- screens ----------
const isReel = it => !!it.clip;
const marks = () => {
  const row = (from, to) => S.items.slice(from, to).map((it, i) => `<i class="${isReel(it) ? 'r' : ''} ${from + i <= S.far ? 'on' : ''}"></i>`).join('');
  return `<div class="marks">${row(0, S.base)}</div>` + (S.extra ? `<div class="marks" style="width:${EXTRA.length / S.base * 100}%">${row(S.base)}</div>` : '');
};
// Real time since the last set was closed. It informs and never blocks.
const ago = () => { const min = Math.floor((Date.now() - S.ended) / 60000); return min ? `${plural(min, 'minute')} ago` : 'just now'; };
const nav = `<nav class="nav"><button data-nav="messages" aria-current="page">${ICON.chat}Messages</button><button data-nav="ask">${ICON.reel}Reels</button></nav>`;

const itemHTML = (it, i) => isReel(it)
  ? `<article class="item"><button class="reel" data-play aria-label="Play Reel: ${it.text}">${CLIPS[it.clip]}<span class="veil">Tap to play</span><span class="cap"><b>${it.by}</b>${it.text}</span><span class="time"><u class="a"></u></span></button></article>`
  : `<article class="item"><div class="who">${face(it.by)}<b>${it.by}</b><span>${it.ago} ago</span></div><div class="pic">${PICTURES[it.pic]}</div><p>${it.text}</p>
     <div class="acts"><button data-like="${it.pic}" aria-pressed="${S.likes.has(it.pic)}">${ICON.heart}Like</button><button data-reply="${it.by}">Reply to ${it.by}</button></div></article>`;

const VIEWS = {
  home: () => `<div class="home"><time>${S.time}</time>
    <div class="bus"><b>Your Bus</b><strong>${S.bus}</strong></div>
    <button class="app" data-open><i><u></u></i>Gaps</button></div>`,

  messages: () => `<h1 class="top">Messages</h1><div class="list">${S.threads.map((t, i) => {
    const last = t.log.at(-1);
    return `<button class="thread ${t.unread ? 'new' : ''}" data-chat="${i}">${face(t.who)}<div><b>${t.who}</b><p>${last.me ? 'You: ' : ''}${esc(last.t)}</p></div></button>`;
  }).join('')}</div>${nav}`,

  chat: () => { const t = S.threads[S.chat]; return `<header class="chathead"><button data-nav="messages">Back</button>${face(t.who)}<h1>${t.who}</h1></header>
    <div class="bubbles">${t.log.map(m => `${m.re ? `<small>${m.re}</small>` : ''}<p class="${m.me ? 'me' : ''}">${esc(m.t)}</p>`).join('')}</div>
    <form class="write"><input aria-label="Message to ${t.who}" placeholder="Message" autocomplete="off"><button>Send</button></form>`; },

  ask: () => `<div class="ask">${S.ended ? `<p class="last">Your last set ended ${ago()}.</p>` : ''}<h1>How long is<br>your gap?</h1>
    <div class="key"><i></i>Friends’ posts<i class="r"></i>Reels</div>
    ${Object.entries(GAPS).map(([k, g]) => `<button class="gap" data-gap="${k}" aria-label="${g.label}: ${plural(g.friends, 'post')} from friends, then ${plural(g.reels, 'Reel')}">${g.label}<span>${'<i></i>'.repeat(g.friends)}${'<i class="r"></i>'.repeat(g.reels)}</span></button>`).join('')}
    <button class="gap" data-nav="messages">Not now</button></div>`,

  set: () => `<div class="bar"><div id="marks"></div><div class="count"><strong id="count" aria-live="polite"></strong><button data-close>Close</button></div></div>
    <div class="pager" id="pager"><div class="track" id="track">${S.items.map(itemHTML).join('')}</div></div><div class="foot" id="foot"></div>`,

  done: () => `<div class="bar">${marks()}</div><div class="end"><div class="mid"><svg class="tick" viewBox="0 0 116 116" aria-hidden="true"><path d="M41 60l12 12 23-27"/></svg>
      <h1>${S.extra ? 'That was the extra three.' : 'That’s your set.'}</h1></div>
      <button class="btn full" data-close>Close</button>${S.extra ? '' : '<button class="btn" data-more>Still waiting</button>'}</div>`,

  more: () => `<div class="bar">${marks()}</div><div class="end"><div class="mid"><h1>Waiting longer than expected?</h1><p>You can add these 3 items once.</p>
      <ul class="peek">${EXTRA.map(it => `<li><div>${isReel(it) ? CLIPS[it.clip] : PICTURES[it.pic]}</div>${isReel(it) ? '1 Reel' : `${it.by}’s post`}</li>`).join('')}</ul></div>
      <button class="btn" data-close>Close</button><button class="btn" data-add>Add 3</button></div>`
};

function show(view) {
  S.view = view;
  screenEl.innerHTML = VIEWS[view]();
  const h = $('h1', screenEl);
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  $('.bubbles')?.scrollTo(0, 1e6);
  if (view === 'set') { wheel($('#pager')); place(); } else drawNotes();
}

// ---------- the set ----------
const onLastFriend = () => !isReel(S.items[S.pos]) && S.items.slice(S.pos + 1).every(isReel);

function place() {
  S.far = Math.max(S.far, S.pos);
  const start = S.extra ? S.base : 0;
  $('.playing')?.classList.remove('playing');
  $('#track').style.transform = `translateY(${-S.pos * 100}%)`;
  screenEl.querySelectorAll('.item').forEach((e, i) => { e.inert = i !== S.pos; });
  $('#marks').innerHTML = marks();
  $('#count').textContent = `${S.extra ? 'Extra ' : ''}${S.pos - start + 1} of ${S.items.length - start}`;
  $('#foot').innerHTML = `${onLastFriend() ? '<button class="btn" data-close>Close</button>' : ''}<button class="btn" data-next>${S.pos === S.items.length - 1 ? 'Finish' : 'Next'}</button>`;
  drawNotes();
}
function move(d) {
  const to = S.pos + d;
  if (to < (S.extra ? S.base : 0)) return place();
  if (to >= S.items.length) return show('done');
  const hadFocus = $('#foot').contains(document.activeElement);
  S.pos = to; place();
  if (hadFocus) $('[data-next]').focus();
}
// One scroll gesture moves one item.
function wheel(pager) {
  let last = 0;
  pager.onwheel = e => { e.preventDefault(); if (e.timeStamp - last > 180) move(e.deltaY > 0 ? 1 : -1); last = e.timeStamp; };
}

// ---------- replies ----------
function closeSheet() {
  $('.sheet').remove();
  for (const c of screenEl.children) c.inert = false;
  $('.item:not([inert]) [data-reply]').focus();
}
function reply(who) {
  for (const c of screenEl.children) c.inert = true;
  screenEl.insertAdjacentHTML('beforeend', `<div class="sheet" role="dialog" aria-label="Reply to ${who}"><form data-who="${who}"><header><h2>Reply to ${who}</h2><button type="button" data-cancel>Cancel</button></header><div class="write"><input aria-label="Reply to ${who}" placeholder="Message" autocomplete="off"><button>Send</button></div></form></div>`);
  $('.sheet input').focus();
}
screenEl.onsubmit = e => {
  e.preventDefault();
  const t = $('input', e.target).value.trim(), who = e.target.dataset.who;
  if (!t) return;
  if (!who) {
    S.threads[S.chat].log.push({ me: true, t });
    show('chat'); return $('.write input').focus();
  }
  const thread = S.threads.find(x => x.who === who) || { who, log: [] };
  thread.log.push({ me: true, t, re: `You replied to ${who}’s post` });
  S.threads = [thread, ...S.threads.filter(x => x !== thread)];
  closeSheet();
  screenEl.insertAdjacentHTML('beforeend', `<div class="toast" role="status">Sent to ${who}</div>`);
  const toast = $('.toast'); setTimeout(() => toast.remove(), 1800);
};

// ---------- buttons and keys: data-like="x" calls ACTIONS.like('x', button) ----------
const ACTIONS = {
  open: () => show('messages'),
  nav: show,
  chat(i) { S.chat = i; S.threads[i].unread = false; show('chat'); },
  gap(k) {
    const g = GAPS[k];
    S.items = [...FRIENDS.slice(0, g.friends), ...REELS.slice(0, g.reels)];
    S.base = S.items.length; S.pos = S.far = 0; S.extra = false;
    show('set');
  },
  next: () => move(1),
  // Time on return: later after the extra items, earlier if friends' posts or Reels were left.
  close() { S.ended = Date.now(); S.bus = 'Due now'; S.time = S.extra ? '10:54' : S.far < S.base - 1 ? '10:46' : '10:50'; show('home'); },
  more: () => show('more'),
  add() { S.extra = true; S.items.push(...EXTRA); S.pos = S.far = S.base; show('set'); },
  like(pic, b) { const on = !S.likes.delete(pic); if (on) S.likes.add(pic); b.setAttribute('aria-pressed', on); },
  reply,
  cancel: closeSheet,
  play(_, b) { b.classList.toggle('playing'); $('.veil', b).textContent = 'Tap to play'; }
};
screenEl.onclick = e => {
  const b = e.target.closest('button');
  for (const k in b?.dataset) ACTIONS[k](b.dataset[k], b);
};
// A Reel stops at its end and never leads to the next one.
screenEl.onanimationend = e => {
  const b = e.target.closest('.reel');
  b.classList.remove('playing'); $('.veil', b).textContent = 'Watch again';
  e.target.replaceWith(e.target.cloneNode());
};
onkeydown = e => {
  if (e.key === 'Escape' && $('.sheet')) closeSheet();
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (d && S.view === 'set' && !$('.sheet')) { e.preventDefault(); move(d); }
};

// ---------- design notes next to the phone ----------
const NOTES = {
  home: ['Phone home screen', ['We simulate the fictional situation that the user currently waits for the bus and the bus is scheduled to arrive in about 10 minutes. Try to open the fictional social media app Gaps.']],
  messages: ['Messages stay open', ['Messages are always available to support communication with friends (Week 3 lecture, slide 35).']],
  ask: ['Pick a gap', ['“Not now” is as large as every other choice, which avoids visual interference (Week 10 lecture, slide 46).', 'Each minute stands for one item. The marks show the size of each set before you choose (visibility of system status; Week 4 lecture, slide 58).']],
  friend: ['Friends first', ['There is a progress bar on the top supporting the visibility of system status (Week 4 lecture, slide 58).', '“Close” is on every item (user control and freedom; Week 4 lecture, slide 62).']],
  lastFriend: ['The gap ends early', ['Friends’ posts are done, so leaving now skips only Reels.', '“Close” and “Next” are the same size (visual interference; Week 10 lecture, slide 46).']],
  reel: ['Reels last', ['No autoplay and no next video, two addictive features to minimise (Week 10 lecture, slide 53).']],
  done: ['A clear ending', ['The set is finite, so the end comes from the content and not from a timer (Week 10 lecture, slide 53).']],
  more: ['The gap runs on', ['Waits can be hard to estimate so three items can be added once.', 'You see what they are before you decide, and both buttons are equal.']]
};
function drawNotes() {
  const key = S.view === 'chat' ? 'messages' : S.view !== 'set' ? S.view : isReel(S.items[S.pos]) ? 'reel' : onLastFriend() ? 'lastFriend' : 'friend';
  const [title, notes] = NOTES[key];
  const list = key === 'ask' && S.ended ? ['The line at the top shows when the last set ended, without blocking a new one (visibility of system status; Week 4 lecture, slide 58).', ...notes] : notes;
  $('#notes').innerHTML = `<h3>${title}</h3><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>`;
}

$('#restart').onclick = reset;
reset();
