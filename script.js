// ===== Elemen =====
const $ = (id) => document.getElementById(id);

const karakter = $("karakter");
const bubbleBicara = $("bubble-bicara");
const dapur = $("dapur");
const panci = $("panci");
const badan = $("badan");
const cairan = $("cairan");
const gelembungWadah = $("gelembung");
const sendok = $("sendok");
const uapWadah = $("uap");
const knob = $("knob");
const labelApi = $("label-api");
const progres = $("progres");
const isiEl = $("isi");
const statusEl = $("status");
const btnMasak = $("btn-masak");
const btnMinum = $("btn-minum");
const btnUlang = $("btn-ulang");
const pesanCard = $("pesan");
const pesanJudul = $("pesan-judul");
const pesanIsi = $("pesan-isi");
const penjelasanEl = $("penjelasan");
const daftarCampuran = $("daftar-campuran");
const inputNama = $("nama");
const namaTampil = $("nama-tampil");
const confettiWadah = $("confetti");
const bgLayer = $("bg-layer");
const bahanButtons = document.querySelectorAll(".ingredient");

// ===== Data bahan =====
// manfaat: penjelasan umum yang sering dikaitkan dengan bahan ini secara tradisional.
// Bukan pengganti obat atau saran medis.
const BAHAN = {
  temulawak: {
    e: "🟠", w: "#ffb14e", nama: "Temulawak",
    manfaat: "Rimpang kuning-oranye yang secara tradisional dikenal untuk membantu pencernaan dan menambah nafsu makan."
  },
  kunyit: {
    e: "🟡", w: "#ffd24a", nama: "Kunyit",
    manfaat: "Rempah berwarna kuning cerah yang mengandung kurkumin, sering dipakai dalam jamu tradisional."
  },
  jahe: {
    e: "🫚", w: "#ffa552", nama: "Jahe",
    manfaat: "Dikenal memberi rasa hangat dan secara tradisional dipakai untuk meredakan tenggorokan yang tidak nyaman."
  },
  madu: {
    e: "🍯", w: "#ffc857", nama: "Madu",
    manfaat: "Memberi rasa manis alami dan sering dipakai untuk melembutkan tenggorokan."
  }
};

// ===== Kombinasi resep (kunci = bahan diurutkan abjad, digabung dengan +) =====
const RESEP = {
  "jahe+madu": {
    nama: "Wedang Jahe Madu Hangat", ikon: "🫚🍯", warna: "#ffb366",
    pesan: "Hangat dan manis, cocok untuk menemani istirahatmu. 🫖"
  },
  "jahe+kunyit": {
    nama: "Jamu Kunyit Jahe Hangat", ikon: "🟡🫚", warna: "#ffc04d",
    pesan: "Warna kuning cerah dan rasa hangat, jamu klasik yang menenangkan. 💛"
  },
  "kunyit+madu": {
    nama: "Kunyit Madu Manis", ikon: "🟡🍯", warna: "#ffdf7a",
    pesan: "Manis, lembut, dan berwarna cerah. Cocok untuk diminum pelan-pelan. ☀️"
  },
  "madu+temulawak": {
    nama: "Temulawak Madu Penenang", ikon: "🟠🍯", warna: "#ffbf78",
    pesan: "Lembut dan manis, bikin perutmu terasa lebih nyaman. 🌼"
  },
  "jahe+temulawak": {
    nama: "Jamu Jahe Temulawak", ikon: "🫚🟠", warna: "#ffa86a",
    pesan: "Hangat dan berempah, jamu sederhana yang menyegarkan badan. 💪"
  },
  "kunyit+temulawak": {
    nama: "Jamu Kuning Temulawak", ikon: "🟡🟠", warna: "#ffc56b",
    pesan: "Dua rimpang yang kompak, penuh warna dan semangat. 🌟"
  },
  "jahe+kunyit+madu": {
    nama: "Wedang Kunyit Jahe Madu", ikon: "🟡🫚🍯", warna: "#ffbe4f",
    pesan: "Hangat, manis, dan berwarna cerah. Cocok diminum saat badan terasa lemas. 🧡"
  },
  "jahe+madu+temulawak": {
    nama: "Jamu Juara Temulawak Madu", ikon: "🏆", warna: "#ffb866",
    pesan: "Tiga bahan yang kompak. Kamu juara melawan rasa tidak enak badan! 🏆"
  },
  "jahe+kunyit+temulawak": {
    nama: "Jamu Kuning Penghangat", ikon: "🟡🟠🫚", warna: "#ffc14a",
    pesan: "Kuning-oranye yang hangat, jamu tradisional yang membuat badan lebih nyaman. 🌅"
  },
  "kunyit+madu+temulawak": {
    nama: "Jamu Kuning Manis", ikon: "🟡🍯🟠", warna: "#ffd27a",
    pesan: "Manis, lembut, dan penuh warna. Ramuan ceria untuk hari pemulihanmu. 🌼"
  },
  "jahe+kunyit+madu+temulawak": {
    nama: "Ramuan Sakti Empat Rempah", ikon: "🌟", warna: "#ffcf5c",
    pesan: "Empat bahan sekaligus! Ini ramuan paling lengkap buatanmu. 🌈"
  }
};

const PESAN_UMUM = [
  "Racikan unik buatanmu sendiri! Semoga setiap tegukan membawa kesehatan 💕",
  "Ini resep rahasia khusus untukmu. Cepat sembuh ya! ✨",
  "Kreatif sekali! Ramuan ini pasti penuh energi positif 🌈"
];

const KOMENTAR_MASUK = ["Cemplung! 💦", "Wangi sekali! 👃", "Ini pasti enak! 😋", "Hihi, tenggelam deh~", "Masuk ke panci! 🫧"];
const KALIMAT_MASAK = ["Wah, harum sekali! 👃", "Aku mulai penasaran! 🧪", "Ayo diaduk biar merata! 🥄"];
const LABEL_API = ["Api mati 🧊", "Api kecil 🔥", "Api sedang 🔥🔥", "Api besar 🔥🔥🔥"];
const PUTAR_DERAJAT = [-135, -45, 45, 135];

const WARNA_DASAR = "#f4e3b6";
const karakterAwal = ["🐻", "🐰", "🦊", "🐼", "🐨"];

// ===== State =====
let heat = 0;              // 0 mati, 1 kecil, 2 sedang, 3 besar
let terpilih = [];         // bahan yang masuk panci
let status = "kosong";     // kosong | isi | masak | selesai | minum
let progress = 0;          // 0..100
let lastAduk = 0;          // waktu terakhir diaduk
let resepSekarang = null;

// ===== Util =====
const acak = (arr) => arr[Math.floor(Math.random() * arr.length)];

function setBicara(teks) {
  bubbleBicara.textContent = teks;
  bubbleBicara.style.animation = "none";
  void bubbleBicara.offsetWidth;
  bubbleBicara.style.animation = "";
}

function setKarakter(emoji, kelas = "") {
  karakter.textContent = emoji;
  karakter.className = "character " + kelas;
}

function setStatus(teks) {
  statusEl.textContent = teks;
}

// Uap dan gelembung
function buatUap(n = 1) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    p.className = "puff";
    p.style.left = 25 + Math.random() * 50 + "%";
    p.style.animationDelay = Math.random() * 0.4 + "s";
    uapWadah.appendChild(p);
    setTimeout(() => p.remove(), 2800);
  }
}

function buatGelembung(n = 1) {
  const tinggi = cairan.clientHeight || 100;
  for (let i = 0; i < n; i++) {
    const g = document.createElement("span");
    g.className = "bubble";
    const ukuran = 5 + Math.random() * (heat * 3 + 4);
    g.style.width = ukuran + "px";
    g.style.height = ukuran + "px";
    g.style.left = 8 + Math.random() * 84 + "%";
    g.style.setProperty("--naik", tinggi * (0.5 + Math.random() * 0.6) + "px");
    g.style.setProperty("--dur", (0.9 + Math.random() * 0.8) / (0.6 + heat * 0.3) + "s");
    gelembungWadah.appendChild(g);
    setTimeout(() => g.remove(), 2400);
  }
}

// ===== Tampilan =====
function updateUI() {
  dapur.className = "kitchen heat-" + heat;
  knob.style.transform = `rotate(${PUTAR_DERAJAT[heat]}deg)`;
  labelApi.textContent = LABEL_API[heat];

  const level = Math.min(28 + terpilih.length * 14, 82);
  cairan.style.setProperty("--level", (status === "minum" ? 0 : level) + "%");

  isiEl.textContent = terpilih.length
    ? "Isi panci: " + terpilih.map((b) => BAHAN[b].e + " " + BAHAN[b].nama).join(", ")
    : "Panci masih kosong 🫙";

  progres.style.width = progress + "%";

  bahanButtons.forEach((b) => {
    b.classList.toggle("dipilih", terpilih.includes(b.dataset.bahan));
  });

  btnMasak.disabled = !(status === "isi" && terpilih.length >= 2);
  btnMinum.disabled = status !== "selesai";
}

// ===== Daftar kombinasi (panduan) =====
function namaBahan(kunci) {
  return kunci.split("+").map((b) => BAHAN[b].e + " " + BAHAN[b].nama).join(" + ");
}

function tampilkanDaftarCampuran() {
  daftarCampuran.innerHTML = "";
  Object.keys(RESEP).forEach((kunci) => {
    const li = document.createElement("li");
    li.textContent = namaBahan(kunci) + " → " + RESEP[kunci].nama;
    daftarCampuran.appendChild(li);
  });
}

// ===== Kompor =====
knob.addEventListener("click", () => {
  heat = (heat + 1) % 4;
  if (navigator.vibrate) navigator.vibrate(10);

  if (heat === 0) {
    if (status === "masak") setStatus("Api dimatikan, masakan berhenti sementara 🧊");
    else setStatus("Api mati. Nyalakan lagi untuk memasak 🔥");
  } else {
    if (status === "masak") setStatus("Api " + ["", "kecil", "sedang", "besar"][heat] + "! Terus aduk 🥄");
    else setStatus("Api sudah menyala! Masukkan bahan ke dalam panci 🫚");
  }

  updateUI();
});

// ===== Bahan masuk panci =====
function toggleBahan(id, paksaTambah = false) {
  if (status === "masak" || status === "selesai" || status === "minum") return;

  if (terpilih.includes(id)) {
    if (paksaTambah) return;
    terpilih = terpilih.filter((b) => b !== id);
  } else {
    if (terpilih.length >= 6) {
      setBicara("Panci sudah penuh, maksimal 6 bahan! 🫙");
      return;
    }
    terpilih.push(id);
    setBicara(acak(KOMENTAR_MASUK));
    if (navigator.vibrate) navigator.vibrate(15);
  }

  status = terpilih.length ? "isi" : "kosong";
  cairan.style.setProperty("--liq", terpilih.length ? BAHAN[terpilih[terpilih.length - 1]].w : WARNA_DASAR);

  if (terpilih.length === 1 && heat === 0) setStatus("Bagus! Sekarang nyalakan kompor 🔥");
  else if (terpilih.length >= 2 && heat > 0) setStatus("Sudah cukup! Tekan Masak Ramuan 🍳");
  else if (terpilih.length >= 2) setStatus("Nyalakan kompor dulu, lalu masak! 🔥");
  else if (terpilih.length === 0) setStatus("Pilih bahan untuk dimasak 🫚");
  else setStatus("Tambah satu bahan lagi 🫚");

  updateUI();
}

function dalamPanci(x, y) {
  const r = panci.getBoundingClientRect();
  const pad = 20;
  return x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;
}

let sudahDrag = false;

bahanButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (sudahDrag) {
      sudahDrag = false;
      return;
    }
    toggleBahan(btn.dataset.bahan);
  });

  btn.addEventListener("pointerdown", (e) => {
    if (status === "masak" || status === "selesai" || status === "minum") return;
    sudahDrag = false;

    const startX = e.clientX;
    const startY = e.clientY;
    const pid = e.pointerId;
    let ghost = null;

    const onMove = (ev) => {
      if (ev.pointerId !== pid) return;

      if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) {
        sudahDrag = true;
        ghost = btn.cloneNode(true);
        ghost.classList.add("ghost");
        document.body.appendChild(ghost);
        btn.classList.add("ditarik");
      }

      if (ghost) {
        ghost.style.left = ev.clientX + "px";
        ghost.style.top = ev.clientY + "px";
        panci.classList.toggle("target", dalamPanci(ev.clientX, ev.clientY));
      }
    };

    const onUp = (ev) => {
      if (ev.pointerId !== pid) return;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);

      if (ghost) {
        const didalam = dalamPanci(ev.clientX, ev.clientY);
        ghost.remove();
        btn.classList.remove("ditarik");
        panci.classList.remove("target");
        if (didalam) toggleBahan(btn.dataset.bahan, true);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  });
});

// ===== Memasak =====
btnMasak.addEventListener("click", () => {
  if (status !== "isi" || terpilih.length < 2) return;

  if (heat === 0) {
    setBicara("Nyalakan kompornya dulu! 🔥");
    knob.animate([{ transform: "rotate(-135deg)" }, { transform: "rotate(-120deg)" }, { transform: "rotate(-135deg)" }], { duration: 400 });
    return;
  }

  status = "masak";
  progress = 0;
  lastAduk = Date.now();
  setKarakter("🐻", "mengendus");
  setBicara(acak(KALIMAT_MASAK));
  setStatus("Sedang memasak... aduk panci dengan menggeser jari! 🥄");
  updateUI();
});

// Mengaduk panci (mouse & sentuhan)
let sedangAduk = false;
let lastX = 0, lastY = 0;

function geserSendok(x, y) {
  const r = badan.getBoundingClientRect();
  sendok.style.right = "auto";
  sendok.style.left = (x - r.left) + "px";
  sendok.style.top = (y - r.top) + "px";
  sendok.style.transform = "translate(-50%, -50%) rotate(-20deg)";
}

function resetSendok() {
  sendok.style.left = "";
  sendok.style.top = "";
  sendok.style.right = "";
  sendok.style.transform = "";
}

panci.addEventListener("pointerdown", (e) => {
  if (status !== "masak") return;
  sedangAduk = true;
  lastX = e.clientX;
  lastY = e.clientY;
  lastAduk = Date.now();
  panci.setPointerCapture(e.pointerId);
  cairan.classList.add("aduk");
  geserSendok(e.clientX, e.clientY);
});

panci.addEventListener("pointermove", (e) => {
  if (!sedangAduk) return;
  const jarak = Math.hypot(e.clientX - lastX, e.clientY - lastY);
  progress += jarak * 0.05;
  lastAduk = Date.now();
  lastX = e.clientX;
  lastY = e.clientY;
  geserSendok(e.clientX, e.clientY);
  if (Math.random() < 0.2) buatGelembung(2);
});

function hentikanAduk() {
  sedangAduk = false;
  cairan.classList.remove("aduk");
  if (status !== "masak") resetSendok();
}
panci.addEventListener("pointerup", hentikanAduk);
panci.addEventListener("pointercancel", hentikanAduk);

// Loop (tiap 100ms): gelembung, uap, dan progres masak
setInterval(() => {
  if (heat > 0 && terpilih.length > 0 && status !== "minum") {
    if (Math.random() < 0.25 * heat) buatGelembung(heat);
    if (Math.random() < 0.15 * heat) buatUap(1);
  }

  if (status !== "masak") return;

  if (heat > 0) progress += heat * 1.1;

  if (heat === 3 && Date.now() - lastAduk > 3000) {
    setStatus("⚠️ Aduk dong! Nanti gosong! 🥄");
    if (Math.random() < 0.3) buatUap(2);
  } else if (heat > 0) {
    setStatus("Sedang memasak... terus aduk 🥄");
  }

  progress = Math.min(progress, 100);
  updateUI();

  if (progress >= 100) selesaiMasak();
}, 100);

function cariResep() {
  const kunci = [...terpilih].sort().join("+");
  if (RESEP[kunci]) return RESEP[kunci];

  return {
    nama: `Ramuan ${terpilih.length} Rempah Ajaib`,
    ikon: terpilih.map((b) => BAHAN[b].e).join(""),
    warna: BAHAN[terpilih[0]].w,
    pesan: acak(PESAN_UMUM)
  };
}

function selesaiMasak() {
  status = "selesai";
  progress = 100;
  sedangAduk = false;
  cairan.classList.remove("aduk");
  resetSendok();

  resepSekarang = cariResep();
  resepSekarang.bahan = [...terpilih];

  // Api dimatikan otomatis
  heat = 0;
  cairan.style.setProperty("--liq", resepSekarang.warna);
  updateUI();

  setStatus(`Matang! 🎉 Kamu membuat ${resepSekarang.nama}. Baca penjelasannya, lalu minum!`);
  setBicara(`${resepSekarang.ikon} Jadi!`);
  setKarakter("🐻", "girang");
  confettiKecil(24);
  setTimeout(() => setKarakter("🐻", "sehat"), 1200);
}

// Penjelasan ramuan (dibangun dengan textContent agar aman)
function tampilkanPenjelasan(r) {
  penjelasanEl.innerHTML = "";

  const judul = document.createElement("h3");
  judul.textContent = "🔍 Isi ramuanmu";
  penjelasanEl.appendChild(judul);

  const ul = document.createElement("ul");
  r.bahan.forEach((b) => {
    const li = document.createElement("li");
    const tebal = document.createElement("strong");
    tebal.textContent = BAHAN[b].e + " " + BAHAN[b].nama + ": ";
    li.appendChild(tebal);
    li.appendChild(document.createTextNode(BAHAN[b].manfaat));
    ul.appendChild(li);
  });
  penjelasanEl.appendChild(ul);

  const makna = document.createElement("p");
  const tebalMakna = document.createElement("strong");
  tebalMakna.textContent = "Makna ramuan ini: ";
  makna.appendChild(tebalMakna);
  makna.appendChild(document.createTextNode(r.pesan));
  penjelasanEl.appendChild(makna);

  const catatan = document.createElement("p");
  catatan.className = "catatan";
  catatan.textContent = "Catatan: penjelasan ini hanya informasi umum tentang bahan tradisional, bukan pengganti obat. Jika sakitmu belum membaik, tetaplah periksa ke dokter yeah.";
  penjelasanEl.appendChild(catatan);
}

// ===== Minum =====
btnMinum.addEventListener("click", () => {
  if (status !== "selesai" || !resepSekarang) return;
  status = "minum";
  updateUI();

  cairan.style.setProperty("--level", "0%");

  setKarakter("😋", "goyang");
  setBicara(acak(["Glek glek! Enak sekali! 😋", "Rasanya hangat banget! 🥤", "Aku merasa lebih kuat! 💪"]));

  setTimeout(() => {
    setKarakter("🥳", "sehat");
    setStatus("Luar biasa! Semoga badanmu segera lebih segar! 💪");
    confettiBesar();
    buatEmojiMeledak(["🎉", "🎊", "💖", "🌟", "🥰", "🌈"]);
  }, 900);

  setTimeout(() => {
    pesanJudul.textContent = "🎉 " + resepSekarang.nama;
    pesanIsi.textContent = resepSekarang.pesan;
    tampilkanPenjelasan(resepSekarang);
    pesanCard.hidden = false;
    pesanCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 1300);
});

// ===== Ulang =====
btnUlang.addEventListener("click", () => {
  heat = 0;
  terpilih = [];
  status = "kosong";
  progress = 0;
  sedangAduk = false;
  resepSekarang = null;

  cairan.classList.remove("aduk");
  resetSendok();
  cairan.style.setProperty("--liq", WARNA_DASAR);
  gelembungWadah.innerHTML = "";
  uapWadah.innerHTML = "";

  pesanCard.hidden = true;
  setKarakter(acak(karakterAwal), "sakit");
  setBicara("Ayo masak lagi! 🧪");
  setStatus("Pilih bahan, nyalakan kompor, lalu masak! 🔥");
  updateUI();
});

// ===== Nama personal =====
inputNama.addEventListener("input", () => {
  namaTampil.textContent = inputNama.value.trim() || "Sahabat";
});

// ===== Karakter diklik =====
karakter.addEventListener("click", () => {
  const reaksi = ["🤭", "😆", "🥰", "🤪", "😴", "🙈", "🦸"];
  setKarakter(acak(reaksi), "goyang");
  setBicara(acak(["Hihi, geli deh! 😆", "Jangan dicolek terus! 🙈", "Aku makin kuat loh! 💪", "Ayo tertawa bersama! 🤣"]));
  confettiKecil(8);
  setTimeout(() => setKarakter(acak(karakterAwal), "sehat"), 900);
});

// ===== Efek: konfeti & emoji =====
function confettiKecil(n) {
  for (let i = 0; i < n; i++) buatKonfeti();
}

function confettiBesar() {
  confettiKecil(80);
}

function buatKonfeti() {
  const warna = ["#ff7eb6", "#7a4ad8", "#ffd166", "#58d8c0", "#8ecae6", "#7bd389"];
  const p = document.createElement("div");
  p.className = "confetti-piece";
  p.style.left = Math.random() * 100 + "%";
  p.style.background = acak(warna);
  p.style.animationDuration = 2 + Math.random() * 2 + "s";
  p.style.animationDelay = Math.random() * 0.5 + "s";
  confettiWadah.appendChild(p);
  setTimeout(() => p.remove(), 4500);
}

function buatEmojiMeledak(daftar) {
  for (let i = 0; i < 12; i++) {
    const e = document.createElement("span");
    e.className = "kilau-item";
    e.textContent = acak(daftar);
    e.style.left = 30 + Math.random() * 40 + "%";
    e.style.top = 40 + Math.random() * 25 + "%";
    e.style.fontSize = 18 + Math.random() * 16 + "px";
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 1000);
  }
}

function buatEmojiMelayang() {
  const daftar = ["🌿", "🍃", "🌱", "🍂", "🌼", "🫚", "🧪", "⚗️", "✨", "🍵", "🌾", "☘️"];
  const el = document.createElement("span");
  el.className = Math.random() < 0.6 ? "floating daun" : "floating";
  el.textContent = acak(daftar);
  el.style.left = Math.random() * 100 + "%";
  const durasi = 8 + Math.random() * 6;
  el.style.animationDuration = durasi + "s";
  bgLayer.appendChild(el);
  setTimeout(() => el.remove(), durasi * 1000);
}

// ===== Start =====
setKarakter(acak(karakterAwal), "sakit");
cairan.style.setProperty("--liq", WARNA_DASAR);
tampilkanDaftarCampuran();
updateUI();
setInterval(buatEmojiMelayang, 900);
for (let i = 0; i < 6; i++) buatEmojiMelayang();
