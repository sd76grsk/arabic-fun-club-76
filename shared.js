/**
 * =========================================================================
 * shared.js — Mesin Utama LMS Bahasa Arab Arabic Fun Club 76
 * Pengembang: Ustad Ilmi
 * Mendukung:
 *   - Multi-profil siswa pada 1 perangkat (localStorage aman + fallback memori)
 *   - Gerbang wajib lulus berurutan (Level 1 -> 6)
 *   - Ambang kelulusan kuis 75% (+ cek materi & mini game)
 *   - 7 Sertifikat Cetak (6 Sertifikat Level + 1 Sertifikat Kelulusan Akhir)
 *   - Suara efek sintetis (Web Audio API) & TTS Arab (ar-SA)
 * =========================================================================
 */

(function (global) {
  "use strict";

  const CONFIG = {
    STORAGE_KEY: "lms_arab_gresik_v1",
    CLASS_PASSWORD: "arabic76", // Ganti kata sandi kelas di sini jika diperlukan
    PASS_THRESHOLD: 75,         // Ambang lulus kuis minimal 75%
    LOGO_URL: "https://res.cloudinary.com/dbniitdej/image/upload/v1785660443/ChatGPT_Image_2_Agu_2026_15.45.07_elusis.png",
    LOGO_FALLBACK: "https://placehold.co/200x200/10B981/FFFFFF?text=Arab+Ceria",
    DEVELOPER_NAME: "Ustad Ilmi",
    DEVELOPER_ARABIC: "الأستاذ علمي",
    APP_NAME: "Madrasah Bahasa Arab",
    EDITION_LABEL: "SD Kelas 1–6 • Edisi Gresik",
    TOTAL_LEVELS: 6,
    STARS_LESSON_DONE: 25,
    STARS_GAME_DONE: 20,
    STARS_LEVEL_PASS_BONUS: 30,
    STARS_QUIZ_PERFECT_BONUS: 20,
    STARS_FINAL_BONUS: 100
  };

  /**
   * Peta Warna Tema per Level
   */
  const COLOR_THEMES = {
    emerald: {
      border: "border-emerald-200 hover:border-emerald-400",
      activeBorder: "border-emerald-500 ring-4 ring-emerald-100",
      softBg: "bg-emerald-50",
      badge: "bg-emerald-100 text-emerald-800",
      text: "text-emerald-700",
      btn: "bg-emerald-500 hover:bg-emerald-600 border-emerald-700",
      certBorder: "border-emerald-500",
      certAccent: "text-emerald-700",
      certSoft: "bg-emerald-50 border-emerald-200"
    },
    sky: {
      border: "border-sky-200 hover:border-sky-400",
      activeBorder: "border-sky-500 ring-4 ring-sky-100",
      softBg: "bg-sky-50",
      badge: "bg-sky-100 text-sky-800",
      text: "text-sky-700",
      btn: "bg-sky-500 hover:bg-sky-600 border-sky-700",
      certBorder: "border-sky-500",
      certAccent: "text-sky-700",
      certSoft: "bg-sky-50 border-sky-200"
    },
    amber: {
      border: "border-amber-200 hover:border-amber-400",
      activeBorder: "border-amber-500 ring-4 ring-amber-100",
      softBg: "bg-amber-50",
      badge: "bg-amber-100 text-amber-800",
      text: "text-amber-700",
      btn: "bg-amber-500 hover:bg-amber-600 border-amber-700",
      certBorder: "border-amber-500",
      certAccent: "text-amber-700",
      certSoft: "bg-amber-50 border-amber-200"
    },
    rose: {
      border: "border-rose-200 hover:border-rose-400",
      activeBorder: "border-rose-500 ring-4 ring-rose-100",
      softBg: "bg-rose-50",
      badge: "bg-rose-100 text-rose-800",
      text: "text-rose-700",
      btn: "bg-rose-500 hover:bg-rose-600 border-rose-700",
      certBorder: "border-rose-500",
      certAccent: "text-rose-700",
      certSoft: "bg-rose-50 border-rose-200"
    },
    purple: {
      border: "border-purple-200 hover:border-purple-400",
      activeBorder: "border-purple-500 ring-4 ring-purple-100",
      softBg: "bg-purple-50",
      badge: "bg-purple-100 text-purple-800",
      text: "text-purple-700",
      btn: "bg-purple-500 hover:bg-purple-600 border-purple-700",
      certBorder: "border-purple-500",
      certAccent: "text-purple-700",
      certSoft: "bg-purple-50 border-purple-200"
    },
    teal: {
      border: "border-teal-200 hover:border-teal-400",
      activeBorder: "border-teal-500 ring-4 ring-teal-100",
      softBg: "bg-teal-50",
      badge: "bg-teal-100 text-teal-800",
      text: "text-teal-700",
      btn: "bg-teal-500 hover:bg-teal-600 border-teal-700",
      certBorder: "border-teal-500",
      certAccent: "text-teal-700",
      certSoft: "bg-teal-50 border-teal-200"
    }
  };

  /**
   * Metadata Kurikulum 6 Level SD
   */
  const LEVELS_META = [
    {
      id: 1,
      grade: "Kelas 1 SD",
      file: "level-1.html",
      title: "Hijaiyah, Bunyi & Sapaan",
      arabicTitle: "الْحُرُوْفُ وَالتَّحِيَّةُ",
      icon: "🌱",
      color: "emerald",
      description: "Mengenal harakat, bedanya bunyi pendek & panjang (mad), salam & perkenalan santun, angka 1–10, dan warna dasar.",
      gresikContext: "Menyapa Pak/Bu Guru di madrasah, ustadz TPQ, dan teman di halaman sekolah.",
      topics: ["Hijaiyah & Mad", "Sapaan & Salam", "Angka 1–10", "Warna Dasar"],
      gameName: "Tebak Bunyi & Sapaan",
      certCompetency: "mengenali huruf hijaiyah berharakat, membedakan bunyi panjang-pendek (mad), sapaan islami & perkenalan, angka 1–10, serta warna dasar",
      passThreshold: CONFIG.PASS_THRESHOLD
    },
    {
      id: 2,
      grade: "Kelas 2 SD",
      file: "level-2.html",
      title: "Sekolah, Keluarga & Kata Tunjuk Dekat",
      arabicTitle: "الْمَدْرَسَةُ وَالْأُسْرَةُ",
      icon: "🎒",
      color: "sky",
      description: "Mengenal warga sekolah, anggota keluarga, alat tulis, bedanya Muzakkar vs Muannats (ة), dan kata tunjuk dekat (هٰذَا / هٰذِهِ).",
      gresikContext: "Menunjuk tas, kitab mengaji, meja kelas, dan anggota keluarga di rumah.",
      topics: ["Warga Sekolah", "Keluarga", "Alat Tulis", "هٰذَا / هٰذِهِ"],
      gameName: "Detektif هٰذَا vs هٰذِهِ",
      certCompetency: "menguasai kosakata warga sekolah, anggota keluarga, perlengkapan kelas, tanda jenis kata (Muzakkar & Muannats), serta kata tunjuk dekat (هٰذَا / هٰذِهِ)",
      passThreshold: CONFIG.PASS_THRESHOLD
    },
    {
      id: 3,
      grade: "Kelas 3 SD",
      file: "level-3.html",
      title: "Hari, Waktu, Jajanan & Kata Tunjuk Jauh",
      arabicTitle: "الْأَيَّامُ وَالْأَوْقَاتُ",
      icon: "📅",
      color: "amber",
      description: "Belajar angka 11–30, 7 nama hari & waktu, buah/jajanan, aturan Alif Lam (الـ), dan kata tunjuk jauh (ذٰلِكَ / تِلْكَ).",
      gresikContext: "Mengatur jadwal sekolah & TPQ, mengenal buah dan suasana pasar pagi Gresik.",
      topics: ["Angka 11–30", "7 Hari & Waktu", "Alif Lam (الـ)", "ذٰلِكَ / تِلْكَ"],
      gameName: "Susun Hari & Kata Tunjuk Jauh",
      certCompetency: "menguasai angka 11–30, nama-nama hari dan keterangan waktu, buah/jajanan, perubahan bunyi Alif Lam (الـ), serta kata tunjuk jauh (ذٰلِكَ / تِلْكَ)",
      passThreshold: CONFIG.PASS_THRESHOLD
    },
    {
      id: 4,
      grade: "Kelas 4 SD",
      file: "level-4.html",
      title: "Profesi, Tubuh, Lokasi & Dhomir",
      arabicTitle: "الضَّمَائِرُ وَالْمِهَنُ",
      icon: "🧑‍🤝‍🧑",
      color: "rose",
      description: "Mengenal profesi warga, anggota tubuh, arah & lokasi, 6 Dhomir Munfashil (أَنَا–أَنْتِ), dan kata sifat sederhana (Na'at-Man'ut).",
      gresikContext: "Menceritakan warga sekitar masjid, pasar, pelabuhan/perahu nelayan, dan puskesmas.",
      topics: ["Profesi Warga", "Anggota Tubuh", "Arah & Tempat", "6 Dhomir"],
      gameName: "Detektif Dhomir & Tokoh",
      certCompetency: "menguasai kosakata profesi, anggota tubuh, arah & lokasi, 6 kata ganti orang (أَنَا، نَحْنُ، هُوَ، هِيَ، أَنْتَ، أَنْتِ), serta penyelarasan kata sifat dasar",
      passThreshold: CONFIG.PASS_THRESHOLD
    },
    {
      id: 5,
      grade: "Kelas 5 SD",
      file: "level-5.html",
      title: "Aktivitas Harian & Kata Kerja (Fi'il)",
      arabicTitle: "الْفِعْلُ الْمَاضِيْ وَالْمُضَارِعُ",
      icon: "✍️",
      color: "purple",
      description: "Memahami pola perubahan Fi'il Madhi (sudah) & Mudhori' (sedang) lewat Papan Tashrif Interaktif, plus Zharaf waktu/tempat.",
      gresikContext: "Rutinitas santri cilik dari bangun subuh, berangkat sekolah, mengaji sore, sampai tidur.",
      topics: ["Fi'il Madhi", "Fi'il Mudhori'", "Tashrif 5 Dhomir", "Zharaf & Rutinitas"],
      gameName: "Tebak Waktu Kata Kerja",
      certCompetency: "memahami pola perubahan Fi'il Madhi dan Fi'il Mudhori' untuk 5 pelaku (أَنَا، هُوَ، هِيَ، أَنْتَ، أَنْتِ), aktivitas harian, dan keterangan waktu/tempat",
      passThreshold: CONFIG.PASS_THRESHOLD
    },
    {
      id: 6,
      grade: "Kelas 6 SD",
      file: "level-6.html",
      title: "Dialog, Kata Tanya & Bacaan Tematik",
      arabicTitle: "الْمُحَادَثَةُ وَالْقِرَاءَةُ",
      icon: "🏆",
      color: "teal",
      description: "Berlatih percakapan nyata, kata tanya (مَا، مَنْ، أَيْنَ، كَيْفَ، هَلْ), Jar-Majrur ringan, sinonim/antonim, dan bacaan 4–5 kalimat.",
      gresikContext: "Dialog di kantin, perpustakaan, perjalanan keluarga, dan kerja bakti kampung.",
      topics: ["Kata Tanya", "Jar-Majrur", "Dialog Nyata", "Bacaan Pendek"],
      gameName: "Simulasi Dialog & Detektif Bacaan",
      certCompetency: "menguasai kalimat tanya, huruf Jar ringan, sinonim dan antonim dasar, percakapan tematik, serta memahami isi bacaan pendek Bahasa Arab",
      passThreshold: CONFIG.PASS_THRESHOLD
    }
  ];

  // Memori Cadangan jika localStorage diblokir browser / iframe
  let memoryStore = null;

  function createEmptyLevelRecord() {
    return {
      lessonsDone: false,
      gameDone: false,
      gameBest: 0,
      quizBest: 0,
      quizAttempts: 0,
      passed: false,
      passedAt: null,
      certCode: null,
      starsEarned: 0,
      perfectBonusClaimed: false
    };
  }

  function createEmptyProfile(displayName) {
    const levels = {};
    for (let i = 1; i <= CONFIG.TOTAL_LEVELS; i++) {
      levels[i] = createEmptyLevelRecord();
    }
    const now = new Date().toISOString();
    return {
      studentName: displayName,
      createdAt: now,
      lastActiveAt: now,
      stars: 0,
      unlockedLevel: 1,
      levels: levels,
      finalCertCode: null,
      finalPassedAt: null,
      finalBonusClaimed: false
    };
  }

  function createDefaultStore() {
    return {
      activeProfileKey: null,
      isLoggedIn: false,
      profiles: {}
    };
  }

  function normalizeKey(name) {
    return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function sanitizeProfile(raw, fallbackName) {
    const base = createEmptyProfile(raw && raw.studentName ? String(raw.studentName).trim() : (fallbackName || "Siswa Hebat"));
    if (!raw || typeof raw !== "object") return base;

    base.createdAt = raw.createdAt || base.createdAt;
    base.lastActiveAt = raw.lastActiveAt || base.lastActiveAt;
    base.stars = typeof raw.stars === "number" && !Number.isNaN(raw.stars) ? Math.max(0, Math.floor(raw.stars)) : 0;
    base.unlockedLevel = typeof raw.unlockedLevel === "number"
      ? Math.min(CONFIG.TOTAL_LEVELS, Math.max(1, Math.floor(raw.unlockedLevel)))
      : 1;
    base.finalCertCode = raw.finalCertCode || null;
    base.finalPassedAt = raw.finalPassedAt || null;
    base.finalBonusClaimed = Boolean(raw.finalBonusClaimed);

    if (raw.levels && typeof raw.levels === "object") {
      for (let i = 1; i <= CONFIG.TOTAL_LEVELS; i++) {
        const src = raw.levels[i] || raw.levels[String(i)];
        if (src && typeof src === "object") {
          base.levels[i] = {
            lessonsDone: Boolean(src.lessonsDone),
            gameDone: Boolean(src.gameDone),
            gameBest: typeof src.gameBest === "number" ? Math.max(0, Math.floor(src.gameBest)) : 0,
            quizBest: typeof src.quizBest === "number" ? Math.min(100, Math.max(0, Math.round(src.quizBest))) : 0,
            quizAttempts: typeof src.quizAttempts === "number" ? Math.max(0, Math.floor(src.quizAttempts)) : 0,
            passed: Boolean(src.passed),
            passedAt: src.passedAt || null,
            certCode: src.certCode || null,
            starsEarned: typeof src.starsEarned === "number" ? Math.max(0, Math.floor(src.starsEarned)) : 0,
            perfectBonusClaimed: Boolean(src.perfectBonusClaimed)
          };
        }
      }
    }
    return base;
  }

  function loadStore() {
    if (memoryStore) return memoryStore;
    try {
      const raw = global.localStorage.getItem(CONFIG.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && parsed.profiles && typeof parsed.profiles === "object") {
          const store = createDefaultStore();
          store.activeProfileKey = typeof parsed.activeProfileKey === "string" ? parsed.activeProfileKey : null;
          store.isLoggedIn = Boolean(parsed.isLoggedIn);
          Object.keys(parsed.profiles).forEach(function (k) {
            store.profiles[k] = sanitizeProfile(parsed.profiles[k], k);
          });
          if (store.activeProfileKey && !store.profiles[store.activeProfileKey]) {
            store.activeProfileKey = null;
            store.isLoggedIn = false;
          }
          memoryStore = store;
          return memoryStore;
        }
      }
    } catch (e) {
      // Abaikan jika browser membatasi localStorage
    }
    memoryStore = createDefaultStore();
    return memoryStore;
  }

  function saveStore() {
    const store = loadStore();
    try {
      global.localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      // Fallback memori tetap berjalan
    }
  }

  function generateCertCode(prefix) {
    const year = new Date().getFullYear();
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let rand = "";
    for (let i = 0; i < 4; i++) {
      rand += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return "UI-" + prefix + "-" + year + "-" + rand;
  }

  /* ================= HELPER KEAMANAN & FORMAT ================= */

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function formatIndoDate(isoStr) {
    try {
      const d = isoStr ? new Date(isoStr) : new Date();
      if (Number.isNaN(d.getTime())) return "-";
      return d.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (e) {
      return "Hari Ini";
    }
  }

  function getLevelMeta(levelId) {
    const id = parseInt(levelId, 10);
    return LEVELS_META.find(function (l) { return l.id === id; }) || LEVELS_META[0];
  }

  function getTheme(colorName) {
    return COLOR_THEMES[colorName] || COLOR_THEMES.emerald;
  }

  function getPredicate(percent) {
    const p = Number(percent) || 0;
    if (p >= 90) return { label: "Mumtaz (Istimewa)", short: "Mumtaz", emoji: "👑", color: "text-purple-700 bg-purple-100 border-purple-200" };
    if (p >= 80) return { label: "Jayyid Jiddan (Sangat Baik)", short: "Jayyid Jiddan", emoji: "🌟", color: "text-emerald-700 bg-emerald-100 border-emerald-200" };
    if (p >= CONFIG.PASS_THRESHOLD) return { label: "Jayyid (Lulus Baik)", short: "Jayyid", emoji: "🏅", color: "text-sky-700 bg-sky-100 border-sky-200" };
    return { label: "Terus Berlatih", short: "Belum Lulus", emoji: "💪", color: "text-amber-700 bg-amber-100 border-amber-200" };
  }

  function getRank(profile) {
    const summary = getStatsSummary(profile);
    if (summary.passedCount === CONFIG.TOTAL_LEVELS) return "Wisudawan Bahasa Arab 👑";
    if (summary.passedCount >= 4) return "Santri Unggulan Gresik 🌟";
    if (summary.passedCount >= 2) return "Penjelajah Kata Hebat 🚀";
    if (summary.passedCount >= 1) return "Santri Cilik Berbintang ⭐";
    return "Pemula Semangat 🌱";
  }

  /* ================= AUDIO & TTS ARAB ================= */

  let audioCtx = null;

  function playSound(type) {
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(690, now + 0.06);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === "correct") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "wrong") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(230, now);
        osc.frequency.linearRampToValueAtTime(165, now + 0.22);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (type === "lock") {
        osc.type = "square";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.setValueAtTime(150, now + 0.08);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === "win" || type === "cert") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        osc.frequency.setValueAtTime(1046.5, now + 0.3);
        if (type === "cert") {
          osc.frequency.setValueAtTime(1318.5, now + 0.44);
          gain.gain.setValueAtTime(0.13, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
          osc.start(now);
          osc.stop(now + 0.72);
        } else {
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
          osc.start(now);
          osc.stop(now + 0.5);
        }
      }
    } catch (e) {
      // Efek suara bersifat opsional
    }
  }

  let arVoiceNoticeShown = false;

  function speakArabic(text, btnElement) {
    playSound("click");
    const raw = String(text || "").trim();
    if (!raw) return;
    const spokenText = raw.replace(/\s*[—\/|]\s*/g, "، ");

    try {
      if ("speechSynthesis" in global) {
        global.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(spokenText);
        utterance.lang = "ar-SA";
        utterance.rate = 0.85;
        utterance.pitch = 1.04;

        const voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
        const arVoice = voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith("ar"); });
        if (arVoice) {
          utterance.voice = arVoice;
        } else if (voices.length > 0 && !arVoiceNoticeShown) {
          arVoiceNoticeShown = true;
          showToast("💡 Tip: Suara Arab belum terpasang di perangkat ini. Ikuti harakat & bacaan Latin ya!", "info");
        }

        if (btnElement) {
          btnElement.classList.add("ring-4", "ring-amber-300");
          utterance.onend = function () { btnElement.classList.remove("ring-4", "ring-amber-300"); };
          utterance.onerror = function () { btnElement.classList.remove("ring-4", "ring-amber-300"); };
        }
        global.speechSynthesis.speak(utterance);
        if (arVoice || voices.length === 0) {
          showToast("🔊 Melafalkan: " + raw, "info");
        }
      } else {
        showToast("📖 Browser ini belum mendukung suara otomatis. Ayo baca harakatnya!", "info");
      }
    } catch (e) {
      showToast("📖 Ayo baca bersama: " + raw, "info");
    }
  }

  function speakFromButton(btnElement) {
    if (!btnElement) return;
    const text = btnElement.getAttribute("data-speak");
    if (text) speakArabic(text, btnElement);
  }

  /* ================= TOAST, MODAL & CONFETTI ================= */

  function ensureToastContainer() {
    let el = document.getElementById("lms-toast-container");
    if (!el) {
      el = document.createElement("div");
      el.id = "lms-toast-container";
      el.className = "fixed top-4 left-1/2 -translate-x-1/2 z-[120] pointer-events-none flex flex-col items-center gap-2 w-11/12 max-w-md no-print";
      document.body.appendChild(el);
    }
    return el;
  }

  let toastTimer = null;

  function showToast(message, variant) {
    const container = ensureToastContainer();
    const styles = {
      success: "bg-emerald-600 text-white border-emerald-300",
      error: "bg-rose-600 text-white border-rose-300",
      info: "bg-slate-800 text-white border-amber-300",
      star: "bg-amber-500 text-white border-amber-200",
      lock: "bg-slate-700 text-amber-100 border-amber-400"
    };
    const toast = document.createElement("div");
    toast.className = "px-4 py-2.5 rounded-2xl border-2 shadow-xl font-extrabold text-xs sm:text-sm text-center animate-pop " + (styles[variant] || styles.info);
    toast.textContent = message;

    container.innerHTML = "";
    container.appendChild(toast);

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toast.parentNode) {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.25s ease";
        setTimeout(function () { toast.remove(); }, 260);
      }
    }, 2800);
  }

  let activeConfirmCallback = null;

  function ensureConfirmModal() {
    let modal = document.getElementById("lms-confirm-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "lms-confirm-modal";
      modal.className = "hidden fixed inset-0 z-[110] bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4 no-print";
      modal.innerHTML = [
        '<div class="bg-white rounded-3xl p-6 max-w-sm w-full border-4 border-amber-200 shadow-2xl text-center animate-pop">',
        '  <div id="lms-confirm-icon" class="text-5xl mb-3">👋</div>',
        '  <h3 id="lms-confirm-title" class="text-xl font-black text-slate-800">Konfirmasi</h3>',
        '  <p id="lms-confirm-msg" class="text-sm text-slate-500 font-semibold mt-1.5 leading-relaxed"></p>',
        '  <div class="grid grid-cols-2 gap-3 mt-6">',
        '    <button type="button" id="lms-confirm-cancel" class="py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm border-b-4 border-slate-300 btn-3d cursor-pointer">Batal</button>',
        '    <button type="button" id="lms-confirm-ok" class="py-3 px-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black text-sm border-b-4 border-rose-700 btn-3d cursor-pointer">Ya, Lanjut</button>',
        '  </div>',
        '</div>'
      ].join("\n");
      document.body.appendChild(modal);

      document.getElementById("lms-confirm-cancel").addEventListener("click", closeConfirmModal);
      document.getElementById("lms-confirm-ok").addEventListener("click", function () {
        const fn = activeConfirmCallback;
        closeConfirmModal();
        if (typeof fn === "function") fn();
      });
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeConfirmModal();
      });
    }
    return modal;
  }

  function showConfirmModal(opts) {
    playSound("click");
    const modal = ensureConfirmModal();
    document.getElementById("lms-confirm-icon").textContent = opts.icon || "❓";
    document.getElementById("lms-confirm-title").textContent = opts.title || "Konfirmasi";
    document.getElementById("lms-confirm-msg").textContent = opts.message || "";
    const okBtn = document.getElementById("lms-confirm-ok");
    okBtn.textContent = opts.confirmLabel || "Ya, Lanjut";
    okBtn.className = "py-3 px-4 rounded-2xl text-white font-black text-sm border-b-4 btn-3d cursor-pointer " + (opts.confirmClass || "bg-rose-500 hover:bg-rose-600 border-rose-700");
    activeConfirmCallback = opts.onConfirm || null;
    modal.classList.remove("hidden");
  }

  function closeConfirmModal() {
    const modal = document.getElementById("lms-confirm-modal");
    if (modal) modal.classList.add("hidden");
    activeConfirmCallback = null;
  }

  function launchConfetti(count) {
    const colors = ["#10B981", "#F59E0B", "#0EA5E9", "#F43F5E", "#8B5CF6", "#14B8A6", "#FACC15"];
    const total = count || 36;
    for (let i = 0; i < total; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece no-print";
      const size = 7 + Math.random() * 8;
      piece.style.width = size + "px";
      piece.style.height = (size * (0.6 + Math.random() * 0.8)) + "px";
      piece.style.left = (Math.random() * 100) + "vw";
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDuration = (2.1 + Math.random() * 1.9) + "s";
      piece.style.animationDelay = (Math.random() * 0.35) + "s";
      document.body.appendChild(piece);
      setTimeout(function () { piece.remove(); }, 4500);
    }
  }

  /* ================= AUTENTIKASI & PROFIL SISWA ================= */

  function isLoggedIn() {
    const store = loadStore();
    return Boolean(store.isLoggedIn && store.activeProfileKey && store.profiles[store.activeProfileKey]);
  }

  function getActiveProfile() {
    const store = loadStore();
    if (!store.activeProfileKey) return null;
    return store.profiles[store.activeProfileKey] || null;
  }

  function getProfileList() {
    const store = loadStore();
    return Object.keys(store.profiles)
      .map(function (key) {
        const p = store.profiles[key];
        const sum = getStatsSummary(p);
        return {
          key: key,
          studentName: p.studentName,
          stars: p.stars,
          passedCount: sum.passedCount,
          unlockedLevel: p.unlockedLevel,
          lastActiveAt: p.lastActiveAt
        };
      })
      .sort(function (a, b) {
        return String(b.lastActiveAt || "").localeCompare(String(a.lastActiveAt || ""));
      });
  }

  function login(fullName, password) {
    const cleanName = String(fullName || "").trim().replace(/\s+/g, " ");
    const cleanPass = String(password || "").trim().toLowerCase();

    if (cleanName.length < 2) {
      return { ok: false, error: "Silakan ketik Nama Lengkap siswa terlebih dahulu ya!" };
    }
    if (cleanPass !== CONFIG.CLASS_PASSWORD.toLowerCase()) {
      return { ok: false, error: "Kata sandi kelas salah! Periksa kembali kata sandi dari Ustad Ilmi ya." };
    }

    const store = loadStore();
    const key = normalizeKey(cleanName);
    const isNew = !store.profiles[key];
    if (isNew) {
      store.profiles[key] = createEmptyProfile(cleanName);
    } else {
      store.profiles[key].studentName = cleanName;
      store.profiles[key].lastActiveAt = new Date().toISOString();
    }

    store.activeProfileKey = key;
    store.isLoggedIn = true;
    saveStore();

    return { ok: true, isNew: isNew, profile: store.profiles[key] };
  }

  function logout() {
    const store = loadStore();
    store.isLoggedIn = false;
    saveStore();
  }

  function resetActiveProfile() {
    const store = loadStore();
    if (!store.activeProfileKey || !store.profiles[store.activeProfileKey]) return null;
    const oldName = store.profiles[store.activeProfileKey].studentName;
    store.profiles[store.activeProfileKey] = createEmptyProfile(oldName);
    saveStore();
    return store.profiles[store.activeProfileKey];
  }

  function deleteProfileByKey(key) {
    const store = loadStore();
    if (!store.profiles[key]) return;
    delete store.profiles[key];
    if (store.activeProfileKey === key) {
      store.activeProfileKey = null;
      store.isLoggedIn = false;
    }
    saveStore();
  }

  /* ================= PROGRES, KELULUSAN & PENGUNCIAN LEVEL ================= */

  function getStatsSummary(profile) {
    const p = profile || getActiveProfile();
    if (!p) {
      return {
        passedCount: 0,
        certsCount: 0,
        avgQuiz: 0,
        overallPercent: 0,
        allPassed: false,
        totalStars: 0,
        nextLevelId: 1
      };
    }

    let passedCount = 0;
    let quizSum = 0;
    let quizTakenCount = 0;
    let stepsDone = 0;
    const totalSteps = CONFIG.TOTAL_LEVELS * 3; // materi + game + kuis lulus

    for (let i = 1; i <= CONFIG.TOTAL_LEVELS; i++) {
      const lv = p.levels[i] || createEmptyLevelRecord();
      if (lv.lessonsDone) stepsDone++;
      if (lv.gameDone) stepsDone++;
      if (lv.quizBest >= CONFIG.PASS_THRESHOLD) stepsDone++;
      if (lv.passed) passedCount++;
      if (lv.quizAttempts > 0 || lv.quizBest > 0) {
        quizSum += lv.quizBest;
        quizTakenCount++;
      }
    }

    const allPassed = passedCount === CONFIG.TOTAL_LEVELS;
    const certsCount = passedCount + (allPassed ? 1 : 0);
    const avgQuiz = quizTakenCount > 0 ? Math.round(quizSum / quizTakenCount) : 0;
    const overallPercent = Math.round((stepsDone / totalSteps) * 100);
    const nextLevelId = allPassed ? CONFIG.TOTAL_LEVELS : Math.min(CONFIG.TOTAL_LEVELS, p.unlockedLevel);

    return {
      passedCount: passedCount,
      certsCount: certsCount,
      avgQuiz: avgQuiz,
      overallPercent: overallPercent,
      allPassed: allPassed,
      totalStars: p.stars,
      nextLevelId: nextLevelId
    };
  }

  function isLevelUnlocked(levelId, profile) {
    const p = profile || getActiveProfile();
    const id = parseInt(levelId, 10);
    if (!p) return id === 1;
    if (id <= 1) return true;
    const prev = p.levels[id - 1];
    return Boolean((prev && prev.passed) || p.unlockedLevel >= id);
  }

  function addStars(amount, levelId, reason) {
    const p = getActiveProfile();
    if (!p) return 0;
    const amt = Math.max(0, Math.floor(Number(amount) || 0));
    p.stars += amt;
    p.lastActiveAt = new Date().toISOString();
    if (levelId && p.levels[levelId]) {
      p.levels[levelId].starsEarned = (p.levels[levelId].starsEarned || 0) + amt;
    }
    saveStore();
    if (reason && amt > 0) {
      showToast("⭐ +" + amt + " Bintang! " + reason, "star");
    }
    return p.stars;
  }

  function evaluateLevelGraduation(levelId) {
    const p = getActiveProfile();
    const id = parseInt(levelId, 10);
    if (!p || !p.levels[id]) return { justPassed: false, allJustPassed: false, missing: [] };

    const lv = p.levels[id];
    const missing = [];
    if (!lv.lessonsDone) missing.push("Baca Materi & Audio");
    if (!lv.gameDone) missing.push("Mini Game Level");
    if (lv.quizBest < CONFIG.PASS_THRESHOLD) missing.push("Kuis ≥ " + CONFIG.PASS_THRESHOLD + "%");

    if (missing.length > 0) {
      return { justPassed: false, allJustPassed: false, missing: missing, passed: Boolean(lv.passed) };
    }

    let justPassed = false;
    let allJustPassed = false;

    if (!lv.passed) {
      lv.passed = true;
      lv.passedAt = new Date().toISOString();
      lv.certCode = generateCertCode("L" + id);
      p.stars += CONFIG.STARS_LEVEL_PASS_BONUS;
      lv.starsEarned = (lv.starsEarned || 0) + CONFIG.STARS_LEVEL_PASS_BONUS;
      justPassed = true;
    }

    if (id < CONFIG.TOTAL_LEVELS && p.unlockedLevel < id + 1) {
      p.unlockedLevel = id + 1;
    }

    const summary = getStatsSummary(p);
    if (summary.allPassed && !p.finalCertCode) {
      p.finalCertCode = generateCertCode("AKHIR");
      p.finalPassedAt = new Date().toISOString();
      if (!p.finalBonusClaimed) {
        p.stars += CONFIG.STARS_FINAL_BONUS;
        p.finalBonusClaimed = true;
      }
      allJustPassed = true;
    }

    p.lastActiveAt = new Date().toISOString();
    saveStore();

    return {
      justPassed: justPassed,
      allJustPassed: allJustPassed,
      missing: [],
      passed: true,
      certCode: lv.certCode,
      finalCertCode: p.finalCertCode,
      unlockedLevel: p.unlockedLevel
    };
  }

  function markLessonDone(levelId) {
    const p = getActiveProfile();
    const id = parseInt(levelId, 10);
    if (!p || !p.levels[id]) return null;
    const lv = p.levels[id];
    const firstTime = !lv.lessonsDone;
    lv.lessonsDone = true;
    if (firstTime) {
      addStars(CONFIG.STARS_LESSON_DONE, id, "Materi Level " + id + " selesai dipelajari!");
    } else {
      saveStore();
    }
    const grad = evaluateLevelGraduation(id);
    if (grad.justPassed) {
      playSound("cert");
      launchConfetti(48);
    }
    return { firstTime: firstTime, graduation: grad };
  }

  function recordGameResult(levelId, score, isCompleted) {
    const p = getActiveProfile();
    const id = parseInt(levelId, 10);
    if (!p || !p.levels[id]) return null;
    const lv = p.levels[id];
    const cleanScore = Math.max(0, Math.floor(Number(score) || 0));
    if (cleanScore > lv.gameBest) {
      lv.gameBest = cleanScore;
    }
    let firstDone = false;
    if (isCompleted && !lv.gameDone) {
      lv.gameDone = true;
      firstDone = true;
      addStars(CONFIG.STARS_GAME_DONE, id, "Mini Game Level " + id + " tuntas!");
    } else {
      saveStore();
    }
    const grad = evaluateLevelGraduation(id);
    if (grad.justPassed) {
      playSound("cert");
      launchConfetti(48);
    }
    return { firstDone: firstDone, gameBest: lv.gameBest, graduation: grad };
  }

  function recordQuizResult(levelId, correctCount, totalQuestions) {
    const p = getActiveProfile();
    const id = parseInt(levelId, 10);
    if (!p || !p.levels[id]) return null;
    const lv = p.levels[id];
    const total = Math.max(1, Number(totalQuestions) || 1);
    const percent = Math.min(100, Math.max(0, Math.round((Number(correctCount) / total) * 100)));

    lv.quizAttempts = (lv.quizAttempts || 0) + 1;
    if (percent > lv.quizBest) {
      lv.quizBest = percent;
    }
    if (percent === 100 && !lv.perfectBonusClaimed) {
      lv.perfectBonusClaimed = true;
      addStars(CONFIG.STARS_QUIZ_PERFECT_BONUS, id, "Bonus nilai 100% sempurna!");
    } else {
      saveStore();
    }

    const grad = evaluateLevelGraduation(id);
    if (grad.justPassed) {
      playSound("cert");
      launchConfetti(54);
    }
    return {
      percent: percent,
      passedQuiz: percent >= CONFIG.PASS_THRESHOLD,
      quizBest: lv.quizBest,
      graduation: grad
    };
  }

  /* ================= GUARD AKSES LEVEL (Untuk level-1..6.html) ================= */

  function guardLevelAccess(levelId) {
    const id = parseInt(levelId, 10);
    const meta = getLevelMeta(id);

    if (!isLoggedIn()) {
      document.body.innerHTML = [
        '<div class="min-h-screen flex items-center justify-center p-4">',
        '  <div class="max-w-md w-full bg-white rounded-3xl p-8 border-4 border-emerald-200 shadow-2xl text-center animate-pop">',
        '    <div class="text-6xl mb-3 animate-float">🔐</div>',
        '    <h1 class="text-2xl font-black text-slate-800">Masuk Kelas Dulu Yuk!</h1>',
        '    <p class="text-sm text-slate-500 font-semibold mt-2 leading-relaxed">Untuk membuka <strong>Level ' + id + ': ' + escapeHtml(meta.title) + '</strong>, silakan masuk menggunakan namamu dan kata sandi kelas dari Ustad Ilmi di halaman Beranda.</p>',
        '    <a href="index.html" class="mt-6 inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base border-b-4 border-emerald-700 btn-3d shadow-md">🏠 Ke Halaman Masuk</a>',
        '  </div>',
        '</div>'
      ].join("\n");
      return false;
    }

    const profile = getActiveProfile();
    if (!isLevelUnlocked(id, profile)) {
      const prevMeta = getLevelMeta(id - 1);
      const activeMeta = getLevelMeta(profile.unlockedLevel);
      playSound("lock");
      document.body.innerHTML = [
        '<div class="min-h-screen flex items-center justify-center p-4">',
        '  <div class="max-w-md w-full bg-white rounded-3xl p-8 border-4 border-amber-300 shadow-2xl text-center animate-pop">',
        '    <div class="text-6xl mb-3">🔒</div>',
        '    <span class="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black mb-2">Level ' + id + ' Masih Terkunci</span>',
        '    <h1 class="text-2xl font-black text-slate-800">Selesaikan Level ' + (id - 1) + ' Dulu Ya, ' + escapeHtml(profile.studentName.split(" ")[0]) + '!</h1>',
        '    <p class="text-sm text-slate-500 font-semibold mt-2 leading-relaxed">Untuk membuka <strong>Level ' + id + ' (' + escapeHtml(meta.title) + ')</strong>, tuntaskan dulu <strong>Level ' + (id - 1) + ' (' + escapeHtml(prevMeta.title) + ')</strong> dengan Materi, Mini Game, dan Kuis minimal <strong>' + CONFIG.PASS_THRESHOLD + '%</strong>.</p>',
        '    <div class="mt-6 space-y-2.5">',
        '      <a href="' + activeMeta.file + '" class="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm sm:text-base border-b-4 border-emerald-700 btn-3d shadow-md">🚀 Lanjutkan Level ' + activeMeta.id + '</a>',
        '      <a href="index.html" class="inline-flex items-center justify-center gap-2 w-full py-3 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm border-b-4 border-slate-300 btn-3d">🗺️ Kembali ke Peta Level</a>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join("\n");
      return false;
    }

    return true;
  }

  /* ================= MESIN 7 SERTIFIKAT (6 LEVEL + 1 AKHIR) ================= */

  function ensureCertContainers() {
    let modal = document.getElementById("lms-cert-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "lms-cert-modal";
      modal.className = "hidden fixed inset-0 z-[105] bg-slate-900/65 backdrop-blur-sm overflow-y-auto p-3 sm:p-6 no-print";
      modal.innerHTML = [
        '<div class="max-w-4xl mx-auto my-2 sm:my-6 animate-pop">',
        '  <div class="flex flex-wrap items-center justify-between gap-2 mb-3 bg-white/95 p-3 sm:p-4 rounded-2xl shadow-lg border-2 border-emerald-200">',
        '    <div class="flex items-center gap-2">',
        '      <span class="text-2xl">🏆</span>',
        '      <div>',
        '        <p id="lms-cert-modal-title" class="font-black text-slate-800 text-sm sm:text-base leading-tight">Sertifikat Kelulusan</p>',
        '        <p class="text-[11px] sm:text-xs font-bold text-slate-500">Tips: Pilih orientasi <strong>Landscape</strong> saat cetak atau simpan PDF.</p>',
        '      </div>',
        '    </div>',
        '    <div class="flex items-center gap-2 w-full sm:w-auto">',
        '      <button type="button" id="lms-cert-print-btn" class="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs sm:text-sm border-b-4 border-emerald-700 btn-3d cursor-pointer">🖨️ Cetak / Simpan PDF</button>',
        '      <button type="button" id="lms-cert-close-btn" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-xs sm:text-sm border-b-4 border-slate-300 btn-3d cursor-pointer">✖️ Tutup</button>',
        '    </div>',
        '  </div>',
        '  <div id="lms-cert-modal-body"></div>',
        '</div>'
      ].join("\n");
      document.body.appendChild(modal);

      document.getElementById("lms-cert-close-btn").addEventListener("click", closeCertificate);
      document.getElementById("lms-cert-print-btn").addEventListener("click", printCertificate);
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeCertificate();
      });
    }

    let stage = document.getElementById("cert-print-stage");
    if (!stage) {
      stage = document.createElement("div");
      stage.id = "cert-print-stage";
      document.body.appendChild(stage);
    }

    return { modal: modal, stage: stage };
  }

  function buildCertificateHTML(kind, levelId) {
    const profile = getActiveProfile();
    if (!profile) return "";
    const safeName = escapeHtml(profile.studentName);

    if (kind === "final") {
      const summary = getStatsSummary(profile);
      const pred = getPredicate(summary.avgQuiz);
      const certCode = profile.finalCertCode || "UI-AKHIR-BELUM-LULUS";
      const issueDate = formatIndoDate(profile.finalPassedAt);

      const rowsHtml = LEVELS_META.map(function (m) {
        const lv = profile.levels[m.id] || createEmptyLevelRecord();
        const lp = getPredicate(lv.quizBest);
        return [
          '<tr class="border-b border-amber-200/70">',
          '  <td class="py-1.5 px-2 text-left font-extrabold text-slate-700">' + m.icon + ' Level ' + m.id + ': ' + escapeHtml(m.title) + '</td>',
          '  <td class="py-1.5 px-2 text-center font-black text-emerald-700">' + lv.quizBest + '%</td>',
          '  <td class="py-1.5 px-2 text-center font-bold text-amber-700">⭐ ' + (lv.starsEarned || 0) + '</td>',
          '  <td class="py-1.5 px-2 text-center font-extrabold text-slate-600">' + escapeHtml(lp.short) + '</td>',
          '</tr>'
        ].join("");
      }).join("");

      return [
        '<div class="cert-sheet cert-sheet-final cert-final-bg rounded-3xl p-5 sm:p-8 border-[10px] border-double border-amber-500 shadow-2xl text-center relative overflow-hidden">',
        '  <div class="absolute top-3 left-4 text-2xl opacity-50 select-none">🌙</div>',
        '  <div class="absolute top-3 right-4 text-2xl opacity-50 select-none">✨</div>',
        '  <div class="absolute bottom-3 left-4 text-2xl opacity-40 select-none">🌿</div>',
        '  <div class="absolute bottom-3 right-4 text-2xl opacity-40 select-none">🌿</div>',
        '  <div class="flex items-center justify-center gap-3 mb-1">',
        '    <img src="' + CONFIG.LOGO_URL + '" alt="Logo" class="cert-logo-img w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-xl" onerror="this.onerror=null;this.src=\'' + CONFIG.LOGO_FALLBACK + '\';" />',
        '    <div class="text-left">',
        '      <p class="cert-arabic-title font-arabic-tight text-2xl sm:text-3xl font-bold text-amber-700" dir="rtl">شَهَادَةُ التَّخَرُّجِ وَالتَّقْدِيْرِ</p>',
        '      <p class="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-emerald-700">Arabic Fun Club 76</p>',
        '    </div>',
        '  </div>',
        '  <h2 class="cert-main-title text-2xl sm:text-4xl font-black text-slate-800 tracking-wide uppercase mt-2">Sertifikat Kelulusan Akhir</h2>',
        '  <p class="text-xs sm:text-sm font-bold text-slate-500 mt-1">Dengan bangga diberikan kepada Santri Cilik Hebat:</p>',
        '  <div class="cert-student-wrap mt-2 inline-block px-6 sm:px-10 py-1.5 border-b-4 border-amber-400">',
        '    <h3 class="cert-student-name text-2xl sm:text-4xl font-black text-emerald-700">' + safeName + '</h3>',
        '  </div>',
        '  <p class="cert-desc mt-3 text-xs sm:text-sm text-slate-600 font-semibold max-w-2xl mx-auto leading-relaxed">',
        '    Telah menyelesaikan dan dinyatakan <strong>LULUS SELURUH 6 LEVEL</strong> Pembelajaran Bahasa Arab Interaktif (Kelas 1 s.d. Kelas 6 SD) dengan ambang kelulusan minimal ' + CONFIG.PASS_THRESHOLD + '%, meliputi Hijaiyah & Sapaan, Isim Isyarah, Waktu & Alif Lam, Dhomir, Fi\'il Madhi & Mudhori\', serta Dialog & Bacaan Tematik.',
        '  </p>',
        '  <div class="cert-table-wrap mt-4 max-w-2xl mx-auto bg-white/85 rounded-2xl border-2 border-amber-200 overflow-x-auto">',
        '    <table class="w-full text-[11px] sm:text-xs">',
        '      <thead class="bg-amber-100/80 text-amber-900 font-black">',
        '        <tr><th class="py-1.5 px-2 text-left">Level Pembelajaran</th><th class="py-1.5 px-2 text-center">Kuis</th><th class="py-1.5 px-2 text-center">Bintang</th><th class="py-1.5 px-2 text-center">Predikat</th></tr>',
        '      </thead>',
        '      <tbody>' + rowsHtml + '</tbody>',
        '    </table>',
        '  </div>',
        '  <div class="cert-summary-grid grid grid-cols-3 gap-2 max-w-xl mx-auto mt-4 bg-emerald-50 border border-emerald-200 rounded-2xl p-2.5">',
        '    <div><span class="text-[10px] font-bold text-slate-500 block uppercase">Rata-Rata Nilai</span><span class="cert-summary-val text-base sm:text-lg font-black text-emerald-700">' + summary.avgQuiz + '%</span></div>',
        '    <div><span class="text-[10px] font-bold text-slate-500 block uppercase">Total Bintang</span><span class="cert-summary-val text-base sm:text-lg font-black text-amber-600">⭐ ' + summary.totalStars + '</span></div>',
        '    <div><span class="text-[10px] font-bold text-slate-500 block uppercase">Predikat Akhir</span><span class="cert-summary-val text-xs sm:text-sm font-black text-purple-700">' + escapeHtml(pred.short) + ' ' + pred.emoji + '</span></div>',
        '  </div>',
        '  <div class="cert-footer-row mt-5 flex flex-col sm:flex-row items-center justify-between max-w-2xl mx-auto pt-3 border-t border-amber-200/80 gap-4 text-xs">',
        '    <div class="cert-footer-meta text-center sm:text-left">',
        '      <p class="font-bold text-slate-400">Nomor Sertifikat: <span class="text-slate-700 font-black">' + escapeHtml(certCode) + '</span></p>',
        '      <p class="font-bold text-slate-400 mt-0.5">Diterbitkan di Gresik, <span class="text-slate-700 font-extrabold">' + escapeHtml(issueDate) + '</span></p>',
        '    </div>',
        '    <div class="cert-footer-sign text-center">',
        '      <p class="font-bold text-slate-500">Pembimbing &amp; Pengembang LMS,</p>',
        '      <p class="cert-footer-arabic font-arabic-tight text-xl font-bold text-emerald-700" dir="rtl">' + CONFIG.DEVELOPER_ARABIC + '</p>',
        '      <div class="w-40 border-b-2 border-slate-400 my-0.5 mx-auto"></div>',
        '      <p class="text-sm font-black text-slate-800">' + CONFIG.DEVELOPER_NAME + '</p>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join("\n");
    }

    // Sertifikat Per Level (Level 1..6)
    const meta = getLevelMeta(levelId);
    const theme = getTheme(meta.color);
    const lv = profile.levels[meta.id] || createEmptyLevelRecord();
    const pred = getPredicate(lv.quizBest);
    const certCode = lv.certCode || ("UI-L" + meta.id + "-DRAFT");
    const issueDate = formatIndoDate(lv.passedAt);

    return [
      '<div class="cert-sheet cert-pattern-bg rounded-3xl p-6 sm:p-10 border-[10px] border-double ' + theme.certBorder + ' shadow-2xl text-center relative overflow-hidden">',
      '  <div class="absolute top-3 left-4 text-2xl opacity-45 select-none">🌿</div>',
      '  <div class="absolute top-3 right-4 text-2xl opacity-45 select-none">🌿</div>',
      '  <div class="absolute bottom-3 left-4 text-2xl opacity-45 select-none">✨</div>',
      '  <div class="absolute bottom-3 right-4 text-2xl opacity-45 select-none">✨</div>',
      '  <img src="' + CONFIG.LOGO_URL + '" alt="Logo Ustad Ilmi" class="cert-logo-img w-16 h-16 sm:w-20 sm:h-20 mx-auto object-contain mb-2 rounded-xl" onerror="this.onerror=null;this.src=\'' + CONFIG.LOGO_FALLBACK + '\';" />',
      '  <p class="cert-arabic-title font-arabic-tight text-2xl sm:text-3xl font-bold ' + theme.certAccent + '" dir="rtl">شَهَادَةُ التَّقْدِيْرِ</p>',
      '  <h2 class="cert-main-title text-2xl sm:text-4xl font-black text-slate-800 uppercase tracking-wide mt-1">Sertifikat Kelulusan Level ' + meta.id + '</h2>',
      '  <p class="text-xs sm:text-sm font-extrabold text-amber-600 uppercase tracking-widest mt-1">' + escapeHtml(meta.grade) + ' • ' + escapeHtml(meta.title) + '</p>',
      '  <div class="my-5">',
      '    <p class="text-xs sm:text-sm text-slate-500 font-bold">Diberikan dengan bangga kepada:</p>',
      '    <div class="cert-student-wrap mt-2 inline-block px-6 sm:px-10 py-1.5 border-b-4 ' + theme.certBorder + '">',
      '      <h3 class="cert-student-name text-2xl sm:text-4xl font-black ' + theme.certAccent + '">' + safeName + '</h3>',
      '    </div>',
      '    <p class="cert-desc mt-4 text-xs sm:text-base text-slate-600 font-semibold max-w-2xl mx-auto leading-relaxed">',
      '      Telah menuntaskan materi, mini game <em>' + escapeHtml(meta.gameName) + '</em>, dan kuis kelulusan (ambang ' + CONFIG.PASS_THRESHOLD + '%) pada <strong>Level ' + meta.id + ' (' + escapeHtml(meta.arabicTitle) + ')</strong> sehingga mampu ' + escapeHtml(meta.certCompetency) + '.',
      '    </p>',
      '  </div>',
      '  <div class="cert-summary-grid grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto my-5 p-4 rounded-2xl border-2 ' + theme.certSoft + '">',
      '    <div><span class="text-[11px] font-bold text-slate-500 block">Nilai Kuis</span><span class="cert-summary-val text-lg sm:text-xl font-black ' + theme.certAccent + '">' + lv.quizBest + '%</span></div>',
      '    <div><span class="text-[11px] font-bold text-slate-500 block">Skor Game</span><span class="cert-summary-val text-lg sm:text-xl font-black text-amber-600">🎮 ' + lv.gameBest + '</span></div>',
      '    <div><span class="text-[11px] font-bold text-slate-500 block">Predikat</span><span class="cert-summary-val text-xs sm:text-base font-black text-purple-700">' + escapeHtml(pred.short) + ' ' + pred.emoji + '</span></div>',
      '  </div>',
      '  <div class="cert-footer-row mt-6 flex flex-col sm:flex-row items-center justify-between max-w-xl mx-auto pt-4 border-t border-slate-200 gap-5 text-xs sm:text-sm">',
      '    <div class="cert-footer-meta text-center sm:text-left">',
      '      <p class="font-bold text-slate-400">Kode Sertifikat: <span class="text-slate-700 font-black">' + escapeHtml(certCode) + '</span></p>',
      '      <p class="font-bold text-slate-400 mt-0.5">Gresik, <span class="text-slate-700 font-extrabold">' + escapeHtml(issueDate) + '</span></p>',
      '    </div>',
      '    <div class="cert-footer-sign text-center">',
      '      <p class="text-xs text-slate-500 font-bold">Pembimbing &amp; Pengembang LMS,</p>',
      '      <p class="cert-footer-arabic font-arabic-tight text-xl font-bold text-emerald-700" dir="rtl">' + CONFIG.DEVELOPER_ARABIC + '</p>',
      '      <div class="w-40 border-b-2 border-slate-400 my-1 mx-auto"></div>',
      '      <p class="text-sm sm:text-base font-black text-slate-800">' + CONFIG.DEVELOPER_NAME + '</p>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("\n");
  }

  function openCertificate(kind, levelId) {
    const profile = getActiveProfile();
    if (!profile) return;

    if (kind === "final") {
      if (!getStatsSummary(profile).allPassed) {
        playSound("lock");
        showToast("🔒 Selesaikan Level 1 sampai 6 dulu untuk membuka Sertifikat Akhir!", "lock");
        return;
      }
    } else {
      const lv = profile.levels[parseInt(levelId, 10)];
      if (!lv || !lv.passed) {
        playSound("lock");
        showToast("🔒 Tuntaskan Materi, Mini Game, dan Kuis ≥ " + CONFIG.PASS_THRESHOLD + "% dulu ya!", "lock");
        return;
      }
    }

    const els = ensureCertContainers();
    const html = buildCertificateHTML(kind, levelId);
    document.getElementById("lms-cert-modal-title").textContent =
      kind === "final" ? "👑 Sertifikat Kelulusan Akhir (6 Level)" : ("🏆 Sertifikat Kelulusan Level " + levelId);
    document.getElementById("lms-cert-modal-body").innerHTML = html;
    els.stage.innerHTML = html;

    els.modal.classList.remove("hidden");
    document.body.classList.add("cert-modal-open");
    playSound("cert");
  }

  function closeCertificate() {
    const modal = document.getElementById("lms-cert-modal");
    const stage = document.getElementById("cert-print-stage");
    if (modal) modal.classList.add("hidden");
    if (stage) stage.innerHTML = "";
    document.body.classList.remove("cert-modal-open", "printing-cert");
  }

  function printCertificate() {
    const stage = document.getElementById("cert-print-stage");
    if (!stage || !stage.innerHTML.trim()) return;
    document.body.classList.add("printing-cert");

    const cleanup = function () {
      document.body.classList.remove("printing-cert");
    };
    global.addEventListener("afterprint", cleanup, { once: true });

    setTimeout(function () {
      global.print();
    }, 80);
  }

  /* ================= KOMPONEN HEADER & CHECKLIST LEVEL ================= */

  function renderLevelChecklistHTML(levelId) {
    const p = getActiveProfile();
    if (!p) return "";
    const id = parseInt(levelId, 10);
    const lv = p.levels[id] || createEmptyLevelRecord();
    const meta = getLevelMeta(id);
    const nextMeta = id < CONFIG.TOTAL_LEVELS ? getLevelMeta(id + 1) : null;

    const pill = function (done, icon, label) {
      return done
        ? '<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-black">✅ ' + label + '</span>'
        : '<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 border border-slate-200 text-xs font-bold">' + icon + ' ' + label + '</span>';
    };

    const actionHtml = lv.passed
      ? '<div class="flex flex-wrap items-center gap-2">' +
          '<button type="button" onclick="LMS.openCertificate(\'level\', ' + id + ')" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs border-b-4 border-amber-700 btn-3d cursor-pointer">🏆 Sertifikat Level ' + id + '</button>' +
          (nextMeta
            ? '<a href="' + nextMeta.file + '" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs border-b-4 border-emerald-700 btn-3d">Lanjut Level ' + nextMeta.id + ' ➡️</a>'
            : '<button type="button" onclick="LMS.openCertificate(\'final\')" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs border-b-4 border-purple-800 btn-3d cursor-pointer">👑 Sertifikat Akhir</button>') +
        '</div>'
      : '<span class="text-xs font-extrabold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">🎯 Target lulus: ' + CONFIG.PASS_THRESHOLD + '% + Materi + Game</span>';

    return [
      '<div class="bg-white rounded-3xl p-4 border-2 border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">',
      '  <div class="flex flex-wrap items-center gap-2">',
      '    <span class="text-xs font-black uppercase tracking-wide text-slate-400 mr-1">Syarat Lulus ' + escapeHtml(meta.grade) + ':</span>',
           pill(lv.lessonsDone, "📖", "Materi & Audio"),
           pill(lv.gameDone, "🎮", "Mini Game"),
           pill(lv.quizBest >= CONFIG.PASS_THRESHOLD, "🎯", "Kuis ≥ " + CONFIG.PASS_THRESHOLD + "% (" + lv.quizBest + "%)"),
      '  </div>',
      '  ' + actionHtml,
      '</div>'
    ].join("\n");
  }

  /* ================= EKSPOR API PUBLIK ================= */

  global.LMS = {
    CONFIG: CONFIG,
    LEVELS_META: LEVELS_META,
    COLOR_THEMES: COLOR_THEMES,
    // Store & Auth
    loadStore: loadStore,
    saveStore: saveStore,
    isLoggedIn: isLoggedIn,
    getActiveProfile: getActiveProfile,
    getProfileList: getProfileList,
    login: login,
    logout: logout,
    resetActiveProfile: resetActiveProfile,
    deleteProfileByKey: deleteProfileByKey,
    // Progress & Unlock
    getLevelMeta: getLevelMeta,
    getTheme: getTheme,
    getStatsSummary: getStatsSummary,
    getPredicate: getPredicate,
    getRank: getRank,
    isLevelUnlocked: isLevelUnlocked,
    guardLevelAccess: guardLevelAccess,
    addStars: addStars,
    markLessonDone: markLessonDone,
    recordGameResult: recordGameResult,
    recordQuizResult: recordQuizResult,
    evaluateLevelGraduation: evaluateLevelGraduation,
    // Certificates
    openCertificate: openCertificate,
    closeCertificate: closeCertificate,
    printCertificate: printCertificate,
    buildCertificateHTML: buildCertificateHTML,
    // UI & Audio
    escapeHtml: escapeHtml,
    escapeAttr: escapeAttr,
    formatIndoDate: formatIndoDate,
    playSound: playSound,
    speakArabic: speakArabic,
    speakFromButton: speakFromButton,
    showToast: showToast,
    showConfirmModal: showConfirmModal,
    closeConfirmModal: closeConfirmModal,
    launchConfetti: launchConfetti,
    renderLevelChecklistHTML: renderLevelChecklistHTML
  };
})(window);
