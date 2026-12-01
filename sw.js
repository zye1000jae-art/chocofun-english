/* CHOCOFUN ENGLISH service worker — offline shell for GitHub Pages.
   고칠 때는 CACHE 이름의 버전을 올려 주세요 (chocofun-english-vN).

   v22 — MUSIC 카드에 🔁 전체 재생 버튼을 넣었습니다. 한 번 누르면 바로 재생이 시작되고,
      한 곡이 끝나면 1번 → 2번 → 다시 1번 … 끝없이 이어서 들립니다(끄면 지금 곡까지만).
      곡이 바뀔 때마다 카드 옆 그림도 그 곡의 그림으로 바뀝니다 — 2번 곡은 초코칩 쿠키를
      든 겨울왕국 친구들 그림(images/ui/scene-cookie.webp)을 새로 그려 넣었습니다.

   v21 — 첫 화면 상단을 다시 배치했습니다. ⚙ 이름 설정은 제목 오른쪽 끝으로 옮기고,
      공지·계획·알파벳·쿠키 네 버튼을 같은 너비로 한 줄에 고르게 펼쳤습니다(390px에서
      버튼 이름이 두 줄로 접히던 문제). 놀이 카드 아이콘·여백도 한 단계 줄였습니다.
      이름 설정 창은 긴 설명 대신 "이렇게 바뀌어요: NAEUN'S CHOCOFUN ENGLISH" 미리보기로.
      MUSIC 카드의 1·2 숫자는 곡만 고르고, 소리는 ▶ 버튼을 눌러야 나오게 바꿨습니다.

   v20 — 따라 말하기(쉐도잉) 26문장만 Edge TTS rate -22% 로 천천히 다시 녹음하고
      소리 주소 ?v=20 으로 올렸습니다(알파벳·단어 소리는 그대로).
      MUSIC 카드에 2번 곡(스토리북 who stole the cookie-1, 64k 모노)을 더하고 두 곡을
      미리 담아 둡니다. 첫 화면 쿠키 도감 배너 삭제 · ⚙️ 이름 설정 추가분도 함께.

   v19 — 아이패드에서 "고쳐도 그대로"가 되던 진짜 이유를 고쳤습니다.
   ① 예전엔 화면(index.html)을 열 때마다 캐시부터 내줬다(cache-first).
      그런데 새 서비스워커가 설치될 때 미리 담아 두는 index.html 은 브라우저의
      HTTP 캐시(max-age=600)에서 옛 파일이 올 수 있어, 새 캐시 칸에 옛 화면이
      들어갔다. 그 뒤로는 계속 그 옛 화면이 나왔다 → 앱을 두세 번 껐다 켜야
      새 버전이 보였다. 이제 화면은 **네트워크 먼저**(no-store)로 받고, 실패할
      때만 캐시를 쓴다. install 에서도 index.html 은 담지 않는다.
   ② 페이지 쪽에 있던 controllerchange → location.reload() 를 없앴다.
      (아이패드 홈화면 앱에서 새 워커가 잡히는 순간 화면이 한 번 더 깜빡이며
      멈춘 것처럼 보이던 원인) */

var CACHE = "chocofun-english-v22";
/* 첫 화면 그림까지 미리 담아 둔다 — 한 번 열어 두면 다음부터는 통신 없이 뜬다.
   index.html 은 여기 넣지 않는다 (위 ① 설명). */
var ASSETS = ["./manifest.webmanifest", "./icon-192.png",
              /* v20: MUSIC 카드의 두 곡 — 오프라인에서도 그대로 들을 수 있게 미리 담아 둔다 */
              "./audio/phonics_1.mp3?v=10b", "./audio/who_stole_the_cookie-1.mp3?v=20",
              "./images/ui/friend-olaf.webp?v=16", "./images/ui/friend-olaf-sm.webp?v=16",
              "./images/ui/scene-song.webp?v=16", "./images/ui/class5.webp?v=16",
              /* v22: 2번 곡(스토리북) 카드 그림 */
              "./images/ui/scene-cookie.webp?v=22",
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
  e.waitUntil(caches.open(CACHE).then(function(c){
    /* 첫 화면(index.html)은 HTTP 캐시를 거치지 않고 새로 받아 "index.html" 이름으로 담는다.
       (예전엔 c.addAll 이 브라우저 캐시의 옛 화면을 담아 두는 바람에 새 버전이 안 보였다) */
    function putFresh(key, url){
      return fetch(url + (url.indexOf("?") >= 0 ? "&" : "?") + "sw=" + Date.now(),
                   { cache: "no-store" })
        .then(function(r){ if(r && r.ok) return c.put(key, r); })
        .catch(function(){});
    }
    return Promise.all(
      ASSETS.map(function(u){ return c.add(u).catch(function(){}); })
        .concat([putFresh("./index.html", "./index.html"), putFresh("./", "./")])
    );
  }).then(function(){ return self.skipWaiting(); }));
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
  /* 다른 사이트(폰트·CDN) 요청은 그대로 브라우저에 맡긴다 */
  if (new URL(req.url).origin !== location.origin) return;
  /* 오디오 구간(Range) 요청은 브라우저에 그대로 맡긴다 */
  if (req.headers.get("range")) return;

  /* 화면: 네트워크 먼저 — 새 버전이 올라오면 다음에 열 때 바로 반영된다.
     (HTTP 캐시의 옛 파일을 물지 않도록 no-store) 오프라인이면 캐시로. */
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req.url, { cache: "no-store" }).then(function(res){
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put("./index.html", copy); }).catch(function(){});
        }
        return res;
      }).catch(function(){
        return caches.match("./index.html").then(function(hit){
          return hit || caches.match("./");
        }).then(function(hit){
          return hit || new Response("<h1>오프라인</h1>", { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
        });
      })
    );
    return;
  }

  /* mp3: 한 번 받아 캐시에 담아 두고 다음부터는 캐시에서 준다.
     앱은 이 파일을 fetch→blob 으로 받아 재생하므로(요소에 캐시 주소를 직접 물리지 않음)
     iPadOS Safari 에서도 소리가 난다. Range 요청은 위에서 이미 통과시켰다. */
  e.respondWith(caches.match(req).then(function(hit){
    if (hit) return hit;
    return fetch(req).then(function(res){
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(req, copy); }).catch(function(){});
      }
      return res;
    });
  }));
});
