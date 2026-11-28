(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =========================================================
     1. Header Scroll Blur & Mobile Hamburger Menu
     ========================================================= */
  var header = document.getElementById("site-header");
  var hamburgerBtn = document.getElementById("hamburger-btn");
  var mobileMenu = document.getElementById("mobile-menu");

  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  function setMenuOpen(isOpen) {
    if (!hamburgerBtn || !mobileMenu) return;
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.hidden = !isOpen;
  }

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener("click", function () {
      var currentlyOpen = hamburgerBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  /* =========================================================
     2. Footer Year & Copy Email Button
     ========================================================= */
  var yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var copyEmailBtn = document.getElementById("copy-email-btn");
  var copyResetTimer = null;

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      var emailText = "aimon.s@hotmail.com";

      function showCopyResult(succeeded) {
        if (succeeded) {
          copyEmailBtn.textContent = "Copied!";
        } else {
          // Copy blocked: select the address so the visitor can copy it by hand
          copyEmailBtn.textContent = "Selected, copy it";
          selectEmailText();
        }
        if (copyResetTimer) {
          window.clearTimeout(copyResetTimer);
        }
        copyResetTimer = window.setTimeout(function () {
          copyEmailBtn.textContent = "Copy Email";
        }, succeeded ? 2000 : 4000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(emailText)
          .then(function () {
            showCopyResult(true);
          })
          .catch(function () {
            showCopyResult(fallbackCopyText(emailText));
          });
      } else {
        showCopyResult(fallbackCopyText(emailText));
      }
    });
  }

  function selectEmailText() {
    var emailEl = document.getElementById("contact-email");
    var selection = window.getSelection && window.getSelection();
    if (!emailEl || !selection) return;
    var range = document.createRange();
    range.selectNodeContents(emailEl);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  // Returns true only if the browser reports the copy succeeded
  function fallbackCopyText(text) {
    var tempInput = document.createElement("textarea");
    var copied = false;
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "fixed";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(tempInput);
    return copied;
  }

  /* =========================================================
     3. Hero Typing Animation ("hi, aimon here.")
     ========================================================= */
  var prefixEl = document.getElementById("typed-prefix");
  var nameEl = document.getElementById("typed-name");
  var suffixEl = document.getElementById("typed-suffix");
  var descEl = document.getElementById("hero-description");
  var ctaEl = document.getElementById("hero-cta-wrap");

  var partPrefix = "hi, ";
  var partName = "aimon";
  var partSuffix = " here.";
  var totalLength = partPrefix.length + partName.length + partSuffix.length;

  function renderTypedText(count) {
    if (!prefixEl || !nameEl || !suffixEl) return;
    var pCount = Math.min(count, partPrefix.length);
    var nCount = Math.max(0, Math.min(count - partPrefix.length, partName.length));
    var sCount = Math.max(
      0,
      Math.min(count - partPrefix.length - partName.length, partSuffix.length)
    );

    prefixEl.textContent = partPrefix.slice(0, pCount);
    nameEl.textContent = partName.slice(0, nCount);
    suffixEl.textContent = partSuffix.slice(0, sCount);
  }

  function revealHeroFollowUp() {
    if (descEl) descEl.classList.add("visible");
    if (ctaEl) ctaEl.classList.add("visible");
  }

  if (prefersReducedMotion) {
    renderTypedText(totalLength);
    revealHeroFollowUp();
  } else {
    var currentIndex = 0;
    var typingInterval = window.setInterval(function () {
      currentIndex += 1;
      renderTypedText(currentIndex);
      if (currentIndex >= totalLength) {
        window.clearInterval(typingInterval);
        revealHeroFollowUp();
      }
    }, 120);
  }

  /* =========================================================
     4. Scroll Reveal + 100ms Staggered List Items
     ========================================================= */
  var revealSections = document.querySelectorAll(".reveal-section");

  revealSections.forEach(function (section) {
    var staggerItems = section.querySelectorAll(".stagger-item");
    staggerItems.forEach(function (item, idx) {
      item.style.setProperty("--stagger", String(idx));
    });
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealSections.forEach(function (section) {
      section.classList.add("in-view");
    });
  } else {
    var sectionObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealSections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* =========================================================
     5. Experience Tabs
     ========================================================= */
  var tabButtons = Array.prototype.slice.call(
    document.querySelectorAll(".tab-btn")
  );
  var tabPanels = Array.prototype.slice.call(
    document.querySelectorAll(".tab-panel")
  );

  function activateTab(tabBtn) {
    var targetKey = tabBtn.getAttribute("data-tab");

    tabButtons.forEach(function (btn) {
      var isSelected = btn === tabBtn;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });

    tabPanels.forEach(function (panel) {
      var match = panel.id === "panel-" + targetKey;
      panel.classList.toggle("active", match);
      panel.hidden = !match;
    });
  }

  tabButtons.forEach(function (btn, index) {
    btn.addEventListener("click", function () {
      activateTab(btn);
    });

    btn.addEventListener("keydown", function (event) {
      var nextIndex = index;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabButtons.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else {
        return;
      }
      event.preventDefault();
      tabButtons[nextIndex].focus();
      activateTab(tabButtons[nextIndex]);
    });
  });

  /* =========================================================
     6. Featured Project Spotlight Carousel
     ========================================================= */
  var carouselWrapper = document.getElementById("project-carousel");
  var spotlightTrack = document.getElementById("spotlight-track");
  var prevSlideBtn = document.getElementById("carousel-prev");
  var nextSlideBtn = document.getElementById("carousel-next");

  if (carouselWrapper && spotlightTrack) {
    var slides = Array.prototype.slice.call(
      spotlightTrack.querySelectorAll(".spotlight-slide")
    );
    var indicators = Array.prototype.slice.call(
      carouselWrapper.querySelectorAll(".carousel-indicator")
    );
    var activeSlide = 0;
    var slideCount = slides.length;
    var autoPlayTimer = null;
    var touchStartX = 0;

    function goToSlide(nextIdx) {
      if (slideCount === 0) return;
      activeSlide = (nextIdx + slideCount) % slideCount;
      spotlightTrack.style.transform =
        "translateX(-" + activeSlide * 100 + "%)";

      slides.forEach(function (slide, idx) {
        var isHidden = idx !== activeSlide;
        slide.setAttribute("aria-hidden", String(isHidden));
        // inert removes off-screen slides' links from the tab order
        slide.inert = isHidden;
      });

      indicators.forEach(function (dot, idx) {
        var isCurrent = idx === activeSlide;
        dot.classList.toggle("active", isCurrent);
        dot.setAttribute("aria-current", String(isCurrent));
      });
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        window.clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    function startAutoPlay() {
      if (prefersReducedMotion || slideCount < 2) return;
      stopAutoPlay();
      autoPlayTimer = window.setInterval(function () {
        goToSlide(activeSlide + 1);
      }, 5000);
    }

    if (prevSlideBtn) {
      prevSlideBtn.addEventListener("click", function () {
        goToSlide(activeSlide - 1);
        startAutoPlay();
      });
    }

    if (nextSlideBtn) {
      nextSlideBtn.addEventListener("click", function () {
        goToSlide(activeSlide + 1);
        startAutoPlay();
      });
    }

    indicators.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var idx = Number(dot.getAttribute("data-slide"));
        if (!Number.isNaN(idx)) {
          goToSlide(idx);
          startAutoPlay();
        }
      });
    });

    carouselWrapper.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToSlide(activeSlide - 1);
        startAutoPlay();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToSlide(activeSlide + 1);
        startAutoPlay();
      }
    });

    carouselWrapper.addEventListener("mouseenter", stopAutoPlay);
    carouselWrapper.addEventListener("mouseleave", startAutoPlay);
    carouselWrapper.addEventListener("focusin", stopAutoPlay);
    carouselWrapper.addEventListener("focusout", startAutoPlay);

    spotlightTrack.addEventListener(
      "touchstart",
      function (event) {
        if (event.touches && event.touches.length > 0) {
          touchStartX = event.touches[0].clientX;
          stopAutoPlay();
        }
      },
      { passive: true }
    );

    spotlightTrack.addEventListener(
      "touchend",
      function (event) {
        if (event.changedTouches && event.changedTouches.length > 0) {
          var deltaX = event.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 40) {
            goToSlide(deltaX < 0 ? activeSlide + 1 : activeSlide - 1);
          }
          startAutoPlay();
        }
      },
      { passive: true }
    );

    goToSlide(0);
    startAutoPlay();
  }

  /* =========================================================
     7. Animated Interactive ASCII Portrait (/assets/profile.webp)
     ========================================================= */
  var canvas = document.getElementById("ascii-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var ASCII_CHARS = " .:-=+*#%@";
  var SETTLE_DURATION = 3000;
  var POINTER_SMOOTHING = 0.15;

  var displaySize = 400;
  var particles = [];
  var animStartTime = null;
  var rafId = null;

  var pointerTarget = { x: -9999, y: -9999, active: false };
  var pointerSmooth = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, vx: 0, vy: 0 };
  var hoverWeight = 0;

  function getTargetCanvasSize() {
    var vw = window.innerWidth;
    if (vw <= 560) return 220;
    if (vw <= 960) return 280;
    return 400;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  var PROFILE_FALLBACK_DATA_URI =
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/wAALCABAAEABAREA/8QAGgAAAgMBAQAAAAAAAAAAAAAABAUCAwYHAf/EADEQAAIBAwIEBAQFBQAAAAAAAAECAwAEEQUSEyExQQZRYXEUIjKxI4GRocFCUmJy0f/aAAgBAQAAPwDj4FSC1ILU0hZwSByXqT2qaWjSIzI8Rx24gBPsDXjwPExSRGRh1BGKgY6gUxXiirFWiIbfeNzHao7mnkPgvWL62FwIFghIynG6kee3t+dIr/SLnTZds7D0Iqq3kM0ohJLZ5Jnt5CixBleQ50PLHtJFVomavSLNPNOtoINXtkuk4kVvCtxNHvClyeYUZ69ifY10fUfFOnxaTbz8GZvil/DVAC33rnfiVkvUIVHRvqUOBk/oTWQR2ikDqcMhBHuK11/YGCfcoO2RVkX/AFYZH3pZcW+4lgKCi5Ufaw8aQIAST2Hf0rc6Fp+lz6/r812A3w8q248wFXaQPcjFe3VxpM/iyx09HiEcMXDRV6RucnpSjxPY6ZpAk+HXdK5LMxbuawJ+Z3aumarZiHSdIuB86z6ZA5I8wuD9qzFwo54PKksXWtD4YRW1y1LAFY34jA9wvP8AivNB1j4fxBcm4lKJqEueJ/a5OQf3Ip9rNtex3iXLybTnnMyR5x58hn9ax/iPUo7m9k4MjyLnAZu9JwW2KrHl29O9dFs9UXUfBWl5+qz3Wsn3X9qQXxXeQOnUUgjbBp5oE/Dmupm+mK2ck+RPyg/vSK6bMYb/ACNG295f6urWs95K5VMoCc9O1BfCFZ2jY5253EelVSthjgY7YrReELjMV9Zk53Rb1Ht39/8AtU3E+RzwfakoNM7F+HpOoSdCQqZ8+ppOzFsjPXnRem5hdpwcMAVUep71Njw4jz+d+58qE25+Y9KJ0q8Gn6jHP/Qcq2D2NXXL4uJVJyAxwaX5olp1XTDEuQXk3HPoMfzQa9z+QpjCgSID0xVNy43Dnntih3fIqrPKiS+6NGJySOf2r//Z";

  var sourceImage = new Image();
  var usedFallbackImage = false;
  sourceImage.src = "./assets/profile.webp";

  function buildParticlesFromImage() {
    if (!sourceImage.complete || !sourceImage.naturalWidth) return;

    displaySize = getTargetCanvasSize();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var gridCols = displaySize >= 360 ? 58 : displaySize >= 260 ? 44 : 36;
    var gridRows = gridCols;
    var cellW = displaySize / gridCols;
    var cellH = displaySize / gridRows;

    var offscreen = document.createElement("canvas");
    offscreen.width = gridCols;
    offscreen.height = gridRows;
    var offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    offCtx.drawImage(sourceImage, 0, 0, gridCols, gridRows);

    var imageData;
    try {
      imageData = offCtx.getImageData(0, 0, gridCols, gridRows).data;
    } catch (err) {
      if (!usedFallbackImage) {
        usedFallbackImage = true;
        sourceImage = new Image();
        sourceImage.addEventListener("load", buildParticlesFromImage);
        sourceImage.src = PROFILE_FALLBACK_DATA_URI;
      }
      return;
    }

    particles = [];

    for (var row = 0; row < gridRows; row++) {
      for (var col = 0; col < gridCols; col++) {
        var idx = (row * gridCols + col) * 4;
        var r = imageData[idx];
        var g = imageData[idx + 1];
        var b = imageData[idx + 2];
        var a = imageData[idx + 3];

        if (a < 30) continue;

        var brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        // Treat near-black studio backdrop as empty space
        if (brightness < 0.085) continue;

        var normalized = Math.min(1, (brightness - 0.085) / 0.85);
        var charIndex = Math.min(
          ASCII_CHARS.length - 1,
          Math.max(1, Math.floor(normalized * (ASCII_CHARS.length - 1)))
        );
        var ch = ASCII_CHARS.charAt(charIndex);
        if (ch === " ") continue;

        var homeX = (col + 0.5) * cellW;
        var homeY = (row + 0.5) * cellH;
        var angle = Math.random() * Math.PI * 2;
        var scatter = 40 + Math.random() * (displaySize * 0.45);

        particles.push({
          ch: ch,
          homeX: homeX,
          homeY: homeY,
          x: homeX + Math.cos(angle) * scatter,
          y: homeY + Math.sin(angle) * scatter,
          startX: homeX + Math.cos(angle) * scatter,
          startY: homeY + Math.sin(angle) * scatter,
          vx: 0,
          vy: 0,
          energy: 0,
          baseAlpha: 0.28 + normalized * 0.68,
          delay: Math.random() * 0.22,
        });
      }
    }

    if (prefersReducedMotion) {
      drawStaticPortrait(cellH);
    } else {
      animStartTime = null;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function drawStaticPortrait(cellH) {
    var fontSize = Math.max(6, Math.round(cellH * 1.05));
    ctx.clearRect(0, 0, displaySize, displaySize);
    ctx.font = fontSize + 'px Consolas, Monaco, "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      ctx.fillStyle = "rgba(100, 255, 218, " + p.baseAlpha.toFixed(3) + ")";
      ctx.fillText(p.ch, p.homeX, p.homeY);
    }
  }

  function triggerRippleBurst(cx, cy, radius, power) {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var dx = p.x - cx;
      var dy = p.y - cy;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < radius && dist > 0.001) {
        var falloff = 0.5 * (1 + Math.cos((Math.PI * dist) / radius));
        var impulse = falloff * power;
        p.vx += (dx / dist) * impulse;
        p.vy += (dy / dist) * impulse;
        p.energy = Math.min(1, p.energy + falloff);
      }
    }
  }

  function renderFrame(timestamp) {
    if (animStartTime === null) {
      animStartTime = timestamp;
    }

    var elapsed = timestamp - animStartTime;
    var globalProgress = Math.min(1, elapsed / SETTLE_DURATION);
    var repulseRadius = Math.max(48, Math.round(displaySize * 0.18));

    // Smooth hover presence so pointer exit glides away cleanly
    var targetWeight = pointerTarget.active ? 1 : 0;
    hoverWeight += (targetWeight - hoverWeight) * 0.12;

    if (pointerTarget.active) {
      if (pointerSmooth.x < -1000) {
        pointerSmooth.x = pointerTarget.x;
        pointerSmooth.y = pointerTarget.y;
        pointerSmooth.prevX = pointerTarget.x;
        pointerSmooth.prevY = pointerTarget.y;
        pointerSmooth.vx = 0;
        pointerSmooth.vy = 0;
      } else {
        pointerSmooth.prevX = pointerSmooth.x;
        pointerSmooth.prevY = pointerSmooth.y;
        pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * POINTER_SMOOTHING;
        pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * POINTER_SMOOTHING;
        pointerSmooth.vx = pointerSmooth.x - pointerSmooth.prevX;
        pointerSmooth.vy = pointerSmooth.y - pointerSmooth.prevY;
      }
    } else {
      pointerSmooth.vx *= 0.85;
      pointerSmooth.vy *= 0.85;
      if (hoverWeight < 0.01) {
        pointerSmooth.x = -9999;
        pointerSmooth.y = -9999;
      }
    }

    var pointerSpeed = Math.min(
      14,
      Math.sqrt(
        pointerSmooth.vx * pointerSmooth.vx + pointerSmooth.vy * pointerSmooth.vy
      )
    );

    var gridCount = displaySize >= 360 ? 58 : displaySize >= 260 ? 44 : 36;
    var cellH = displaySize / gridCount;
    var fontSize = Math.max(6, Math.round(cellH * 1.08));

    ctx.clearRect(0, 0, displaySize, displaySize);
    ctx.font = fontSize + 'px Consolas, Monaco, "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    var spring = 0.08;
    var friction = 0.84;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      var localT = Math.max(
        0,
        Math.min(1, (globalProgress - p.delay) / (1 - p.delay))
      );
      var eased = easeOutCubic(localT);

      var anchorX = p.startX + (p.homeX - p.startX) * eased;
      var anchorY = p.startY + (p.homeY - p.startY) * eased;

      if (hoverWeight > 0.01 && pointerSmooth.x > -1000 && localT > 0.35) {
        var dx = p.x - pointerSmooth.x;
        var dy = p.y - pointerSmooth.y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < repulseRadius && dist > 0.001) {
          // Smooth cosine bell curve for liquid parting motion
          var falloff = 0.5 * (1 + Math.cos((Math.PI * dist) / repulseRadius));
          var nx = dx / dist;
          var ny = dy / dist;
          var push = falloff * (2.2 + pointerSpeed * 0.22) * hoverWeight;
          p.vx += nx * push + pointerSmooth.vx * falloff * 0.24 * hoverWeight;
          p.vy += ny * push + pointerSmooth.vy * falloff * 0.24 * hoverWeight;
          p.energy = Math.min(1, Math.max(p.energy, falloff * hoverWeight));
        }
      }

      // Unified fluid spring-back to portrait anchor
      p.vx += (anchorX - p.x) * spring;
      p.vy += (anchorY - p.y) * spring;
      p.vx *= friction;
      p.vy *= friction;
      p.x += p.vx;
      p.y += p.vy;
      p.energy *= 0.9;

      var alpha = Math.max(
        0.08,
        Math.min(1, p.baseAlpha * eased + p.energy * 0.65)
      );

      // Strictly pure mint rgba(100, 255, 218, alpha)
      ctx.fillStyle = "rgba(100, 255, 218, " + alpha.toFixed(3) + ")";
      ctx.fillText(p.ch, p.x, p.y);
    }

    if (!canvasOnScreen || document.hidden) {
      // Pause while off-screen; resumeAnimation() restarts the loop
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(renderFrame);
  }

  var canvasOnScreen = true;

  function resumeAnimation() {
    if (prefersReducedMotion || rafId || particles.length === 0) return;
    if (!canvasOnScreen || document.hidden) return;
    rafId = requestAnimationFrame(renderFrame);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      canvasOnScreen = entries[0].isIntersecting;
      resumeAnimation();
    }).observe(canvas);
  }

  document.addEventListener("visibilitychange", resumeAnimation);

  function updatePointerFromClient(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerTarget.x = ((clientX - rect.left) / rect.width) * displaySize;
    pointerTarget.y = ((clientY - rect.top) / rect.height) * displaySize;
    pointerTarget.active = true;
  }

  canvas.addEventListener("mousemove", function (event) {
    updatePointerFromClient(event.clientX, event.clientY);
  });

  canvas.addEventListener("mouseleave", function () {
    pointerTarget.active = false;
  });

  canvas.addEventListener("click", function (event) {
    if (prefersReducedMotion) return;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var cx = ((event.clientX - rect.left) / rect.width) * displaySize;
    var cy = ((event.clientY - rect.top) / rect.height) * displaySize;
    triggerRippleBurst(cx, cy, Math.max(70, displaySize * 0.28), 11);
  });

  canvas.addEventListener(
    "touchstart",
    function (event) {
      if (event.touches && event.touches.length > 0) {
        updatePointerFromClient(
          event.touches[0].clientX,
          event.touches[0].clientY
        );
        if (!prefersReducedMotion) {
          triggerRippleBurst(
            pointerTarget.x,
            pointerTarget.y,
            Math.max(60, displaySize * 0.26),
            9
          );
        }
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    function (event) {
      if (event.touches && event.touches.length > 0) {
        updatePointerFromClient(
          event.touches[0].clientX,
          event.touches[0].clientY
        );
      }
    },
    { passive: true }
  );

  canvas.addEventListener("touchend", function () {
    pointerTarget.active = false;
  });

  canvas.addEventListener("touchcancel", function () {
    pointerTarget.active = false;
  });

  var lastViewportSize = getTargetCanvasSize();
  window.addEventListener("resize", function () {
    var nextSize = getTargetCanvasSize();
    if (nextSize !== lastViewportSize) {
      lastViewportSize = nextSize;
      buildParticlesFromImage();
    }
  });

  if (sourceImage.complete) {
    buildParticlesFromImage();
  } else {
    sourceImage.addEventListener("load", buildParticlesFromImage);
  }
})();
