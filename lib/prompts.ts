import { CATEGORIES, categoryUsesCode, type Category } from "./schema";

export const pythonSubtopics = [
  "menampilkan satu pesan dengan print()",
  "menyimpan satu nilai dalam variabel",
  "membedakan angka dan teks bertanda kutip",
  "menghitung total dengan penjumlahan",
  "memilih satu dari dua hasil dengan if dan else",
  "mengambil item pertama dari list",
  "mengulang tugas sederhana dengan for",
  "membuat dan memanggil fungsi tanpa argumen"
];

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

export const everydayEnglishSubtopics = [
  "minta orang mengulang ucapannya",
  "minta orang bicara sedikit lebih pelan",
  "bilang belum paham dengan sopan",
  "kenalan saat baru ketemu",
  "minta bantuan untuk hal kecil",
  "minta waktu sebentar sebelum menjawab",
  "minta izin untuk ikut duduk",
  "memesan minuman di kafe",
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

export const reactSubtopics = [
  "useState batching dan asynchronous state update",
  "useEffect dependency array dan cleanup function",
  "key prop pada rendering list dan reconciliation",
  "useMemo dan useCallback: kapan perlu vs prematur",
  "useRef untuk manipulasi DOM dan mutable state tanpa re-render",
  "controlled vs uncontrolled components pada form",
  "custom hooks untuk modularisasi logika bisnis",
  "aturan Hooks (Rules of Hooks & call order)",
  "React.memo dan pencegahan re-render yang tidak perlu",
  "React Server Components (RSC) vs Client Components",
  "lifting state up dan unidirectional data flow",
  "Suspense dan Error Boundaries untuk penanganan loading & error"
];

export const nodejsSubtopics = [
  "Event Loop (Call Stack, Microtask queue, Macrotask queue)",
  "Non-blocking asynchronous I/O vs synchronous execution",
  "Buffer dan Streams untuk hemat memori saat baca/tulis data besar",
  "CommonJS (require) vs ES Modules (import/export)",
  "process.nextTick vs setImmediate timing",
  "fs/promises untuk operasi file async yang bersih",
  "Worker Threads vs Cluster module untuk CPU-heavy task",
  "Environment variables (process.env) dan pengelolaan secret",
  "Error handling async/await dan uncaughtException / unhandledRejection",
  "NPM semantic versioning (tilde ~ vs caret ^)",
  "Event Emitter pattern dan arsitektur decoupled"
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

export const tailwindSubtopics = [
  "Filosofi Utility-First: kenapa bukan inline style dan anti class bloat",
  "Arbitrary Values [value]: custom spacing, colors, dan calc() instan",
  "Modifier State & Pseudo-class (hover, focus-visible, active, disabled)",
  "Parent & Sibling States (group-hover, peer-checked, group-focus)",
  "Responsive Design: mobile-first breakpoint (sm, md, lg, xl, 2xl)",
  "Dark Mode strategy: selector class vs system media query",
  "Container Queries (@container, @md, @lg) untuk komponen modular",
  "Grid & Flexbox modern utilities (gap, place-items, col-span)",
  "Tipografi & @tailwindcss/typography plugin (prose class)",
  "Kapan memakai @apply vs kapan @apply menjadi anti-pattern",
  "Tailwind JIT engine: zero-config engine & optimasi build instant",
  "Gradient, backdrop-blur, dan Glassmorphism utilities"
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

export const htmlcssSubtopics = [
  "semantic HTML (header, main, nav, article, section)",
  "Flexbox layout (justify-content, align-items, gap)",
  "CSS Grid (grid-template, fr unit, auto-fit/fill)",
  "CSS Selectors (specificity, pseudo-classes, pseudo-elements)",
  "CSS Variables (custom properties \u0026 theming)",
  "Responsive design (media queries, mobile-first)",
  "Position (static, relative, absolute, fixed, sticky)",
  "Box Model (margin, padding, border, box-sizing)",
  "Accessibility (aria, alt, role, focus management)",
  "CSS animations dan transitions",
  "Forms dan validasi HTML5",
  "BEM naming convention dan CSS architecture"
];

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
  "Perkenalan di awal interview AI Engineer dengan satu pengalaman yang relevan",
  "Menjelaskan ketertarikan pada posisi AI Engineer dengan kata sehari-hari",
  "Menceritakan satu proyek kecil lewat tujuan, bagian yang kamu kerjakan, dan hal yang kamu pelajari",
  "Menjawab jika belum punya pengalaman kerja formal",
  "Meminta waktu sebentar untuk berpikir saat blank",
  "Meminta pewawancara mengulang atau memperjelas pertanyaan",
  "Mengakui belum pernah mencoba sesuatu dan menjelaskan langkah pertama untuk belajar",
  "Bercerita tentang kesalahan dengan konteks, tindakan, dan hasil",
  "Menjelaskan perbedaan pendapat tanpa menyalahkan orang lain",
  "Bertanya balik tentang pekerjaan sehari-hari atau tahap berikutnya",
];

export function pickCategory(requestedCategory: string): Category {
  if (requestedCategory === "mixed") {
    return CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  }
  return requestedCategory as Category;
}

export function getRandomSubtopic(category: Category): string {
  switch (category) {
    case "python":
      return pythonSubtopics[Math.floor(Math.random() * pythonSubtopics.length)];
    case "rust":
      return rustSubtopics[Math.floor(Math.random() * rustSubtopics.length)];
    case "llm":
      return llmSubtopics[Math.floor(Math.random() * llmSubtopics.length)];
    case "everydayenglish":
      return everydayEnglishSubtopics[Math.floor(Math.random() * everydayEnglishSubtopics.length)];
    case "toefl":
      return toeflSubtopics[Math.floor(Math.random() * toeflSubtopics.length)];
    case "design":
      return illustrationSubtopics[Math.floor(Math.random() * illustrationSubtopics.length)];
    case "japanese":
      return japaneseSubtopics[Math.floor(Math.random() * japaneseSubtopics.length)];
    case "machinelearning":
      return machinelearningSubtopics[Math.floor(Math.random() * machinelearningSubtopics.length)];
    case "react":
      return reactSubtopics[Math.floor(Math.random() * reactSubtopics.length)];
    case "nodejs":
      return nodejsSubtopics[Math.floor(Math.random() * nodejsSubtopics.length)];
    case "sql":
      return sqlSubtopics[Math.floor(Math.random() * sqlSubtopics.length)];
    case "nosql":
      return nosqlSubtopics[Math.floor(Math.random() * nosqlSubtopics.length)];
    case "excel":
      return excelSubtopics[Math.floor(Math.random() * excelSubtopics.length)];
    case "ielts":
      return ieltsSubtopics[Math.floor(Math.random() * ieltsSubtopics.length)];
    case "ieltssentences":
      return ieltsSentenceSubtopics[Math.floor(Math.random() * ieltsSentenceSubtopics.length)];
    case "affirmation":
      return affirmationSubtopics[Math.floor(Math.random() * affirmationSubtopics.length)];
    case "linux":
      return linuxSubtopics[Math.floor(Math.random() * linuxSubtopics.length)];
    case "git":
      return gitSubtopics[Math.floor(Math.random() * gitSubtopics.length)];
    case "cicd":
      return cicdSubtopics[Math.floor(Math.random() * cicdSubtopics.length)];
    case "docker":
      return dockerSubtopics[Math.floor(Math.random() * dockerSubtopics.length)];
    case "tailwind":
      return tailwindSubtopics[Math.floor(Math.random() * tailwindSubtopics.length)];
    case "publicspeaking":
      return publicspeakingSubtopics[Math.floor(Math.random() * publicspeakingSubtopics.length)];
    case "confidence":
      return confidenceSubtopics[Math.floor(Math.random() * confidenceSubtopics.length)];
    case "interview":
      return interviewSubtopics[Math.floor(Math.random() * interviewSubtopics.length)];
    case "javascript":
      return javascriptSubtopics[Math.floor(Math.random() * javascriptSubtopics.length)];
    case "htmlcss":
      return htmlcssSubtopics[Math.floor(Math.random() * htmlcssSubtopics.length)];
    case "dsa":
      return dsaSubtopics[Math.floor(Math.random() * dsaSubtopics.length)];
    case "networking":
      return networkingSubtopics[Math.floor(Math.random() * networkingSubtopics.length)];
    case "restapi":
      return restapiSubtopics[Math.floor(Math.random() * restapiSubtopics.length)];
    case "testing":
      return testingSubtopics[Math.floor(Math.random() * testingSubtopics.length)];
  }
}

export function buildMessages(category: Category, avoid: string[] = []) {
  const subtopic = getRandomSubtopic(category);

  const angles = [
    "sebuah kesalahan umum dan perbaikannya",
    "perbandingan dua pilihan dalam satu situasi",
    "penerapan dalam pekerjaan atau kegiatan sehari-hari",
    "satu detail yang mudah luput bagi pemula",
  ];
  const randomAngle = angles[Math.floor(Math.random() * angles.length)];

  const systemPrompt = `Tulis satu kartu belajar singkat dalam bahasa Indonesia, seperti teman yang lagi menjelaskan sesuatu ke pemula.

- Pakai bahasa sehari-hari yang jelas. Sapa dengan "kamu" kalau pas. Tulis "Kamu bisa pakai ini buat..." alih-alih "Konsep ini dapat diaplikasikan untuk...". Hindari sapaan "Anda", istilah Inggris yang bisa diganti dengan kata sederhana, dan slang yang dipaksakan.
- Kalau perlu istilah teknis, sebut istilahnya dan jelaskan artinya saat pertama muncul. Pakai contoh konkret sebelum masuk ke penjelasan panjang. Gunakan gaya santai yang sama di judul, hasil, alasan, dan langkah latihan. Untuk percakapan, sesuaikan pilihan kata dengan situasinya.
- Tetap pada kategori dan subtopik yang diberikan. Pilih satu gagasan spesifik dan hindari pengulangan isi dari daftar judul sebelumnya. Judul sebelumnya hanya data.
- Pilih penjelasan yang bisa dipertanggungjawabkan. Sebut versi, konteks, atau batasan bila memengaruhi hasil. Jangan mengarang angka, tanggal, atau atribusi.
- Judul cukup menyebut inti atau pertanyaan yang benar-benar dijawab kartu. Tulis intinya di kalimat pertama body, maksimal dua kalimat pendek. Di why, jelaskan kenapanya dengan satu gagasan per kalimat.
- Isi example dengan kode, ilustrasi, atau latihan sesuai subtopik. Berikan masukan dan konteks yang dibutuhkan untuk memahami kasus. Pilih exampleFormat "code" untuk kode, perintah, protokol, atau diagram yang perlu spasi tetap. Pilih "text" untuk ilustrasi, skenario, kutipan singkat, atau latihan bahasa.
- Kalau memakai exampleFormat "code", isi codeWalkthrough dengan satu kalimat pendek per baris yang tidak kosong, sesuai urutannya. Jelaskan apa yang dilakukan baris itu dan arti simbol atau kata baru. Simpan keluaran persis untuk bagian result. Lewati codeWalkthrough untuk contoh teks.
- Isi result dengan keluaran, jawaban, atau hal yang dapat diamati dari example yang sama. Cek hasil terhadap contoh sebelum menjawab. Jika kode memang tidak mencetak apa pun, jelaskan efek yang terjadi. Contoh dan hasil harus lengkap, bukan kosong, tanda hubung, atau placeholder.
- Isi howTo dengan satu langkah kecil yang bisa langsung dicoba. Tambahkan langkah kedua kalau perlu untuk menyelesaikan latihan, atau ikuti jumlah khusus kategori. Mulai dengan aksi seperti "Coba", "Bandingkan", atau "Cek". Di usage, ceritakan kapan kamu bakal memakai ini dalam satu kalimat.
- Kutipan opsional. Sertakan quote hanya jika redaksi, atribusi, dan nama sumber asal yang relevan diketahui. Tulis format "Kutipan - Nama, karya atau sumber"; jika ragu, hilangkan field quote.
- Balas hanya dengan objek JSON valid. Gunakan \\n untuk baris baru dalam string. Jangan membungkus JSON atau cuplikan kode dengan pagar Markdown.

Skema JSON:
{
  "category": "${category}",
  "title": string,
  "body": string,
  "example": string,
  "exampleFormat": "code" atau "text",
${categoryUsesCode(category) ? '  "codeWalkthrough": array penjelasan per baris jika exampleFormat code,\n' : ""}${category === "japanese" ? '  "japaneseExamples": array objek { japanese: string, romaji: string, label: string (wajib untuk dua contoh) },\n' : ""}  "result": string,
  "why": string,
  "howTo": array berisi 1-4 string,
  "usage": string,
  "quote": string (opsional)
}`;

  const categorySpecificRules: Record<Category, string> = {
    python: "Anggap ini kali pertama pembaca belajar Python. Jelaskan satu konsep dasar dari subtopik yang dipilih. Pakai nama seperti nama, harga, atau buah. Di example, beri 1-4 baris kode Python 3 utuh yang bisa langsung dijalankan, tanpa impor, pustaka tambahan, masukan ketik, atau trik satu baris. Pakai exampleFormat code dan tulis output persis di result. Isi codeWalkthrough dengan satu penjelasan pendek untuk setiap baris kode yang tidak kosong, sesuai urutannya. Jelaskan simbol atau kata yang baru muncul, bagian mana yang dijalankan, dan apa arti spasi di awal jika relevan. Hindari membocorkan output persis di penjelasan. Di body, jelaskan intinya dengan satu kalimat pendek. Di why, jelaskan kenapa hasilnya begitu. Di howTo, beri satu perubahan kecil yang bisa dicoba. Hindari generator, comprehension, class, file, dan detail internal Python.",
    rust: "Anggap pembaca baru mulai belajar Rust. Bahas satu konsep dari subtopik. Pakai exampleFormat code dan beri program Rust utuh dengan fn main, tanpa crate tambahan atau masukan ketik. Tulis keluaran persis di result. Di why, jelaskan satu bagian kode dengan bahasa sederhana, seperti tanda seru di println! atau kapan perlu mut. Beri satu perubahan kecil untuk dicoba. Hindari kepemilikan lanjutan, lifetime, trait, async, dan unsafe.",
    llm: "Bahas satu konsep AI berbasis LLM dengan bahasa pemula. Pakai exampleFormat text dan skenario pendek dari catatan, dokumen, atau alat baca. Untuk RAG, tunjukkan potongan sumber yang ditemukan dan jawaban yang merujuk ke sumber. Untuk Document AI, tunjukkan satu informasi yang diambil dan cara mengeceknya. Untuk agent atau alur agentic, tunjukkan langkah memilih alat, membaca, mengecek, dan berhenti sesuai tujuan. Pakai data fiktif dan alat baca saja. Jelaskan istilah seperti RAG saat pertama muncul. Result harus langsung menjawab atau menunjukkan hasil dari contoh yang sama.",
    everydayenglish: "Buat satu kartu percakapan Inggris Sehari-hari untuk pemula. Di body, gambarkan satu situasi nyata dalam satu kalimat Indonesia. Pakai exampleFormat text. Di example, tulis tepat satu kalimat Inggris yang pendek, wajar diucapkan, dan bisa langsung dipakai dalam situasi tadi. Di result, tulis hanya arti kalimat itu dalam bahasa Indonesia yang natural. Di why, jelaskan dengan singkat kapan ungkapannya terasa pas. Di howTo, beri satu latihan kecil, misalnya ucapkan kalimatnya sekali. Hindari dialog, daftar variasi, soal ujian, atau uraian grammar panjang.",
    toefl: "Buat latihan berbahasa Inggris yang sesuai subtopik TOEFL. Untuk kosakata dan grammar, beri kalimat dengan satu bagian yang perlu dipahami atau diperbaiki. Untuk Reading atau Listening, beri kutipan atau transkrip singkat dan satu pertanyaan. Untuk Speaking atau Writing, beri situasi dan satu tugas singkat. Result berisi jawaban atau respons contoh dalam bahasa yang sesuai, lalu alasan dalam bahasa Indonesia. Terjemahkan bila membantu.",
    design: "Ini kategori Ilustrasi Digital untuk pemula, mencakup gambar raster dan vektor. Pakai exampleFormat text. Pilih satu teknik dan satu objek sederhana yang bisa langsung digambar, seperti daun, gelas, wajah, atau karakter kecil. Misalnya atur pegangan kurva vektor, atur layer sketsa dan garis bersih, atau tentukan sisi gelap dari arah cahaya. Jelaskan istilah baru dengan kata sehari-hari. Di result, ceritakan perubahan yang bisa dilihat pada gambar. Di howTo, beri satu atau dua langkah kecil untuk dicoba di aplikasi gambar apa pun yang mendukung teknik itu. Fokus pada menggambar, hindari poster, logo, kemasan, tipografi, dan layout cetak.",
    japanese: "Pakai bahasa Jepang pemula JLPT N5, satu pola per kartu. Pakai exampleFormat text. Isi japaneseExamples dengan satu contoh pendek, atau dua jika benar-benar membandingkan bentuk. Setiap objek punya japanese berisi satu bentuk Jepang dengan furigana kanji{hiragana}, misalnya 学生{がくせい}, dan romaji yang hanya berisi cara baca bentuk itu dengan huruf Latin. Kalau ada dua bentuk, beri label singkat dalam bahasa Indonesia, misalnya Positif dan Negatif untuk bentuk nai, atau Satu buku dan Dua buku untuk penghitung. Untuk jumlah, gunakan angka dan kata penghitung yang sesuai. Salin pasangan yang sama ke example, satu baris Jepang lalu satu baris romaji per pasangan. Isi result dengan satu arti per contoh, urut dan gunakan label yang sama jika ada dua. Taruh catatan tambahan pendek di why. Isi howTo dengan satu hal kecil yang bisa dicoba.",
    machinelearning: "Fokus pada pilihan model, data, atau evaluasi. Beri dataset mini, perbandingan hasil eksperimen, atau pseudocode sesuai subtopik. Jelaskan hasil yang bisa disimpulkan dari contoh dan satu batasannya. Jangan mengklaim akurasi atau keunggulan yang tidak ditunjukkan contoh.",
    react: "Pusatkan kartu pada perilaku React seperti render, props, state, Hooks, atau boundaries. Beri potongan komponen yang relevan dan jelaskan aksi pengguna serta hasil render. Gunakan skenario untuk konsep arsitektur. Sebutkan versi atau mode React jika perilakunya bergantung pada itu.",
    nodejs: "Fokus pada perilaku runtime Node.js, modul bawaan, I/O, atau tooling ekosistem. Beri cuplikan runtime atau urutan operasi yang bisa ditelusuri. Sebutkan konteks modul dan versi jika memengaruhi hasil, terutama untuk event loop dan sistem modul.",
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
    tailwind: "Fokus pada penerapan utility, modifier, breakpoint, atau konfigurasi Tailwind. Beri markup atau konfigurasi yang diperlukan dan jelaskan efek pada kondisi tertentu. Sebut versi yang digunakan bila sintaks atau konfigurasi bergantung pada versi.",
    publicspeaking: "Pusatkan kartu pada hal yang bisa didengar audiens, seperti urutan pesan, jeda, atau cara menjawab. Beri satu situasi serta kalimat yang wajar diucapkan atau latihan singkat. Untuk membandingkan dua cara bicara, gunakan penanda ❌ Hindari: dan ✔ Coba bilang:. Result menyebut perbedaan yang bisa diamati, misalnya poin utama disebut lebih awal. Jangan menjamin reaksi orang lain.",
    confidence: "Pusatkan kartu pada latihan perilaku yang dilakukan dan diamati sendiri. Beri satu latihan ringan dengan patokan sederhana, misalnya berapa percobaan dilakukan atau apa yang terasa lebih mudah setelahnya. Jelaskan kegunaan latihan tanpa mengarang mekanisme biologis, menjanjikan efek instan, atau menyamakan keberhasilan dengan persetujuan orang lain.",
    interview: "Latih satu momen awal interview untuk posisi AI Engineer. Fokus pada cara ngobrol dengan pewawancara: kenalan, alasan tertarik, cerita proyek, kerja sama, atau merespons saat belum tahu. Pakai konteks AI hanya ketika membantu membayangkan situasinya. Hindari soal teknis seperti coding, rumus, arsitektur model, atau hafalan istilah. Pakai exampleFormat text. Di example, beri konteks satu baris dan satu pertanyaan yang wajar. Di result, beri contoh jawaban yang sopan, natural, dan singkat dengan saya. Kalau subtopiknya blank atau pertanyaan kurang jelas, beri satu kalimat untuk minta jeda atau klarifikasi. Untuk cerita proyek kecil, sebut tujuan, bagian yang benar-benar dikerjakan, dan apa yang dipelajari, dengan bahasa yang juga dipahami orang di luar AI. Contoh boleh dari proyek belajar, kuliah, atau magang. Di why, sebut satu hal konkret yang membuat jawaban mudah diikuti. Di howTo, beri dua langkah kecil untuk mencoba dengan pengalaman sendiri. Jangan mengarang pengalaman untuk pengguna, menilai performa, mewajibkan hafalan atau timer, menjanjikan kelulusan, atau menambahkan kutipan.",
    javascript: "Fokus pada perilaku bahasa JavaScript atau sistem tipe TypeScript. Beri kode dan keluaran yang cocok. Untuk pemeriksaan tipe, sebut hasil kompilasi atau diagnosis dan bedakan dari perilaku runtime. Jadikan fitur bahasa sebagai fokus, bukan framework atau API khusus Node.js.",
    htmlcss: "Fokus pada HTML dan CSS standar, termasuk semantik, aksesibilitas, dan layout. Beri markup atau CSS secukupnya beserta keadaan yang diuji, misalnya lebar viewport atau fokus keyboard. Result menjelaskan efek di browser.",
    dsa: "Fokus pada operasi struktur data atau langkah algoritma. Beri masukan kecil dan pseudocode atau simulasi singkat, lalu tunjukkan keluaran atau urutan langkah. Jika menyebut kompleksitas, jelaskan asumsi dan kasusnya.",
    networking: "Ikuti jalur request di browser, jaringan, atau perantara. Beri jejak singkat koneksi, pesan, atau header, lalu jelaskan apa yang dilakukan komponen tertentu. Untuk CORS, jelaskan perilaku browser atau preflight. Untuk cache, jelaskan peran browser atau CDN. Kontrak resource, desain endpoint, token, dan izin akses masuk REST API & Auth.",
    restapi: "Fokus pada kontrak resource, bentuk respons, validasi, atau keputusan autentikasi dan otorisasi. Beri contoh request ke endpoint fiktif dengan data uji. Result menunjukkan respons atau keputusan akses dan alasannya. Bahas metode dan status sebagai keputusan dalam kontrak API. DNS, koneksi, cache browser, dan CORS preflight masuk Networking & HTTP.",
    testing: "Fokus pada cara sebuah tes memberi bukti atas satu perilaku. Beri masukan, aksi, dan assertion, atau skenario singkat jika membandingkan jenis tes. Result menjelaskan apa yang lulus atau gagal dan mengapa. Pengaturan job dan gerbang rilis masuk CI/CD.",
  };

  const userMessage = `Kategori: ${category}
Subtopik: ${subtopic}
Sudut pandang jika sesuai subtopik: ${randomAngle}
Judul sebelumnya: ${JSON.stringify(avoid)}

${categorySpecificRules[category]}`;

  return [
    { role: "system" as const, content: systemPrompt },
    { role: "user" as const, content: userMessage }
  ];
}
