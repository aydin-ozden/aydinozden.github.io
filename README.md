# aydinozden.com — Kişisel Portfolyo

Aydın Özden'in kişisel portfolyo sitesi. Tamamen istemci tarafında çalışan, statik olarak derlenip
GitHub Pages'e yayınlanan bir **React + Vite + Tailwind CSS + Framer Motion** uygulaması.

Sitenin arka planında **Neon Geçit** adında küçük bir oyun var: `Space` ile başlar, rekoru kır!

## Özellikler

- **Arka plan oyunu (canvas):** Neon bir küre, lazer kapaklı kapıların arasından geçer.
  - Açılışta otomatik pilotla süzülen sakin bir "ambient" mod
  - `Space` / dokunma → oyun başlar, sayfa kaydırması engellenir, içerik şeffaflaşır
  - Yanınca sade bir bildirim, `Space` ile beklemeden yeni tur
  - HUD: anlık skor, `localStorage`'da saklanan kişisel rekor, sabit **Aydın'ın Rekoru: 45**
  - 45 geçilince konfeti ve "Aydın'ın rekorunu geçtin!" kutlaması
  - **Zen / Oyun modu** (`Z` veya üstteki göz ikonu): arayüz kartlarını gizler
  - Sekme gizlenince otomatik duraklatma, "hareketi azalt" tercihine saygı
- **21st.dev estetiği:** koyu tema, `border-white/10` ince çizgiler, imleci takip eden spotlight ve
  kenar parlaması, buzlu cam yüzeyler, bento grid proje kartları, akan teknoloji şeridi
- **Proje detay penceresi:** problem, yaklaşım, öne çıkanlar, galeri ve GitHub bağlantısı
- **Erişilebilirlik:** klavye ile tam gezinme, odak hapsi olan diyalog, "İçeriğe geç" bağlantısı
- **SEO:** Open Graph görseli, JSON-LD (Person), sitemap ve robots.txt

## Klavye kısayolları

| Tuş | İşlev |
| --- | --- |
| `Space` | Oyunu başlat / zıpla |
| `↑` veya `W` | Zıpla (oyun sırasında) |
| `Esc` | Oyundan çık / Zen modunu kapat / pencereyi kapat |
| `Z` | Zen modunu aç/kapat |

## Klasör yapısı

```
├─ .github/workflows/deploy.yml   GitHub Pages otomatik yayın
├─ public/
│  ├─ CNAME                       aydinozden.com
│  ├─ favicon.svg · og-image.png · robots.txt · sitemap.xml
│  └─ images/                     WebP'ye dönüştürülmüş proje görselleri ve avatar
├─ src/
│  ├─ data/content.ts             ★ TÜM İÇERİK (profil, projeler, yetenekler, deneyim)
│  ├─ game/
│  │  ├─ engine.ts                Canvas oyun motoru (fizik, çizim, otomatik pilot)
│  │  ├─ store.ts                 Skor/durum deposu + localStorage rekor, AYDIN_RECORD = 45
│  │  ├─ controller.ts            Motora React dışından erişim
│  │  └─ useGameControls.ts       Space / dokunma / Esc / Z kontrolleri
│  ├─ components/
│  │  ├─ GameCanvas.tsx · GameOverlay.tsx · Header.tsx (HUD)
│  │  ├─ Hero.tsx · Projects.tsx · ProjectModal.tsx · Skills.tsx · Journey.tsx · Contact.tsx
│  │  ├─ visuals/ProjectVisual.tsx   Kartlardaki mini arayüzler ve mockup'lar
│  │  ├─ Ambient.tsx              Arka plan ışımaları, imleç ışığı, bildirimler
│  │  ├─ ui.tsx · icons.tsx
│  ├─ lib/                        Yardımcılar (kopyalama, medya sorguları, güvenli depolama)
│  ├─ App.tsx · main.tsx · index.css (tasarım token'ları)
├─ index.html                     Meta etiketleri, Open Graph, JSON-LD
└─ vite.config.ts
```

## Geliştirme

Gereksinim: Node.js 20.19+ (veya 22+).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tip kontrolü + üretim derlemesi → dist/
npm run preview   # derlenmiş siteyi yerelde önizle
```

### İçeriği güncellemek

Metinlerin, projelerin, yeteneklerin ve deneyimlerin hepsi
[`src/data/content.ts`](src/data/content.ts) dosyasındadır. Yeni bir proje eklemek için `projects` dizisine
bir nesne ekleyin. `span` alanı bento ızgarasındaki yerini, `visual` alanı karttaki görseli belirler.

### Oyun ayarları

Zorluk sabitleri [`src/game/engine.ts`](src/game/engine.ts) dosyasının başındadır (yerçekimi, zıplama hızı,
kapı aralığı, hız). Sabit rekor [`src/game/store.ts`](src/game/store.ts) içinde `AYDIN_RECORD`.

## Yayınlama: GitHub Pages + Natro DNS

1. Bu klasörü bir GitHub deposuna gönderin (öneri: `aydin-ozden.github.io`).
2. Depoda **Settings → Pages → Build and deployment → Source: GitHub Actions** seçin.
   `main` dalına her push'ta site otomatik derlenip yayınlanır.
3. **Settings → Pages → Custom domain** alanına `aydinozden.com` yazıp kaydedin
   (`public/CNAME` dosyası bunu zaten içerir).
4. Natro panelinde **Alan adı → DNS yönetimi** bölümüne şu kayıtları ekleyin
   (varsa eski `@` A kayıtlarını ve `www` kaydını silin):

   | Tür | Ad (Host) | Değer |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA (isteğe bağlı) | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `aydin-ozden.github.io` |

5. DNS yayıldıktan sonra (birkaç dakika ile 24 saat arası) **Enforce HTTPS** kutusunu işaretleyin.
6. Önerilir: GitHub hesabı **Settings → Pages → Verified domains** bölümünden alan adını doğrulayın
   (GitHub'ın vereceği TXT kaydını Natro'ya ekleyerek). Bu, alan adınızın başkası tarafından kullanılmasını engeller.

## Teknolojiler

React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react · simple-icons ·
Fontsource (Plus Jakarta Sans, JetBrains Mono)
