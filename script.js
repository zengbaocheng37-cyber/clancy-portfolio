/* ============================================================
   Clancy Portfolio — interactions
   首屏视频交互 / 滚动揭示 / 磁吸 / 自定义光标
   ============================================================ */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- 首屏视频交互 ---------------- */
  const stage = document.getElementById("stage");
  const stageWrap = document.getElementById("stageWrap");
  const hitArea = document.getElementById("hitArea");
  const scrollCue = document.getElementById("scrollCue");
  const defaultVideo = document.getElementById("videoDefault");
  const waveVideo = document.getElementById("videoWave");

  if (stage && hitArea && defaultVideo && waveVideo) {
    // 两段素材带音轨，强制静音，避免任何声音输出
    [defaultVideo, waveVideo].forEach(function (video) {
      video.muted = true;
      video.volume = 0;
      video.defaultMuted = true;
    });

    let locked = false;
    let resetTimer = null;
    let pauseTimer = null;
    let wavePreloaded = false;

    function safePlay(video) {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(function () {
          // 自动播放被拦截时保留 poster，等待用户交互
        });
      }
    }

    function preloadWave() {
      if (wavePreloaded) return;
      wavePreloaded = true;
      waveVideo.preload = "auto";
      waveVideo.load();
    }

    function revertToDefault() {
      clearTimeout(resetTimer);
      clearTimeout(pauseTimer);
      waveVideo.classList.remove("is-active");
      defaultVideo.classList.add("is-active");
      stage.classList.remove("is-waving");
      defaultVideo.currentTime = 0;
      safePlay(defaultVideo);
      pauseTimer = setTimeout(function () {
        if (!waveVideo.classList.contains("is-active")) {
          waveVideo.pause();
          waveVideo.currentTime = 0;
        }
      }, 360);
      locked = false;
    }

    function playWave() {
      if (locked) return;
      locked = true;
      clearTimeout(resetTimer);
      preloadWave();

      waveVideo.currentTime = 0;
      safePlay(waveVideo);
      waveVideo.classList.add("is-active");
      defaultVideo.classList.remove("is-active");
      stage.classList.add("is-waving");

      pauseTimer = setTimeout(function () {
        if (waveVideo.classList.contains("is-active")) defaultVideo.pause();
      }, 360);
    }

    hitArea.addEventListener("pointerenter", preloadWave);
    hitArea.addEventListener("click", function () {
      playWave();
    });

    waveVideo.addEventListener("ended", function () {
      if (scrollCue) scrollCue.classList.add("is-visible");
      // 停留在「指向下方」的定格，随后淡回默认循环
      resetTimer = setTimeout(revertToDefault, 2400);
    });

    if (scrollCue) {
      scrollCue.addEventListener("click", function () {
        const about = document.getElementById("about");
        if (about) about.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    // 首屏自动播放（静音）
    safePlay(defaultVideo);

    // 离开页面时暂停以省电
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        defaultVideo.pause();
        waveVideo.pause();
      } else if (!waveVideo.classList.contains("is-active")) {
        safePlay(defaultVideo);
      }
    });
  }

  /* ---------------- 顶栏显隐 ---------------- */
  const header = document.getElementById("siteHeader");
  const hero = document.getElementById("top");
  if (header && hero) {
    const threshold = () => Math.max(hero.offsetHeight * 0.72, 260);
    let ticking = false;
    function updateHeader() {
      header.classList.toggle("is-visible", window.scrollY > threshold());
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateHeader);
        }
      },
      { passive: true }
    );
    updateHeader();
  }

  /* ---------------- 滚动揭示 ---------------- */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("in-view");
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------------- 磁吸效果 ---------------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".nav a, .mail-link").forEach(function (el) {
      el.addEventListener("pointermove", function (event) {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        el.style.transform = "translate(" + x * 0.18 + "px," + y * 0.22 + "px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* ---------------- 自定义光标 ---------------- */
  if (finePointer && !reduceMotion) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    const label = document.querySelector(".cursor-label");

    if (dot && ring && label) {
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;
      let ready = false;

      document.addEventListener("mousemove", function (event) {
        mouseX = event.clientX;
        mouseY = event.clientY;
        if (!ready) {
          ready = true;
          ringX = mouseX;
          ringY = mouseY;
          document.body.classList.add("cursor-ready");
        }
        dot.style.transform = "translate3d(" + mouseX + "px," + mouseY + "px,0)";
      });

      function loop() {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.transform = "translate3d(" + ringX + "px," + ringY + "px,0)";
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);

      document.addEventListener("pointerover", function (event) {
        const target = event.target.closest("[data-cursor]");
        if (target) {
          label.textContent = target.getAttribute("data-cursor") || "";
          ring.classList.add("is-active");
        }
      });
      document.addEventListener("pointerout", function (event) {
        const target = event.target.closest("[data-cursor]");
        if (target && !target.contains(event.relatedTarget)) {
          ring.classList.remove("is-active");
          label.textContent = "";
        }
      });
    }
  }

  /* ---------------- 作品案例弹层（多案例） ---------------- */
  const caseModals = Array.from(document.querySelectorAll(".case-modal"));

  function closeCase(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    const last = modal.__lastFocused;
    if (last && typeof last.focus === "function") last.focus();
  }

  function openCase(modal, trigger) {
    if (!modal) return;
    caseModals.forEach(function (other) {
      if (other !== modal) closeCase(other);
    });
    modal.__lastFocused = trigger || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const panel = modal.querySelector(".case-panel");
    if (panel) panel.scrollTop = 0;
    const closeBtn = modal.querySelector(".case-close");
    if (closeBtn) closeBtn.focus();
  }

  document.querySelectorAll("[data-case]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      openCase(document.getElementById(el.getAttribute("data-case")), el);
    });
  });

  caseModals.forEach(function (modal) {
    modal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", function () { closeCase(modal); });
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    const lightbox = document.getElementById("lightbox");
    if (lightbox && !lightbox.hidden) return; // lightbox handles its own Escape
    const openModal = caseModals.find(function (m) { return !m.hidden; });
    if (openModal) closeCase(openModal);
  });

  // Deep link: /#case-tlc, /#case-nextour and /#case-sppa open the relevant case.
  if (window.location.hash) {
    const hashTarget = document.getElementById(
      decodeURIComponent(window.location.hash.slice(1))
    );
    if (hashTarget && hashTarget.classList.contains("case-modal")) {
      openCase(hashTarget, null);
    } else if (hashTarget && typeof hashTarget.closest === "function") {
      const parentCase = hashTarget.closest(".case-modal");
      if (parentCase) {
        openCase(parentCase, null);
        requestAnimationFrame(function () {
          hashTarget.scrollIntoView({ behavior: "auto", block: "start" });
        });
      }
    }
  }

  /* ---------------- 案例内标签切换（Detailed Agenda / 财务） ---------------- */
  document.querySelectorAll("[data-tabgroup]").forEach(function (group) {
    const tabs = Array.from(group.querySelectorAll("[data-tab]"));
    const panels = Array.from(group.querySelectorAll("[data-panel]"));

    function selectTab(name) {
      tabs.forEach(function (tab) {
        const active = tab.getAttribute("data-tab") === name;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-panel") !== name;
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        selectTab(tab.getAttribute("data-tab"));
      });
    });
  });

  /* ---------------- 图片灯箱（Logo portfolio + 概念图） ---------------- */
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    let items = [];
    const lbImage = document.getElementById("lbImage");
    const lbCaption = document.getElementById("lbCaption");
    let current = 0;
    let lastTrigger = null;

    function render() {
      if (!items.length || !lbImage) return;
      const item = items[current];
      lbImage.src = item.getAttribute("data-src") || "";
      const thumb = item.querySelector("img");
      lbImage.alt = thumb ? thumb.alt : "";
      if (lbCaption) lbCaption.textContent = item.getAttribute("data-caption") || "";
    }

    function openLightbox(trigger) {
      const scope = trigger.closest(".case-modal") || document;
      items = Array.from(scope.querySelectorAll("[data-lightbox]"));
      const index = items.indexOf(trigger);
      if (index < 0) return;
      lastTrigger = trigger;
      current = index;
      render();
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      const closeBtn = lightbox.querySelector(".lb-close");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    }

    function step(delta) {
      if (!items.length) return;
      current = (current + delta + items.length) % items.length;
      render();
    }

    document.querySelectorAll("[data-lightbox]").forEach(function (el) {
      el.addEventListener("click", function () {
        openLightbox(el);
      });
    });

    lightbox.querySelectorAll("[data-lb-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });

    const prevBtn = lightbox.querySelector("[data-lb-prev]");
    const nextBtn = lightbox.querySelector("[data-lb-next]");
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    });
  }
})();
