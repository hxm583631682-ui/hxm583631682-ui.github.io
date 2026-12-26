(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // 偏好检测：减少动态 / 触屏无悬停设备
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  async function copyText(text, okMsg = "已复制") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      toast(okMsg);
    } catch {
      toast("复制失败，请手动复制");
    }
  }

  /* ============================================================
     1. 悬浮琉璃导航：滑动激活胶囊跟随（Hover & Scroll-Spy）
     ============================================================ */
  const mainNav = $("#mainNav");
  const navPill = $("#navPillBg");
  const navLinks = $$(".nav-link", mainNav);
  let activeNavEl = navLinks[0] || null;

  function moveNavPill(targetEl) {
    if (!targetEl || !navPill) return;
    const navRect = mainNav.getBoundingClientRect();
    const rect = targetEl.getBoundingClientRect();
    if (rect.width === 0) return;
    navPill.style.width = `${rect.width}px`;
    navPill.style.transform = `translateX(${rect.left - navRect.left - 4}px)`;
    navPill.style.opacity = "1";
  }

  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => moveNavPill(link));
  });

  mainNav.addEventListener("mouseleave", () => {
    if (activeNavEl) moveNavPill(activeNavEl);
    else navPill.style.opacity = "0";
  });

  window.addEventListener("resize", () => {
    if (activeNavEl) moveNavPill(activeNavEl);
  });

  /* 氛围柔光跟随 & 滚动细进度条 */
  const glow = $("#cursorGlow");
  window.addEventListener("pointermove", (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
    glow.style.opacity = "1";
  }, { passive: true });

  const progressBar = $("#scrollProgress");
  const header = $("#siteHeader");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
    progressBar.style.width = `${pct}%`;
    header.classList.toggle("scrolled", window.scrollY > 28);
  }, { passive: true });

  /* ============================================================
     2. 渲染个人轻量标签与专注方向
     ============================================================ */
  $("#profileStats").innerHTML = (cfg.stats || [])
    .map((s) => `<div class="stat"><span class="stat-num" data-count="${s.num}">${s.num}</span><span class="stat-label">${s.label}</span></div>`)
    .join("");

  // 数字滚动计数（进入视口时播放一次；带字母的如 V16 只对数字部分计数）
  function countUp(el) {
    const raw = el.dataset.count;
    const m = raw.match(/^(\D*)(\d+)(\D*)$/);
    if (!m || reduceMotion) return;
    const [, pre, num, post] = m;
    const target = Number(num);
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1200);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = `${pre}${Math.round(target * eased)}${post}`;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    const statObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { countUp(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    $$(".stat-num").forEach((el) => statObs.observe(el));
  }

  $("#profileFocus").innerHTML = cfg.profileFocus
    .map((f) => `
      <div class="focus-row">
        <span class="focus-label">${f.label}</span>
        <span class="focus-val">${f.value}</span>
      </div>`)
    .join("");

  /* ============================================================
     3. 首屏电影感 Ken Burns + Crossfade 自动转场舞台
     ============================================================ */
  const heroSlidesEl = $("#heroSlides");
  const heroBarsEl = $("#heroProgressBars");
  const heroStage = $("#heroStage");
  const heroStageCol = heroStage.parentElement;

  heroSlidesEl.innerHTML = cfg.heroSlides
    .map((s, i) => `
      <div class="hero-slide ${i === 0 ? "active" : ""}" data-idx="${i}">
        <img src="${s.src}" alt="${s.title}" />
      </div>`)
    .join("");

  heroBarsEl.innerHTML = cfg.heroSlides
    .map((s, i) => `<button type="button" class="progress-seg" data-go-slide="${i}" aria-label="切换到：${s.title}"></button>`)
    .join("");
  heroBarsEl.style.gridTemplateColumns = `repeat(${cfg.heroSlides.length}, 1fr)`;

  let heroIdx = 0;
  let heroTimer = null;
  let heroPaused = false;
  const SLIDE_MS = 5400;

  function renderHeroSlide(nextIdx) {
    const slides = $$(".hero-slide", heroSlidesEl);
    const bars = $$(".progress-seg", heroBarsEl);
    const prevIdx = heroIdx;
    heroIdx = (nextIdx + slides.length) % slides.length;

    slides.forEach((el, i) => {
      el.classList.toggle("active", i === heroIdx);
      el.classList.toggle("leaving", i === prevIdx && prevIdx !== heroIdx);
    });

    bars.forEach((b, i) => {
      b.classList.remove("running", "done");
      if (i < heroIdx) b.classList.add("done");
      if (i === heroIdx) {
        void b.offsetWidth;
        b.classList.add("running");
      }
    });

    const cur = cfg.heroSlides[heroIdx];
    const pad = (n) => String(n).padStart(2, "0");
    $("#heroHudCount").textContent = `${pad(heroIdx + 1)} / ${pad(slides.length)}`;
    $("#heroHudTag").textContent = cur.tag;
    $("#heroHudTitle").textContent = cur.title;
  }

  function startHeroAuto() {
    clearInterval(heroTimer);
    if (reduceMotion) return; // 减少动态：不自动轮播，保留手动切换
    heroTimer = setInterval(() => {
      if (!heroPaused) renderHeroSlide(heroIdx + 1);
    }, SLIDE_MS);
  }

  renderHeroSlide(0);
  startHeroAuto();

  heroStageCol.addEventListener("mouseenter", () => {
    heroPaused = true;
    heroStageCol.classList.add("paused");
  });
  heroStageCol.addEventListener("mouseleave", () => {
    heroPaused = false;
    heroStageCol.classList.remove("paused");
  });

  heroBarsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-go-slide]");
    if (!btn) return;
    renderHeroSlide(Number(btn.dataset.goSlide));
    startHeroAuto();
  });

  function openCurrentHero() {
    const cur = cfg.heroSlides[heroIdx];
    if (cur.actionType === "ppt") openPptLightbox(cur.actionId);
    if (cur.actionType === "video") openVideoLightbox(cur.actionId);
    if (cur.actionType === "reel") openReelLightbox(cur.actionId);
  }
  heroStage.addEventListener("click", openCurrentHero);
  $("#heroOpenBtn").addEventListener("click", openCurrentHero);

  /* ============================================================
     4. PPT 同页双风格拉幕转场对比器
     ============================================================ */
  const sc = cfg.styleCompare;
  $("#curtainLeftImg").src = sc.leftSrc;
  $("#curtainRightImg").src = sc.rightSrc;
  $("#curtainLeftLabel").textContent = sc.leftLabel;
  $("#curtainRightLabel").textContent = sc.rightLabel;
  $("#curtainTitle").textContent = sc.title;
  $("#curtainSubtitle").textContent = sc.subtitle;

  const curtainStage = $("#curtainStage");
  const curtainClip = $("#curtainClip");
  const curtainHandle = $("#curtainHandle");
  let curtainPct = 50;
  let draggingCurtain = false;
  let curtainDemoPlayed = false;

  function setCurtain(pct) {
    curtainPct = Math.max(8, Math.min(92, pct));
    curtainClip.style.clipPath = `inset(0 ${100 - curtainPct}% 0 0)`;
    curtainHandle.style.left = `${curtainPct}%`;
    curtainHandle.setAttribute("aria-valuenow", String(Math.round(curtainPct)));
  }

  function updateCurtainFromClientX(clientX) {
    const rect = curtainStage.getBoundingClientRect();
    setCurtain(((clientX - rect.left) / rect.width) * 100);
  }

  curtainStage.addEventListener("pointerdown", (e) => {
    draggingCurtain = true;
    curtainStage.setPointerCapture(e.pointerId);
    updateCurtainFromClientX(e.clientX);
  });
  curtainStage.addEventListener("pointermove", (e) => {
    if (draggingCurtain) updateCurtainFromClientX(e.clientX);
  });
  curtainStage.addEventListener("pointerup", () => { draggingCurtain = false; });
  curtainStage.addEventListener("pointercancel", () => { draggingCurtain = false; });

  curtainHandle.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setCurtain(curtainPct - 6);
    if (e.key === "ArrowRight") setCurtain(curtainPct + 6);
  });

  function playCurtainIntro() {
    if (curtainDemoPlayed || draggingCurtain || reduceMotion) return;
    curtainDemoPlayed = true;
    const start = performance.now();
    function tick(now) {
      if (draggingCurtain) return;
      const t = Math.min(1, (now - start) / 1700);
      const val = 50 - Math.sin(t * Math.PI * 2) * 24 * (1 - t * 0.25);
      setCurtain(val);
      if (t < 1) requestAnimationFrame(tick);
      else setCurtain(50);
    }
    requestAnimationFrame(tick);
  }

  /* ============================================================
     5. PPT 2×2 精品画廊（悬停自动交叉转场至内页）
     ============================================================ */
  $("#pptGallery").innerHTML = cfg.pptCases
    .map((p, i) => `
      <article class="ppt-item reveal ${p.video ? "has-video" : ""}" style="--d:${(i % 2) * 70}ms" tabindex="0" role="button" data-open-ppt="${p.id}">
        <div class="ppt-frame">
          ${p.video
            ? `<video class="img-main" muted loop playsinline preload="none" poster="${p.cover}" data-src="${p.video}"></video>
               <span class="ppt-live">● 动态演示</span>`
            : `<img class="img-main" src="${p.cover}" alt="${p.title}" loading="lazy" />
               <img class="img-hover" src="${p.hoverSrc}" alt="" loading="lazy" />`}
        </div>
        <div class="ppt-foot">
          <span class="ppt-foot-title">${p.title}</span>
          <span class="ppt-foot-cat">${p.category} · ${p.pages || p.slides.length + " 页"}</span>
        </div>
      </article>`)
    .join("");

  // 动态案例：进入视口后才加载并循环播放（减少动态时只显示封面）
  const liveVids = $$(".ppt-item.has-video video");
  if (!reduceMotion && liveVids.length && "IntersectionObserver" in window) {
    const liveObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting) {
          if (!v.src) v.src = v.dataset.src;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.35 });
    liveVids.forEach((v) => liveObs.observe(v));
  }

  /* ============================================================
     6. 动态影像：悬停即播科普大卡 + 无缝胶片画卷
     ============================================================ */
  $("#scienceGrid").innerHTML = cfg.scienceVideos
    .map((v, i) => `
      <article class="sci-card reveal" style="--d:${i * 80}ms" tabindex="0" role="button" data-open-video="${v.id}">
        <div class="sci-media">
          <img src="${v.cover}" alt="${v.title}" loading="lazy" />
          <video muted loop playsinline preload="none" data-src="${v.videoSrc}"></video>
          <span class="sci-play-dot">${canHover ? "▶ 悬停预览" : "▶ 点击播放"}</span>
        </div>
        <h3 class="sci-title">${v.title}</h3>
      </article>`)
    .join("");

  $$(".sci-card").forEach((card) => {
    if (!canHover) return; // 触屏设备不做悬停预播，点击直接全屏
    const vid = $("video", card);
    const dot = $(".sci-play-dot", card);

    card.addEventListener("mouseenter", () => {
      if (!vid.src) vid.src = vid.dataset.src;
      const p = vid.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          card.classList.add("is-playing");
          dot.textContent = "点击有声全屏 ↗";
        }).catch(() => {});
      }
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-playing");
      dot.textContent = "▶ 悬停预览";
      vid.pause();
    });
  });

  const reelHtml = cfg.reelWorks
    .map((r) => `
      <div class="reel-card" role="button" tabindex="0" data-open-reel="${r.id}">
        <img src="${r.src}" alt="${r.title}" loading="lazy" />
        <div class="reel-card-cap">${r.title}</div>
      </div>`)
    .join("");
  $("#reelTrack").innerHTML = reelHtml + reelHtml;

  /* 小时候的游戏重做：封面卡 + 竖屏视频 + 试玩链接 */
  const gameRail = $("#gameRail");
  if (gameRail && cfg.retroGames) {
    gameRail.innerHTML = cfg.retroGames
      .map((g, i) => `
        <article class="game-card reveal" style="--d:${(i % 3) * 70}ms">
          <div class="game-cover" ${g.video ? `role="button" tabindex="0" data-game-video="${g.id}"` : ""}>
            <img src="${g.cover}" alt="${g.title} 封面" loading="lazy" />
            <span class="game-ep">${g.ep} · ${g.year} → 2026</span>
            ${g.video ? `<span class="game-play-dot" aria-hidden="true">▶</span>` : ""}
          </div>
          <div class="game-body">
            <h3 class="game-title">${g.title}</h3>
            <p class="game-desc">${g.desc}</p>
            <div class="game-actions">
              ${g.video ? `<button type="button" class="game-btn" data-game-video="${g.id}">看视频</button>` : `<span class="game-btn is-muted">视频制作中</span>`}
              <a class="game-btn primary" href="${g.play}" target="_blank" rel="noopener noreferrer">试玩 ↗</a>
            </div>
          </div>
        </article>`)
      .join("");
  }

  /* ============================================================
     7. 微信二维码联系卡片（不放邮箱）
     ============================================================ */
  const ct = cfg.contact;
  const wxCard = $("#wechatCard");
  const wxIdRow = ct.wechatId
    ? `<button type="button" class="wx-id-btn" id="wxIdBtn">微信号：${ct.wechatId}<span>复制</span></button>`
    : "";
  if (ct.wechatQr) {
    wxCard.innerHTML = `
      <div class="qr-frame">
        <img src="${ct.wechatQr}" alt="黄欣铭微信二维码" />
      </div>
      <div class="wechat-card-title">微信扫码添加</div>
      <div class="wechat-card-sub">${ct.wechatNote}</div>
      <div class="wechat-card-tip">${canHover ? "用手机微信「扫一扫」" : "长按二维码图片，选择「识别图中二维码」"}</div>
      ${wxIdRow}
    `;
  } else {
    wxCard.innerHTML = `
      <div class="wechat-card-title">微信联系</div>
      <div class="wechat-card-sub">${ct.wechatNote}</div>
      ${wxIdRow}
    `;
  }
  const wxIdBtn = $("#wxIdBtn");
  if (wxIdBtn) wxIdBtn.addEventListener("click", () => copyText(ct.wechatId, "微信号已复制"));

  /* ============================================================
     8. 全屏电影感 Lightbox
     ============================================================ */
  const lbOverlay = $("#lightboxOverlay");
  const lbBody = $("#lightboxBody");
  let lbState = null;

  function openLightbox(html) {
    lbBody.innerHTML = html;
    lbOverlay.hidden = false;
    lbOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const vid = $("video", lbBody);
    if (vid) { vid.pause(); vid.currentTime = 0; }
    lbOverlay.hidden = true;
    lbOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lbState = null;
  }

  $("#lightboxClose").addEventListener("click", closeLightbox);
  lbOverlay.addEventListener("click", (e) => {
    if (e.target === lbOverlay) closeLightbox();
  });

  function lbMediaHtml(s) {
    return s.video
      ? `<video id="lbImg" class="lb-video" src="${s.video}" poster="${s.src}" muted loop playsinline ${reduceMotion ? "controls" : "autoplay"}></video>`
      : `<img id="lbImg" src="${s.src}" alt="${s.caption}" />`;
  }

  function openPptLightbox(pptId) {
    const item = cfg.pptCases.find((x) => x.id === pptId);
    if (!item) return;
    lbState = { item, idx: 0 };

    openLightbox(`
      <div class="lb-kicker">${item.index} · ${item.category}</div>
      <h3 class="lb-title">${item.title}</h3>
      <div class="lb-stage">
        ${lbMediaHtml(item.slides[0])}
        ${item.slides.length > 1 ? `
          <button type="button" class="lb-arrow lb-prev" id="lbPrev" aria-label="上一页">‹</button>
          <button type="button" class="lb-arrow lb-next" id="lbNext" aria-label="下一页">›</button>` : ""}
      </div>
      <div class="lb-bar">
        <span id="lbCap">${item.slides[0].caption}</span>
        <span id="lbCount" style="font-family:var(--font-mono)">1 / ${item.slides.length}</span>
      </div>
      <div class="lb-thumbs" id="lbThumbs">
        ${item.slides.map((s, i) => `
          <button type="button" class="lb-thumb ${i === 0 ? "active" : ""}" data-lb-i="${i}">
            <img src="${s.src}" alt="" />
          </button>`).join("")}
      </div>
      <ul class="lb-notes">
        ${item.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    `);

    const prev = $("#lbPrev", lbBody);
    const next = $("#lbNext", lbBody);
    if (prev) prev.addEventListener("click", () => switchLbSlide(lbState.idx - 1));
    if (next) next.addEventListener("click", () => switchLbSlide(lbState.idx + 1));
    $("#lbThumbs", lbBody).addEventListener("click", (e) => {
      const tb = e.target.closest("[data-lb-i]");
      if (tb) switchLbSlide(Number(tb.dataset.lbI));
    });
  }

  function switchLbSlide(newIdx) {
    if (!lbState) return;
    const slides = lbState.item.slides;
    const idx = (newIdx + slides.length) % slides.length;
    if (idx === lbState.idx) return;
    lbState.idx = idx;

    const img = $("#lbImg", lbBody);
    img.classList.add("switching");
    setTimeout(() => {
      const s = slides[idx];
      const cur = $("#lbImg", lbBody);
      const needSwap = Boolean(s.video) !== (cur.tagName === "VIDEO");
      if (needSwap || s.video) {
        cur.insertAdjacentHTML("afterend", lbMediaHtml(s));
        cur.remove();
      } else {
        cur.src = s.src;
        cur.alt = s.caption;
        cur.classList.remove("switching");
      }
      $("#lbCap", lbBody).textContent = s.caption;
      $("#lbCount", lbBody).textContent = `${idx + 1} / ${slides.length}`;
      $$(".lb-thumb", lbBody).forEach((el, i) => el.classList.toggle("active", i === idx));
    }, 170);
  }

  function openVideoLightbox(vidId) {
    const v = cfg.scienceVideos.find((x) => x.id === vidId);
    if (!v) return;
    openLightbox(`
      <div class="lb-kicker">硬核科普 · ${v.tag}</div>
      <h3 class="lb-title">${v.title}</h3>
      <div class="lb-media-box">
        <video controls autoplay playsinline poster="${v.cover}">
          <source src="${v.videoSrc}" type="video/mp4" />
        </video>
      </div>
      <p style="margin:0;font-size:0.9rem;color:var(--text-2);line-height:1.7;">${v.note}</p>
    `);
  }

  function openGameVideo(gameId) {
    const g = (cfg.retroGames || []).find((x) => x.id === gameId);
    if (!g || !g.video) return;
    openLightbox(`
      <div class="lb-kicker">小时候的游戏重做 · ${g.ep} · ${g.year} → 2026</div>
      <h3 class="lb-title">${g.title}</h3>
      <div class="lb-media-box portrait">
        <video controls autoplay playsinline poster="${g.cover}" src="${g.video}"></video>
      </div>
      <div class="lb-game-foot">
        <span>${g.desc}</span>
        <a class="game-btn primary" href="${g.play}" target="_blank" rel="noopener noreferrer">在手机上试玩 ↗</a>
      </div>
    `);
  }

  function openReelLightbox(reelId) {
    const r = cfg.reelWorks.find((x) => x.id === reelId);
    if (!r) return;
    openLightbox(`
      <div class="lb-kicker">${r.tag}</div>
      <h3 class="lb-title">${r.title}</h3>
      <div class="lb-media-box">
        <img src="${r.src}" alt="${r.title}" />
      </div>
      <p style="margin:0;font-size:0.9rem;color:var(--text-2);line-height:1.7;">${r.note}</p>
    `);
  }

  /* ============================================================
     9. 右侧滑出式磨砂抽屉（课程 / 点名工具与开源 / AI 笔记）
     ============================================================ */
  const drOverlay = $("#drawerOverlay");
  const drKicker = $("#drawerKicker");
  const drContent = $("#drawerContent");

  function openDrawer(kicker, html) {
    drKicker.textContent = kicker;
    drContent.innerHTML = html;
    drOverlay.hidden = false;
    drOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    drContent.scrollTop = 0;
  }

  function closeDrawer() {
    drOverlay.hidden = true;
    drOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  $("#drawerClose").addEventListener("click", closeDrawer);
  drOverlay.addEventListener("click", (e) => {
    if (e.target === drOverlay) closeDrawer();
  });

  function showCoursesDrawer() {
    openDrawer(
      "01 / Teaching",
      `
      <h2 class="dr-h2">高校工科课程体系</h2>
      <p class="dr-lead">机电一体化与智能制造方向「双师型」教师，持有高校教师资格证与电工高级工资质，覆盖多门理实一体核心课与实训课程建设。</p>
      ${cfg.courses.map((c) => `
        <div class="dr-card">
          <div class="dr-card-meta">COURSE ${c.code} · ${c.meta}</div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>`).join("")}
      `
    );
  }

  function showToolsDrawer() {
    openDrawer(
      "02 / Tools & Open Source",
      `
      <h2 class="dr-h2">自研课堂工具与开源</h2>
      <p class="dr-lead">坚持从一线教学与文档交付的真实痛点出发做顺手工具。以下为课堂点名助手 V16 的脱敏网页轻体验版，以及已开源的文档模板规则。</p>

      <div class="rc-box">
        <div class="dr-card-meta">课堂点名助手 · 持续迭代至 V16.4（虚拟示例班）</div>
        <div class="rc-screen" id="rcScreen">
          <div class="rc-meta">
            <span id="rcMajor">示例班级</span>
            <span id="rcRemain">剩余 12 / 12 人</span>
          </div>
          <div class="rc-name" id="rcName">准备抽签</div>
          <div class="rc-sub" id="rcSub">点击下方按钮体验防重复随机提问</div>
        </div>
        <div class="dr-btn-row">
          <button type="button" class="dr-btn primary" id="rcDraw">随机抽一位</button>
          <button type="button" class="dr-btn" id="rcReset">重置名单</button>
        </div>
        <div class="rc-tags" id="rcTags"></div>
      </div>

      <div class="dr-card">
        <div class="dr-card-meta">MIT OPEN SOURCE · GITHUB</div>
        <h3>nocturne-doc-guardian（固定 Word 模板守护规则）</h3>
        <p style="margin-bottom:14px;">解决 AI 填申报书、标书与教学手册时破坏格式的问题：原件只读不可覆盖、逐项写入并做渲染核验、失败直接回滚干净检查点。</p>
        <div class="dr-btn-row">
          <a class="dr-btn primary" href="${ct.githubUrl}" target="_blank" rel="noopener noreferrer">访问 GitHub 仓库 ↗</a>
        </div>
      </div>
      `
    );

    let pool = [...cfg.demoStudents];
    let picked = [];
    let rolling = false;
    const scr = $("#rcScreen", drContent);
    const nm = $("#rcName", drContent);
    const sub = $("#rcSub", drContent);
    const mj = $("#rcMajor", drContent);
    const rem = $("#rcRemain", drContent);
    const tags = $("#rcTags", drContent);
    const drawBtn = $("#rcDraw", drContent);

    const sync = () => {
      rem.textContent = `剩余 ${pool.length} / ${cfg.demoStudents.length} 人`;
      tags.innerHTML = picked.map((s) => `<span class="rc-tag">${s.name}</span>`).join("");
      drawBtn.textContent = pool.length === 0 ? "已抽完（点此重置）" : "随机抽一位";
    };

    const reset = () => {
      if (rolling) return;
      pool = [...cfg.demoStudents];
      picked = [];
      scr.classList.remove("picked");
      mj.textContent = "示例班级";
      nm.textContent = "准备抽签";
      sub.textContent = "点击下方按钮体验防重复随机提问";
      sync();
    };

    drawBtn.addEventListener("click", () => {
      if (rolling) return;
      if (pool.length === 0) return reset();
      rolling = true;
      scr.classList.remove("picked");
      sub.textContent = "随机滚动中……";
      let k = 0;
      const t = setInterval(() => {
        const r = pool[Math.floor(Math.random() * pool.length)];
        nm.textContent = r.name;
        mj.textContent = `${r.major} · ${r.id} 号`;
        if (++k >= 13) {
          clearInterval(t);
          const idx = Math.floor(Math.random() * pool.length);
          const win = pool.splice(idx, 1)[0];
          picked.unshift(win);
          nm.textContent = win.name;
          mj.textContent = `${win.major} · ${win.id} 号`;
          sub.textContent = "已移出本轮候选池";
          scr.classList.add("picked");
          rolling = false;
          sync();
        }
      }, 60);
    });

    $("#rcReset", drContent).addEventListener("click", () => {
      reset();
      toast("已重置演示名单");
    });
  }

  function showWritingDrawer() {
    openDrawer(
      "03 / AI Workflow Notes",
      `
      <h2 class="dr-h2">AI 实战方法笔记</h2>
      <p class="dr-lead">从 50+ 篇实战笔记中精选 5 篇交付与效率方法，均附可直接复制的提示词。</p>
      ${cfg.articles.map((a, idx) => `
        <div class="dr-card">
          <div class="dr-card-meta">${a.tag}</div>
          <h3>${a.title}</h3>
          <p style="margin-bottom:10px;">${a.body}</p>
          <div class="dr-prompt">${a.prompt}</div>
          <div class="dr-btn-row" style="margin-top:12px;">
            <button type="button" class="dr-btn primary" data-copy-art="${idx}">复制提示词</button>
            ${a.url ? `<a class="dr-btn" href="${a.url}" target="_blank" rel="noopener noreferrer">查看开源仓库 ↗</a>` : ""}
          </div>
        </div>`).join("")}
      `
    );

    drContent.addEventListener("click", (e) => {
      const b = e.target.closest("[data-copy-art]");
      if (!b) return;
      const a = cfg.articles[Number(b.dataset.copyArt)];
      if (a) copyText(a.prompt, "提示词已复制");
    });
  }

  /* 全局点击委托 */
  document.addEventListener("click", (e) => {
    const ppt = e.target.closest("[data-open-ppt]");
    if (ppt) return openPptLightbox(ppt.dataset.openPpt);

    const vid = e.target.closest("[data-open-video]");
    if (vid) return openVideoLightbox(vid.dataset.openVideo);

    const reel = e.target.closest("[data-open-reel]");
    if (reel) return openReelLightbox(reel.dataset.openReel);
    const gv = e.target.closest("[data-game-video]");
    if (gv) return openGameVideo(gv.dataset.gameVideo);

    const dr = e.target.closest("[data-drawer]");
    if (dr) {
      if (dr.dataset.drawer === "courses") return showCoursesDrawer();
      if (dr.dataset.drawer === "tools") return showToolsDrawer();
      if (dr.dataset.drawer === "writing") return showWritingDrawer();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lbOverlay.hidden) closeLightbox();
      if (!drOverlay.hidden) closeDrawer();
    }
    if (!lbOverlay.hidden && lbState) {
      if (e.key === "ArrowLeft") switchLbSlide(lbState.idx - 1);
      if (e.key === "ArrowRight") switchLbSlide(lbState.idx + 1);
    }
  });

  /* 移动端菜单 */
  const menuBtn = $("#menuBtn");
  const mobileNav = $("#mobileNav");
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("a", mobileNav).forEach((a) => a.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ============================================================
     10. 滚动监听（柔焦入场 + 胶囊导航滑动激活 + 拉幕示范）
     ============================================================ */
  const sections = ["intro", "ppt", "video", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    $$(".reveal").forEach((el) => revealObs.observe(el));

    const spyObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const hit = navLinks.find((l) => l.dataset.sec === en.target.id);
          if (!hit) {
            navLinks.forEach((l) => l.classList.remove("active"));
            activeNavEl = null;
            navPill.style.opacity = "0";
            return;
          }
          navLinks.forEach((l) => {
            const match = l.dataset.sec === en.target.id;
            l.classList.toggle("active", match);
            if (match) {
              activeNavEl = l;
              moveNavPill(l);
            }
          });
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px" });
    sections.forEach((s) => spyObs.observe(s));

    const curtainObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          playCurtainIntro();
          curtainObs.disconnect();
        }
      });
    }, { threshold: 0.45 });
    curtainObs.observe(curtainStage);
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
  }
})();
