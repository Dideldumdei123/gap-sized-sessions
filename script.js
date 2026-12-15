// Gaps - simple version of the gap-sized sessions prototype

// ---------- content ----------
var friendPosts = [
  { name: 'Mia', time: '2 h', picture: '⛰️', text: 'Up the hill before lectures. Worth the 6 am alarm.' },
  { name: 'Leo', time: '3 h', picture: '🍜', text: 'First ramen that did not come out of a packet.' },
  { name: 'Priya', time: '5 h', picture: '🎂', text: 'Turned 21. The candles nearly won.' },
  { name: 'Sam', time: '6 h', picture: '🚲', text: 'New to me, old to everyone else.' },
  { name: 'Noor', time: '8 h', picture: '📚', text: 'Third floor, window seat. Come and find me.' },
  { name: 'Jonas', time: '11 h', picture: '⛺', text: 'Two stoves, one working. Best night in weeks.' },
  { name: 'Ella', time: '14 h', picture: '🐶', text: 'Biscuit has moved in on the new sofa.' },
  { name: 'Kai', time: '19 h', picture: '🌊', text: 'Nine degrees. We went in anyway.' },
  { name: 'Ines', time: '1 d', picture: '🌿', text: 'Basil update: still alive.' },
  { name: 'Mia', time: '1 d', picture: '🍞', text: 'First loaf. Dense, but mine.' },
  { name: 'Noor', time: '1 d', picture: '🎸', text: 'Three chords down. Sorry, neighbours.' },
  { name: 'Kai', time: '2 d', picture: '⛄', text: 'He lasted until lunch.' },
  { name: 'Priya', time: '2 d', picture: '🪁', text: 'Finally enough wind.' },
  { name: 'Jonas', time: '2 d', picture: '♟️', text: 'Lost in nine moves. Rematch tomorrow.' }
];
var reels = [
  { name: 'slow.railways', text: 'Twenty seconds of nothing but hills', reel: true },
  { name: 'juggle.daily', text: 'Day 40: three lemons', reel: true },
  { name: 'side.b', text: 'The quiet bit before track one', reel: true },
  { name: 'paper.fleet', text: 'She floats', reel: true },
  { name: 'tea.first', text: 'Wait for it', reel: true },
  { name: 'old.mills', text: 'Round and round', reel: true }
];
var extraItems = [
  { name: 'Leo', time: '3 d', picture: '🥞', text: 'Pancake count: seven.' },
  { name: 'Sam', time: '3 d', picture: '🏞️', text: 'Followed the canal until the snacks ran out.' },
  { name: 'window.cat', text: 'Bird television', reel: true }
];

// one item per minute: about two thirds from friends, the rest Reels
var gaps = {
  3: { friends: 2, reels: 1 },
  10: { friends: 7, reels: 3 },
  20: { friends: 14, reels: 6 }
};

var notes = {
  home: ['Phone home screen', 'We simulate the fictional situation that the user currently waits for the bus and the bus is scheduled to arrive in about 10 minutes. Try to open the fictional social media app Gaps.'],
  messages: ['Messages stay open', 'Messages are always available to support communication with friends (Week 3 lecture, slide 35).'],
  ask: ['Pick a gap', '“Not now” is as large as every other choice, which avoids visual interference (Week 10 lecture, slide 46). Each minute stands for one item. The marks show the size of each set before you choose (visibility of system status; Week 4 lecture, slide 58).'],
  friend: ['Friends first', 'There is a progress bar on the top supporting the visibility of system status (Week 4 lecture, slide 58). “Close” is on every item (user control and freedom; Week 4 lecture, slide 62).'],
  lastFriend: ['The gap ends early', 'Friends’ posts are done, so leaving now skips only Reels. “Close” and “Next” are the same size (visual interference; Week 10 lecture, slide 46).'],
  reel: ['Reels last', 'No autoplay and no next video, two addictive features to minimise (Week 10 lecture, slide 53).'],
  done: ['A clear ending', 'The set is finite, so the end comes from the content and not from a timer (Week 10 lecture, slide 53).'],
  more: ['The gap runs on', 'Waits can be hard to estimate so three items can be added once. You see what they are before you decide, and both buttons are equal.']
};

// ---------- state ----------
var clock, bus, chats, openChat, items, position, furthest, setSize, usedExtra, setEndedAt, liked;

function startAgain() {
  clock = '10:40';
  bus = 'About 10 min';
  chats = [
    { name: 'David', unread: true, messages: [{ text: 'Are you still coming on Friday?' }] },
    { name: 'Luis', unread: true, messages: [{ text: 'Hey, anyone going out tonight?' }] },
    { name: 'William', unread: false, messages: [{ text: 'See you at the library at 2' }, { text: 'On my way', me: true }] }
  ];
  setEndedAt = null;
  liked = [];
  showHome();
}

function show(html, note) {
  document.getElementById('phone').innerHTML = html;
  document.getElementById('notes').innerHTML = '<h3>' + notes[note][0] + '</h3><p>' + notes[note][1] + '</p>';
}

// ---------- screens ----------
function showHome() {
  show('<div class="home">' +
    '<div class="clock">' + clock + '</div>' +
    '<div class="bus"><b>Your Bus</b><b>' + bus + '</b></div>' +
    '<br><br><br><br><br><br><br><br><br><br>' +
    '<button onclick="showMessages()">Open Gaps</button>' +
    '</div>', 'home');
}

function showMessages() {
  var html = '<h2>Messages</h2>';
  for (var i = 0; i < chats.length; i++) {
    var last = chats[i].messages[chats[i].messages.length - 1];
    var className = chats[i].unread ? 'unread' : '';
    html += '<p class="' + className + '" onclick="showChat(' + i + ')" style="cursor:pointer">' +
      chats[i].name + ': ' + (last.me ? 'You: ' : '') + last.text + '</p>';
  }
  html += '<hr><button onclick="showMessages()">Messages</button> <button onclick="showAsk()">Reels</button>';
  show(html, 'messages');
}

function showChat(i) {
  openChat = i;
  chats[i].unread = false;
  var html = '<button onclick="showMessages()">Back</button><h2>' + chats[i].name + '</h2>';
  for (var j = 0; j < chats[i].messages.length; j++) {
    var m = chats[i].messages[j];
    if (m.note) html += '<p class="small">' + m.note + '</p>';
    html += '<p class="' + (m.me ? 'me' : '') + '">' + m.text + '</p>';
  }
  html += '<input id="message" placeholder="Message"> <button onclick="sendMessage()">Send</button>';
  show(html, 'messages');
}

function sendMessage() {
  var text = document.getElementById('message').value;
  if (text == '') return;
  chats[openChat].messages.push({ text: text, me: true });
  showChat(openChat);
}

function showAsk() {
  var html = '';
  if (setEndedAt != null) {
    var minutes = Math.floor((Date.now() - setEndedAt) / 60000);
    html += '<p class="small">Your last set ended ' + (minutes == 0 ? 'just now' : minutes + ' minute(s) ago') + '.</p>';
  }
  html += '<h2>How long is your gap?</h2>';
  html += '<p class="small"><span class="box seen"></span> Friends’ posts <span class="box"></span> Reels</p>';
  var minutes = [3, 10, 20];
  for (var i = 0; i < minutes.length; i++) {
    var g = gaps[minutes[i]];
    html += '<button class="big" onclick="startSet(' + minutes[i] + ')">About ' + minutes[i] + ' minutes<br>' +
      boxes(g.friends, 'seen') + boxes(g.reels, '') + '</button>';
  }
  html += '<button class="big" onclick="showMessages()">Not now</button>';
  show(html, 'ask');
}

function boxes(count, className) {
  var html = '';
  for (var i = 0; i < count; i++) html += '<span class="box ' + className + '"></span>';
  return html;
}

// ---------- the set ----------
function startSet(minutes) {
  var g = gaps[minutes];
  items = friendPosts.slice(0, g.friends).concat(reels.slice(0, g.reels));
  setSize = items.length;
  position = 0;
  furthest = 0;
  usedExtra = false;
  showItem();
}

function isLastFriendPost() {
  if (items[position].reel) return false;
  for (var i = position + 1; i < items.length; i++) {
    if (!items[i].reel) return false;
  }
  return true;
}

function progressBar() {
  var html = '';
  for (var i = 0; i < items.length; i++) {
    html += '<span class="box ' + (i <= furthest ? 'seen' : '') + '"></span>';
  }
  return html;
}

function showItem() {
  if (position > furthest) furthest = position;
  var item = items[position];
  var start = usedExtra ? setSize : 0;
  var html = progressBar() +
    '<p><b>' + (usedExtra ? 'Extra ' : '') + (position - start + 1) + ' of ' + (items.length - start) + '</b>' +
    ' <button onclick="closeApp()" style="float:right">Close</button></p>';

  if (item.reel) {
    html += '<div class="reel" id="reel"><button onclick="playReel()">▶ Play</button></div>' +
      '<p><b>' + item.name + '</b> ' + item.text + '</p>';
  } else {
    var likeText = liked.indexOf(item.text) >= 0 ? '♥ Liked' : '♡ Like';
    html += '<p><b>' + item.name + '</b> <span class="small">' + item.time + ' ago</span></p>' +
      '<div class="picture">' + item.picture + '</div>' +
      '<p>' + item.text + '</p>' +
      '<button onclick="likePost()">' + likeText + '</button> ' +
      '<button onclick="showReplyBox()">Reply to ' + item.name + '</button>' +
      '<div id="replyBox"></div>';
  }

  html += '<hr>';
  // Back, Close and Next all have the same width (visual interference, Week 10 lecture, slide 46)
  if (position > start) html += '<button class="same" onclick="previousItem()">Back</button> ';
  if (isLastFriendPost()) html += '<button class="same" onclick="closeApp()">Close</button> ';
  html += '<button class="same" onclick="nextItem()">' + (position == items.length - 1 ? 'Finish' : 'Next') + '</button>';

  var note = 'friend';
  if (item.reel) note = 'reel';
  else if (isLastFriendPost()) note = 'lastFriend';
  show(html, note);
}

function nextItem() {
  if (position == items.length - 1) {
    showDone();
  } else {
    position++;
    showItem();
  }
}

function previousItem() {
  position--;
  showItem();
}

// A Reel plays once and then stops. There is no next video.
function playReel() {
  document.getElementById('reel').innerHTML = 'Playing...';
  setTimeout(function () {
    var reel = document.getElementById('reel');
    if (reel) reel.innerHTML = '<button onclick="playReel()">Watch again</button>';
  }, 3000);
}

function likePost() {
  var text = items[position].text;
  var index = liked.indexOf(text);
  if (index >= 0) liked.splice(index, 1);
  else liked.push(text);
  showItem();
}

function showReplyBox() {
  document.getElementById('replyBox').innerHTML =
    '<input id="reply" placeholder="Message"> <button onclick="sendReply()">Send</button>';
}

function sendReply() {
  var text = document.getElementById('reply').value;
  if (text == '') return;
  var name = items[position].name;
  var chat = null;
  for (var i = 0; i < chats.length; i++) {
    if (chats[i].name == name) chat = chats[i];
  }
  if (chat == null) {
    chat = { name: name, unread: false, messages: [] };
  } else {
    chats.splice(chats.indexOf(chat), 1);
  }
  chat.messages.push({ text: text, me: true, note: 'You replied to ' + name + '’s post' });
  chats.unshift(chat);
  document.getElementById('replyBox').innerHTML = '<p class="small">Sent to ' + name + '</p>';
}

// ---------- the end of a set ----------
function showDone() {
  var html = progressBar() + '<h2 style="margin-top:150px;text-align:center">✔<br>' +
    (usedExtra ? 'That was the extra three.' : 'That’s your set.') + '</h2>' +
    '<button class="big" onclick="closeApp()">Close</button>';
  if (!usedExtra) html += '<button class="big" onclick="showMore()">Still waiting</button>';
  show(html, 'done');
}

function showMore() {
  var html = progressBar() + '<h2>Waiting longer than expected?</h2><p>You can add these 3 items once.</p><ul>';
  for (var i = 0; i < extraItems.length; i++) {
    html += '<li>' + (extraItems[i].reel ? '1 Reel' : extraItems[i].name + '’s post') + '</li>';
  }
  html += '</ul><button class="big" onclick="closeApp()">Close</button>' +
    '<button class="big" onclick="addExtra()">Add 3</button>';
  show(html, 'more');
}

function addExtra() {
  usedExtra = true;
  items = items.concat(extraItems);
  position = setSize;
  furthest = setSize;
  showItem();
}

// Back on the home screen some minutes later, depending on how much was seen.
function closeApp() {
  setEndedAt = Date.now();
  bus = 'Due now';
  if (usedExtra) clock = '10:54';
  else if (furthest < setSize - 1) clock = '10:46';
  else clock = '10:50';
  showHome();
}

startAgain();
