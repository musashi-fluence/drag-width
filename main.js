const { getLanguage, MarkdownView, Menu, Platform, Plugin } = require("obsidian");

const UNITS = {
  "%": { label: "responsive", icon: "percent", fallback: 70, min: 20, step: 5, round: 1, presets: [60, 70, 80, 90] },
  px: { label: "fixed", icon: "ruler", fallback: 700, min: 320, step: 50, round: 10, presets: [700, 900, 1100, 1400] },
};
const FULL = "full";
const STANDARD = "standard";
const OBSIDIAN_WIDTH = 700;
const HANDLE_OFFSET = 22;
const HANDLE_SIZE = 16;
const DRAG_THRESHOLD = 3;
const SNAP_STANDARD = 12;
const SNAP_FULL = 24;
const ANIMATION_MS = 200;

const LOCALES = {
  en: {
    ribbon: "Change note width",
    widen: "Increase width",
    narrow: "Decrease width",
    toggleFull: "Toggle full width",
    responsive: "Relative (%)",
    fixed: "Fixed (px)",
    reset: "Reset to default width",
    full: "Full width",
    standard: "Default",
    setStandard: "Set current width as default",
    clearStandard: "Clear saved default",
    status: "Width {value}",
    support: "Support development",
  },
  ja: {
    ribbon: "ノートの幅を変更",
    widen: "幅を広げる",
    narrow: "幅を狭める",
    toggleFull: "全幅を切り替える",
    responsive: "割合（%）",
    fixed: "固定（px）",
    reset: "デフォルトの幅に戻す",
    full: "全幅",
    standard: "デフォルト",
    setStandard: "現在の幅をデフォルトに設定",
    clearStandard: "デフォルト設定を解除",
    status: "幅 {value}",
    support: "開発を支援",
  },
  zh: {
    ribbon: "更改笔记宽度",
    widen: "增加宽度",
    narrow: "减小宽度",
    toggleFull: "切换全宽",
    responsive: "比例（%）",
    fixed: "固定（px）",
    reset: "恢复默认宽度",
    full: "全宽",
    standard: "默认",
    setStandard: "将当前宽度设为默认",
    clearStandard: "清除自定义默认值",
    status: "宽度 {value}",
    support: "支持开发",
  },
  "zh-TW": {
    ribbon: "變更筆記寬度",
    widen: "增加寬度",
    narrow: "減少寬度",
    toggleFull: "切換全寬",
    responsive: "比例（%）",
    fixed: "固定（px）",
    reset: "還原預設寬度",
    full: "全寬",
    standard: "預設",
    setStandard: "將目前寬度設為預設",
    clearStandard: "清除自訂預設值",
    status: "寬度 {value}",
    support: "支持開發",
  },
  ko: {
    ribbon: "노트 너비 변경",
    widen: "너비 늘리기",
    narrow: "너비 줄이기",
    toggleFull: "전체 너비 전환",
    responsive: "비율 (%)",
    fixed: "고정 (px)",
    reset: "기본 너비로 재설정",
    full: "전체 너비",
    standard: "기본값",
    setStandard: "현재 너비를 기본값으로 설정",
    clearStandard: "저장된 기본값 지우기",
    status: "너비 {value}",
    support: "개발 후원하기",
  },
  es: {
    ribbon: "Cambiar ancho de la nota",
    widen: "Aumentar ancho",
    narrow: "Reducir ancho",
    toggleFull: "Alternar ancho completo",
    responsive: "Relativo (%)",
    fixed: "Fijo (px)",
    reset: "Restablecer ancho predeterminado",
    full: "Ancho completo",
    standard: "Predeterminado",
    setStandard: "Establecer como predeterminado",
    clearStandard: "Borrar predeterminado guardado",
    status: "Ancho {value}",
    support: "Apoyar el desarrollo",
  },
  fr: {
    ribbon: "Modifier la largeur de la note",
    widen: "Augmenter la largeur",
    narrow: "Réduire la largeur",
    toggleFull: "Basculer en pleine largeur",
    responsive: "Relative (%)",
    fixed: "Fixe (px)",
    reset: "Rétablir la largeur par défaut",
    full: "Pleine largeur",
    standard: "Par défaut",
    setStandard: "Définir comme largeur par défaut",
    clearStandard: "Effacer la valeur par défaut",
    status: "Largeur {value}",
    support: "Soutenir le développement",
  },
  de: {
    ribbon: "Notizbreite ändern",
    widen: "Breite vergrößern",
    narrow: "Breite verkleinern",
    toggleFull: "Volle Breite umschalten",
    responsive: "Relativ (%)",
    fixed: "Fest (px)",
    reset: "Auf Standardbreite zurücksetzen",
    full: "Volle Breite",
    standard: "Standard",
    setStandard: "Als Standard festlegen",
    clearStandard: "Gespeicherten Standard löschen",
    status: "Breite {value}",
    support: "Entwicklung unterstützen",
  },
  "pt-BR": {
    ribbon: "Alterar largura da nota",
    widen: "Aumentar largura",
    narrow: "Diminuir largura",
    toggleFull: "Alternar largura total",
    responsive: "Relativa (%)",
    fixed: "Fixa (px)",
    reset: "Restaurar largura padrão",
    full: "Largura total",
    standard: "Padrão",
    setStandard: "Definir como padrão",
    clearStandard: "Limpar padrão salvo",
    status: "Largura {value}",
    support: "Apoiar o desenvolvimento",
  },
  ru: {
    ribbon: "Изменить ширину заметки",
    widen: "Увеличить ширину",
    narrow: "Уменьшить ширину",
    toggleFull: "Переключить полную ширину",
    responsive: "Относительная (%)",
    fixed: "Фиксированная (px)",
    reset: "Вернуть ширину по умолчанию",
    full: "Полная ширина",
    standard: "По умолчанию",
    setStandard: "Задать как ширину по умолчанию",
    clearStandard: "Сбросить значение по умолчанию",
    status: "Ширина {value}",
    support: "Поддержать разработку",
  },
};

const resolveLocale = () => {
  const code = getLanguage();
  const base = code.split("-")[0];
  return LOCALES[code] ?? LOCALES[base] ?? (base === "pt" ? LOCALES["pt-BR"] : LOCALES.en);
};

module.exports = class DragWidthPlugin extends Plugin {
  async onload() {
    this.locale = resolveLocale();
    const data = await this.loadData();
    const readable = this.app.vault.getConfig?.("readableLineLength") !== false;
    this.unit = data?.unit === "px" ? "px" : "%";
    this.width = readable ? data?.width ?? STANDARD : FULL;
    this.previousWidth = data?.previousWidth ?? STANDARD;
    this.standard = data?.standard ?? null;
    this.hosts = new Map();

    this.statusEl = this.addStatusBarItem();
    this.statusEl.addClass("drag-width-status", "mod-clickable");
    this.registerDomEvent(this.statusEl, "click", (event) => this.openMenu(event));
    this.addRibbonIcon("move-horizontal", this.t("ribbon"), (event) => this.openMenu(event));

    this.addCommand({ id: "widen", name: this.t("widen"), callback: () => this.nudge(1) });
    this.addCommand({ id: "narrow", name: this.t("narrow"), callback: () => this.nudge(-1) });
    this.addCommand({ id: "toggle-full", name: this.t("toggleFull"), callback: () => this.toggleFull() });
    this.addCommand({ id: "reset", name: this.t("reset"), callback: () => this.reset() });

    this.updateStatus();
    this.registerEvent(this.app.workspace.on("layout-change", () => this.refresh()));
    this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.refresh()));
    this.app.workspace.onLayoutReady(() => this.refresh());
  }

  onunload() {
    for (const el of [...this.hosts.keys()]) this.detach(el);
  }

  t(key, value = "") {
    return this.locale[key].replace("{value}", value);
  }

  openMenu(event) {
    const menu = new Menu();
    for (const unit of Object.keys(UNITS)) {
      menu.addItem((item) =>
        item
          .setTitle(this.t(UNITS[unit].label))
          .setIcon(UNITS[unit].icon)
          .setChecked(this.unit === unit)
          .onClick(() => {
            this.setUnit(unit);
            window.setTimeout(() => this.openMenu(event), 0);
          })
      );
    }
    menu.addSeparator();
    for (const width of UNITS[this.unit].presets) {
      menu.addItem((item) =>
        item
          .setTitle(`${width}${this.unit}`)
          .setChecked(this.width === width)
          .onClick(() => this.setWidth(width))
      );
    }
    menu.addSeparator();
    menu.addItem((item) =>
      item.setTitle(this.t("full")).setChecked(this.width === FULL).onClick(() => this.toggleFull())
    );
    menu.addItem((item) => item.setTitle(this.t("reset")).setChecked(this.width === STANDARD).onClick(() => this.reset()));
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle(this.t("setStandard"))
        .setDisabled(typeof this.width !== "number")
        .onClick(() => this.setStandard({ width: this.width, unit: this.unit }))
    );
    if (this.standard) {
      menu.addItem((item) => item.setTitle(this.t("clearStandard")).onClick(() => this.setStandard(null)));
    }
    const { fundingUrl } = this.manifest;
    if (fundingUrl) {
      menu.addSeparator();
      menu.addItem((item) =>
        item.setTitle(this.t("support")).setIcon("coffee").onClick(() => window.open(fundingUrl))
      );
    }
    menu.showAtMouseEvent(event);
  }

  refresh() {
    const active = new Set();
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (leaf.view instanceof MarkdownView) active.add(leaf.view.contentEl);
    });
    for (const el of [...this.hosts.keys()]) {
      if (!active.has(el)) this.detach(el);
    }
    for (const el of active) {
      if (!this.hosts.has(el)) this.attach(el);
      this.observe(el);
      this.applyTo(el);
    }
  }

  attach(el) {
    el.classList.add("drag-width-host");
    const host = { handles: [], observer: new ResizeObserver(() => this.position(el)) };
    this.hosts.set(el, host);
    if (Platform.isMobile) return;
    for (const side of [-1, 1]) {
      const handle = el.ownerDocument.createElement("div");
      handle.className = `drag-width-handle ${side < 0 ? "mod-left" : "mod-right"}`;
      handle.addEventListener("dblclick", () => this.toggleStandard());
      handle.addEventListener("pointerdown", (event) => this.startDrag(event, el, handle, side));
      handle.addEventListener(
        "wheel",
        (event) => this.findSizer(el)?.parentElement.scrollBy(0, event.deltaY),
        { passive: true }
      );
      el.appendChild(handle);
      host.handles.push({ handle, side });
    }
  }

  detach(el) {
    const host = this.hosts.get(el);
    window.clearTimeout(host.timer);
    host.observer.disconnect();
    host.handles.forEach(({ handle }) => handle.remove());
    el.classList.remove("drag-width-host", "is-width-dragging", "is-width-animating");
    el.style.removeProperty("--file-line-width");
    this.hosts.delete(el);
  }

  observe(el) {
    const { observer } = this.hosts.get(el);
    observer.disconnect();
    observer.observe(el);
    el.querySelectorAll(".cm-sizer, .markdown-preview-sizer").forEach((sizer) => observer.observe(sizer));
  }

  findSizer(el) {
    return [...el.querySelectorAll(".cm-sizer, .markdown-preview-sizer")].find(
      (sizer) => sizer.getBoundingClientRect().width > 0
    );
  }

  availableWidth(sizer) {
    const parent = sizer.parentElement;
    const style = getComputedStyle(parent);
    return parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  }

  position(el) {
    const host = this.hosts.get(el);
    const sizer = this.findSizer(el);
    if (!host) return;
    const base = el.getBoundingClientRect();
    const rect = sizer?.getBoundingClientRect();
    for (const { handle, side } of host.handles) {
      handle.style.display = rect ? "" : "none";
      if (!rect) continue;
      const left =
        side < 0
          ? rect.left - base.left - HANDLE_OFFSET - HANDLE_SIZE
          : rect.right - base.left + HANDLE_OFFSET;
      handle.style.left = `${Math.max(0, Math.min(left, base.width - HANDLE_SIZE))}px`;
    }
  }

  applyTo(el) {
    const { width, unit } = this.width === STANDARD ? this.standard ?? {} : this;
    if (width) el.style.setProperty("--file-line-width", width === FULL ? "100%" : `${width}${unit}`);
    else el.style.removeProperty("--file-line-width");
    this.position(el);
  }

  animate(el) {
    const host = this.hosts.get(el);
    window.clearTimeout(host.timer);
    el.classList.add("is-width-animating");
    host.timer = window.setTimeout(() => el.classList.remove("is-width-animating"), ANIMATION_MS + 50);
  }

  startDrag(event, el, handle, side) {
    const sizer = this.findSizer(el);
    if (event.button !== 0 || !sizer) return;
    event.preventDefault();
    const doc = el.ownerDocument;
    const win = doc.defaultView;
    const startX = event.clientX;
    const startWidth = sizer.getBoundingClientRect().width;
    const available = this.availableWidth(sizer);
    const unitPixels = this.pixelsPerUnit(sizer);
    const { min } = UNITS[this.unit];
    const standardPixels = this.standardPixels(sizer);
    const minPixels = min * unitPixels;
    let clientX = startX;
    let frame = 0;
    let label = null;
    let next = this.width;

    const render = () => {
      frame = 0;
      let pixels = Math.min(available, Math.max(minPixels, startWidth + (clientX - startX) * side * 2));
      let snapped = true;
      if (pixels >= available - SNAP_FULL) {
        pixels = available;
        next = FULL;
      } else if (Math.abs(pixels - standardPixels) <= SNAP_STANDARD) {
        pixels = standardPixels;
        next = STANDARD;
      } else {
        next = this.fromPixels(pixels, sizer);
        snapped = false;
      }
      el.style.setProperty("--file-line-width", `${pixels}px`);
      label.textContent = this.formatWidth(next);
      label.classList.toggle("is-snapped", snapped);
      this.statusEl.setText(this.t("status", this.formatWidth(next)));
      this.position(el);
    };
    const move = (e) => {
      clientX = e.clientX;
      if (!label) {
        if (Math.abs(clientX - startX) < DRAG_THRESHOLD) return;
        this.enableReadableWidth();
        window.clearTimeout(this.hosts.get(el)?.timer);
        el.classList.remove("is-width-animating");
        el.classList.add("is-width-dragging");
        label = doc.createElement("div");
        label.className = "drag-width-label";
        handle.appendChild(label);
      }
      frame ||= win.requestAnimationFrame(render);
    };
    const finish = (commit) => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", cancel);
      doc.removeEventListener("keydown", keydown, true);
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
      if (frame) {
        win.cancelAnimationFrame(frame);
        render();
      }
      el.classList.remove("is-width-dragging");
      if (!label) return;
      label.remove();
      this.setWidth(commit ? next : this.width);
    };
    const up = () => finish(true);
    const cancel = () => finish(false);
    const keydown = (e) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      finish(false);
    };

    handle.setPointerCapture(event.pointerId);
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", cancel);
    doc.addEventListener("keydown", keydown, true);
  }

  activeSizer() {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    const elements = view ? [view.contentEl, ...this.hosts.keys()] : [...this.hosts.keys()];
    for (const el of elements) {
      const sizer = this.findSizer(el);
      if (sizer) return sizer;
    }
    return null;
  }

  standardPixels(sizer) {
    if (this.standard) return this.standard.width * this.pixelsPerUnit(sizer, this.standard.unit);
    const value = getComputedStyle(sizer.ownerDocument.body).getPropertyValue("--file-line-width").trim();
    return /^[\d.]+px$/.test(value) ? parseFloat(value) : OBSIDIAN_WIDTH;
  }

  pixelsPerUnit(sizer, unit = this.unit) {
    if (unit === "%") return this.availableWidth(sizer) / 100;
    return 1;
  }

  fromPixels(pixels, sizer, unit = this.unit) {
    const { round } = UNITS[unit];
    return Math.round(pixels / this.pixelsPerUnit(sizer, unit) / round) * round;
  }

  setUnit(unit) {
    if (unit === this.unit) return;
    const sizer = this.activeSizer();
    const { fallback, min } = UNITS[unit];
    const convert = (width) => {
      if (typeof width !== "number") return width;
      if (!sizer) return fallback;
      const pixels = Math.min(width * this.pixelsPerUnit(sizer), this.availableWidth(sizer));
      return Math.max(min, this.fromPixels(pixels, sizer, unit));
    };
    const width = convert(this.width);
    const previousWidth = convert(this.previousWidth);
    this.unit = unit;
    this.previousWidth = previousWidth;
    this.setWidth(width);
  }

  formatWidth(width = this.width) {
    if (width === FULL) return this.t("full");
    if (width === STANDARD) {
      return this.standard ? `${this.t("standard")} ${this.standard.width}${this.standard.unit}` : this.t("standard");
    }
    return `${width}${this.unit}`;
  }

  nudge(direction) {
    if (this.width === FULL && direction > 0) return;
    const { step, fallback, round } = UNITS[this.unit];
    const sizer = this.activeSizer();
    const unitPixels = sizer ? this.pixelsPerUnit(sizer) : 1;
    const limit = sizer ? this.availableWidth(sizer) / unitPixels : Infinity;
    let current = this.width;
    if (current === STANDARD) current = sizer ? this.standardPixels(sizer) / unitPixels : fallback;
    if (current === FULL) current = sizer ? limit : fallback;
    const next = Math.round((Math.min(current, limit) + step * direction) / round) * round;
    this.setWidth(next >= limit ? FULL : next);
  }

  reset() {
    this.setWidth(STANDARD);
  }

  setStandard(standard) {
    this.standard = standard;
    this.setWidth(STANDARD);
  }

  toggleStandard() {
    this.setWidth(this.width === STANDARD ? FULL : STANDARD);
  }

  toggleFull() {
    this.setWidth(this.width === FULL ? this.previousWidth : FULL);
  }

  enableReadableWidth() {
    const { vault } = this.app;
    if (vault.getConfig?.("readableLineLength") === false) vault.setConfig("readableLineLength", true);
  }

  setWidth(width) {
    this.width = typeof width === "number" ? Math.max(UNITS[this.unit].min, width) : width;
    if (this.width !== FULL) this.previousWidth = this.width;
    this.enableReadableWidth();
    for (const el of this.hosts.keys()) {
      this.animate(el);
      this.applyTo(el);
    }
    this.updateStatus();
    this.save();
  }

  updateStatus() {
    this.statusEl.setText(this.t("status", this.formatWidth()));
  }

  save() {
    return this.saveData({
      unit: this.unit,
      width: this.width,
      previousWidth: this.previousWidth,
      standard: this.standard,
    });
  }
};
