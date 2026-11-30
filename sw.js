/* CHOCOFUN ENGLISH service worker — offline shell for GitHub Pages.
   고칠 때는 CACHE 이름의 버전을 올려 주세요 (chocofun-english-vN). */
var CACHE = "chocofun-english-v12";
var ASSETS = ["./", "./index.html", "./manifest.webmanifest",
              "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png"];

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
    e.respondWith(fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put("./index.html", copy); });
      return res;
    }).catch(function(){ return caches.match("./index.html"); }));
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
