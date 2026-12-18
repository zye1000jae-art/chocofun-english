/* CHOCOFUN ENGLISH service worker — offline shell for GitHub Pages.
   고칠 때는 CACHE 이름의 버전을 올려 주세요 (chocofun-english-vN).

   v43 — 📢 12/18(금) 선생님 카톡 공지 카드를 맨 위에 넣었습니다 (Twelve Months Song · Santa in the Chimney ·
      Roll the Dice · Who Stole the Cookies? · 다음 시간 H·I 예고 · Class5 숙제). 다른 기능은 v42 그대로입니다.

   v42 — 🎈 「풍선 톡톡」을 다시 넣었습니다(아이들이 너무 좋아해서 없애지 말아 달라는 말씀).
      홈 놀이가 6개가 되어 2×3으로 한 화면에 들어오고, 알파벳 이름 소리(nm_a … nm_z)와
      홈 아이콘(game-balloon)은 소리 찾기와 같은 audio/en/ 파일을 씁니다.
      🎤 「피카츄 영상통화」는 v39~v41 그대로입니다.

   v41 — 📢 12/15(화) 선생님 카톡 공지 카드를 맨 위에 넣었습니다 (산타 기분놀이·쿠키북·Phonics D·E·F).

   v40 — 🎤 「피카츄 영상통화」 마이크가 아이가 생각하는 동안에도 꺼지지 않습니다.
      SpeechRecognition 을 continuous·interimResults 로 켜 두고, 안드로이드 크롬이
      잠깐 조용하다가 onend 를 내면 200ms 뒤 스스로 다시 켭니다. 답이 정해지거나
      피카츄가 말할 때·통화를 끝낼 때만 귀를 닫고, 5번째 기분 질문은 문장이
      중간에 잘리지 않게 확정된 뒤에 받아 줍니다. 화면에는 「듣는 중」 마이크 배지와
      「천천히 말해도 돼요 · 계속 듣고 있어요」 안내가 유지됩니다.
      또 이름이 원준(WONJUN·WONJOON)·동화(DONGHWA)이면 작은 화면이 남자아이
      그림(kid_boy)으로 바뀌고, 그 이름이 든 인사·완료 음성(q_day_wonjun …)을 틀어요.
      완료 직전에는 「좋아하는 ●●은 뭐니?」(색깔·동물·계절·음식·과일) 중 한 가지를
      골라 물어보는 6번째 자유 대답 질문이 들어갑니다(정답 없음, 힌트 카드·넘어가기).

   v39 — 📞 「피카츄 영상통화」를 넣고 「풍선 톡톡」을 걷어냈습니다.
      홈 카드를 누르는 즉시 따르릉 벨소리·진동이 나고, 피카츄가 오늘 요일·날씨·월·
      계절·기분을 영어로 물어봐요(수원 실시간 날씨 Open-Meteo, Asia/Seoul 날짜).
      질문이 끝나면 마이크가 저절로 켜져 아이 말을 듣고, 안 되면 카드를 눌러 답합니다.
      영상(video/pika_*.mp4)은 **캐시에 담지 않고 그대로 통과**시킵니다 — 아이패드
      Safari 에서 영상이 끊기지 않게. 벨소리·연결음은 가볍고 바로 필요해서 미리 담아 둡니다.

   v38 — 🎵 MUSIC에 3번 곡 「Days of the week song」(부제: 월~일 요일 노래 · 점점
      빨라져요)을 더했습니다. 선생님이 보내 주신 요일 노래(1분 11초)를
      audio/days_of_the_week.mp3 로 넣고, 옆 그림은 푸린이 마이크를 들고 노래하는
      새 장면(scene-days-song)입니다. 곡 이름이 길어 카드가 옆 칸을 밀지 않도록
      .player·.p-row 에 min-width:0 도 함께 넣었습니다.
      1·2번 곡과 그림은 그대로이고, ◀·▶·🔁 전체 재생이 3곡을 함께 돕니다.

   v37 — 📢 선생님 공지에 12/11(금) 카톡 공지 카드를 더했습니다. B·C로 시작하는
      Short Vowel A 단어 읽고 글자 카드로 단어 만들기 · 교재 쓰기, 알파벳 대소문자
      D·E·F(다음 시간 단어·음가 연결 예정), 코끼리코 단어카드 잡기 복습 게임,
      요일(Days of the Week)·월(Months of the Year) 익히기 네 줄과
      「클래스5 앱에서 숙제 확인하기」 한 줄. 기존 카드는 그대로입니다.

   v36 — 12/8(화) 공지 카드의 마지막 줄(아이들이 먼저 「영어 시간 재미있어~!」라고
      말할 만큼 즐거운 수업이었대요)을 지웠습니다. 다른 카드와 챙길 일은 그대로입니다.

   v35 — 📢 선생님 공지에 12/8(화) 카톡 공지 카드를 더했습니다. 레인보우 송 · 계절
      소개하기 · 좋아하는 동물 · 이번 달 원서와 파닉스 2페이지 · 인형 전달 놀이
      (December!) 여섯 줄과 「클래스5 음가 녹음하기」 등 챙길 일 세 줄. 기존 12/4 공지
      카드는 그대로 아래에 남아 있습니다.

   v34 — 📢 앱 공지는 12/4(금) 4회차 수업 · 첫 Class5 숙제 카드 그대로 두고,
      v33에서 잠깐 올렸던 12/7(월) Class5 숙제표 카드는 다시 걷어냈습니다.
      (숙제 진행은 카톡 공지로만 챙기기로) 화면은 그대로지만 캐시만 새로
      내려받도록 버전을 올립니다.

   v33 — 📢 선생님 공지에 12/7(월) 이번 주 Class5 숙제 카드를 더했습니다.
      12/7(월)·12/9(수) 숙제 100점 완료, 12/13(일) 마감 새 Phonics 과제
      (마감 전 재학습 가능) 세 줄과 「12/13까지 새 Phonics 과제 하기」 등
      챙길 일 두 줄. 기존 12/4 공지 카드는 그대로입니다.

   v32 — 📢 선생님 공지에 12/4(금) 4회차 수업 · 첫 Class5 숙제 카드를 더했습니다.
      날씨 영어로 소개하기 · 자동차 교구로 대문자·소문자 짝짓기 · 스카프로 Up & Down,
      Fast & Slow 익히기 · 원서 Who Stole the Cookies? 함께 읽기 네 줄과
      「오늘 나간 Class5 숙제 확인·완료하기」 한 줄. 카드마다 「~하기」 체 그대로입니다.

   v31 — ⚡ 포켓몬 도감을 60마리 → 100마리로 늘렸습니다. 뮤츠·루기아·레쿠쟈·개굴닌자·
      한카리아스·미라이돈 등 아이들이 좋아할 40마리를 더했고(공식 아트워크 180px WebP +
      en-US-JennyNeural 영어 이름 mp3 + 한국어 소개), 이미 모아 둔 60마리 저장값
      (chocofun.pokemon.v1)은 그대로 이어집니다. 도감은 100칸 그대로 스크롤됩니다.

   v30 — 🎈 풍선 톡톡이 다시 「원래 알파벳 이름 소리」를 들려줍니다(에이·비·씨 …).
      v28·v29에서 넣었던 파닉스 음가(애·브·크)가 아이에게 어색하다는 말씀에 따라
      정답·오답 풍선 모두 nm_a … nm_z 로 되돌렸고, 풍선 판에 들어갈 때 하던
      audio/phonics/*.mp3 26개 미리 받기도 걷어냈습니다. 판 시작·🔊 소리 듣기와 같은 소리입니다.
      「소리 찾기」의 단어 첫소리(ph_apple … 390개)는 그대로입니다.

   v29 — 🥁 풍선 톡톡의 파닉스 음가를 「2박자」로 다시 만들었습니다. 이제 풍선을 터뜨리면
      「애! 애!」·「브! 브!」처럼 같은 음가를 또렷하게 두 번 들려줍니다(박자 사이 0.14초 쉼).
      v28에서 50~100ms로 짧게 잘려 「말하다 만 소리」처럼 들리던 것을, 천천히 읽은 음성을
      한 박자 0.25~0.33초로 살리고 끝을 45ms 부드럽게 눕혀 끊김을 없앴습니다.
      클립 길이는 0.79~0.92초, 음량은 -3dBFS로 26개를 맞췄고, x(크스)는 TTS가
      「케이-에스」로 읽어 /k/+/s/를 직접 이어 붙였습니다.
      함께 고침: v28에서 ph_ 주소를 모두 audio/phonics/ 로 보내던 바람에
      단어 첫소리(ph_apple … 390개)가 404 가 나고 「소리 찾기」가 답을 고른 뒤
      소리 없이 바로 넘어가던 것을, 한 글자(a~z)일 때만 audio/phonics/ 로 보내도록
      되돌렸습니다.

   v28 — 🎈 풍선 톡톡에서 풍선을 터뜨리면 알파벳 이름(에이·비·씨)이 아니라
      그 글자의 파닉스 음가(/æ/, /b/, /k/ …)를 들려줍니다. 판이 시작할 때와 🔊 소리 듣기는
      그대로 알파벳 이름을 읽어 주고, 정답·오답 풍선 모두 누른 글자의 음가를 냅니다.
      음가는 audio/phonics/{a..z}.mp3 26개이며, 놀이를 열 때 미리 받아 둡니다.

   v27 — 📢 선생님 공지 말투를 「~하기」 체로 통일했습니다. 📌 핵심 안내와 ✅ 챙길 일
      모든 줄이 「익히기 · 완료하기 · 들려주기 · 반납하기」처럼 같은 어미로 끝나고,
      「~해요」·「~세요」·서술형 어미는 남기지 않았습니다. 체크 저장 키
      (chocofun.noticeChecks.v1, `id|번호`)는 그대로라 이전에 체크한 상태가 유지됩니다.

   v26 — 📢 선생님 공지를 같은 규격으로 정돈했습니다. 모든 카드가 [날짜 배지 + 출처 칩]
      / 한 줄 제목 / 📌 핵심 안내(짧은 요약 불릿) / ✅ 챙길 일(체크 목록) 순서로 같고,
      카드 여백·섹션 높이·불릿 간격·체크 정렬을 픽셀 단위로 맞췄습니다.
      체크 저장 키(chocofun.noticeChecks.v1)는 그대로 두되 카드 id 로 옮겨, 제목이
      바뀌어도 이전에 체크한 것이 사라지지 않습니다.

   v25 — 📢 선생님 공지 맨 위에 12/2(수) 알림 추가. 금요일(12/5) 수업 전까지
      클래스5 숙제 완료(알파벳 음가 충분히 듣고 따라 하기)를 챙길 일 맨 앞에 두고
      완료 체크·홈 배지(0/11)에 함께 세도록 했습니다.

   v24 — 놀이 아이콘 5종·Class5·상단 알약 미니 아이콘을 포켓몬과 어울리는
      귀엽고 중성적인 3D 토이/클레이 톤(크림 옐로우·민트·스카이·코랄)으로 전면 교체.
      카드 배경·보더·그림자·배지에 남아 있던 차가운 겨울왕국 블루/핑크/라벤더를
      따뜻한 포켓몬 팔레트로 정돈했습니다.

   v23 — 겨울왕국 → 포켓몬스터 에디션. 쿠키 모으기를 걷어내고 티니핑 한글과 같은
      60마리 포켓몬 도감을 넣었습니다. 놀이를 한 판 끝낼 때마다 아직 도감에 없는
      포켓몬 한 마리가 반짝이며 찾아오고, ⚡ 포켓몬 버튼으로 60칸 도감을 엽니다.
      배경·오프닝·앱 아이콘을 크림 옐로우 포켓몬 파스텔로 바꾸고,
      영단어를 390개(A~Z 각 15개)로 늘렸습니다. 학습 단계(A~I / A~Z)는 ⚙ 설정에서.

   v22 — MUSIC 카드에 🔁 전체 재생 버튼. 한 곡이 끝나면 1번 → 2번 → 다시 1번 …

   v21 — 첫 화면 상단 재배치(공지·계획·알파벳·도감 네 버튼 한 줄).

   v20 — 따라 말하기 문장을 천천히(rate -22%) 다시 녹음, 2번 곡 추가.

   v19 — 아이패드에서 "고쳐도 그대로"가 되던 진짜 이유를 고쳤습니다.
   ① 화면(index.html)은 **네트워크 먼저**(no-store)로 받고 실패할 때만 캐시를 쓴다.
   ② controllerchange → location.reload() 를 없앴다. */

var CACHE = "chocofun-english-v43";
/* 첫 화면 그림까지 미리 담아 둔다 — 한 번 열어 두면 다음부터는 통신 없이 뜬다.
   index.html 은 여기 넣지 않는다 (위 ① 설명).
   포켓몬 100마리 그림·단어 390개 그림은 너무 많아 미리 담지 않고,
   처음 볼 때 받아 캐시에 남긴다(아래 fetch 처리). */
var ASSETS = ["./manifest.webmanifest", "./icon-192.png",
              /* v20: MUSIC 카드의 두 곡 — 오프라인에서도 그대로 들을 수 있게 미리 담아 둔다
                 v38: 3번 요일 노래도 함께 담아 둔다 */
              "./audio/phonics_1.mp3?v=10b", "./audio/who_stole_the_cookie-1.mp3?v=20",
              "./audio/days_of_the_week.mp3?v=38", "./images/ui/scene-days-song.webp?v=38",
              /* v23: 오프닝 피카츄 · 곡 카드 그림 · 상단 도감 버튼 · 친구 줄 */
              "./images/ui/splash-pika.webp?v=23", "./images/ui/pill-poke.webp?v=24",
              "./images/ui/scene-pika.webp?v=23", "./images/ui/scene-eevee.webp?v=23",
              "./images/ui/poke-pika-sm.webp?v=23", "./images/ui/poke-eevee-sm.webp?v=23",
              "./images/ui/poke-jigg-sm.webp?v=23", "./images/ui/poke-snorlax-sm.webp?v=23",
              "./images/ui/poke-piplup-sm.webp?v=23",
              "./images/ui/class5.webp?v=24", "./images/ui/book.webp?v=16",
              "./images/ui/game-match.webp?v=24", "./images/ui/game-listen.webp?v=24",
              "./images/ui/game-balloon.webp?v=24",
              "./images/ui/game-videocall.webp?v=39", "./images/ui/game-trace.webp?v=24",
              "./images/ui/game-speak.webp?v=24",
              /* v39: 영상통화 — 카드를 누르는 순간 울려야 하는 벨소리·연결음만 미리 담는다 */
              "./audio/videocall/ringtone.mp3?v=39", "./audio/videocall/connect.mp3?v=39",
              "./images/videocall/pika.webp?v=39", "./images/videocall/kid.webp?v=39",
              /* v40: 원준·동화 — 남자아이 작은 화면 그림과 전용 인사·완료 음성 */
              "./images/videocall/kid_boy.webp?v=40",
              "./audio/videocall/q_day_wonjun.mp3?v=40", "./audio/videocall/done_wonjun.mp3?v=40",
              "./audio/videocall/q_day_donghwa.mp3?v=40", "./audio/videocall/done_donghwa.mp3?v=40",
              /* v40: 6번째 「좋아하는 ●●은 뭐니?」 질문 5가지 + 리액션 */
              "./audio/videocall/q_fav_color.mp3?v=40", "./audio/videocall/q_fav_animal.mp3?v=40",
              "./audio/videocall/q_fav_season.mp3?v=40", "./audio/videocall/q_fav_food.mp3?v=40",
              "./audio/videocall/q_fav_fruit.mp3?v=40", "./audio/videocall/a_fav_any.mp3?v=40",
              /* v17: 상단 버튼 4종(공지·계획·알파벳) 미니 아이콘 */
              "./images/ui/pill-notice.webp?v=24", "./images/ui/pill-plan.webp?v=24",
              "./images/ui/pill-abc.webp?v=24",
              /* v23: 첫 도감에 바로 보이는 대표 포켓몬 몇 마리 */
              "./images/pokemon/25.webp?v=23", "./images/pokemon/133.webp?v=23",
              "./images/pokemon/39.webp?v=23", "./audio/poke/25.mp3?v=23"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    /* 첫 화면(index.html)은 HTTP 캐시를 거치지 않고 새로 받아 "index.html" 이름으로 담는다. */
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
  var reqUrl = new URL(req.url);
  /* 다른 사이트(폰트·CDN·Open-Meteo 날씨) 요청은 그대로 브라우저에 맡긴다 */
  if (reqUrl.origin !== location.origin) return;
  /* v39: 영상(mp4)은 절대 캐시하지 않고 가로채지도 않는다.
     서비스워커가 mp4 를 물면 아이패드 Safari 에서 영상이 끊기고 버퍼링이 생긴다. */
  if (/\.mp4$/i.test(reqUrl.pathname)) return;
  /* 오디오 구간(Range) 요청은 브라우저에 그대로 맡긴다 */
  if (req.headers.get("range")) return;

  /* 화면: 네트워크 먼저 — 새 버전이 올라오면 다음에 열 때 바로 반영된다. */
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

  /* mp3·webp: 한 번 받아 캐시에 담아 두고 다음부터는 캐시에서 준다.
     앱은 mp3 를 fetch→blob 으로 받아 재생하므로(요소에 캐시 주소를 직접 물리지 않음)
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
