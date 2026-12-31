(() => {
  const hueDistribution = [
    { name: "Blue", pct: 65.7, color: "#3185FF", note: "Anchor hue across both legs and inner curve" },
    { name: "Red / Orange", pct: 12.5, color: "#EC5643", note: "Warm upper-right flare and peak energy" },
    { name: "Green", pct: 6.5, color: "#87BB62", note: "Upper-left outer shoulder transition" },
    { name: "Cyan / Teal", pct: 5.9, color: "#2D8FE2", note: "Bridge between green crown and blue leg" },
    { name: "Yellow / Amber", pct: 5.3, color: "#E3B026", note: "Top crest highlight at the apex" },
    { name: "Violet / Magenta", pct: 4.1, color: "#6A6FC9", note: "Soft transition linking coral edge to blue leg" }
  ];

  const paletteSwatches = [
    { name: "Peak Blue", hex: "#3185FF", role: "Primary leg & arch peak" },
    { name: "Left Mid Cyan", hex: "#2D8FE2", role: "Lower-left transition" },
    { name: "Peak Green", hex: "#94C657", role: "Crown left accent" },
    { name: "Upper-Left Edge", hex: "#82C464", role: "Outer left shoulder" },
    { name: "Peak Yellow", hex: "#E3B026", role: "Apex warm crest" },
    { name: "Apex Amber", hex: "#E88333", role: "Top center pixel (268, 102)" },
    { name: "Peak Coral", hex: "#F44E3E", role: "Crown right vivid peak" },
    { name: "Mean Opaque", hex: "#6089C1", role: "Average RGB across icon" }
  ];

  const samplePins = [
    { id: "apex-top", name: "Apex Top", x: 268, y: 102, hex: "#E88333", rgb: "232, 131, 51" },
    { id: "upper-left", name: "Upper-Left Edge", x: 182, y: 173, hex: "#82C464", rgb: "130, 196, 100" },
    { id: "upper-right", name: "Upper-Right Edge", x: 356, y: 173, hex: "#DE525A", rgb: "222, 82, 90" },
    { id: "mid-center", name: "Mid Center Blend", x: 268, y: 193, hex: "#598DB9", rgb: "89, 141, 185" },
    { id: "arch-bottom", name: "Inner Arch Curve", x: 268, y: 265, hex: "#3287FB", rgb: "50, 135, 251" },
    { id: "left-leg", name: "Left Leg Mid", x: 156, y: 314, hex: "#2D8FE2", rgb: "45, 143, 226" },
    { id: "right-leg", name: "Right Leg Mid", x: 380, y: 314, hex: "#4F8CFA", rgb: "79, 140, 250" },
    { id: "left-foot", name: "Left Foot Tip", x: 88, y: 443, hex: "#3088FA", rgb: "48, 136, 250" },
    { id: "right-foot", name: "Right Foot Tip", x: 448, y: 443, hex: "#3287FF", rgb: "50, 135, 255" }
  ];

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2000);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      showToast(successMsg);
    } catch {
      showToast("Copy failed — please select manually");
    }
  }

  // Mobile nav toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero surface switcher
  const heroStage = document.getElementById("hero-stage");
  const stageCaption = document.getElementById("stage-caption");
  const surfaceLabels = {
    light: "Preview: #FFFFFF canvas",
    dark: "Preview: #0F172A canvas",
    checker: "Preview: Alpha transparency"
  };

  document.querySelectorAll("[data-surface-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const surface = btn.getAttribute("data-surface-btn");
      if (!heroStage || !surface) return;
      heroStage.setAttribute("data-surface", surface);
      if (stageCaption) stageCaption.textContent = surfaceLabels[surface] || "";
      document.querySelectorAll("[data-surface-btn]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });

  // Render Hue Spectrum Bar & Legend
  const spectrumBar = document.getElementById("spectrum-bar");
  const spectrumLegend = document.getElementById("spectrum-legend");
  const spectrumReadout = document.getElementById("spectrum-readout");
  const defaultReadout = "Mean RGB: #6089C1 (100% opaque area)";

  function highlightHue(index) {
    if (spectrumReadout) {
      if (index === null) {
        spectrumReadout.textContent = defaultReadout;
      } else {
        const item = hueDistribution[index];
        spectrumReadout.textContent = `${item.name}: ${item.pct.toFixed(1)}% — ${item.note}`;
      }
    }
    if (spectrumLegend) {
      spectrumLegend.querySelectorAll(".legend-item").forEach((el, idx) => {
        el.classList.toggle("is-active", idx === index);
      });
    }
  }

  if (spectrumBar && spectrumLegend) {
    hueDistribution.forEach((item, idx) => {
      const seg = document.createElement("button");
      seg.type = "button";
      seg.className = "spectrum-seg";
      seg.style.width = `${item.pct}%`;
      seg.style.background = item.color;
      seg.setAttribute("aria-label", `${item.name}: ${item.pct}%`);
      seg.addEventListener("mouseenter", () => highlightHue(idx));
      seg.addEventListener("focus", () => highlightHue(idx));
      seg.addEventListener("click", () => highlightHue(idx));
      spectrumBar.appendChild(seg);

      const legendBtn = document.createElement("button");
      legendBtn.type = "button";
      legendBtn.className = "legend-item";
      legendBtn.innerHTML = `
        <span class="legend-head">
          <span class="legend-dot" style="background:${item.color}"></span>
          <span>${item.name}</span>
        </span>
        <span class="legend-pct">${item.pct.toFixed(1)}%</span>
      `;
      legendBtn.addEventListener("mouseenter", () => highlightHue(idx));
      legendBtn.addEventListener("focus", () => highlightHue(idx));
      legendBtn.addEventListener("click", () => highlightHue(idx));
      spectrumLegend.appendChild(legendBtn);
    });

    const panel = spectrumBar.closest(".spectrum-panel");
    if (panel) {
      panel.addEventListener("mouseleave", () => highlightHue(null));
    }
  }

  // Render Palette Swatches
  const swatchesGrid = document.getElementById("swatches-grid");
  if (swatchesGrid) {
    paletteSwatches.forEach((swatch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-card";
      btn.setAttribute("aria-label", `Copy ${swatch.name} hex ${swatch.hex}`);
      btn.innerHTML = `
        <div class="swatch-color" style="background:${swatch.hex}">
          <span class="swatch-copy-hint">Copy</span>
        </div>
        <div class="swatch-meta">
          <div class="swatch-name">${swatch.name}</div>
          <div class="swatch-hex">${swatch.hex}</div>
          <div class="swatch-role">${swatch.role}</div>
        </div>
      `;
      btn.addEventListener("click", () => {
        copyText(swatch.hex, `Copied ${swatch.hex}`);
      });
      swatchesGrid.appendChild(btn);
    });
  }

  // Copy CSS tokens buttons
  const cssCodeEl = document.getElementById("css-tokens-code");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const heroCopyCssBtn = document.getElementById("hero-copy-css-btn");

  [copyCodeBtn, heroCopyCssBtn].forEach((button) => {
    if (!button || !cssCodeEl) return;
    button.addEventListener("click", () => {
      copyText(cssCodeEl.textContent || "", "Copied palette CSS variables");
    });
  });

  // Geometry Inspector Pins
  const pinsContainer = document.getElementById("overlay-pins");
  const readoutSwatch = document.getElementById("readout-swatch");
  const readoutTitle = document.getElementById("readout-title");
  const readoutHex = document.getElementById("readout-hex");
  const readoutRgb = document.getElementById("readout-rgb");
  const readoutCoord = document.getElementById("readout-coord");

  function selectPin(pin) {
    if (readoutSwatch) readoutSwatch.style.background = pin.hex;
    if (readoutTitle) readoutTitle.textContent = pin.name;
    if (readoutHex) readoutHex.textContent = pin.hex;
    if (readoutRgb) readoutRgb.textContent = pin.rgb;
    if (readoutCoord) readoutCoord.textContent = `(${pin.x}, ${pin.y})`;
    document.querySelectorAll(".sample-pin").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.pinId === pin.id);
    });
  }

  if (pinsContainer) {
    samplePins.forEach((pin, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sample-pin" + (idx === 0 ? " is-active" : "");
      btn.dataset.pinId = pin.id;
      btn.style.left = `${(pin.x / 540) * 100}%`;
      btn.style.top = `${(pin.y / 540) * 100}%`;
      btn.style.background = pin.hex;
      btn.setAttribute("aria-label", `${pin.name} at (${pin.x}, ${pin.y}): ${pin.hex}`);
      btn.addEventListener("click", () => {
        selectPin(pin);
        copyText(pin.hex, `${pin.name}: copied ${pin.hex}`);
      });
      btn.addEventListener("mouseenter", () => selectPin(pin));
      btn.addEventListener("focus", () => selectPin(pin));
      pinsContainer.appendChild(btn);
    });
  }

  // Layer toggles
  document.querySelectorAll("[data-layer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-layer");
      const layer = targetId ? document.getElementById(targetId) : null;
      if (!layer) return;
      const active = btn.classList.toggle("is-active");
      btn.setAttribute("aria-pressed", String(active));
      layer.classList.toggle("is-hidden", !active);
    });
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }
})();
