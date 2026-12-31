(function () {
  "use strict";

  const data = window.INVITATION_DATA;
  if (!data) return;

  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "thiep_dam_hoi_wishes_v2";
  let countdownTimer = null;
  let toastTimer = null;
  let audioEl = null;
  let isPlaying = false;

  function showToast(msg) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast("Hãy bôi đen và copy thủ công nhé.");
    }
    document.body.removeChild(ta);
  }

  function getGuestFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("guest");
    return guest && guest.trim() ? guest.replace(/[-_+]/g, " ").trim() : "";
  }

  function openInvite() {
    const overlay = $("introOverlay");
    if (!overlay || overlay.classList.contains("opened")) return;
    overlay.classList.add("opened");
    document.body.classList.remove("intro-locked");
    celebrateGoldDust();
    setTimeout(() => {
      overlay.style.display = "none";
    }, 850);

    if (audioEl && !isPlaying) {
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(() => {
          syncMusicUi(true);
        }).catch(() => {
          syncMusicUi(false);
        });
      }
    }
  }
  window.__openInvite = openInvite;

  function syncMusicUi(playing) {
    isPlaying = Boolean(playing);
    const btn = $("musicBtn");
    const label = $("musicLabel");
    if (btn) {
      btn.classList.toggle("playing", isPlaying);
      btn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    }
    if (label) {
      label.textContent = isPlaying ? "Đang phát" : "Bật nhạc";
    }
  }

  function initIntro() {
    const overlay = $("introOverlay");
    if (!overlay) return;
    $("introTitle").textContent = data.eventTitle;
    $("introNames").textContent = data.bride.shortName + "  &  " + data.groom.shortName;
    $("introDate").textContent = data.solarDateText;
    const guest = getGuestFromUrl();
    if (guest) {
      $("introGuest").textContent = "Kính mời: " + guest;
      $("introGuest").classList.add("visible");
    }
    document.body.classList.add("intro-locked");
  }

  function initPetals() {
    const layer = $("petalLayer");
    if (!layer) return;
    layer.innerHTML = "";
    const colors = [
      "rgba(116, 26, 26, 0.45)",
      "rgba(198, 159, 73, 0.55)",
      "rgba(229, 207, 163, 0.7)",
      "rgba(142, 58, 70, 0.4)"
    ];
    const svgNS = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 14; i++) {
      const wrap = document.createElement("span");
      wrap.className = "petal-fall";
      const size = 10 + Math.random() * 8;
      wrap.style.width = size.toFixed(0) + "px";
      wrap.style.height = (size * 1.25).toFixed(0) + "px";
      wrap.style.left = (Math.random() * 96).toFixed(1) + "%";
      wrap.style.animationDuration = (10 + Math.random() * 7).toFixed(1) + "s";
      wrap.style.animationDelay = (-Math.random() * 14).toFixed(1) + "s";

      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 24 30");
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", "M12 1C18 8 23 15 19 23C16.5 27.5 12 29 12 29C12 29 7.5 27.5 5 23C1 15 6 8 12 1Z");
      path.setAttribute("fill", colors[i % colors.length]);
      svg.appendChild(path);
      wrap.appendChild(svg);
      layer.appendChild(wrap);
    }
  }

  function celebrateGoldDust() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "110";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const colors = ["#c69f49", "#e5cfa3", "#521015", "#8e3a46"];
    const particles = Array.from({ length: 34 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.56,
      vx: (Math.random() - 0.5) * 5,
      vy: -(4.2 + Math.random() * 5),
      size: 2.4 + Math.random() * 3.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        ctx.globalAlpha = Math.max(0, 1 - elapsed / 1350);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      if (elapsed < 1350) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  function initScrollReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    nodes.forEach((el) => io.observe(el));
  }

  function renderMain() {
    document.title = data.eventTitle + " — " + data.bride.shortName + " & " + data.groom.shortName;
    $("heroGroom").textContent = data.groom.shortName;
    $("heroBride").textContent = data.bride.shortName;

    const guest = getGuestFromUrl();
    if (guest) {
      $("guestPill").textContent = "Trân trọng kính mời: " + guest;
      $("guestPill").classList.add("visible");
      if ($("rsvpName")) $("rsvpName").value = guest;
    }

    // Ảnh cặp đôi trong phong bì
    const photoWrap = $("envPhotoInner");
    if (data.photos.cover) {
      const img = document.createElement("img");
      img.src = data.photos.cover;
      img.alt = data.bride.shortName + " & " + data.groom.shortName;
      photoWrap.innerHTML = "";
      photoWrap.appendChild(img);
    }

    // Thẻ 1: Thông tin lễ đính hôn
    $("infoCardHeading").textContent = data.eventInfoHeading;
    $("groomFather").textContent = data.groom.father;
    $("groomMother").textContent = data.groom.mother;
    $("groomAddr").textContent = data.groom.address;
    $("brideFather").textContent = data.bride.father;
    $("brideMother").textContent = data.bride.mother;
    $("brideAddr").textContent = data.bride.address;

    $("announceGroom").textContent = data.groom.fullName;
    $("announceGroomRole").textContent = data.groom.role;
    $("announceBride").textContent = data.bride.fullName;
    $("announceBrideRole").textContent = data.bride.role;

    const d = new Date(data.dateISO);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();

    $("infoTime1").textContent = "VÀO LÚC " + data.timeText;
    $("infoDay1").textContent = data.dayOfWeek;
    $("infoDateBig1").textContent = dd;
    $("infoMonth1").textContent = "THÁNG " + mm;
    $("infoYear1").textContent = yyyy;
    $("infoLunar1").textContent = "(" + data.lunarDateText + ")";

    // Thẻ 2: Thông tin buổi lễ + lịch
    $("partyCardHeading").textContent = data.partyHeading;
    $("infoTime2").textContent = data.welcomeTime || data.timeText;
    $("infoDay2").textContent = data.dayOfWeek;
    $("infoDateBig2").textContent = dd;
    $("infoMonth2").textContent = "THÁNG " + mm;
    $("infoYear2").textContent = yyyy;
    $("infoLunar2").textContent = "(" + data.lunarDateText + ")";
    $("welcomeTimeVal").textContent = data.welcomeTime || data.timeText;
    $("ceremonyTimeVal").textContent = data.ceremonyTime || data.timeText;
    $("creamCalTitle").textContent = "Tháng " + mm + " / " + yyyy;

    // Bản đồ & địa chỉ
    $("mapVenueTitle").textContent = data.venue.name;
    $("mapVenueAddr").textContent = data.venue.address;
    $("mapsLink").href = data.venue.mapsUrl;
    $("copyAddrBtn").addEventListener("click", () => {
      copyText(data.venue.address, "Đã sao chép địa chỉ tổ chức!");
    });

    // Dress code
    if (data.dressCode && data.dressCode.enabled) {
      $("dressTitle").textContent = data.dressCode.title;
      $("dressSub").textContent = data.dressCode.subtitle;
      const row = $("swatchRow");
      row.innerHTML = "";
      data.dressCode.colors.forEach((c) => {
        const dot = document.createElement("span");
        dot.className = "swatch-dot";
        dot.style.backgroundColor = c.hex;
        dot.title = c.label;
        row.appendChild(dot);
      });
    } else {
      $("dressWrap").style.display = "none";
    }
  }

  function renderCalendar() {
    const grid = $("creamCalGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const d = new Date(data.dateISO);
    const year = d.getFullYear();
    const month = d.getMonth();
    const targetDay = d.getDate();

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement("span");
      empty.className = "cream-cal-cell";
      grid.appendChild(empty);
    }

    const svgNS = "http://www.w3.org/2000/svg";
    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement("span");
      cell.className = "cream-cal-cell" + (day === targetDay ? " is-target" : "");

      if (day === targetDay) {
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 32 30");
        svg.setAttribute("class", "cream-cal-heart");
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", "M16 28.2C16 28.2 2.4 19.6 2.4 10.2C2.4 5.9 5.7 2.8 9.6 2.8C12.2 2.8 14.5 4.2 16 6.4C17.5 4.2 19.8 2.8 22.4 2.8C26.3 2.8 29.6 5.9 29.6 10.2C29.6 19.6 16 28.2 16 28.2Z");
        path.setAttribute("fill", "#521015");
        svg.appendChild(path);
        cell.appendChild(svg);
      }

      const num = document.createElement("span");
      num.className = "cream-cal-num";
      num.textContent = String(day);
      cell.appendChild(num);
      grid.appendChild(cell);
    }
  }

  function renderTimeline() {
    const wrap = $("centerTimeline");
    if (!wrap) return;
    wrap.innerHTML = "";
    data.schedule.forEach((item) => {
      const row = document.createElement("div");
      row.className = "ct-row";

      const t = document.createElement("div");
      t.className = "ct-time";
      t.textContent = item.time;

      const dot = document.createElement("span");
      dot.className = "ct-dot";

      const title = document.createElement("div");
      title.className = "ct-title";
      title.textContent = item.title;

      row.appendChild(t);
      row.appendChild(dot);
      row.appendChild(title);
      wrap.appendChild(row);
    });
  }

  function renderGallery() {
    const grid = $("galleryGrid");
    if (!grid) return;
    grid.innerHTML = "";
    data.photos.gallery.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item";
      if (photo.src) {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.caption || "Ảnh " + (idx + 1);
        img.loading = "lazy";
        btn.appendChild(img);
        btn.addEventListener("click", () => {
          $("lightboxImg").src = photo.src;
          $("lightboxCaption").textContent = photo.caption || "";
          $("lightboxModal").classList.add("open");
        });
      } else {
        const ph = document.createElement("div");
        ph.className = "photo-placeholder";
        const t = document.createElement("span");
        t.className = "ph-title";
        t.textContent = photo.caption || "Ảnh " + (idx + 1);
        const h = document.createElement("span");
        h.className = "ph-hint";
        h.textContent = photo.hint || "assets/images/";
        ph.appendChild(t);
        ph.appendChild(h);
        btn.appendChild(ph);
        btn.addEventListener("click", () => {
          showToast("Thêm ảnh vào " + (photo.hint || "assets/images/") + " rồi cập nhật data.js nhé.");
        });
      }
      grid.appendChild(btn);
    });
  }

  function startCountdown() {
    if (countdownTimer) clearInterval(countdownTimer);
    const target = new Date(data.dateISO).getTime();

    function tick() {
      const diff = target - Date.now();
      const out = $("countdownLine");
      if (isNaN(target) || !out) return;
      if (diff <= 0) {
        out.textContent = "Buổi lễ đã diễn ra — Cảm ơn quý khách!";
        clearInterval(countdownTimer);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      out.textContent = d + " ngày " + h + " giờ " + m + " phút " + s + " giây";
    }
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  function initAddToCalendar() {
    $("addToCalendarBtn").addEventListener("click", () => {
      const start = new Date(data.dateISO);
      const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
      const pad = (n) => String(n).padStart(2, "0");
      const toICS = (dt) =>
        dt.getUTCFullYear() + pad(dt.getUTCMonth() + 1) + pad(dt.getUTCDate()) + "T" +
        pad(dt.getUTCHours()) + pad(dt.getUTCMinutes()) + "00Z";
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Thiep Dinh Hon//VN",
        "BEGIN:VEVENT",
        "DTSTART:" + toICS(start),
        "DTEND:" + toICS(end),
        "SUMMARY:" + data.eventTitle + " - " + data.bride.shortName + " & " + data.groom.shortName,
        "LOCATION:" + data.venue.address,
        "DESCRIPTION:Google Maps: " + data.venue.mapsUrl,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "le-dinh-hon.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Đã tải lịch nhắc — mở file để lưu vào điện thoại!");
    });
  }

  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return data.initialWishes.slice();
  }

  function renderWishes(list) {
    const box = $("wishesList");
    box.innerHTML = "";
    list.forEach((w) => {
      const item = document.createElement("div");
      item.className = "wish-item";
      const hd = document.createElement("div");
      hd.className = "wish-header";
      const n = document.createElement("span");
      n.className = "wish-name";
      n.textContent = w.name || "Khách mời";
      const b = document.createElement("span");
      b.className = "wish-badge";
      b.textContent = w.attendance || "Lời chúc";
      hd.appendChild(n);
      hd.appendChild(b);
      const m = document.createElement("p");
      m.className = "wish-msg";
      m.textContent = w.message || "";
      item.appendChild(hd);
      item.appendChild(m);
      box.appendChild(item);
    });
  }

  function initRSVP() {
    const note = $("rsvpModeNote");
    let wishes = loadWishes();
    renderWishes(wishes);

    if (data.rsvp.scriptUrl) {
      note.style.display = "none";
      fetch(data.rsvp.scriptUrl)
        .then((r) => r.json())
        .then((j) => {
          if (Array.isArray(j.wishes) && j.wishes.length) {
            wishes = j.wishes;
            renderWishes(wishes);
          }
        })
        .catch(() => {});
    } else {
      note.textContent = "Chế độ xem trước: lời chúc lưu tạm trên trình duyệt. Khi gắn Google Apps Script vào data.js, dữ liệu sẽ về Google Sheets.";
    }

    $("rsvpForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("rsvpName").value.trim();
      const attendance = $("rsvpAttendance").value;
      const guests = Number($("rsvpGuests").value) || 1;
      const message = $("rsvpMessage").value.trim() || "Chúc hai bạn trăm năm hạnh phúc!";
      if (!name) {
        showToast("Vui lòng nhập tên của bạn.");
        return;
      }
      const payload = { name, attendance, guests, message };
      const btn = $("rsvpSubmitBtn");
      btn.disabled = true;
      btn.textContent = "Đang gửi...";

      if (data.rsvp.scriptUrl) {
        try {
          await fetch(data.rsvp.scriptUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
        } catch (_) {}
      }
      wishes.unshift(payload);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(0, 40)));
      } catch (_) {}
      renderWishes(wishes);
      $("rsvpMessage").value = "";
      celebrateGoldDust();
      showToast("Đã gửi xác nhận & lời chúc. Cảm ơn bạn!");
      btn.disabled = false;
      btn.textContent = "Gửi xác nhận & lời chúc";
    });
  }

  function initModals() {
    $("closeLightboxBtn").addEventListener("click", () => $("lightboxModal").classList.remove("open"));
    $("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") $("lightboxModal").classList.remove("open");
    });

    if (!data.showLinkBuilder) {
      $("openLinkBuilderBtn").style.display = "none";
      return;
    }
    $("openLinkBuilderBtn").addEventListener("click", () => {
      $("linkBuilderModal").classList.add("open");
      updateLink();
    });
    $("closeLinkBuilderBtn").addEventListener("click", () => $("linkBuilderModal").classList.remove("open"));
    $("linkBuilderModal").addEventListener("click", (e) => {
      if (e.target.id === "linkBuilderModal") $("linkBuilderModal").classList.remove("open");
    });
    const inp = $("builderGuestInput");
    function updateLink() {
      const raw = (inp.value || "").trim();
      const base = window.location.origin === "null"
        ? "https://thiepmoi.quangtrang.id.vn/"
        : window.location.origin + window.location.pathname;
      $("generatedLinkOut").value = raw ? base + "?guest=" + encodeURIComponent(raw.replace(/\s+/g, "-")) : base;
    }
    inp.addEventListener("input", updateLink);
    $("copyGeneratedLinkBtn").addEventListener("click", () => {
      copyText($("generatedLinkOut").value, "Đã sao chép link mời khách!");
    });
  }

  function initMusic() {
    const btn = $("musicBtn");
    const tagEl = $("bgMusic");
    if (!data.music || !data.music.enabled) {
      if (btn) btn.style.display = "none";
      return;
    }
    if (tagEl) {
      audioEl = tagEl;
      audioEl.loop = true;
      audioEl.preload = "metadata";
      if (data.music.src) {
        const sourceEl = audioEl.querySelector("source");
        if (sourceEl) {
          if (sourceEl.getAttribute("src") !== data.music.src) {
            sourceEl.setAttribute("src", data.music.src);
            audioEl.load();
          }
        } else if (audioEl.getAttribute("src") !== data.music.src) {
          audioEl.setAttribute("src", data.music.src);
        }
      }
    } else if (data.music.src) {
      audioEl = new Audio(data.music.src);
      audioEl.loop = true;
      audioEl.preload = "metadata";
    }

    if (audioEl) {
      audioEl.addEventListener("play", () => syncMusicUi(true));
      audioEl.addEventListener("pause", () => syncMusicUi(false));
      audioEl.addEventListener("ended", () => syncMusicUi(false));
    }

    btn.addEventListener("click", () => {
      if (!audioEl) {
        showToast("Thêm file nhạc vào assets/audio/wedding-music.mp3 và khai báo trong data.js nhé.");
        return;
      }
      if (isPlaying || !audioEl.paused) {
        audioEl.pause();
        syncMusicUi(false);
      } else {
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.then(() => {
            syncMusicUi(true);
          }).catch(() => {
            syncMusicUi(false);
            showToast("Không thể phát nhạc trên trình duyệt này, vui lòng chạm lại.");
          });
        }
      }
    });
  }

  initMusic();
  renderMain();
  renderCalendar();
  renderTimeline();
  renderGallery();
  startCountdown();
  initAddToCalendar();
  initRSVP();
  initModals();
  initIntro();
  initPetals();
  initScrollReveal();
  $("backToTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();
