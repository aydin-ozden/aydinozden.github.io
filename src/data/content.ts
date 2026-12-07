/**
 * Sitedeki TÜM içerik bu dosyadadır. Metin, proje, yetenek veya deneyim eklemek /
 * değiştirmek için yalnızca burayı düzenlemeniz yeterli.
 */
import {
  siAndroid,
  siArduino,
  siBootstrap,
  siCplusplus,
  siCss,
  siDocker,
  siEspressif,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPandas,
  siPrisma,
  siPython,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/* ------------------------------------------------------------------ */
/*  Profil                                                              */
/* ------------------------------------------------------------------ */
export const profile = {
  name: "Aydın Özden",
  firstName: "Aydın",
  title: "Bilgisayar Mühendisliği Öğrencisi & Yazılım Geliştirici",
  location: "İstanbul, Türkiye",
  university: "Düzce Üniversitesi",
  email: "aydinozden.co@gmail.com",
  github: "https://github.com/aydin-ozden",
  linkedin: "https://www.linkedin.com/in/aydinozden",
  website: "https://aydinozden.com",
  avatar: "/images/avatar.webp",
  summary:
    "Yapay zeka destekli uygulamalar, Android ve IoT sistemleri geliştiriyorum. Ödüllü bir AgriTech girişiminin kurucu ortaklarından biriyim; TEKNOFEST projelerinde takım kaptanlığı yaptım. Fikirleri disiplinler arası ekiplerle gerçek dünyada çalışan ürünlere dönüştürmeyi seviyorum.",
};

export const heroStats = [
  { value: "Top 15", label: "84 üniversite, ~500 girişim arasından finalist" },
  { value: "2×", label: "Takım kaptanı (İ.R.A.D.E., CRAFTERS)" },
  { value: "9", label: "Açık kaynak proje" },
];

/* ------------------------------------------------------------------ */
/*  Projeler                                                            */
/* ------------------------------------------------------------------ */
export type ProjectVisual =
  | "irade"
  | "demeter"
  | "crafters"
  | "pvesta"
  | "tarimai"
  | "sulama"
  | "barber"
  | "doner"
  | "tf27";

export interface ProjectImage {
  src: string;
  alt: string;
  kind: "phone" | "desktop" | "wide";
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  date: string;
  role?: string;
  team?: string;
  award?: { label: string; detail?: string };
  accent: string;
  stack: string[];
  problem: string;
  approach: string;
  highlights: string[];
  repo?: string;
  logo?: string;
  images?: ProjectImage[];
  visual: ProjectVisual;
  /** Bento ızgarasındaki yerleşim (Tailwind sınıfları) */
  span: string;
}

const GH = "https://github.com/aydin-ozden";

export const projects: Project[] = [
  {
    slug: "irade",
    title: "İ.R.A.D.E.",
    subtitle: "İnternet Risk Analizi ve Dürtü Engelleyici",
    tagline: "Dürtü anında devreye giren, sunucusuz ve gizlilik odaklı dijital detoks uygulaması.",
    category: "TEKNOFEST 2026 · Android",
    date: "Temmuz 2026",
    role: "Takım Kaptanı & Android Geliştirici",
    accent: "#2dd4bf",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "DataStore", "VpnService"],
    problem:
      "Zararlı ve bağımlılık yapıcı sitelere erişim çoğu zaman anlık bir dürtüyle başlar. Engelleme çözümlerinin etkili olabilmesi için o anı yakalaması, kolayca aşılamaması ve kullanıcının gizliliğini koruması gerekir.",
    approach:
      "Odaklanma ve verimlilik uygulamasını modern Android mimarisiyle geliştiren çok disiplinli ekibi yönettim. Engelleme motorunu tamamen cihaz üzerinde çalışacak şekilde tasarladım: Android VpnService üzerinden DNS paketleri yerelde çözümleniyor, hiçbir veri harici bir sunucuya gitmiyor.",
    highlights: [
      "VpnService tabanlı yerel DNS paket çözümleme ve dinamik alan adı engelleme altyapısı",
      "Kriz anı ekranı: nefes egzersizi ve destek hattına (YEDAM) tek dokunuşla erişim",
      "Günlük, ruh hali takibi, seri (streak) ve rozet sistemiyle motivasyon döngüsü",
      "Room + DataStore ile tüm verinin cihazda kaldığı gizlilik öncelikli mimari",
      "TEKNOFEST teknik raporları, sistem mimarisi dokümantasyonu ve değerlendirme süreçleri",
    ],
    repo: `${GH}/irade`,
    logo: "/images/irade-logo.webp",
    images: [
      { src: "/images/irade-1.webp", alt: "İ.R.A.D.E. kriz anı ekranı ve geri sayım", kind: "phone" },
      { src: "/images/irade-2.webp", alt: "İ.R.A.D.E. ana ekran: temiz gün serisi", kind: "phone" },
      { src: "/images/irade-3.webp", alt: "İ.R.A.D.E. alan adı engelleme ayarları", kind: "phone" },
      { src: "/images/irade-4.webp", alt: "İ.R.A.D.E. rozetler ve ödüller", kind: "phone" },
      { src: "/images/irade-5.webp", alt: "İ.R.A.D.E. dürtü anında bekleme ekranı", kind: "phone" },
    ],
    visual: "irade",
    span: "md:col-span-2 lg:col-span-4 lg:row-span-2",
  },
  {
    slug: "demeter",
    title: "DEMETER",
    subtitle: "Yapay Zeka Destekli Tarım Platformu",
    tagline: "Çiftçiyi ziraat mühendisiyle görüntülü buluşturan, yapay zeka destekli hastalık ön teşhis platformu.",
    category: "Girişimcilik Maratonu · AgriTech",
    date: "Mayıs 2026",
    role: "Kurucu Ortak & Geliştirici",
    award: { label: "İlk 15 Finalist", detail: "84 üniversite · ~500 girişim başvurusu" },
    accent: "#a3e635",
    stack: ["Python", "FastAPI", "Görüntü Sınıflandırma"],
    problem:
      "Ürün hastalıklarında teşhis geciktikçe verim kaybı büyür; çiftçinin doğru uzmana hızlıca ulaşması ise çoğu zaman zordur.",
    approach:
      "Çiftçinin çektiği fotoğrafı yapay zeka ile ön değerlendirmeden geçirip uygun ziraat mühendisiyle görüntülü görüşmeye bağlayan bir danışmanlık platformu tasarladık. Ürünün MVP sürümünü 4 günlük yoğun bir maratonda, farklı disiplinlerden takım arkadaşları ve sektör mentörleriyle geliştirip sunduk.",
    highlights: [
      "84 üniversiteden yaklaşık 500 girişim başvurusu arasından ilk 15 finalist",
      "4 adımlı akış: yapay zeka ile ön tanı → uzman eşleşmesi → danışmanlığa erişim → canlı görüşme ve reçete",
      "MVP'nin 4 günde geliştirilip jüriye sunulması",
      "İş modeli kanvası ve aşamalı büyüme yol haritası",
    ],
    repo: `${GH}/demeter`,
    images: [
      { src: "/images/demeter-flow.webp", alt: "DEMETER uygulama akışı: 4 adım", kind: "wide" },
      { src: "/images/demeter-brand.webp", alt: "DEMETER marka görseli", kind: "wide" },
      { src: "/images/demeter-roadmap.webp", alt: "DEMETER iş modeli ve gelecek vizyonu", kind: "wide" },
    ],
    visual: "demeter",
    span: "md:col-span-2 lg:col-span-2 lg:row-span-2",
  },
  {
    slug: "crafters",
    title: "CRAFTERS",
    subtitle: "Oyunlaştırılmış E-Atık & Döngüsel Ekonomi Ekosistemi",
    tagline: "E-atığı “Sök-Bul-Üret” döngüsüyle oyunlaştıran; parçaları envantere, envanteri yeni ürünlere dönüştüren ekosistem.",
    category: "Sürdürülebilirlik · Web",
    date: "Temmuz 2026",
    role: "Takım Kaptanı & Kurucu Ortak",
    accent: "#f59e0b",
    stack: ["Next.js", "TypeScript", "Prisma", "Python", "Bilgisayarlı Görü", "LLM Asistan"],
    problem:
      "Atılan elektronik cihazların içindeki çalışan bileşenler geri kazanılmadan çöpe gidiyor; insanları söküp yeniden üretmeye teşvik edecek bir motivasyon eksik.",
    approach:
      "Video oyunlarındaki “looting & crafting” mekaniğini e-atığa uyarladık: cihazı tara → ganimet tablosu → parçala ve envantere ekle → şema aç → üret → sergile. Bileşen tespiti için bilgisayarlı görü ve test mekanizmalarını kurguladım; lehimleme ve montajda yol gösteren yapay zeka asistanının (Usta Bot) mimarisini entegre ettim.",
    highlights: [
      "Atık kartlardaki çalışan komponentleri tespit eden bilgisayarlı görü ve test akışı",
      "Lehimleme/montaj adımlarını yönlendiren LLM tabanlı asistan: Usta Bot",
      "Parça takası ve yeni ürün tasarımı için dijital envanter ve pazar yeri",
      "Kurtarılan e-atık ve karbon tasarrufunu gösteren etki paneli",
      "Takımın teknik ve iş geliştirme stratejisinin koordinasyonu",
    ],
    repo: `${GH}/crafters`,
    logo: "/images/crafters-logo.webp",
    images: [
      { src: "/images/crafters-1.webp", alt: "CRAFTERS etki paneli", kind: "desktop" },
      { src: "/images/crafters-2.webp", alt: "CRAFTERS envanter ekranı", kind: "desktop" },
      { src: "/images/crafters-3.webp", alt: "CRAFTERS tarama istasyonu ve ganimet tablosu", kind: "desktop" },
      { src: "/images/crafters-4.webp", alt: "CRAFTERS üretim şemaları", kind: "desktop" },
    ],
    visual: "crafters",
    span: "md:col-span-2 lg:col-span-3 lg:row-span-2",
  },
  {
    slug: "p-vesta",
    title: "P-VESTA",
    subtitle: "Akıllı Enerji Yönetim ve İzleme Sistemi",
    tagline: "Akıllı priz verisini gerçek zamanlı işleyip tüketimi optimize eden IoT enerji platformu.",
    category: "TEKNOFEST · Çevre ve Enerji",
    date: "Mayıs 2026",
    role: "IoT & Yazılım Geliştirici",
    team: "DÜ KALİTE Çevre ve Enerji Teknolojileri Takımı",
    accent: "#fb923c",
    stack: ["ESP8266 (C++)", "Arduino", "Python", "FastAPI", "Pandas", "Docker"],
    problem:
      "Evlerde ve ofislerde bekleme (standby) modunda kalan cihazlar fark edilmeden enerji tüketiyor; kullanıcılar tüketimi anlık göremediği için müdahale edemiyor.",
    approach:
      "Donanım ile yazılım arasındaki veri akış altyapısını kurdum: ESP8266 tabanlı prizden gelen ölçümler FastAPI servisine akıyor, Pandas ile analiz ediliyor ve karar motoru watt, zaman ve bekleme kurallarına göre prizi uzaktan kontrol ediyor.",
    highlights: [
      "Gerçek zamanlı izleme ve uzaktan kontrol özellikleri",
      "Watt / zaman / standby kurallarıyla çalışan otomatik karar motoru",
      "Docker ile paketlenmiş servis, cihaz simülatörü ve test paketi",
      "TEKNOFEST için teknik rapor, sistem dokümantasyonu ve sunum materyalleri",
    ],
    repo: `${GH}/p-vesta`,
    images: [{ src: "/images/pvesta-1.webp", alt: "P-VESTA mobil kontrol paneli", kind: "phone" }],
    visual: "pvesta",
    span: "md:col-span-2 lg:col-span-3 lg:row-span-2",
  },
  {
    slug: "tarimai",
    title: "TarımAI",
    subtitle: "Yapay Zeka Destekli Toprak İzleme Sistemi",
    tagline: "Sensör verisini çevrimdışı çalışan yerel bir LLM ile sulama tavsiyesine dönüştüren IoT sistemi.",
    category: "Kişisel Proje · IoT + AI",
    date: "Ekim 2026",
    accent: "#34d399",
    stack: ["Arduino (C++)", "ESP8266", "Python", "Ollama"],
    problem: "Küçük ölçekli üreticiler için toprak ve ortam verisini anlamlı, uygulanabilir önerilere çevirmek zor ve pahalı.",
    approach:
      "Arduino Uno, DHT11 ve toprak nemi sensörüyle sıcaklık, hava nemi ve toprak nemini ölçen bir sistem kurdum. Python sunucusu verileri kaydedip belirli aralıklarla internet gerektirmeyen yerel bir Ollama modeline gönderiyor ve Türkçe sulama önerisi üretiyor.",
    highlights: [
      "Arduino Uno + DHT11 + toprak nemi sensörü ile ölçüm",
      "ESP8266 ile Wi-Fi bağlantısı, MB102 modülü ile güç",
      "Çevrimdışı yerel LLM (Ollama) ile kısa ve uygulanabilir tavsiyeler",
      "CSV kayıt ile geçmiş verinin takibi",
    ],
    repo: `${GH}/tarim-ai`,
    visual: "tarimai",
    span: "md:col-span-1 lg:col-span-2",
  },
  {
    slug: "akilli-sulama",
    title: "Akıllı Sulama",
    subtitle: "Yağış Analizi ve Karar Destek Sistemi",
    tagline: "CBS ve meteoroloji verisini birleştirip bölge bazında sulama kararı üreten karar destek sistemi.",
    category: "Su Hackathonu 2025",
    date: "2025",
    accent: "#38bdf8",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib"],
    problem: "Yağış ve toprak koşullarını hesaba katmayan sulama, hem su israfına hem de verim kaybına yol açıyor.",
    approach:
      "Toprak/arazi (CBS) ve meteoroloji verisini okuyup sınıflandıran, karar algoritması ve simülasyon motoruyla bölge bazında “sula / bekle / ertele” kararı üreten modüler bir prototip geliştirdim.",
    highlights: [
      "6 modüllü mimari: veri okuma, işleme, karar, simülasyon, raporlama, görselleştirme",
      "CSV + JSON raporlar ve otomatik dashboard çıktıları",
      "Parsellerin coğrafi dağılımını gösteren karar haritası",
    ],
    repo: `${GH}/akilli-sulama`,
    images: [
      { src: "/images/sulama-dashboard.webp", alt: "Akıllı sulama dashboard grafikleri", kind: "wide" },
      { src: "/images/sulama-map.webp", alt: "Parsellerin karar haritası", kind: "wide" },
    ],
    visual: "sulama",
    span: "md:col-span-1 lg:col-span-2",
  },
  {
    slug: "yasarberber",
    title: "Yaşar Barber",
    subtitle: "Web Sitesi & Online Randevu",
    tagline: "Berber salonu için usta ve saat seçimli online randevu sistemi ve yönetim paneli.",
    category: "Web Uygulaması",
    date: "2026",
    accent: "#f472b6",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite"],
    problem: "Telefonla randevu almak hem müşteri hem işletme için zaman kaybı; çakışan randevular ve unutulan saatler sık yaşanıyor.",
    approach:
      "Build adımı olmayan sade bir HTML/CSS/JS ön yüz ve randevuları kaydeden küçük bir Node.js (Express + yerleşik SQLite) sunucusu kurdum. Hizmet, fiyat, saat ve usta bilgileri tek bir yapılandırma dosyasından yönetiliyor.",
    highlights: [
      "3 adımlı randevu: Hizmet → Usta, Tarih & Saat → İletişim",
      "Müşterinin kod + telefonla randevusunu görüp iptal edebilmesi",
      "İşletme için yönetim paneli",
    ],
    repo: `${GH}/yasarberber`,
    visual: "barber",
    span: "md:col-span-2 lg:col-span-2",
  },
  {
    slug: "banabidoner",
    title: "Bana Bi Döner",
    subtitle: "Restoran Tanıtım & Menü Sitesi",
    tagline: "Canvas ile çizilen dönen döner sahnesi ve GSAP animasyonlarıyla interaktif restoran sitesi.",
    category: "Web · Animasyon",
    date: "2026",
    accent: "#f87171",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"],
    problem: "Restoran siteleri çoğunlukla statik menü listelerinden ibaret; marka hissini ve iştahı yansıtmıyor.",
    approach:
      "Döner konisini canvas üzerinde prosedürel doku ile çizen bir sahne, kaydırmaya duyarlı animasyonlar, menü ve yorum bölümleri ile açık/koyu tema içeren bir tanıtım sitesi geliştirdim.",
    highlights: [
      "Canvas tabanlı, prosedürel dokulu dönen döner sahnesi",
      "GSAP ile kaydırmaya bağlı animasyonlar",
      "Menü, yorumlar ve açık/koyu tema",
    ],
    repo: `${GH}/banabidoner`,
    visual: "doner",
    span: "md:col-span-1 lg:col-span-3",
  },
  {
    slug: "teknofest-2027-takip",
    title: "TEKNOFEST 2027 Takip",
    subtitle: "Sezon Planlama Aracı",
    tagline: "İDA, İHA, İKA ve Model Uydu takımlarının sezonunu faz faz planlayan, kurulumsuz web aracı.",
    category: "Topluluk Aracı",
    date: "2026",
    accent: "#818cf8",
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    problem: "Çok takımlı bir toplulukta yarışma takvimi, görevler ve malzeme listeleri dağınık kaldığında teslim tarihleri kaçıyor.",
    approach:
      "Tüm sezonu fazlara, haftalık görevlere ve rol/seviye bazlı sorumluluklara bölen, sunucu gerektirmeyen bir planlama aracı geliştirdim. İçerik tek bir veri dosyasından düzenleniyor, ilerleme tarayıcıda saklanıyor.",
    highlights: [
      "Faz faz sezon planı ve haftalık görev listesi",
      "Yarışma, rol ve seviye bazında filtreleme",
      "Malzeme (BOM) listeleri; kurulum gerektirmeyen statik yapı",
    ],
    repo: `${GH}/arge-tf27`,
    visual: "tf27",
    span: "md:col-span-1 lg:col-span-3",
  },
];

/* ------------------------------------------------------------------ */
/*  Yetenekler                                                          */
/* ------------------------------------------------------------------ */
export interface Skill {
  name: string;
  icon?: SimpleIcon;
}

export interface SkillGroup {
  title: string;
  description: string;
  icon: "mobile" | "web" | "code" | "tools";
  accent: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobil Geliştirme",
    description: "Modern Android mimarisi, Compose ile bildirimsel arayüzler.",
    icon: "mobile",
    accent: "#2dd4bf",
    skills: [
      { name: "Kotlin", icon: siKotlin },
      { name: "Jetpack Compose", icon: siJetpackcompose },
      { name: "Android SDK", icon: siAndroid },
      { name: "Room" },
      { name: "DataStore" },
      { name: "MVVM" },
      { name: "VpnService" },
    ],
  },
  {
    title: "Web & Backend",
    description: "API'ler, veri işleme ve hızlı, animasyonlu arayüzler.",
    icon: "web",
    accent: "#a78bfa",
    skills: [
      { name: "FastAPI", icon: siFastapi },
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "Prisma", icon: siPrisma },
      { name: "SQLite", icon: siSqlite },
      { name: "HTML5", icon: siHtml5 },
      { name: "CSS", icon: siCss },
      { name: "Bootstrap", icon: siBootstrap },
    ],
  },
  {
    title: "Programlama Dilleri",
    description: "Donanımdan web'e uzanan çok dilli bir araç kutusu.",
    icon: "code",
    accent: "#22d3ee",
    skills: [
      { name: "C++", icon: siCplusplus },
      { name: "Python", icon: siPython },
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      { name: "Kotlin", icon: siKotlin },
    ],
  },
  {
    title: "Araçlar, Donanım & AI",
    description: "Sensörden modele: IoT, bilgisayarlı görü ve yerel LLM'ler.",
    icon: "tools",
    accent: "#fbbf24",
    skills: [
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
      { name: "Docker", icon: siDocker },
      { name: "Arduino", icon: siArduino },
      { name: "ESP8266", icon: siEspressif },
      { name: "Ollama (Yerel LLM)", icon: siOllama },
      { name: "Pandas", icon: siPandas },
      { name: "Bilgisayarlı Görü" },
      { name: "IoT Entegrasyonu" },
    ],
  },
];

/** Hero altındaki akan teknoloji şeridi */
export const marquee: Skill[] = [
  { name: "Kotlin", icon: siKotlin },
  { name: "Jetpack Compose", icon: siJetpackcompose },
  { name: "Python", icon: siPython },
  { name: "FastAPI", icon: siFastapi },
  { name: "C++", icon: siCplusplus },
  { name: "Arduino", icon: siArduino },
  { name: "ESP8266", icon: siEspressif },
  { name: "React", icon: siReact },
  { name: "Next.js", icon: siNextdotjs },
  { name: "TypeScript", icon: siTypescript },
  { name: "Docker", icon: siDocker },
  { name: "Ollama", icon: siOllama },
  { name: "Android", icon: siAndroid },
  { name: "Tailwind CSS", icon: siTailwindcss },
];

/* ------------------------------------------------------------------ */
/*  Yolculuk: eğitim, deneyim, topluluk                                 */
/* ------------------------------------------------------------------ */
export type JourneyKind = "Eğitim" | "Deneyim" | "Gönüllülük" | "Yarışma" | "Girişimcilik";

export interface JourneyItem {
  period: string;
  kind: JourneyKind;
  title: string;
  org: string;
  place?: string;
  points: string[];
}

export const journey: JourneyItem[] = [
  {
    period: "Temmuz 2026",
    kind: "Yarışma",
    title: "Takım Kaptanı — İ.R.A.D.E.",
    org: "TEKNOFEST 2026",
    points: [
      "Çok disiplinli ekibi modern Android mimarisiyle bir dijital detoks uygulaması geliştirirken yönettim.",
      "Teknik raporları, sistem mimarisi dokümantasyonunu ve resmi değerlendirme aşamalarını yürüttüm.",
    ],
  },
  {
    period: "Temmuz 2026",
    kind: "Girişimcilik",
    title: "Takım Kaptanı & Kurucu Ortak — CRAFTERS",
    org: "E-atık & döngüsel ekonomi girişimi",
    points: ["Takımın teknik ve iş geliştirme stratejisini koordine ettim; ürün mimarisini ve yapay zeka asistanını kurguladım."],
  },
  {
    period: "Mayıs 2026",
    kind: "Girişimcilik",
    title: "Kurucu Ortak — DEMETER",
    org: "Girişimcilik Maratonu",
    points: [
      "4 günlük maratonda MVP'yi geliştirip sunduk.",
      "84 üniversiteden ~500 başvuru arasından ilk 15 finalist arasına girdik.",
    ],
  },
  {
    period: "Mayıs 2026",
    kind: "Yarışma",
    title: "IoT & Yazılım Geliştirici — P-VESTA",
    org: "DÜ KALİTE Çevre ve Enerji Teknolojileri Takımı · TEKNOFEST",
    points: ["Donanım-yazılım haberleşme altyapısını kurdum; teknik rapor ve sunum materyallerini hazırladım."],
  },
  {
    period: "2025 · 3 ay",
    kind: "Gönüllülük",
    title: "Solidarity Gardens Gönüllüsü",
    org: "European Solidarity Corps (ESC)",
    place: "Betanzos, İspanya",
    points: [
      "Sosyal kapsayıcılık ve çeşitlilik odaklı, dezavantajlı gruplara yönelik projelerde görev aldım.",
      "Yerel kuruluşlarla gençlik fuarlarına katıldım, organik tarım etkinliklerine katkı verdim.",
    ],
  },
  {
    period: "2024 – 2025 · 4 ay",
    kind: "Deneyim",
    title: "Öğrenci Asistanı",
    org: "Düzce Üniversitesi",
    place: "Düzce",
    points: [
      "Akademik birimlerde teknik, idari ve organizasyonel görevlerde destek verdim.",
      "Yoğun takvimlerde resmi etkinliklerin koordinasyonunu üstlendim.",
    ],
  },
  {
    period: "2024 – Devam ediyor",
    kind: "Eğitim",
    title: "Lisans — Bilgisayar Mühendisliği (İngilizce)",
    org: "Düzce Üniversitesi",
    place: "Düzce",
    points: ["İngilizce hazırlık programını B1+ seviyesinde sertifikayla tamamladım."],
  },
  {
    period: "2020 – 2024",
    kind: "Eğitim",
    title: "Lise — Sayısal Bölüm",
    org: "Maltepe Fen Lisesi",
    place: "İstanbul",
    points: [],
  },
];

/** Topluluk kartları (tarih gerektirmeyen gönüllülük ve sosyal sorumluluk) */
export const community = [
  {
    title: "Ar-Ge Topluluğu",
    org: "Düzce Üniversitesi",
    text: "TEKNOFEST yarışmalarına yönelik, mühendislik derinliği yüksek ve çok disiplinli projelerde aktif olarak yer alıyorum.",
  },
  {
    title: "GDG Düzce",
    org: "Google Developer Groups",
    text: "Topluluğun hackathon yarışmalarına katılıyor, ufkumu genişletmek için sektörden konuşmacıların etkinliklerini takip ediyorum.",
  },
  {
    title: "Uluslararası Gönüllülük",
    org: "European Solidarity Corps",
    text: "İspanya'da 3 ay boyunca sosyal kapsayıcılık ve sürdürülebilir tarım projelerinde çalıştım.",
  },
];

export const languages = [
  { name: "Türkçe", level: "Ana dil", value: 100 },
  { name: "İngilizce", level: "B1+ · Düzce Üniversitesi hazırlık sertifikası", value: 68 },
];

export const interests = ["Yapay Zeka", "Yazılım Geliştirme", "Girişimcilik", "Satranç", "Basketbol"];
