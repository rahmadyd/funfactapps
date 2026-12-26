import { CATEGORIES, categoryUsesCode, PYTHON_FRAMEWORKS, PythonSkillSchema, type Category, type PythonSkill } from "./schema";

const pythonSubtopics: Record<PythonSkill, string> = {
  variables: "mengikuti perubahan nilai variabel, misalnya stok atau jumlah tiket",
  numbers: "menghitung satu nilai dari data kecil, seperti sisa pembagian atau total biaya",
  conversion: "mengubah teks angka menjadi int sebelum dihitung atau mengubah int menjadi teks",
  strings: "merapikan teks dengan strip, menyamakan huruf dengan lower, atau memecah teks dengan split",
  conditions: "memilih hasil dengan if/else untuk satu syarat, termasuk nilai tepat di batas",
  lists: "memilih, menambah, menghitung, atau mengecek keberadaan item di list sederhana",
  loops: "menelusuri for, menghitung jumlah, atau mengikuti batas range yang kecil",
  functions: "memanggil fungsi dengan parameter sederhana dan memakai nilai return",
  dictionaries: "mengambil satu nilai dari dictionary dengan nama kunci, termasuk nilai bawaan get",
};

export function pickPythonSkill(avoid: PythonSkill[]): PythonSkill {
  const available = PythonSkillSchema.options.filter((skill) => !avoid.includes(skill));
  const pool = available.length ? available : PythonSkillSchema.options;
  return pool[Math.floor(Math.random() * pool.length)];
}

const pythonFrameworkSubtopics: Record<(typeof PYTHON_FRAMEWORKS)[number], string[]> = {
  fastapi: ["balas satu GET dengan JSON", "ambil nama dari jalur URL", "nilai bawaan parameter query", "kembalikan status 404 untuk data yang tidak ada", "baca satu nilai dari JSON tanpa basis data"],
  flask: ["balas satu route dengan teks", "ambil nama dari jalur URL", "baca satu parameter query", "kembalikan status bersama teks", "balas satu request dengan objek JSON"],
  gradio: ["hubungkan fungsi Python dengan kotak teks", "masukan dan keluaran angka", "contoh masukan yang bisa diklik", "pilih satu nilai lewat dropdown", "perbarui satu output setelah tombol ditekan"],
  streamlit: ["tampilkan satu teks", "baca nama dari widget", "pakai nilai slider", "tampilkan pilihan dari selectbox", "tampilkan hasil berbeda dari checkbox"],
  chainlit: ["sapa saat chat dibuka", "baca isi pesan", "tampilkan satu langkah saat merespons", "kirim balasan berbeda untuk pesan kosong", "rapikan spasi sebelum mengutip pesan"],
  nicegui: ["tampilkan label", "jalankan fungsi saat tombol diklik", "ambil nilai dari input teks", "tampilkan pemberitahuan setelah klik", "ubah teks label saat tombol ditekan"],
  django: ["view yang mengirim teks", "hubungkan URL dengan view", "view yang mengirim JSON", "baca satu nilai dari request.GET", "kembalikan 404 untuk item yang tidak ditemukan"],
};

export const rustSubtopics = [
  "menampilkan teks dengan println!",
  "menyimpan nilai dengan let",
  "mengubah nilai dengan let mut",
  "memilih tindakan dengan if dan else",
  "mengulang dengan for dan rentang angka",
  "fungsi sederhana dengan satu nilai balik",
];

export const llmSubtopics = [
  "cara kerja LLM dan kenapa jawabannya perlu dicek",
  "RAG untuk menjawab pertanyaan dari dokumen",
  "membagi dokumen jadi potongan yang lebih mudah dicari",
  "Document AI untuk mengambil kolom dari faktur dan mengecek hasilnya",
  "AI agent yang memakai alat untuk membaca informasi",
  "alur agentic AI dengan langkah cari, cek, dan berhenti",
  "menguji jawaban AI dengan contoh dan sumber yang jelas",
];

const ieltsVocabularySubtopics = [
  "tren yang stabil, menurun sedikit, atau mencapai puncak dalam grafik",
  "menyebut bagian dari total pada grafik",
  "menjelaskan tantangan atau kebutuhan dalam esai",
  "menjelaskan kelebihan dan kekurangan sebuah pilihan",
  "memberi usulan yang bisa dijalankan",
  "mengenali syarat dan ketentuan dalam bacaan atau pengumuman",
  "menceritakan kecenderungan atau kebiasaan dalam Speaking",
];

export const toeflSubtopics = [
  "kosakata akademik",
  "kata sambung dan transisi",
  "grammar (subject-verb agreement, tenses, article)",
  "kata yang sering tertukar (affect/effect, fewer/less)",
  "paraphrase dan sinonim",
  "strategi Reading",
  "strategi Listening",
  "strategi Speaking",
  "strategi Writing",
  "idiom dan frasa akademik"
];

export const illustrationSubtopics = [
  "membuat sketsa dari bentuk dasar",
  "merapikan line art di layer terpisah",
  "membedakan gambar raster dan vektor saat mengubah ukuran",
  "membuat kurva vektor dengan titik dan pegangan Bézier",
  "membedakan warna isi (fill) dan garis tepi (stroke) pada vektor",
  "menggabungkan bentuk vektor untuk membuat siluet",
  "membatasi warna atau tekstur dengan clipping mask",
  "menentukan arah cahaya dan sisi yang jadi bayangan",
  "memilih warna dasar, warna bayangan, dan aksen",
  "membedakan garis luar dan detail dengan ketebalan garis",
];

export const japaneseSubtopics = [
  "hiragana (huruf dan pengucapan)",
  "katakana (huruf untuk kata asing)",
  "partikel dasar (wa, ga, o, ni, de)",
  "kata benda sederhana",
  "kata kerja bentuk masu (polite form)",
  "kata kerja bentuk nai (negatif)",
  "kata sifat (i-adjective dan na-adjective)",
  "kata tanya (nani, doko, dare, itsu, ikura)",
  "angka dan waktu (1-10, jam, hari)",
  "sapaan dan ucapan sehari-hari",
  "kosakata makanan dan minuman",
  "kosakata tempat dan arah",
  "satu buku dan dua buku dengan penghitung 冊"
];

export const machinelearningSubtopics = [
  "algoritma klasifikasi",
  "algoritma regresi",
  "algoritma clustering",
  "algoritma recommendation",
  "overfitting dan underfitting",
  "feature engineering",
  "evaluation metrics (accuracy, precision, recall, F1)",
  "cross-validation",
  "hyperparameter tuning",
  "bias-variance tradeoff",
  "regularization techniques",
  "ensemble methods",
  "neural networks basics",
  "dimensionality reduction",
  "anomaly detection"
];

export const sqlSubtopics = [
  "INNER JOIN vs LEFT JOIN vs FULL OUTER JOIN",
  "Indexing B-Tree dan cara mempercepat WHERE/ORDER BY",
  "GROUP BY dan perbedaan HAVING vs WHERE",
  "Prinsip ACID (Atomicity, Consistency, Isolation, Durability)",
  "Database Transactions (BEGIN, COMMIT, ROLLBACK)",
  "Tiga nilai logika NULL (TRUE, FALSE, UNKNOWN) dan IS NULL",
  "Primary Key vs Foreign Key dan cascade delete/update",
  "Window Functions (ROW_NUMBER, RANK, DENSE_RANK)",
  "EXPLAIN ANALYZE untuk membaca Query Execution Plan",
  "Bahaya deep pagination (OFFSET besar) vs Keyset/Cursor pagination",
  "Normalisasi data (1NF, 2NF, 3NF) vs Denormalisasi untuk performa"
];

export const nosqlSubtopics = [
  "Document DB (MongoDB) vs Key-Value (Redis) vs Wide-Column (Cassandra)",
  "CAP Theorem (Consistency, Availability, Partition Tolerance)",
  "Embedding (nested document) vs Referencing di MongoDB",
  "Aggregation Pipeline ($match, $group, $project, $lookup)",
  "Redis caching, TTL (Time-To-Live), dan tipe data in-memory",
  "Eventual Consistency vs Strong Consistency",
  "Sharding dan Horizontal Scaling vs Vertical Scaling",
  "Schema-less flexibility vs resiko validasi data aplikasi",
  "TTL Indexes untuk otomatis hapus session atau temporary log",
  "ACID vs BASE (Basically Available, Soft state, Eventual consistency)"
];

export const excelSubtopics = [
  "XLOOKUP vs VLOOKUP (kenapa XLOOKUP jauh lebih aman & fleksibel)",
  "INDEX + MATCH untuk lookup 2 arah dan pencarian dinamis",
  "SUMIFS dan COUNTIFS untuk rekap laporan keuangan multi-kriteria",
  "Flash Fill (Ctrl + E) untuk pisah nama/data tanpa rumus dalam 1 detik",
  "AutoSum cepat (Alt + =) untuk jumlahkan tabel instan",
  "Conditional Formatting otomatis untuk deadline jatuh tempo & stok tipis",
  "Data Validation dropdown agar user tidak salah ketik data",
  "IFERROR untuk sembunyikan error #N/A atau #DIV/0! di invoice",
  "Absolute reference ($A$1) vs Relative reference saat copy formula",
  "TEXTSPLIT, TEXTJOIN, dan CONCAT untuk manipulasi teks admin",
  "Pivot Table & Slicer untuk ringkasan laporan omset sekejap"
];

export const ieltsSentenceSubtopics = [
  "Academic Writing Task 1: mengenalkan isi grafik dengan satu kalimat",
  "Academic Writing Task 1: merangkum pola utama dengan overall",
  "Academic Writing Task 1: menyebut perubahan dari satu angka ke angka lain",
  "Academic Writing Task 1: membandingkan dua angka di grafik",
  "Writing Task 2: menyampaikan pendapat dengan jelas",
  "Writing Task 2: memberi satu alasan yang mendukung pendapat",
  "Writing Task 2: menghubungkan satu contoh dengan gagasan sebelumnya",
  "Writing Task 2: menunjukkan perbedaan antara dua gagasan",
  "Speaking: menjawab pertanyaan tentang kebiasaan dengan satu detail",
  "Speaking: membuka cerita pengalaman dengan menyebut waktu kejadiannya",
];

export const ieltsSubtopics = [
  "Academic Collocations & Vocabulary dalam konteks soal IELTS",
  "Writing Task 1: Ragam kosakata tren grafik (plummet, surge, plateau)",
  "Writing Task 2: Struktur esai efektif (PEEL paragraph method)",
  "Writing Task 2: Menghindari overgeneralization (tentative language / hedging)",
  "Speaking Part 1 & 2: Natural fillers dan idiomatic expressions",
  "Speaking Part 3: Mengembangkan argumen abstrak (Explain, Example, Consequence)",
  "Reading: Trik membedakan FALSE vs NOT GIVEN",
  "Listening: Waspada terhadap distractor (perubahan info mendadak)",
  "Signposting & Cohesive Devices (Furthermore, Conversely, In contrast)",
  "Grammar: memilih struktur kalimat yang jelas dan akurat"
];

export const affirmationSubtopics = [
  "Kalimat pengingat saat merasa belum cukup mampu",
  "Kalimat untuk memilih satu prioritas saat tugas menumpuk",
  "Membingkai ulang kesalahan sebagai bahan belajar",
  "Pengingat untuk meminta bantuan saat buntu",
  "Mengubah 'aku tidak bisa' menjadi kalimat yang memberi ruang belajar",
  "Pengingat saat membandingkan diri dengan orang lain di media sosial",
  "Mengarahkan perhatian ke hal yang bisa diusahakan",
  "Mengakui kemajuan kecil dari usaha hari ini",
  "Memberi diri izin untuk beristirahat",
  "Kalimat pengingat sebelum mencoba tugas baru"
];

export const linuxSubtopics = [
  "Perintah navigasi & manipulasi file (find, grep, xargs, rsync)",
  "Permission file & folder (chmod angka oktal, chown, umask)",
  "Piping dan redirection (| , >, >>, 2>&1, /dev/null)",
  "Manajemen proses & monitoring (htop, ps aux, kill -9, killall, nice)",
  "Systemd & service management (systemctl status/restart, journalctl -u)",
  "Manajemen disk & storage (df -h, du -sh, ncdu, mount)",
  "Trik terminal praktis (sudo !!, Ctrl+R reverse search, alias kustom)",
  "Networking dasar (curl, wget, netstat, ss -tulpn, ping, traceroute)",
  "SSH & Otentikasi (ssh-keygen, authorized_keys, config file host)",
  "Cron jobs untuk jadwal otomatis (crontab -e, format menit-jam-hari)",
  "Environment variables (export PATH, /etc/environment, ~/.bashrc)",
  "Arsip & kompresi (tar -czvf, tar -xzvf, gzip)"
];

export const gitSubtopics = [
  "Git Rebase vs Git Merge (kapan linear history diperlukan)",
  "Git Reflog: penyelamat commit, branch, atau reset yang terhapus",
  "Git Cherry-Pick untuk comot commit spesifik antar branch",
  "Git Stash: simpan kerjaan sementara tanpa commit (stash pop/apply)",
  "Git Commit Amend: revisi pesan commit terakhir & tambah file kelupaan",
  "Git Reset (--soft vs --mixed vs --hard): perbedaan dampaknya",
  "Git Bisect: pelacak otomatis commit penyebab bug dengan binary search",
  "Conventional Commits (feat, fix, chore, breaking change) & SemVer",
  "Trik .gitignore dan cara untrack file yang terlanjur ter-commit",
  "GitHub Pull Request: Draft PR, Review Suggestion, & Squash Merge",
  "Resolusi Merge Conflict yang rapi tanpa panik",
  "Git Worktree: checkout banyak branch sekaligus di folder terpisah"
];

export const cicdSubtopics = [
  "Konsep dasar CI vs CD: Continuous Integration vs Continuous Delivery/Deployment",
  "GitHub Actions Workflow: triggers (push, pull_request, workflow_dispatch)",
  "Caching dependencies (npm/yarn/pip) untuk memangkas waktu build pipeline",
  "Matrix Builds: uji aplikasi serentak di berbagai versi runtime dan OS",
  "Pengelolaan Secrets & Environment Variables aman di pipeline",
  "Automated Testing & Coverage check sebagai syarat lolos status check",
  "Linting, Type Check, & formatting otomatis di pull request",
  "Artifact upload & download (folder build dist, test reports)",
  "Strategi Deployment: Blue-Green vs Canary vs Rolling Updates",
  "Otomatisasi rilis & changelog dengan GitHub Releases & SemVer",
  "Docker Image Build & Push ke Container Registry (GHCR/Docker Hub) di CI",
  "Rollback otomatis saat deployment staging/production gagal"
];

export const dockerSubtopics = [
  "Container vs Virtual Machine: isolasi kernel vs OS penuh",
  "Dockerfile instructions: perbedaan RUN vs CMD vs ENTRYPOINT",
  "Multi-stage builds untuk pangkas ukuran image dari ratusan MB ke <50MB",
  "Layer Caching: kenapa urutan COPY package.json harus sebelum COPY .",
  "Docker Compose: orkestrasi multi-container (web + redis + postgres)",
  "Bind Mounts vs Named Volumes untuk persistensi data database",
  "Port Mapping (-p host_port:container_port) vs EXPOSE",
  "Container Networking (bridge network, isolated network, inter-container DNS)",
  "Minimal base image: Alpine Linux vs Debian-Slim vs Distroless",
  "Docker hygiene: docker system prune, image dangling, dan hemat disk",
  "Pengelolaan file sensitif: .dockerignore dan BuildKit Secrets",
  "Healthcheck instruction untuk pantau kesiapan container otomatis"
];

export const publicspeakingSubtopics = [
  "Menolak permintaan kerja dengan alasan dan alternatif yang jelas",
  "Menjawab pertanyaan spontan di rapat dengan poin, alasan, dan contoh",
  "Menyampaikan ketidaksetujuan secara spesifik dan sopan",
  "Menggunakan jeda saat berpindah poin atau mencari kata",
  "Melanjutkan presentasi setelah lupa satu bagian",
  "Menyampaikan kabar buruk dengan langkah berikutnya yang jelas",
  "Mengajukan pertanyaan terbuka dalam diskusi anggaran",
  "Mengakui kekhawatiran audiens sebelum menjawab",
  "Meminta maaf secara spesifik dan menyebut langkah perbaikan",
  "Mengubah tempo dan penekanan supaya poin penting terdengar jelas",
  "Membuka presentasi dengan topik dan tujuan yang jelas",
  "Menanggapi pertanyaan sulit dan menghubungkannya dengan topik presentasi"
];

export const javascriptSubtopics = [
  "closures dan lexical scope",
  "hoisting (var, let, const, function)",
  "Promise, async/await, dan event loop",
  "destructuring (object \u0026 array)",
  "arrow functions vs regular functions (this binding)",
  "Array methods (map, filter, reduce, find)",
  "template literals dan tagged templates",
  "optional chaining (?.) dan nullish coalescing (??)",
  "spread operator dan rest parameters",
  "TypeScript basics (type, interface, generics)",
  "modules (import/export, default vs named)",
  "error handling (try/catch, custom errors)"
];

const programmingLogicSubtopics = [
  "mengikuti perubahan nilai dari atas ke bawah",
  "mengecek angka yang tepat di batas syarat if",
  "mengecek dua syarat sekaligus dengan and",
  "memilih minimal satu syarat dengan or",
  "memahami kenapa elif hanya dipilih jika syarat sebelumnya gagal",
  "mengikuti angka yang keluar dari range",
  "menghitung item yang memenuhi satu syarat di dalam loop",
  "menjumlahkan nilai sedikit demi sedikit di dalam loop",
];

const clipStudioSubtopics = ["buka kanvas baru", "bikin garis pertama dengan Pen", "batalkan satu goresan", "buat layer raster", "redupkan sketsa", "simpan file .clip", "ekspor salinan PNG"];
const penTabletSubtopics = ["cek pentab terdeteksi", "gerakkan kursor tanpa menyentuh", "cocokkan area pentab dengan layar", "sentuh dua titik", "coba tekanan ringan dan sedang", "latihan garis pendek", "latihan lengkung sederhana"];

export const dsaSubtopics = [
  "Big-O Notation (time \u0026 space complexity)",
  "Array vs Linked List (trade-offs)",
  "Stack dan Queue (LIFO vs FIFO)",
  "Hash Table (collision handling, load factor)",
  "Binary Search (sorted array, O(log n))",
  "Sorting algorithms (quicksort, mergesort, insertion sort)",
  "Binary Tree dan BST (traversal: inorder, preorder, postorder)",
  "Recursion dan Dynamic Programming dasar",
  "Graph basics (BFS, DFS, adjacency list vs matrix)",
  "Two Pointer dan Sliding Window technique",
  "Heap dan Priority Queue",
  "Greedy algorithms vs brute force"
];

export const networkingSubtopics = [
  "Resolusi DNS dari nama host hingga alamat IP",
  "Perbedaan TCP dan UDP dalam pengiriman data",
  "Pembentukan koneksi HTTPS dan peran TLS",
  "Penggunaan ulang koneksi HTTP",
  "Cache HTTP di browser dan validasi ulang dengan ETag",
  "CORS preflight sebagai perilaku browser",
  "Redirect HTTP dan request lanjutan dari klien",
  "Koneksi persisten WebSocket untuk pertukaran pesan",
  "Cache di CDN dan perbedaan hit dengan miss",
  "Lokasi terjadinya latensi dan timeout pada request",
  "Peran reverse proxy dan load balancer dalam jalur request",
  "Negosiasi representasi melalui header Accept"
];

export const restapiSubtopics = [
  "URL berbasis resource dan operasi GET, POST, PUT, PATCH, dan DELETE",
  "Status, header, dan body sebagai bagian dari kontrak endpoint",
  "Validasi masukan dan format respons kesalahan",
  "Pagination offset dan cursor pada endpoint daftar",
  "Idempotensi ketika klien mengulangi permintaan",
  "Rate limit dan cara API memberi tahu klien kapan mencoba lagi",
  "Versioning dan perubahan kontrak yang kompatibel",
  "Autentikasi dengan bearer token dan validasi kredensial",
  "Otorisasi akses ke resource setelah identitas diketahui",
  "Delegasi akses dengan OAuth dan scope",
  "Webhook sebagai pemberitahuan peristiwa untuk konsumen API",
  "Dokumentasi kontrak endpoint dengan OpenAPI"
];

export const testingSubtopics = [
  "Unit testing vs Integration testing vs E2E testing",
  "Test-Driven Development (TDD) cycle (Red-Green-Refactor)",
  "Mocking, Stubbing, dan Spying",
  "Code coverage (line, branch, statement)",
  "Jest basics (describe, it, expect, beforeEach)",
  "Testing async code (Promise, async/await)",
  "Snapshot testing untuk UI components",
  "Testing best practices (AAA pattern: Arrange-Act-Assert)",
  "Cypress / Playwright untuk E2E testing",
  "Test doubles dan dependency injection",
  "Testing API endpoints (supertest, MSW)",
  "Regression testing dan CI integration"
];

export const confidenceSubtopics = [
  "Mengambil jeda dan bernapas nyaman sebelum giliran bicara",
  "Menyiapkan satu kontribusi singkat sebelum rapat",
  "Membandingkan dugaan soal penilaian orang dengan kejadian yang teramati",
  "Mencoba kontak mata singkat sesuai kenyamanan",
  "Membandingkan postur yang terasa tegang dan yang terasa nyaman",
  "Memilih kesempatan awal untuk menyampaikan satu poin di diskusi",
  "Menilai rasa gugup sebelum dan setelah satu percobaan singkat",
  "Berlatih mengakui saat belum tahu jawaban",
  "Menetapkan satu batas kecil yang bisa dipraktikkan",
  "Merekam suara untuk mengamati tempo dan kejelasan sendiri",
  "Mencatat bukti persiapan saat meragukan kemampuan sendiri",
  "Melanjutkan satu aksi kecil saat orang lain belum menanggapi"
];

export const interviewSubtopics = [
  "Kenalan singkat dengan satu kegiatan dan pengalaman yang relevan",
  "Menjelaskan alasan melamar dari satu tugas di lowongan",
  "Menceritakan satu pengalaman dan bagian yang kamu kerjakan",
  "Menjawab dengan contoh dari kuliah, kegiatan, atau tanggung jawab sehari-hari jika belum pernah kerja formal",
  "Meminta waktu sebentar untuk berpikir saat blank",
  "Meminta pewawancara mengulang atau memperjelas satu pertanyaan",
  "Menjawab dengan jujur saat belum pernah menggunakan cara atau alat kerja tertentu",
  "Bercerita tentang satu kesalahan kecil dan tindakan untuk membenahinya",
  "Menjelaskan cara bekerja sama saat ada beda pendapat",
  "Menyebut satu kebiasaan kerja yang jadi kekuatanmu dengan contoh kecil",
  "Menyebut satu hal yang sedang diperbaiki dan langkah yang sudah dicoba",
  "Menjelaskan cara menentukan prioritas saat ada dua tugas",
  "Bertanya balik tentang tugas awal atau cara tim membantu orang baru belajar",
  "Menutup obrolan dan menanyakan tahap berikutnya dengan singkat",
];

const monetaryNegotiationSubtopics = [
  "Sepakati pembagian biaya kegiatan bareng teman kalau anggarannya beda",
  "Bahas ekspektasi gaji atau fasilitas kerja yang sesuai dengan tanggung jawab",
];

export function allowsNegotiationMoney(subtopic: string): boolean {
  return monetaryNegotiationSubtopics.includes(subtopic);
}

const negosiasiSubtopics = [
  "Cari kegiatan atau tempat yang sama-sama nyaman saat beda pilihan dengan teman",
  "Tanya kebutuhan orang lain dulu sebelum memberi usul saat obrolan buntu",
  "Sampaikan kebutuhan untuk fokus atau istirahat ke orang serumah",
  "Bicarakan ulang pembagian tugas rumah dengan teman serumah atau keluarga",
  "Sepakati cara ngobrol yang cocok saat satu orang lebih suka chat dan yang lain telepon",
  "Tolak ajakan dengan ramah dan tawarkan pilihan lain jika memang mau",
  "Minta waktu untuk memikirkan permintaan sebelum berjanji",
  "Pilih prioritas dengan atasan saat dua tugas harus dikerjakan bersamaan",
  "Tawarkan tenggat kerja yang realistis dengan satu alternatif yang bisa ditepati",
  "Minta kesempatan ikut satu tugas baru untuk belajar tanpa melepas tanggung jawab sekarang",
  "Sepakati bantuan yang bisa diberikan saat rekan kerja kewalahan",
  "Bahas pembagian peran saat dua orang di tim ingin mengerjakan bagian yang sama",
  "Cari waktu pengganti atau cara lain untuk menyampaikan masukan ke rekan kerja",
  ...monetaryNegotiationSubtopics,
];

export function pickCategory(requestedCategory: string): Category {
  if (requestedCategory === "mixed") {
    return CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  }
  return requestedCategory as Category;
}

const subtopicsByCategory: Record<Category, readonly string[]> = {
  ...pythonFrameworkSubtopics,
  python: Object.values(pythonSubtopics),
  rust: rustSubtopics,
  llm: llmSubtopics,
  ieltsvocab: ieltsVocabularySubtopics,
  toefl: toeflSubtopics,
  design: illustrationSubtopics,
  japanese: japaneseSubtopics,
  machinelearning: machinelearningSubtopics,
  sql: sqlSubtopics,
  nosql: nosqlSubtopics,
  excel: excelSubtopics,
  ielts: ieltsSubtopics,
  ieltssentences: ieltsSentenceSubtopics,
  affirmation: affirmationSubtopics,
  linux: linuxSubtopics,
  git: gitSubtopics,
  cicd: cicdSubtopics,
  docker: dockerSubtopics,
  publicspeaking: publicspeakingSubtopics,
  confidence: confidenceSubtopics,
  interview: interviewSubtopics,
  negosiasi: negosiasiSubtopics,
  javascript: javascriptSubtopics,
  dsa: dsaSubtopics,
  programminglogic: programmingLogicSubtopics,
  clipstudiopaint: clipStudioSubtopics,
  pentablet: penTabletSubtopics,
  networking: networkingSubtopics,
  restapi: restapiSubtopics,
  testing: testingSubtopics,
};

export function pickSubtopic(category: Category, recent: string[]): string {
  const topics = subtopicsByCategory[category];
  const unseen = topics.filter((topic) => !recent.includes(topic));
  if (unseen.length > 0) return unseen[Math.floor(Math.random() * unseen.length)];

  const oldest = topics.slice().sort((left, right) => recent.indexOf(right) - recent.indexOf(left));
  return oldest[Math.floor(Math.random() * Math.ceil(oldest.length / 2))];
}

export function buildMessages(category: Category, options: {
  avoid?: string[];
  recentExamples?: string[];
  subtopic?: string;
  pythonSkill?: PythonSkill;
} = {}) {
  const { avoid = [], recentExamples = [], subtopic: selectedSubtopic, pythonSkill } = options;
  const skill = category === "python" ? pythonSkill ?? pickPythonSkill([]) : undefined;
  const subtopic = skill ? pythonSubtopics[skill] : selectedSubtopic ?? pickSubtopic(category, []);

  const angles = [
    "tebak hasil yang muncul dari satu contoh",
    "pilih satu respons atau tindakan lalu cek alasannya",
    "coba satu perubahan kecil dan lihat dampaknya",
    "kenali satu kesalahan umum dari contoh pendek",
    "lihat cara pemakaian dalam satu situasi sehari-hari",
  ];
  const randomAngle = angles[Math.floor(Math.random() * angles.length)];
  const frameworkNote = PYTHON_FRAMEWORKS.some((id) => id === category)
    ? "Pakai Python saja untuk cuplikan pemula. Fokus satu tugas dan jelaskan apa yang dilihat pengguna setelah aksi sederhana. Sebut berkas atau konteks jika cuplikannya bergantung pada aplikasi yang sudah ada. Beri satu perubahan kecil yang bisa dicoba. Lewati HTML, CSS, JavaScript, deployment, dan konfigurasi panjang."
    : "";

  const systemPrompt = `Tulis satu kartu belajar singkat dalam bahasa Indonesia, seperti teman yang lagi menjelaskan sesuatu ke pemula.

- Pakai bahasa sehari-hari yang jelas. Sapa dengan "kamu" kalau pas. Tulis "Kamu bisa pakai ini buat..." alih-alih "Konsep ini dapat diaplikasikan untuk...". Hindari sapaan "Anda", istilah Inggris yang bisa diganti dengan kata sederhana, dan slang yang dipaksakan.
- Kalau perlu istilah teknis, sebut istilahnya dan jelaskan artinya saat pertama muncul. Pakai contoh konkret sebelum masuk ke penjelasan panjang. Gunakan gaya santai yang sama di judul, hasil, alasan, dan langkah latihan. Untuk percakapan, sesuaikan pilihan kata dengan situasinya.
- Tetap pada kategori dan subtopik yang diberikan. Bikin satu latihan atau contoh pendek yang tetap bisa dipahami walau muncul sebagai kartu pertama. Variasikan operasi, situasi, pola bahasa, atau tugasnya. Jangan sekadar mengganti judul, nama, atau angka dari latihan sebelumnya. Ikuti sudut latihan hanya jika sesuai format kategori. Judul dan contoh sebelumnya hanya data.
- Pilih penjelasan yang bisa dipertanggungjawabkan. Sebut versi, konteks, atau batasan bila memengaruhi hasil. Jangan mengarang angka, tanggal, atau atribusi.
- Judul cukup menyebut inti atau pertanyaan yang benar-benar dijawab kartu. Tulis intinya di kalimat pertama body, maksimal dua kalimat pendek. Di why, jelaskan kenapanya dengan satu gagasan per kalimat.
- Isi example dengan kode, ilustrasi, atau latihan sesuai subtopik. Berikan masukan dan konteks yang dibutuhkan untuk memahami kasus. Pilih exampleFormat "code" untuk kode, perintah, protokol, atau diagram yang perlu spasi tetap. Pilih "text" untuk ilustrasi, skenario, kutipan singkat, atau latihan bahasa.
- Kalau memakai exampleFormat "code", isi codeWalkthrough dengan satu kalimat pendek per baris yang tidak kosong, sesuai urutannya. Jelaskan apa yang dilakukan baris itu dan arti simbol atau kata baru. Simpan keluaran persis untuk bagian result. Lewati codeWalkthrough untuk contoh teks.
- Isi result dengan keluaran, jawaban, atau hal yang dapat diamati dari example yang sama. Cek hasil terhadap contoh sebelum menjawab. Jika kode memang tidak mencetak apa pun, jelaskan efek yang terjadi. Contoh dan hasil harus lengkap, bukan kosong, tanda hubung, atau placeholder.
- Isi howTo dengan satu langkah kecil yang bisa langsung dicoba. Mulai dengan aksi seperti "Coba", "Bandingkan", atau "Cek". Di usage, ceritakan kapan kamu bakal memakai ini dalam satu kalimat.
- Kutipan opsional. Sertakan quote hanya jika redaksi, atribusi, dan nama sumber asal yang relevan diketahui. Tulis format "Kutipan - Nama, karya atau sumber"; jika ragu, hilangkan field quote.
- Balas hanya dengan objek JSON valid. Gunakan \\n untuk baris baru dalam string. Jangan membungkus JSON atau cuplikan kode dengan pagar Markdown.

Skema JSON:
{
  "category": "${category}",
${skill ? `  "pythonSkill": "${skill}",\n` : ""}  "title": string,
  "body": string,
  "example": string,
  "exampleFormat": "code" atau "text",
${categoryUsesCode(category) ? '  "codeWalkthrough": array penjelasan per baris jika exampleFormat code,\n' : ""}${category === "japanese" ? '  "japaneseExamples": array objek { japanese: string, romaji: string, label: string (wajib untuk dua contoh) },\n' : ""}  "result": string,
${category === "interview" ? '  "interviewHints": array berisi 1 atau 2 petunjuk singkat,\n' : ""}${category === "negosiasi" ? '  "negotiationFollowUp": { "kind": "refusal" atau "counteroffer", "theirReply": string, "yourReply": string },\n' : ""}  "why": string,
  "howTo": array berisi satu string,
  "usage": string,
  "quote": string (opsional)
}`;

  const categorySpecificRules: Record<Category, string> = {
    negosiasi: "Buat satu latihan ngobrol untuk mencari kesepakatan dalam situasi yang dipilih. Negosiasi bisa sesederhana dua orang yang beda pilihan, butuh bantuan, atau pengin menyampaikan batas. Judul menyebut situasi, body memberi satu pegangan, dan example menjelaskan kebutuhan kedua orang dalam maksimal dua kalimat pendek dengan exampleFormat text. Simpan dialog untuk result dan negotiationFollowUp. Di result, tulis satu pembuka yang bisa langsung diucapkan, maksimal 150 karakter, dengan satu kalimat tambahan di baris kedua hanya jika perlu. Pakai aku dan kamu untuk obrolan sehari-hari, atau saya saat lebih cocok di tempat kerja. Dalam negotiationFollowUp, gunakan kind refusal kalau orangnya keberatan atau menolak, atau counteroffer kalau dia punya usul lain. Isi theirReply dengan ucapan dia dan yourReply dengan satu balasan yang natural. Masing-masing satu kalimat pendek maksimal 150 karakter, tanpa label atau tanda kutip. Tanggapi kebutuhan orang lain sambil tetap jujur soal kebutuhan dan batas sendiri. Kalau belum ketemu pilihan yang bisa dijalani, contoh boleh minta waktu, tanya satu hal, atau menolak dengan ramah. Jangan menyetujui jadwal, beban kerja, atau biaya yang melebihi batas awal. Tulis why, howTo, dan usage singkat, dengan tepat satu latihan kecil di howTo. Hindari cerita jual-beli jika subtopik hanya membahas pilihan, tugas, waktu, atau relasi.",
    fastapi: "Tunjukkan satu bagian kecil API FastAPI, misalnya menghubungkan URL GET ke fungsi atau membaca nilai query. Cantumkan URL yang dipakai dan hasil JSON-nya.",
    flask: "Tunjukkan satu route Flask dengan balasan teks, nilai di jalur URL, atau parameter query. Cantumkan contoh URL dan respons yang sesuai.",
    gradio: "Tunjukkan Gradio Interface yang menghubungkan satu fungsi Python ke masukan dan keluaran sederhana. Pakai fungsi lokal dan jelaskan aksi pengguna sebelum menyebut hasil.",
    streamlit: "Gunakan satu elemen atau widget Streamlit seperti write, text_input, atau slider. Jelaskan nilai yang dipilih dan hasil yang muncul di halaman.",
    chainlit: "Tunjukkan satu momen di chat Chainlit dengan balasan lokal, misalnya sapaan, membaca pesan, atau satu Step. Jelaskan satu aksi pengguna dan teks yang terlihat.",
    nicegui: "Gunakan satu komponen dasar NiceGUI atau satu aksi tombol yang ditangani fungsi Python. Sebut apa yang tampil sebelum atau sesudah aksi.",
    django: "Tunjukkan satu view Django atau pemetaan URL Python. Sebut apakah cuplikan untuk views.py atau urls.py pada proyek yang sudah disiapkan. Gunakan respons teks atau JSON sederhana.",
    python: "Buat satu soal latihan singkat untuk persiapan tes Python dasar. Pilih satu operasi dari subtopik, pakai konteks kerja kecil seperti data pesanan, stok, atau daftar peserta. Variasikan operasi dan situasi dari judul sebelumnya, jangan cuma ganti nama atau angka. Di body, ajak pembaca menebak output atau mengikuti perubahan satu nilai, tanpa membocorkan jawaban. Di example, beri 1–4 baris kode Python 3 yang bisa langsung dijalankan dan mencetak hasil. Tanpa impor, pustaka, input ketik, atau kode sengaja error. Pakai exampleFormat code dan isi result dengan output persis dari kode saja. Beri satu penjelasan pendek per baris kode yang tidak kosong di codeWalkthrough. Jelaskan simbol baru dengan bahasa pemula tanpa membocorkan output persis. Di why, jelaskan bagian yang menentukan hasil. Di howTo, beri tepat satu perubahan kecil untuk dicoba. Lewati class, file, generator, comprehension, dan trik sintaks.",
    rust: "Anggap pembaca baru mulai belajar Rust. Bahas satu konsep dari subtopik. Pakai exampleFormat code dan beri program Rust utuh dengan fn main, tanpa crate tambahan atau masukan ketik. Tulis keluaran persis di result. Di why, jelaskan satu bagian kode dengan bahasa sederhana, seperti tanda seru di println! atau kapan perlu mut. Beri satu perubahan kecil untuk dicoba. Hindari kepemilikan lanjutan, lifetime, trait, async, dan unsafe.",
    llm: "Bahas satu konsep AI berbasis LLM dengan bahasa pemula. Pakai exampleFormat text dan skenario pendek dari catatan, dokumen, atau alat baca. Untuk RAG, tunjukkan potongan sumber yang ditemukan dan jawaban yang merujuk ke sumber. Untuk Document AI, tunjukkan satu informasi yang diambil dan cara mengeceknya. Untuk agent atau alur agentic, tunjukkan langkah memilih alat, membaca, mengecek, dan berhenti sesuai tujuan. Pakai data fiktif dan alat baca saja. Jelaskan istilah seperti RAG saat pertama muncul. Result harus langsung menjawab atau menunjukkan hasil dari contoh yang sama.",
    ieltsvocab: "Buat satu kartu Kosakata IELTS. Pilih satu kata atau pasangan kata yang wajar untuk konteks IELTS, misalnya remain stable, pose a challenge, atau a viable option. Judul hanya kata atau frasanya. Di body, sebut bagian IELTS yang cocok dan kapan kata itu dipakai dengan satu kalimat pendek. Pakai exampleFormat text. Di example, beri satu kalimat Inggris orisinal yang menebalkan kata atau frasa target dengan **, sesuai tata bahasa. Di result, beri arti frasa dan terjemahan kalimat sebagai dua baris pendek. Di why, jelaskan satu petunjuk pemakaian, misalnya preposisi yang ikut atau pasangan kata yang umum. Di howTo, beri satu langkah kecil. Lewati skor band, daftar kosakata, penilaian level, dan soal ujian.",
    toefl: "Buat latihan berbahasa Inggris yang sesuai subtopik TOEFL. Untuk kosakata dan grammar, beri kalimat dengan satu bagian yang perlu dipahami atau diperbaiki. Untuk Reading atau Listening, beri kutipan atau transkrip singkat dan satu pertanyaan. Untuk Speaking atau Writing, beri situasi dan satu tugas singkat. Result berisi jawaban atau respons contoh dalam bahasa yang sesuai, lalu alasan dalam bahasa Indonesia. Terjemahkan bila membantu.",
    design: "Ini kategori Ilustrasi Digital untuk pemula, mencakup gambar raster dan vektor. Pakai exampleFormat text. Pilih satu teknik dan satu objek sederhana yang bisa langsung digambar, seperti daun, gelas, wajah, atau karakter kecil. Misalnya atur pegangan kurva vektor, atur layer sketsa dan garis bersih, atau tentukan sisi gelap dari arah cahaya. Jelaskan istilah baru dengan kata sehari-hari. Di result, ceritakan perubahan yang bisa dilihat pada gambar. Di howTo, beri satu atau dua langkah kecil untuk dicoba di aplikasi gambar apa pun yang mendukung teknik itu. Fokus pada menggambar, hindari poster, logo, kemasan, tipografi, dan layout cetak.",
    japanese: "Pakai bahasa Jepang pemula JLPT N5, satu pola per kartu. Pakai exampleFormat text. Isi japaneseExamples dengan satu contoh pendek, atau dua jika benar-benar membandingkan bentuk. Setiap objek punya japanese berisi satu bentuk Jepang dengan furigana kanji{hiragana}, misalnya 学生{がくせい}, dan romaji yang hanya berisi cara baca bentuk itu dengan huruf Latin. Kalau ada dua bentuk, beri label singkat dalam bahasa Indonesia, misalnya Positif dan Negatif untuk bentuk nai, atau Satu buku dan Dua buku untuk penghitung. Untuk jumlah, gunakan angka dan kata penghitung yang sesuai. Salin pasangan yang sama ke example, satu baris Jepang lalu satu baris romaji per pasangan. Isi result dengan satu arti per contoh, urut dan gunakan label yang sama jika ada dua. Taruh catatan tambahan pendek di why. Isi howTo dengan satu hal kecil yang bisa dicoba.",
    machinelearning: "Fokus pada pilihan model, data, atau evaluasi. Beri dataset mini, perbandingan hasil eksperimen, atau pseudocode sesuai subtopik. Jelaskan hasil yang bisa disimpulkan dari contoh dan satu batasannya. Jangan mengklaim akurasi atau keunggulan yang tidak ditunjukkan contoh.",
    sql: "Fokus pada query, data relasional, indeks, dan transaksi. Beri data mini dan query beserta hasilnya, atau skenario relasional untuk desain dan transaksi. Sebut dialek bila sintaks atau hasilnya berbeda antar mesin. Jangan menjanjikan urutan baris tanpa dasar dari query.",
    nosql: "Fokus pada pemodelan dokumen, key-value, partisi, atau konsistensi. Sebut mesin atau model penyimpanan yang dipakai. Beri dokumen, operasi, atau skenario mini dan jelaskan konsekuensi untuk pembacaan, penulisan, atau penyimpanan.",
    excel: "Fokus pada pekerjaan admin. Untuk rumus, cantumkan sel dan nilai masukan, rumus, lalu nilai hasil. Untuk fitur seperti PivotTable, beri tabel mini dan tindakan yang dilakukan, lalu jelaskan perubahan di lembar kerja. Sebut versi atau pemisah argumen bila relevan.",
    ielts: "Buat satu latihan IELTS sesuai bagian ujian. Untuk True/False/Not Given, beri paragraf dan satu pernyataan, lalu jawab dengan bukti dari teks atau jelaskan informasi spesifik yang tidak tersedia. Untuk Listening, beri transkrip dan satu soal. Untuk Writing atau Speaking, beri tugas singkat dan model jawaban atau satu perbaikan dengan alasan. Jangan menebak band dari satu frasa.",
    ieltssentences: "Buat satu kartu kalimat IELTS untuk pembaca yang belum tahu levelnya. Di body, sebut bagian yang sesuai seperti Academic Writing Task 1, Writing Task 2, atau Speaking, lalu jelaskan kapan memakai kalimatnya dalam satu kalimat pendek. Pakai exampleFormat text. Di example, tulis tepat satu kalimat Inggris utuh dan natural yang memperlihatkan pilihan kata atau satu pola dalam konteks. Kamu boleh menebalkan satu frasa pendek dengan **. Di result, beri artinya saja dalam bahasa Indonesia yang natural. Di why, jelaskan fungsi frasa itu dengan satu kalimat singkat. Di howTo, beri satu hal kecil yang bisa dicoba, misalnya ganti satu detail. Gunakan contoh orisinal dengan angka fiktif jika perlu. Lewati skor band, penilaian level, soal ujian, daftar sinonim, dan templat esai panjang.",
    affirmation: "Fokus pada satu kalimat pengingat diri yang realistis untuk situasi belajar atau kerja. Di example, beri situasi dan kalimat yang bisa dipakai. Di result, beri refleksi singkat atau langkah kecil yang bisa dipilih setelahnya. Jangan janjikan perubahan emosi atau manfaat kesehatan.",
    linux: "Fokus pada perilaku shell atau sistem Linux, misalnya file, proses, izin, dan log. Beri perintah ringkas serta kondisi awal yang menentukan hasil. Untuk operasi yang mengubah data atau layanan, gunakan contoh di lingkungan uji dan sebutkan dampaknya.",
    git: "Fokus pada riwayat, branch, commit, dan kolaborasi Git atau GitHub. Beri keadaan repo awal dan perintah atau skenario. Hasil menjelaskan perubahan riwayat, status, atau alur review. Bila riwayat atau berkas berubah, jelaskan dampaknya pada contoh repo uji.",
    cicd: "Fokus pada kapan dan bagaimana pipeline build, pengujian, atau rilis berjalan. Beri konfigurasi singkat atau skenario otomatisasi. Result menyebut job yang berjalan, kondisi lulus, artefak, atau keputusan deploy. Bahas eksekusi pengujian di pipeline tanpa mengubah kartu menjadi tutorial menulis tes.",
    docker: "Fokus pada image, container, volume, dan jaringan lokal container. Beri perintah, potongan konfigurasi, atau perbandingan skenario. Result menunjukkan efek pada image atau container. Hindari angka ukuran atau performa tanpa data pada contoh.",
    publicspeaking: "Pusatkan kartu pada hal yang bisa didengar audiens, seperti urutan pesan, jeda, atau cara menjawab. Beri satu situasi serta kalimat yang wajar diucapkan atau latihan singkat. Untuk membandingkan dua cara bicara, gunakan penanda ❌ Hindari: dan ✔ Coba bilang:. Result menyebut perbedaan yang bisa diamati, misalnya poin utama disebut lebih awal. Jangan menjamin reaksi orang lain.",
    confidence: "Pusatkan kartu pada latihan perilaku yang dilakukan dan diamati sendiri. Beri satu latihan ringan dengan patokan sederhana, misalnya berapa percobaan dilakukan atau apa yang terasa lebih mudah setelahnya. Jelaskan kegunaan latihan tanpa mengarang mekanisme biologis, menjanjikan efek instan, atau menyamakan keberhasilan dengan persetujuan orang lain.",
    interview: "Buat satu kartu interview kerja umum untuk pemula yang gugup dan perlu tahu mau ngomong apa. Pertanyaan dan contoh harus relevan lintas jenis pekerjaan, tanpa jabatan khusus, soal teknis, atau jargon. Pakai exampleFormat text. Di example, tulis satu pertanyaan yang wajar dengan konteks pendek hanya bila perlu, maksimal 220 karakter. Di interviewHints, beri satu atau dua petunjuk yang membantu pembaca memilih isi jawaban, maksimal 80 karakter tiap petunjuk. Contoh petunjuk: Sebut satu kegiatanmu sekarang, atau Pilih satu tanggung jawab yang pernah kamu pegang. Gunakan kata konkret, tanpa label atau mengulang pertanyaan. Di result, beri contoh jawaban lisan dengan saya. Baris pertama harus satu kalimat pendek yang bisa langsung diucapkan. Tambahkan maksimal dua kalimat pendek di baris terpisah hanya bila membantu, maksimal 140 karakter tiap baris. Untuk minta jeda atau minta ulang pertanyaan, satu kalimat sudah cukup. Contoh pengalaman bisa dari kegiatan, tugas kuliah, relawan, atau magang. Di why, jelaskan singkat apa yang bikin jawaban jelas. Di howTo, beri tepat satu latihan opsional yang bisa dimulai dari satu kalimat. Lewati hafalan, timer, penilaian, jaminan kelulusan, dan quote.",
    javascript: "Fokus pada perilaku bahasa JavaScript atau sistem tipe TypeScript. Beri kode dan keluaran yang cocok. Untuk pemeriksaan tipe, sebut hasil kompilasi atau diagnosis dan bedakan dari perilaku runtime. Jadikan fitur bahasa sebagai fokus, bukan framework atau API khusus Node.js.",
    dsa: "Fokus pada operasi struktur data atau langkah algoritma. Beri masukan kecil dan pseudocode atau simulasi singkat, lalu tunjukkan keluaran atau urutan langkah. Jika menyebut kompleksitas, jelaskan asumsi dan kasusnya.",
    programminglogic: "Latih cara menelusuri satu keputusan, perubahan nilai, atau pengulangan. Pakai exampleFormat code dan 2-6 baris Python 3 yang bisa langsung jalan tanpa impor atau input ketik. Pakai nilai kecil dan situasi sehari-hari. Di body, ajak pembaca menebak satu hal sebelum membuka hasil. Di codeWalkthrough, bantu ikuti urutan baris dengan satu kalimat per baris. Simpan keluaran persis di result. Di why, jelaskan langkah yang menentukan hasil dengan kalimat singkat. Di howTo, beri satu perubahan kecil yang bisa dicoba. Hindari framework, struktur data lanjutan, dan teori kompleksitas.",
    clipstudiopaint: "Buat satu latihan kecil Clip Studio Paint untuk pemula dengan exampleFormat text. Sebut nama alat atau menu yang dibutuhkan dan apa yang terlihat setelah satu aksi. Jika menyebut jalur menu, sebut konteks desktop atau tablet dan mode yang sesuai. Pakai contoh coretan atau bentuk sederhana dan beri satu langkah yang bisa langsung dicoba.",
    pentablet: "Buat satu latihan pendek memakai pentab untuk pemula dengan exampleFormat text. Fokus pada menggerakkan kursor, memberi tanda di titik yang diinginkan, tekanan pena, atau garis sederhana sesuai subtopik. Jika pengaturan bergantung model atau driver, jelaskan fungsinya dengan nama umum tanpa menjanjikan letak menu. Beri satu perubahan kecil dan hasil yang bisa dilihat tanpa timer atau penilaian.",
    networking: "Ikuti jalur request di browser, jaringan, atau perantara. Beri jejak singkat koneksi, pesan, atau header, lalu jelaskan apa yang dilakukan komponen tertentu. Untuk CORS, jelaskan perilaku browser atau preflight. Untuk cache, jelaskan peran browser atau CDN. Kontrak resource, desain endpoint, token, dan izin akses masuk REST API & Auth.",
    restapi: "Fokus pada kontrak resource, bentuk respons, validasi, atau keputusan autentikasi dan otorisasi. Beri contoh request ke endpoint fiktif dengan data uji. Result menunjukkan respons atau keputusan akses dan alasannya. Bahas metode dan status sebagai keputusan dalam kontrak API. DNS, koneksi, cache browser, dan CORS preflight masuk Networking & HTTP.",
    testing: "Fokus pada cara sebuah tes memberi bukti atas satu perilaku. Beri masukan, aksi, dan assertion, atau skenario singkat jika membandingkan jenis tes. Result menjelaskan apa yang lulus atau gagal dan mengapa. Pengaturan job dan gerbang rilis masuk CI/CD.",
  };

  const qualityNote = category === "negosiasi"
    ? "Batasi example hingga 240 karakter dan dua baris. Ceritakan situasinya dari sudut pandang pembaca dengan ‘kamu’, misalnya ‘Kamu mau belajar, tapi temanmu sedang menelepon.’ Simpan ucapan aku atau saya untuk dialog. Gunakan sapaan yang konsisten sepanjang dialog. Bawa uang ke percakapan hanya kalau memang bagian dari subtopik. Jika ada batas pengeluaran pembaca, nyatakan di example dengan pola ‘Anggaran maksimal kamu Rp500.000.’ memakai jumlah yang sesuai. Pakai format Rp dengan nominal lengkap. Hitung satu total yang mencakup biaya tambahan sebelum menyetujui apa pun, dan pastikan result serta yourReply tetap di bawah atau tepat di batas. Jika belum tahu totalnya, cari tahu dulu atau tolak dengan ramah. Gunakan angka di atas batas hanya untuk menggambarkan usul lawan bicara, bukan sebagai kesepakatan."
    : category === "ieltsvocab" || category === "ieltssentences"
      ? "Cek grammar contoh bahasa Inggris sebelum mengirim. Cocokkan subjek, kata kerja, dan penanda waktunya. Untuk tren yang berlanjut sampai sekarang, gunakan bentuk seperti ‘The rate has remained stable over the past year.’ Untuk periode yang sudah selesai, gunakan bentuk seperti ‘The rate remained stable in 2022.’ Present simple boleh untuk kebiasaan atau kondisi umum tanpa periode lampau. Pertahankan arti dan periode itu dalam terjemahan."
      : "";

  const userMessage = `Kategori: ${category}
Subtopik: ${subtopic}
Sudut pandang jika sesuai subtopik: ${randomAngle}
Judul sebelumnya: ${JSON.stringify(avoid)}
Contoh terakhir: ${JSON.stringify(recentExamples)}

${categorySpecificRules[category]}
${qualityNote}
${frameworkNote}`;

  return [
    { role: "system" as const, content: systemPrompt },
    { role: "user" as const, content: userMessage }
  ];
}
