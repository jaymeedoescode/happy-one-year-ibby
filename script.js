// Edit these to personalize the card.
var HER = "[Her name]", YOU = "[Your name]", DATE = "[Anniversary date]";
var MONTHS = [
  ["How it started", "Month 1", "Where we met, and what I noticed first."],
  ["Getting to know you", "Month 2", "The first long talk, and what I learned about you."],
  ["Making it ours", "Month 3", "A small moment that became a habit."],
  ["A day I keep", "Month 4", "The day out I think about most."],
  ["Through the hard part", "Month 5", "A rough week, and how we got through it."],
  ["Halfway", "Month 6", "Six months in. What I knew by then."],
  ["Something new", "Month 7", "The first thing we tried together."],
  ["Meeting everyone", "Month 8", "Family, friends, and what they said about us."],
  ["Ordinary days", "Month 9", "The quiet nights that turned out to matter."],
  ["A trip, a plan", "Month 10", "Somewhere we went, or want to go."],
  ["Still laughing", "Month 11", "The joke only we get."],
  ["One year", "Month 12", "Today, and everything since the beginning."]
];
var book = document.getElementById("book"), pages = [], idx = 0;

function el(tag, cls, html){ var e = document.createElement(tag); if(cls) e.className = cls; if(html) e.innerHTML = html; return e; }

var cover = el("section", "page cover",
  "<p>For " + HER + "</p><h1>Our first <em>year</em></h1><p>From " + YOU + ", " + DATE + "</p><p class='hint'>Tap the right side or press Next to open.</p>");
pages.push(cover);

MONTHS.forEach(function(m, i){
  var p = el("section", "page");
  var t = el("div", "ticks");
  for(var k = 0; k < 12; k++){ t.appendChild(el("i", k <= i ? "on" : "")); }
  p.appendChild(t);
  p.appendChild(el("h2", "", m[0]));
  p.appendChild(el("div", "when", m[1]));
  var ph = el("label", "photo", "<span>Tap to add a photo</span>");
  var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
  inp.addEventListener("change", function(){
    var f = inp.files && inp.files[0]; if(!f) return;
    var r = new FileReader();
    r.onload = function(){ ph.style.backgroundImage = "url(" + r.result + ")"; ph.classList.add("has"); };
    r.readAsDataURL(f);
  });
  // Photos: drop month-01.jpg ... month-12.jpg into the photos folder.
  var src = "photos/month-" + (i < 9 ? "0" : "") + (i + 1) + ".jpg";
  var test = new Image();
  test.onload = function(){ ph.style.backgroundImage = "url(" + src + ")"; ph.classList.add("has"); };
  test.src = src;
  ph.addEventListener("click", function(e){ e.stopPropagation(); });
  ph.appendChild(inp);
  p.appendChild(ph);
  p.appendChild(el("p", "cap", m[2]));
  pages.push(p);
});

pages.push(el("section", "page end",
  "<h2>Happy anniversary, " + HER + "</h2><p>Twelve months, and I would do every one of them again. Here’s to the next year.</p><p>Love, " + YOU + "</p>"));

pages.forEach(function(p){ book.appendChild(p); });

function render(){
  pages.forEach(function(p, i){
    p.classList.toggle("flipped", i < idx);
    p.style.zIndex = i < idx ? i : pages.length - i;
  });
  document.getElementById("count").textContent = idx + 1 + " / " + pages.length;
  document.getElementById("prev").disabled = idx === 0;
  document.getElementById("next").disabled = idx === pages.length - 1;
}
function go(d){ idx = Math.max(0, Math.min(pages.length - 1, idx + d)); render(); }

document.getElementById("prev").onclick = function(){ go(-1); };
document.getElementById("next").onclick = function(){ go(1); };
book.addEventListener("click", function(e){
  var r = book.getBoundingClientRect();
  go(e.clientX - r.left > r.width / 2 ? 1 : -1);
});
document.addEventListener("keydown", function(e){
  if(e.key === "ArrowRight") go(1);
  if(e.key === "ArrowLeft") go(-1);
});
var sx = null;
book.addEventListener("touchstart", function(e){ sx = e.touches[0].clientX; }, {passive:true});
book.addEventListener("touchend", function(e){
  if(sx === null) return;
  var dx = e.changedTouches[0].clientX - sx; sx = null;
  if(Math.abs(dx) > 40){ go(dx < 0 ? 1 : -1); }
});
render();

(function(){
  var intro = document.getElementById("intro");
  var txt = document.getElementById("introText");
  var btn = document.getElementById("introNext");
  var msg = "One year ago today, something happened.";
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function showBtn(){ btn.classList.add("show"); btn.focus(); }
  function type(i){
    txt.textContent = msg.slice(0, i);
    if(i < msg.length){ setTimeout(function(){ type(i + 1); }, 55); }
    else { setTimeout(showBtn, 500); }
  }
  if(still){ txt.textContent = msg; showBtn(); }
  else { setTimeout(function(){ type(1); }, 3600); }
  btn.addEventListener("click", function(){
    intro.classList.add("gone");
    setTimeout(function(){ intro.remove(); }, 900);
  });
})();
