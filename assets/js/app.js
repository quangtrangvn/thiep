(function () {
  "use strict";

  const data = window.INVITATION_DATA;
  if (!data) return;

  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "thiep_dam_hoi_wishes_v1";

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
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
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
      showToast("Không thể sao chép tự động, bạn hãy bôi đen và copy nhé.");
    }
    document.body.removeChild(ta);
  }

  function renderParentLines(elId, father, mother) {
    const el = $(elId);
    if (!el) return;
    el.innerHTML = "";
    [father, mother].filter(Boolean).forEach((line) => {
      const div = document.createElement("div");
      div.textContent = line;
      el.appendChild(div);
    });
  }

  function createPlaceholderNode(title, hint) {
    const wrap = document.createElement("div");
    wrap.className = "photo-placeholder";

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");

    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", "3");
    rect.setAttribute("y", "5");
    rect.setAttribute("width", "18");
    rect.setAttribute("height", "14");
    rect.setAttribute("rx", "2");

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", "8.5");
    circle.setAttribute("cy", "10");
    circle.setAttribute("r", "1.5");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M21 15l-4.5-4.5L9 18");

    svg.appendChild(rect);
    svg.appendChild(circle);
    svg.appendChild(path);

    const t = document.createElement("span");
    t.className = "ph-title";
    t.textContent = title;

    const h = document.createElement("span");
    h.className = "ph-hint";
    h.textContent = hint || "Bổ sung ảnh sau trong data.js";

    wrap.appendChild(svg);
    wrap.appendChild(t);
    wrap.appendChild(h);
    return wrap;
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
    document.body.classList.add("is-opened");
    celebrateGoldDust();

    setTimeout(() => {
      overlay.style.display = "none";
    }, 850);

    if (audioEl && !isPlaying) {
      audioEl.play().then(() => {
        isPlaying = true;
        $("musicBtn").classList.add("playing");
        $("musicLabel").textContent = "Đang phát";
      }).catch(() => {});
    }
  }
  window.__openInvite = openInvite;

  function initIntroOverlay() {
    const overlay = $("introOverlay");
    const openBtn = $("openInviteBtn");
    if (!overlay || !openBtn) return;

    $("introTitle").textContent = data.eventTitle;
    $("introNames").textContent = data.groom.shortName + "  &  " + data.bride.shortName;
    $("introDate").textContent = data.solarDateText;

    const guestName = getGuestFromUrl();
    if (guestName) {
      $("introGuest").textContent = "Kính mời: " + guestName;
      $("introGuest").classList.add("visible");
    }

    document.body.classList.add("intro-locked");
    openBtn.addEventListener("click", openInvite);
  }

  function initFallingPetals() {
    const layer = $("shimmerLayer");
    if (!layer) return;
    layer.innerHTML = "";

    const colors = [
      "rgba(156, 43, 43, 0.55)",
      "rgba(184, 138, 68, 0.62)",
      "rgba(229, 207, 163, 0.72)",
      "rgba(122, 28, 28, 0.45)"
    ];

    const count = 16;
    const svgNS = "http://www.w3.org/2000/svg";

    for (let i = 0; i < count; i++) {
      const wrap = document.createElement("span");
      wrap.className = "petal-fall";
      const size = 10 + Math.random() * 8;
      wrap.style.width = size.toFixed(0) + "px";
      wrap.style.height = (size * 1.25).toFixed(0) + "px";
      wrap.style.left = (Math.random() * 96).toFixed(1) + "%";
      wrap.style.animationDuration = (9 + Math.random() * 7).toFixed(1) + "s";
      wrap.style.animationDelay = (-Math.random() * 14).toFixed(1) + "s";

      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 24 30");
      svg.style.animationDuration = (4 + Math.random() * 4).toFixed(1) + "s";

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", "M12 1C18 8 23 15 19 23C16.5 27.5 12 29 12 29C12 29 7.5 27.5 5 23C1 15 6 8 12 1Z");
      path.setAttribute("fill", colors[i % colors.length]);

      svg.appendChild(path);
      wrap.appendChild(svg);
      layer.appendChild(wrap);
    }
  }

  function initScrollReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    nodes.forEach((el) => observer.observe(el));
  }

  function celebrateGoldDust() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "95";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const colors = ["#b88a44", "#e5cfa3", "#7a1c1c", "#d9b471"];
    const particles = Array.from({ length: 36 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.58,
      vx: (Math.random() - 0.5) * 5.2,
      vy: -(4.5 + Math.random() * 5.5),
      size: 2.5 + Math.random() * 3.5,
      alpha: 1,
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
        p.alpha = Math.max(0, 1 - elapsed / 1400);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      if (elapsed < 1400) {
        requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    }
    requestAnimationFrame(frame);
  }

  function renderHeroAndInfo() {
    document.title = data.eventTitle + " — " + data.groom.shortName + " & " + data.bride.shortName;

    $("heroSubtitle").textContent = data.eventSubtitle;
    $("heroTitle").textContent = data.eventTitle;
    $("heroGroom").textContent = data.groom.shortName;
    $("heroBride").textContent = data.bride.shortName;
    $("heroQuote").textContent = "“" + data.quote + "”";

    const guestName = getGuestFromUrl();
    if (guestName) {
      $("guestNameText").textContent = guestName;
      $("guestBanner").classList.add("visible");
      const nameInput = $("rsvpName");
      if (nameInput && !nameInput.value) nameInput.value = guestName;
    }

    const coverWrap = $("heroCoverWrap");
    coverWrap.innerHTML = "";
    if (data.photos.cover) {
      const img = document.createElement("img");
      img.src = data.photos.cover;
      img.alt = data.eventTitle + " " + data.groom.shortName + " & " + data.bride.shortName;
      img.onerror = () => {
        coverWrap.innerHTML = "";
        coverWrap.appendChild(createPlaceholderNode("Ảnh bìa cặp đôi", "assets/images/cover.webp"));
      };
      coverWrap.appendChild(img);
    } else {
      coverWrap.appendChild(createPlaceholderNode("Ảnh bìa cặp đôi", "Thêm ảnh vào assets/images/cover.webp"));
    }

    // Ba mẹ 2 bên (tách 2 dòng Ông / Bà)
    renderParentLines("groomParents", data.groom.father, data.groom.mother);
    $("groomAddr").textContent = data.groom.address;
    renderParentLines("brideParents", data.bride.father, data.bride.mother);
    $("brideAddr").textContent = data.bride.address;

    $("announceGroom").textContent = data.groom.fullName;
    $("announceBride").textContent = data.bride.fullName;
    $("announceRoles").textContent = [data.groom.role, data.bride.role].filter(Boolean).join("  •  ");

    // Cụm ngày giờ kiểu tạp chí
    const d = new Date(data.dateISO);
    if (!isNaN(d.getTime())) {
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yyyy = d.getFullYear();
      $("refWeekday").textContent = (data.dayOfWeek || "").toUpperCase();
      $("refDayNum").textContent = dd;
      $("refMonthText").textContent = "THÁNG " + mm;
      $("refYearText").textContent = "NĂM " + yyyy;
    }
    $("ceremonyVenueLead").textContent = (data.eventTitle + " ĐƯỢC CỬ HÀNH TẠI " + data.venue.name).toUpperCase();
    $("ceremonyTimeLine").textContent = "VÀO LÚC " + data.timeText;
    $("refLunarText").textContent = "(" + data.lunarDateText + ")";

    // Địa điểm
    $("venueName").textContent = data.venue.name;
    $("venueAddr").textContent = data.venue.address;
    $("mapsLink").href = data.venue.mapsUrl;
    $("copyAddrBtn").addEventListener("click", () => {
      copyText(data.venue.address, "Đã sao chép địa chỉ tổ chức!");
    });
  }

  function renderCalendar() {
    const grid = $("calendarGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const d = new Date(data.dateISO);
    if (isNaN(d.getTime())) return;

    const year = d.getFullYear();
    const month = d.getMonth();
    const targetDay = d.getDate();

    const firstDay = new Date(year, month, 1);
    // Đổi sang tuần bắt đầu từ Thứ 2 (T2=0 ... CN=6)
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement("span");
      empty.className = "ref-cal-cell is-empty";
      grid.appendChild(empty);
    }

    const svgNS = "http://www.w3.org/2000/svg";
    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement("span");
      cell.className = "ref-cal-cell" + (day === targetDay ? " is-target" : "");

      if (day === targetDay) {
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 36 34");
        svg.setAttribute("fill", "none");
        svg.setAttribute("class", "ref-cal-heart");
        svg.setAttribute("aria-hidden", "true");

        const path = document.createElementNS(svgNS, "path");
        path.setAttribute(
          "d",
          "M18 31.2C18 31.2 3.5 22.1 3.5 11.4C3.5 6.8 7.1 3.3 11.4 3.3C14.2 3.3 16.6 4.8 18 7.1C19.4 4.8 21.8 3.3 24.6 3.3C28.9 3.3 32.5 6.8 32.5 11.4C32.5 22.1 18 31.2 18 31.2Z"
        );
        path.setAttribute("stroke", "#e5cfa3");
        path.setAttribute("stroke-width", "1.6");
        path.setAttribute("stroke-linejoin", "round");
        svg.appendChild(path);
        cell.appendChild(svg);
      }

      const num = document.createElement("span");
      num.className = "ref-cal-num";
      num.textContent = String(day);
      cell.appendChild(num);

      grid.appendChild(cell);
    }
  }

  function initAddToCalendar() {
    const btn = $("addToCalendarBtn");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const start = new Date(data.dateISO);
      if (isNaN(start.getTime())) {
        showToast("Ngày giờ chưa hợp lệ trong data.js");
        return;
      }
      const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
      const pad = (n) => String(n).padStart(2, "0");
      const toICS = (dt) =>
        dt.getUTCFullYear() +
        pad(dt.getUTCMonth() + 1) +
        pad(dt.getUTCDate()) +
        "T" +
        pad(dt.getUTCHours()) +
        pad(dt.getUTCMinutes()) +
        "00Z";

      const title = data.eventTitle + " - " + data.groom.shortName + " & " + data.bride.shortName;
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Thiep Dinh Hon//VN",
        "BEGIN:VEVENT",
        "DTSTART:" + toICS(start),
        "DTEND:" + toICS(end),
        "SUMMARY:" + title,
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

  function renderSchedule() {
    const list = $("scheduleList");
    list.innerHTML = "";
    data.schedule.forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item";

      const dot = document.createElement("span");
      dot.className = "timeline-dot";

      const time = document.createElement("span");
      time.className = "timeline-time";
      time.textContent = item.time;

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.className = "timeline-desc";
      desc.textContent = item.desc;

      li.appendChild(dot);
      li.appendChild(time);
      li.appendChild(title);
      li.appendChild(desc);
      list.appendChild(li);
    });
  }

  function renderGallery() {
    const grid = $("galleryGrid");
    grid.innerHTML = "";
    data.photos.gallery.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item";
      btn.setAttribute("aria-label", photo.caption || "Ảnh " + (idx + 1));

      if (photo.src) {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.caption || "Ảnh kỷ niệm";
        img.loading = "lazy";
        img.onerror = () => {
          btn.innerHTML = "";
          btn.appendChild(createPlaceholderNode(photo.caption || "Ảnh " + (idx + 1), photo.hint));
        };
        btn.appendChild(img);
        btn.addEventListener("click", () => openLightbox(photo.src, photo.caption));
      } else {
        btn.appendChild(createPlaceholderNode(photo.caption || "Ảnh " + (idx + 1), photo.hint));
        btn.addEventListener("click", () => {
          showToast("Chưa có ảnh thật — bạn thêm ảnh vào " + (photo.hint || "assets/images/") + " rồi cập nhật data.js.");
        });
      }
      grid.appendChild(btn);
    });
  }

  function openLightbox(src, caption) {
    $("lightboxImg").src = src;
    $("lightboxCaption").textContent = caption || "";
    $("lightboxModal").classList.add("open");
  }

  function initModals() {
    const closeModal = (id) => $(id).classList.remove("open");
    $("closeLightboxBtn").addEventListener("click", () => closeModal("lightboxModal"));
    $("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") closeModal("lightboxModal");
    });

    if (!data.showLinkBuilder) {
      $("openLinkBuilderBtn").style.display = "none";
      return;
    }

    $("openLinkBuilderBtn").addEventListener("click", () => {
      $("linkBuilderModal").classList.add("open");
      updateGeneratedLink();
    });
    $("closeLinkBuilderBtn").addEventListener("click", () => closeModal("linkBuilderModal"));
    $("linkBuilderModal").addEventListener("click", (e) => {
      if (e.target.id === "linkBuilderModal") closeModal("linkBuilderModal");
    });

    const guestInput = $("builderGuestInput");
    function updateGeneratedLink() {
      const raw = (guestInput.value || "").trim();
      const base = window.location.origin === "null"
        ? "https://tenmiencuaban.id.vn/"
        : window.location.origin + window.location.pathname;
      const slug = raw ? encodeURIComponent(raw.replace(/\s+/g, "-")) : "";
      $("generatedLinkOut").value = slug ? base + "?guest=" + slug : base;
    }

    guestInput.addEventListener("input", updateGeneratedLink);
    $("copyGeneratedLinkBtn").addEventListener("click", () => {
      copyText($("generatedLinkOut").value, "Đã sao chép đường dẫn mời khách!");
    });
  }

  function startCountdown() {
    if (countdownTimer) clearInterval(countdownTimer);
    const target = new Date(data.dateISO).getTime();

    function tick() {
      const now = Date.now();
      const diff = target - now;
      if (isNaN(target)) {
        $("countdownStatus").textContent = "Hãy kiểm tra lại định dạng dateISO trong data.js.";
        return;
      }
      if (diff <= 0) {
        $("cdDays").textContent = "00";
        $("cdHours").textContent = "00";
        $("cdMins").textContent = "00";
        $("cdSecs").textContent = "00";
        $("countdownStatus").textContent = "Buổi lễ đã diễn ra. Cảm ơn quý khách đã chung vui!";
        clearInterval(countdownTimer);
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      $("cdDays").textContent = String(days).padStart(2, "0");
      $("cdHours").textContent = String(hours).padStart(2, "0");
      $("cdMins").textContent = String(mins).padStart(2, "0");
      $("cdSecs").textContent = String(secs).padStart(2, "0");
      $("countdownStatus").textContent = "";
    }

    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  function loadLocalWishes() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return data.initialWishes.slice();
  }

  function saveLocalWishes(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 40)));
    } catch (_) {}
  }

  function renderWishes(list) {
    const container = $("wishesList");
    container.innerHTML = "";
    if (!list.length) {
      const empty = document.createElement("p");
      empty.className = "countdown-status";
      empty.textContent = "Hãy là người đầu tiên gửi lời chúc đến hai bạn.";
      container.appendChild(empty);
      return;
    }

    list.forEach((w) => {
      const item = document.createElement("div");
      item.className = "wish-item";

      const header = document.createElement("div");
      header.className = "wish-header";

      const nameEl = document.createElement("span");
      nameEl.className = "wish-name";
      nameEl.textContent = w.name || "Khách mời";

      const badge = document.createElement("span");
      badge.className = "wish-badge";
      badge.textContent = w.attendance || "Lời chúc";

      header.appendChild(nameEl);
      header.appendChild(badge);

      const msg = document.createElement("p");
      msg.className = "wish-msg";
      msg.textContent = w.message || "";

      item.appendChild(header);
      item.appendChild(msg);
      container.appendChild(item);
    });
  }

  function initRSVP() {
    const section = $("rsvpSection");
    if (!data.rsvp.enabled) {
      section.style.display = "none";
      return;
    }

    const note = $("rsvpModeNote");
    let wishes = loadLocalWishes();
    renderWishes(wishes);

    if (data.rsvp.scriptUrl) {
      note.style.display = "none";
      fetch(data.rsvp.scriptUrl)
        .then((res) => res.json())
        .then((json) => {
          if (Array.isArray(json.wishes) && json.wishes.length) {
            wishes = json.wishes;
            renderWishes(wishes);
          }
        })
        .catch(() => {});
    } else {
      note.textContent = "Chế độ xem trước: lời chúc được lưu tạm trên trình duyệt. Khi dán URL Google Apps Script vào data.js, dữ liệu sẽ tự động đổ về Google Sheets.";
    }

    $("rsvpForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = $("rsvpSubmitBtn");
      const name = $("rsvpName").value.trim();
      const attendance = $("rsvpAttendance").value;
      const guests = $("rsvpGuests").value;
      const message = $("rsvpMessage").value.trim();

      if (!name) {
        showToast("Vui lòng nhập tên của bạn.");
        return;
      }

      const payload = {
        name,
        attendance,
        guests: Number(guests) || 1,
        message: message || "Chúc hai bạn trăm năm hạnh phúc!"
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi...";

      if (data.rsvp.scriptUrl) {
        try {
          await fetch(data.rsvp.scriptUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          wishes.unshift(payload);
          renderWishes(wishes);
          $("rsvpMessage").value = "";
          celebrateGoldDust();
          showToast("Đã gửi xác nhận & lời chúc. Cảm ơn bạn!");
        } catch (_) {
          showToast("Không gửi được lúc này, vui lòng thử lại sau.");
        }
      } else {
        wishes.unshift(payload);
        saveLocalWishes(wishes);
        renderWishes(wishes);
        $("rsvpMessage").value = "";
        celebrateGoldDust();
        showToast("Đã lưu xác nhận thành công (chế độ xem trước)!");
      }

      submitBtn.disabled = false;
      submitBtn.textContent = "Gửi xác nhận & lời chúc";
    });
  }

  function initGiftQR() {
    const section = $("qrSection");
    if (!data.giftQR || !data.giftQR.enabled) {
      section.style.display = "none";
      return;
    }
    $("qrTitle").textContent = data.giftQR.title;
    $("qrSubtitle").textContent = data.giftQR.subtitle;

    const grid = $("qrGrid");
    grid.innerHTML = "";
    data.giftQR.accounts.forEach((acc) => {
      const card = document.createElement("div");
      card.className = "qr-card";

      const side = document.createElement("p");
      side.className = "family-label";
      side.textContent = acc.side;

      const qrBox = document.createElement("div");
      qrBox.className = "qr-box";
      if (acc.qrImage) {
        const img = document.createElement("img");
        img.src = acc.qrImage;
        img.alt = "QR " + acc.side;
        qrBox.appendChild(img);
      } else {
        qrBox.textContent = "Ảnh QR";
      }

      const bank = document.createElement("p");
      bank.className = "family-parents";
      bank.textContent = acc.bank;

      const accNum = document.createElement("p");
      accNum.className = "family-address";
      accNum.textContent = acc.accountNumber + " — " + acc.accountName;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-subtle";
      copyBtn.style.marginTop = "10px";
      copyBtn.textContent = "Sao chép STK";
      copyBtn.addEventListener("click", () => {
        copyText(acc.accountNumber, "Đã sao chép số tài khoản " + acc.side + "!");
      });

      card.appendChild(side);
      card.appendChild(qrBox);
      card.appendChild(bank);
      card.appendChild(accNum);
      card.appendChild(copyBtn);
      grid.appendChild(card);
    });
  }

  function initMusic() {
    const btn = $("musicBtn");
    if (!data.music || !data.music.enabled) {
      btn.style.display = "none";
      return;
    }

    if (data.music.src) {
      audioEl = new Audio(data.music.src);
      audioEl.loop = true;
    }

    btn.addEventListener("click", () => {
      if (!audioEl) {
        showToast("Chưa có file nhạc — thêm assets/audio/bg-music.mp3 và khai báo trong data.js.");
        return;
      }
      if (isPlaying) {
        audioEl.pause();
        isPlaying = false;
        btn.classList.remove("playing");
        $("musicLabel").textContent = "Bật nhạc";
      } else {
        audioEl.play().then(() => {
          isPlaying = true;
          btn.classList.add("playing");
          $("musicLabel").textContent = "Đang phát";
        }).catch(() => {
          showToast("Trình duyệt chặn phát nhạc, hãy chạm lại một lần nữa.");
        });
      }
    });
  }

  function initBackToTop() {
    $("backToTopBtn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  initMusic();
  renderHeroAndInfo();
  renderCalendar();
  initAddToCalendar();
  initIntroOverlay();
  renderSchedule();
  renderGallery();
  startCountdown();
  initRSVP();
  initGiftQR();
  initModals();
  initBackToTop();
  initFallingPetals();
  initScrollReveal();
})();
