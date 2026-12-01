/* CHOCOFUN ENGLISH service worker — offline shell for GitHub Pages.
   고칠 때는 CACHE 이름의 버전을 올려 주세요 (chocofun-english-vN). */
var CACHE = "chocofun-english-v18";
/* 첫 화면 그림까지 미리 담아 둔다 — 한 번 열어 두면 다음부터는 통신 없이 뜬다 */
var ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png",
              "./images/ui/friend-olaf.webp?v=16", "./images/ui/friend-olaf-sm.webp?v=16",
              "./images/ui/scene-song.webp?v=16", "./images/ui/class5.webp?v=16",
              "./images/ui/book.webp?v=16",
              "./images/ui/friend-elsa-sm.webp?v=16", "./images/ui/friend-anna-sm.webp?v=16",
              "./images/ui/friend-sven-sm.webp?v=16", "./images/ui/friend-bruni-sm.webp?v=16",
              "./images/ui/game-match.webp?v=16", "./images/ui/game-listen.webp?v=16",
              "./images/ui/game-balloon.webp?v=16", "./images/ui/game-trace.webp?v=16",
              "./images/ui/game-speak.webp?v=16",
              /* v17: 상단 버튼 4종(공지·계획·알파벳·쿠키) 미니 아이콘 */
              "./images/ui/pill-notice.webp?v=17", "./images/ui/pill-plan.webp?v=17",
              "./images/ui/pill-abc.webp?v=17", "./images/ui/pill-cookie.webp?v=17"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); })
    .then(function(){ return self.skipWaiting(); }));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; })
      .map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;
  /* 오디오 구간(Range) 요청은 브라우저에 그대로 맡긴다 */
  if (req.headers.get("range")) return;
  /* mp3는 서비스워커가 절대 가로채지 않는다.
     iPadOS Safari는 Cache Storage에서 꺼낸 오디오(특히 200 OK)를 재생하지 않는 경우가 많고,
     206 Partial Content로 네트워크에서 직접 받아야 한다. */
  if (/\.mp3(\?|$)/i.test(req.url)) return;
  if (req.mode === "navigate") {
    /* v16: 캐시 먼저 — iPad에서 앱을 열 때마다 해외 서버 응답을 기다리던 지연을 없앤다.
       새 버전은 뒤에서 조용히 받아 두었다가, 서비스워커가 교체되면 한 번 새로 고친다. */
    e.respondWith(caches.match("./index.html").then(function(hit){
      var net = fetch(req).then(function(res){
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put("./index.html", copy); });
        }
        return res;
      }).catch(function(){ return null; });
      if (hit) return hit;
      return net.then(function(res){ return res || new Response("", {status: 503}); });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function(hit){
    if (hit) return hit;
    return fetch(req).then(function(res){
      if (res && res.ok && new URL(req.url).origin === location.origin) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(req, copy); });
      }
      return res;
    });
  }));
});
