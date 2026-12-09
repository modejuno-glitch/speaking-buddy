// 앱 파일을 휴대폰에 저장해 두고, 인터넷이 없어도 열리게 해 주는 파일
// 영상이나 화면을 바꾸면 VERSION 숫자를 올려 주세요 (그래야 휴대폰이 새 파일을 받아요)
const VERSION = 'v6';
const CACHE = 'speaking-buddy-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'icons/bubble-192.png', 'icons/bubble-512.png', 'icons/bubble-maskable-512.png', 'icons/bubble-180.png',
  'clips/listen.mp4', 'clips/react1.mp4', 'clips/react2.mp4', 'clips/react3.mp4', 'clips/react4.mp4',
  'clips/react5.mp4', 'clips/react6.mp4', 'clips/react7.mp4',
  'audio/react1.wav', 'audio/react2.wav', 'audio/react3.wav', 'audio/react4.wav',
  'audio/react5.wav', 'audio/react6.wav', 'audio/react7.wav', 'audio/react8.wav'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('speaking-buddy-') && k !== CACHE).map(k => caches.delete(k))))
      // 처음 방문한 화면은 그대로 인터넷에서 받고, 다음 실행부터 저장된 파일 사용
      // (재생 중간에 넘겨받으면 영상이 끊기는 문제가 있어서)
  );
});

// 영상은 일부분씩 요청(Range)되기 때문에 저장된 전체 파일에서 필요한 부분을 잘라서 돌려줌
async function rangeResponse(req, res) {
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  const size = buf.byteLength;
  let start = m && m[1] ? +m[1] : 0;
  let end = m && m[2] ? +m[2] : size - 1;
  if (m && !m[1] && m[2]) { start = size - +m[2]; end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const url = new URL(req.url);
    const key = url.origin === location.origin ? url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname : req.url;

    // 화면, 앱 설정, 아이콘, 이 파일은 인터넷에서 먼저 받고 (수정 사항이 바로 반영되게)
    // 인터넷이 없을 때만 저장된 것을 씀
    const fresh = url.origin === location.origin && (req.mode === 'navigate' || /\.(html|webmanifest|png|svg)$/.test(key));
    if (fresh) {
      try {
        const net = await fetch(req, { cache: 'no-cache' });
        if (net.ok) { cache.put(key, net.clone()); return net; }
      } catch (err) {}
      const saved = await cache.match(key, { ignoreSearch: true });
      if (saved) return saved;
      if (req.mode === 'navigate') return cache.match('index.html');
    }

    let hit = await cache.match(key, { ignoreSearch: true }) || await cache.match(req, { ignoreSearch: true });
    if (hit) return req.headers.has('range') ? rangeResponse(req, hit) : hit;
    try {
      const net = await fetch(req);
      // 글꼴 같은 바깥 파일도 한 번 받으면 저장
      if (net.ok || net.type === 'opaque') { if (!req.headers.has('range')) cache.put(req, net.clone()); }
      return net;
    } catch (err) {
      if (req.mode === 'navigate') return cache.match('index.html');
      throw err;
    }
  })());
});
