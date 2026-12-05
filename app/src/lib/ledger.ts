/* @ts-nocheck — the behaviour engine
   (icons, layers, selects, sliders, calendar, table, hold to confirm). The React
   tree around it is fully typed; this module is kept lean, not annotated. */
// @ts-nocheck

let started = false;
let remountTree: (() => void) | null = null;
let toastHook:
  | ((opts: { title: string; description?: string; tone?: string }) => void)
  | null = null;

/**
 * Mounts the behaviour engine once against the rendered tree. Every selector and
 * wiring step is the original one, so behaviour stays 1:1.
 */
export function initLedger(): void {
  if (started) return;
  started = true;
  ("use strict");

  /* ============================================================
     0. Utilities
     ============================================================ */
  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = function (fn) {
    return window.requestAnimationFrame(fn);
  };

  /* ============================================================
     1. Icons — Lucide sprite hydration
     ============================================================ */
  /* an icon-only control with a label but no hint gets the label as its hint */
  function labelIconButtons(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var nodes = scope.querySelectorAll(".btn--icon");
    if (root && root.classList && root.classList.contains("btn--icon"))
      nodes = [root].concat([].slice.call(nodes));
    [].slice.call(nodes).forEach(function (b) {
      if (b.hasAttribute("data-tooltip")) return;
      var label = b.getAttribute("aria-label");
      if (label) b.setAttribute("data-tooltip", label);
    });
  }

  function hydrateIcons(root) {
    var scope = root || document;
    /* every check box carries the partial glyph too, so the indeterminate
       state is the same minus icon everywhere instead of a drawn dash */
    $$(".check-box", scope).forEach(function (box) {
      if (box.querySelector("i.check-minus")) return;
      var node = document.createElement("i");
      node.className = "ico check-minus";
      node.setAttribute("data-i", "minus");
      box.appendChild(node);
    });
    $$("i[data-i]", scope).forEach(function (node) {
      var name = node.getAttribute("data-i");
      node.removeAttribute("data-i");
      node.innerHTML =
        '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-' +
        name +
        '"></use></svg>';
    });
  }
  hydrateIcons();
  labelIconButtons();

  var ICONS = [
    "search",
    "command",
    "plus",
    "minus",
    "x",
    "check",
    "chevron-down",
    "chevron-up",
    "chevron-right",
    "chevron-left",
    "chevrons-up-down",
    "arrow-up",
    "arrow-down",
    "arrow-right",
    "arrow-left",
    "ellipsis",
    "copy",
    "trash-2",
    "pencil",
    "download",
    "upload",
    "external-link",
    "sun",
    "moon",
    "monitor",
    "palette",
    "bell",
    "users",
    "user-plus",
    "user",
    "log-out",
    "settings",
    "sliders-horizontal",
    "filter",
    "inbox",
    "folder",
    "file-text",
    "hash",
    "layers",
    "grid",
    "list",
    "table",
    "calendar",
    "calendar-days",
    "clock",
    "circle-check",
    "circle-alert",
    "triangle-alert",
    "info",
    "circle-help",
    "loader",
    "circle-x",
    "eye",
    "eye-off",
    "star",
    "bookmark",
    "heart",
    "keyboard",
    "mouse-pointer",
    "panel-left",
    "maximize",
    "grip-vertical",
    "refresh-cw",
    "play",
    "pause",
    "zap",
    "sparkles",
    "bot",
    "terminal",
    "code",
    "braces",
    "mail",
    "lock",
    "at-sign",
    "send",
    "image",
    "paperclip",
    "globe",
    "briefcase",
    "rocket",
    "bold",
    "italic",
    "underline",
    "align-left",
    "type",
    "circle-dot",
    "share",
    "chart-column",
    "gauge",
    "credit-card",
    "database",
    "link",
    "tag",
    "move",
    "chevrons-right",
    "square-pen",
    "layout-grid",
    "focus",
    "corner-down-left",
    "undo-2",
  ];
  var iconGrid = $("#icon-grid");
  if (iconGrid) {
    iconGrid.innerHTML = ICONS.map(function (name) {
      return (
        '<button class="icon-cell" data-copy-icon="' +
        name +
        '" aria-label="Copy icon ' +
        name +
        '" data-tooltip="' +
        name +
        '"><i class="ico" data-i="' +
        name +
        '"></i></button>'
      );
    }).join("");
    hydrateIcons(iconGrid);
  }

  /* copy helpers */
  /* The receipt of a copy stays on the control that copied: the glyph turns into a check and the
     hint reads "Copied" until the press has been answered. Only actions without a button of their
     own fall back to a toast. */
  function flashCopied(btn) {
    if (!btn || btn.dataset.copyFlash) return;
    var glyph = btn.querySelector("svg.icon");
    var glyphMarkup = glyph ? glyph.outerHTML : null;
    var tip = btn.getAttribute("data-tooltip");
    var label = btn.getAttribute("aria-label");
    btn.dataset.copyFlash = "1";
    btn.classList.add("is-copied");
    btn.setAttribute("data-tooltip", "Copied");
    btn.setAttribute("aria-label", "Copied");
    if (glyph)
      glyph.outerHTML =
        '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-check"></use></svg>';
    closeTooltip();
    if (hoverHost === btn) showTooltip(btn);
    setTimeout(function () {
      delete btn.dataset.copyFlash;
      btn.classList.remove("is-copied");
      if (tip == null) btn.removeAttribute("data-tooltip");
      else btn.setAttribute("data-tooltip", tip);
      if (label == null) btn.removeAttribute("aria-label");
      else btn.setAttribute("aria-label", label);
      var now = btn.querySelector("svg.icon");
      if (now && glyphMarkup) now.outerHTML = glyphMarkup;
      if (tooltipHost === btn) closeTooltip();
    }, 1700);
  }
  function copyText(text, message, btn) {
    var done = function () {
      if (btn) flashCopied(btn);
      else toast({ title: message || "Copied to clipboard", tone: "success" });
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
    function fallback() {
      var ta = el("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch (e) {}
      ta.remove();
      done();
    }
  }

  /* ============================================================
     2. Theme
     ============================================================ */
  var rootEl = document.documentElement;
  function syncThemeIcons() {
    var dark = rootEl.getAttribute("data-theme") === "dark";
    $$("[data-theme-icon]").forEach(function (n) {
      var want = n.getAttribute("data-theme-icon");
      n.hidden = (want === "dark") !== dark;
    });
  }
  function setTheme(theme) {
    rootEl.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ledger-theme", theme);
    } catch (e) {}
    syncThemeIcons();
  }
  syncThemeIcons();
  $$("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });

  /* ============================================================
     3. Layer manager
     ------------------------------------------------------------
     Every floating surface is appendChild'ed to #layer-root and
     positioned with fixed coordinates, so no scroll container or
     dialog can clip it.
     ============================================================ */
  var layerRoot = $("#layer-root");
  var stack = [];
  var uid = 0;

  function place(elNode, trigger, opts) {
    opts = opts || {};
    var side = opts.side || "bottom";
    var align = opts.align || "start";
    var gap = opts.gap == null ? 6 : opts.gap;

    var r = trigger.getBoundingClientRect();
    var w = elNode.offsetWidth;
    var h = elNode.offsetHeight;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var pad = 8;
    var top = 0,
      left = 0,
      finalSide = side;

    if (side === "bottom" || side === "top") {
      var below = r.bottom + gap;
      var above = r.top - gap - h;
      if (side === "bottom" && below + h > vh - pad && above > pad)
        finalSide = "top";
      if (side === "top" && above < pad && below + h < vh - pad)
        finalSide = "bottom";
      top = finalSide === "bottom" ? below : r.top - gap - h;
      if (align === "end") left = r.right - w;
      else if (align === "center") left = r.left + r.width / 2 - w / 2;
      else left = r.left;
    } else {
      var right = r.right + gap;
      var leftPos = r.left - gap - w;
      if (side === "right" && right + w > vw - pad && leftPos > pad)
        finalSide = "left";
      if (side === "left" && leftPos < pad && right + w < vw - pad)
        finalSide = "right";
      left = finalSide === "right" ? right : r.left - gap - w;
      top =
        align === "end"
          ? r.bottom - h
          : align === "center"
            ? r.top + r.height / 2 - h / 2
            : r.top;
    }

    left = Math.max(pad, Math.min(left, vw - w - pad));
    top = Math.max(pad, Math.min(top, vh - h - pad));

    elNode.dataset.side = finalSide;
    elNode.style.left = Math.round(left) + "px";
    elNode.style.top = Math.round(top) + "px";
    elNode.style.setProperty(
      "--origin",
      (finalSide === "top" ? "bottom " : "top ") +
        (align === "end" ? "right" : align === "center" ? "center" : "left"),
    );
    elNode.style.visibility = "";
  }

  function register(layer) {
    stack.push(layer);
    return layer;
  }

  function closeLayer(layer, opts) {
    if (!layer || layer.closed) return;
    var stacked = stack.indexOf(layer);
    /* a dialog takes everything it spawned down with it */
    if (layer.modal && stacked > -1) {
      stack.slice(stacked + 1).forEach(function (child) {
        closeLayer(child);
      });
    }
    layer.closed = true;
    var idx = stack.indexOf(layer);
    if (idx > -1) stack.splice(idx, 1);
    var finish = function () {
      if (layer.node && layer.node.parentNode) layer.node.remove();
      if (layer.scrim && layer.scrim.parentNode) layer.scrim.remove();
      if (layer.onClose) layer.onClose();
      if (layer.opener) {
        layer.opener.removeAttribute("data-state");
        if (layer.opener.hasAttribute("aria-expanded"))
          layer.opener.setAttribute("aria-expanded", "false");
      }
      if (
        layer.opener &&
        layer.restoreFocus !== false &&
        document.contains(layer.opener)
      ) {
        try {
          layer.opener.focus({ preventScroll: true });
        } catch (e) {}
      }
      if (!document.querySelector(".scrim"))
        document.body.classList.remove("overlay-open");
    };
    if (layer.modal) {
      var sheet = layer.kind === "sheet";
      if (layer.node)
        layer.node.style.animation = sheet
          ? "sheet-out 280ms cubic-bezier(0.4, 0, 0.2, 1) both"
          : "dialog-out 190ms cubic-bezier(0.4, 0, 0.2, 1) both";
      if (layer.scrim) layer.scrim.dataset.anim = "closing";
      setTimeout(finish, sheet ? 276 : 190);
    } else {
      finish();
    }
  }

  function closeAllLayers() {
    stack.slice().forEach(function (l) {
      closeLayer(l);
    });
  }

  /* global dismissal — on the click, not on the press: a press that turns into
     a drag (or a stray press) must not take the panel away from under the pointer */
  document.addEventListener(
    "click",
    function (e) {
      var top = stack[stack.length - 1];
      if (!top || top.modal || top.kind === "tooltip") return;
      if (
        top.node.contains(e.target) ||
        (top.opener && top.opener.contains(e.target))
      )
        return;
      closeLayer(top);
    },
    true,
  );

  document.addEventListener("keydown", function (e) {
    var top = stack[stack.length - 1];
    if (!top) return;
    if (e.key === "Escape") {
      e.stopPropagation();
      closeLayer(top);
    }
  });

  function followAnchors() {
    stack.slice().forEach(function (l) {
      if (l.modal) return;
      if (l.kind === "tooltip") {
        closeLayer(l);
        return;
      }
      if (!l.opener || !document.contains(l.opener)) {
        closeLayer(l);
        return;
      }
      var r = l.opener.getBoundingClientRect();
      /* the anchor left the viewport: dismiss instead of pinning to the edge */
      if (r.bottom < 0 || r.top > window.innerHeight) {
        closeLayer(l);
        return;
      }
      place(l.node, l.opener, l.opts || {});
    });
  }
  window.addEventListener("resize", followAnchors);
  window.addEventListener(
    "scroll",
    function (e) {
      var t = e.target;
      if (
        t &&
        t.nodeType === 1 &&
        t.closest &&
        t.closest(".layer, .scrim, .toast-region")
      )
        return;
      followAnchors();
    },
    { capture: true, passive: true },
  );

  /* ---------- anchored layer (menu / popover / datepicker) ---------- */
  function openAnchored(opts) {
    var trigger = opts.trigger;
    var node = opts.node;

    if (opts.kind !== "tooltip") {
      if (typeof closeTooltip === "function") closeTooltip();
    }

    /* one surface per trigger: clicking the same trigger again closes it */
    if (opts.kind !== "tooltip" && trigger) {
      var existing = null;
      stack.forEach(function (l) {
        if (l.opener === trigger && !l.modal) existing = l;
      });
      if (existing) {
        closeLayer(existing);
        return existing;
      }
    }

    node.classList.add("layer");
    node.dataset.anim = "pop";
    if (opts.kind) node.dataset.kind = opts.kind;
    node.setAttribute("data-layer-id", "layer-" + ++uid);
    layerRoot.appendChild(node);
    hydrateIcons(node);
    labelIconButtons(node);
    /* a menu hanging off a trigger is never narrower than that trigger */
    if (opts.matchWidth && trigger) {
      var tw = trigger.getBoundingClientRect().width;
      if (tw > node.getBoundingClientRect().width + 0.5)
        node.style.minWidth = Math.round(tw) + "px";
    }
    place(node, trigger, opts.opts || {});
    if (trigger) {
      trigger.setAttribute("aria-expanded", "true");
      if (trigger.classList.contains("select-trigger"))
        trigger.setAttribute("data-state", "open");
    }
    var layer = register({
      node: node,
      opener: trigger,
      opts: opts.opts || {},
      kind: opts.kind || "popover",
      onClose: opts.onClose,
      restoreFocus: opts.restoreFocus,
    });
    node._layer = layer;
    if (opts.onMount) opts.onMount(node, layer);
    return layer;
  }

  /* ---------- modal layer ---------- */
  function openModal(opts) {
    var node = opts.node;
    var scrim = el("div", "scrim");
    scrim.dataset.kind = opts.kind === "sheet" ? "sheet" : "dialog";
    scrim.appendChild(node);
    document.body.appendChild(scrim);
    document.body.classList.add("overlay-open");
    hydrateIcons(node);
    var layer = register({
      node: node,
      scrim: scrim,
      modal: true,
      opener: opts.trigger,
      kind: opts.kind || "dialog",
      onClose: opts.onClose,
    });
    node._layer = layer;
    scrim.addEventListener("click", function (e) {
      if (e.target === scrim) closeLayer(layer);
    });
    $$("[data-close]", node).forEach(function (b) {
      b.addEventListener("click", function () {
        closeLayer(layer);
      });
    });
    var focusables = getFocusable(node);
    (focusables[0] || node).focus({ preventScroll: true });
    node.addEventListener("keydown", function (e) {
      trapFocus(e, node);
    });
    if (opts.onMount) opts.onMount(node, layer);
    return layer;
  }

  function getFocusable(node) {
    return $$(
      'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',
      node,
    ).filter(function (n) {
      return n.offsetParent !== null;
    });
  }
  function trapFocus(e, node) {
    if (e.key !== "Tab") return;
    var f = getFocusable(node);
    if (!f.length) return;
    var first = f[0],
      last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------- tooltips ---------- */
  var tooltipTimer = null;
  var tooltipLayer = null;
  var tooltipHost = null;
  var hoverHost = null;

  /* exactly one tooltip exists at a time, and it never outlives the gesture */
  function closeTooltip() {
    clearTimeout(tooltipTimer);
    tooltipTimer = null;
    tooltipHost = null;
    if (tooltipLayer) {
      closeLayer(tooltipLayer);
      tooltipLayer = null;
    }
  }
  function showTooltip(host) {
    clearTimeout(tooltipTimer);
    tooltipTimer = null;
    if (rootEl.hasAttribute("data-no-tooltip")) return;
    if (!host || !host.isConnected || !document.contains(host)) return;
    if (tooltipLayer) {
      closeLayer(tooltipLayer);
      tooltipLayer = null;
    }
    var t = el("div", "tooltip", host.getAttribute("data-tooltip"));
    t.setAttribute("role", "tooltip");
    tooltipHost = host;
    tooltipLayer = openAnchored({
      trigger: host,
      node: t,
      kind: "tooltip",
      restoreFocus: false,
      opts: {
        side: host.getAttribute("data-tooltip-side") || "top",
        align: "center",
        gap: 7,
      },
    });
  }
  /* the timer belongs to the host under the pointer, so a stale leave can never
     cancel the hint for the host the pointer actually moved to */
  function armTooltip(host, delay) {
    clearTimeout(tooltipTimer);
    tooltipHost = null;
    tooltipTimer = setTimeout(function () {
      tooltipTimer = null;
      if (hoverHost === host) showTooltip(host);
    }, delay);
  }
  document.addEventListener("pointerover", function (e) {
    var host = e.target.closest("[data-tooltip]");
    if (!host) {
      if (hoverHost) {
        hoverHost = null;
        closeTooltip();
      }
      return;
    }
    if (hoverHost === host) return;
    hoverHost = host;
    closeTooltip();
    armTooltip(host, 460);
  });
  document.addEventListener("pointerout", function (e) {
    var host = e.target.closest("[data-tooltip]");
    if (!host || host.contains(e.relatedTarget)) return;
    if (hoverHost === host) hoverHost = null;
    /* a leave that arrives after the next host was already armed is not ours */
    if (tooltipHost && tooltipHost !== host) return;
    closeTooltip();
  });
  /* a press or a keystroke ends the hint — it is never something to dismiss */
  document.addEventListener(
    "pointerdown",
    function () {
      if (hoverHost) tooltipHost = null;
      closeTooltip();
    },
    true,
  );
  document.addEventListener(
    "keydown",
    function (e) {
      if (e.key === "Escape" || e.key === "Tab") closeTooltip();
    },
    true,
  );
  /* a scroll keeps the hint closed only while it lasts: once it settles the host
     under the pointer gets its tooltip back instead of going silent */
  window.addEventListener(
    "scroll",
    function () {
      if (!hoverHost) return;
      clearTimeout(tooltipTimer);
      tooltipTimer = setTimeout(function () {
        tooltipTimer = null;
        if (hoverHost) showTooltip(hoverHost);
      }, 520);
    },
    { capture: true, passive: true },
  );
  document.addEventListener("focusin", function (e) {
    var host = e.target.closest("[data-tooltip]");
    if (!host || !host.matches(":focus-visible")) return;
    hoverHost = null;
    showTooltip(host);
  });
  document.addEventListener("focusout", closeTooltip);

  /* ============================================================
     4. Toasts
     ============================================================ */
  var toastRegion = $("#toast-region");
  var TOAST_ICON = {
    success: "circle-check",
    error: "circle-alert",
    info: "info",
    loading: "loader",
  };
  var toastHandles = {};

  /* One toast per id: repeating an action morphs the live toast instead of
     stacking a twin on top of it. */
  function toast(opts) {
    opts = opts || {};
    var live = opts.id ? toastHandles[opts.id] : null;
    if (
      live &&
      live.node.isConnected &&
      live.node.dataset.state !== "closing"
    ) {
      live.update(opts);
      return live;
    }

    var node = el("div", "toast");
    node.setAttribute("role", "status");
    node.innerHTML =
      '<i class="ico toast-icon" data-i="info"></i>' +
      '<div class="toast-body"><div class="toast-title"></div><div class="toast-desc" hidden></div></div>' +
      '<button class="toast-close" type="button" aria-label="Dismiss"><i class="ico" data-i="x"></i></button>';
    hydrateIcons(node);

    node.querySelector(".toast-close").addEventListener("click", function () {
      close();
    });

    var iconEl = node.querySelector(".toast-icon");
    var titleEl = node.querySelector(".toast-title");
    var descEl = node.querySelector(".toast-desc");
    var bodyEl = node.querySelector(".toast-body");
    var actionEl = null;
    var timer = null;
    /* an offer the person can take back has to outlive the reach, so action toasts stay */
    var duration =
      opts.duration == null ? (opts.action ? Infinity : 4200) : opts.duration;
    var state = { tone: "info", action: null };

    function setTone(tone) {
      state.tone = tone;
      var next = el("i", "ico toast-icon");
      next.setAttribute("data-i", TOAST_ICON[tone] || "info");
      iconEl.replaceWith(next);
      hydrateIcons(node);
      var svg = next.querySelector("svg");
      if (svg) {
        svg.style.color =
          tone === "error"
            ? "var(--danger)"
            : tone === "success"
              ? "var(--success)"
              : "var(--tertiary-foreground)";
        if (tone === "loading")
          svg.style.animation = "spin 900ms linear infinite";
      }
      iconEl = next;
    }

    function setAction(action) {
      state.action = action || null;
      if (!state.action) {
        if (actionEl) {
          actionEl.remove();
          actionEl = null;
        }
        return;
      }
      if (!actionEl) {
        actionEl = el("button", "toast-action");
        actionEl.addEventListener("click", function () {
          var run = state.action && state.action.run;
          /* the action decides: taking it morphs this toast where it stands */
          state.morphed = false;
          if (run) run();
          if (!state.morphed) close();
        });
        node.appendChild(actionEl);
      }
      actionEl.textContent = state.action.label;
    }

    function paint(o, animateBody) {
      setTone(o.tone || state.tone || "info");
      if (o.title != null) titleEl.textContent = o.title;
      if (o.description) {
        descEl.textContent = o.description;
        descEl.hidden = false;
      } else {
        descEl.textContent = "";
        descEl.hidden = true;
      }
      setAction(o.action);
      if (animateBody) {
        bodyEl.style.opacity = "0";
        bodyEl.style.translate = "0 -2px";
        setTimeout(function () {
          bodyEl.style.opacity = "1";
          bodyEl.style.translate = "0 0";
        }, 90);
      }
    }

    function arm() {
      clearTimeout(timer);
      if (duration !== Infinity) timer = setTimeout(close, duration);
    }

    function close() {
      if (node.dataset.state === "closing") return;
      node.dataset.state = "closing";
      clearTimeout(timer);
      setTimeout(function () {
        node.remove();
        if (opts.id && toastHandles[opts.id] === handle)
          delete toastHandles[opts.id];
      }, 170);
    }

    function update(next) {
      clearTimeout(timer);
      state.morphed = true;
      node.dataset.state = "open";
      if (next.duration != null) duration = next.duration;
      var from = node.offsetHeight;
      node.style.height = from + "px";
      node.style.overflow = "hidden";
      paint(next, true);
      var to = node.scrollHeight;
      node.style.height = to + "px";
      setTimeout(function () {
        node.style.height = "";
        node.style.overflow = "";
        bodyEl.style.opacity = "";
        bodyEl.style.translate = "";
      }, 240);
      arm();
    }

    paint(opts, false);
    node.addEventListener("pointerenter", function () {
      clearTimeout(timer);
    });
    node.addEventListener("pointerleave", function () {
      timer = setTimeout(close, 900);
    });
    toastRegion.appendChild(node);
    var older = $$(".toast", toastRegion).filter(function (n) {
      return n.dataset.state !== "closing";
    });
    if (older.length > 3) {
      older.slice(0, older.length - 3).forEach(function (n) {
        n.dataset.state = "closing";
        setTimeout(function () {
          n.remove();
        }, 200);
      });
    }
    arm();

    var handle = { close: close, node: node, update: update };
    if (opts.id) toastHandles[opts.id] = handle;
    return handle;
  }

  /* the keyboard spelling of Undo must reach the same offer */
  document.addEventListener("keydown", function (e) {
    if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.key.toLowerCase() !== "z")
      return;
    var t = e.target;
    if (
      t &&
      t.closest &&
      t.closest("input, textarea, [contenteditable='true']")
    )
      return;
    var btn = toastRegion.querySelector(
      '.toast:not([data-state="closing"]) .toast-action',
    );
    if (!btn) return;
    e.preventDefault();
    btn.click();
  });

  /* ============================================================
     5. Menus
     ============================================================ */
  var KEY_ICON = {
    cmd: "command",
    enter: "corner-down-left",
    up: "arrow-up",
    down: "arrow-down",
    left: "arrow-left",
    right: "arrow-right",
  };

  function keycapHTML(keys) {
    return keys
      .map(function (k) {
        return KEY_ICON[k]
          ? '<i class="ico" data-i="' + KEY_ICON[k] + '"></i>'
          : k;
      })
      .join("");
  }

  function menuNode(items, opts) {
    opts = opts || {};
    var node = el("div", "menu-panel");
    node.setAttribute("role", "menu");
    if (opts.width) node.style.minWidth = opts.width + "px";
    items.forEach(function (item) {
      if (item === "-") {
        node.appendChild(el("div", "menu-sep"));
        return;
      }
      if (item.label && item.heading) {
        node.appendChild(el("div", "menu-label", item.label));
        return;
      }
      var b = el("button", "menu-item");
      b.setAttribute(
        "role",
        item.checked != null ? "menuitemcheckbox" : "menuitem",
      );
      if (item.checked != null)
        b.setAttribute("aria-checked", item.checked ? "true" : "false");
      if (item.tone) b.dataset.tone = item.tone;
      if (item.disabled) b.disabled = true;
      var html = "";
      if (item.icon) html += '<i class="ico" data-i="' + item.icon + '"></i>';
      html += "<span>" + item.label + "</span>";
      if (item.keys)
        html +=
          '<span class="menu-item-shortcut">' +
          keycapHTML(item.keys) +
          "</span>";
      else if (item.shortcut)
        html += '<span class="menu-item-shortcut">' + item.shortcut + "</span>";
      if (item.checked != null)
        html += '<i class="ico menu-check" data-i="check"></i>';
      b.innerHTML = html;
      b.addEventListener("click", function () {
        if (item.keepOpen && item.checked != null) {
          var on = b.getAttribute("aria-checked") !== "true";
          b.setAttribute("aria-checked", on ? "true" : "false");
          if (item.run) item.run(b, on);
          return;
        }
        closeLayer(b._layerOf || currentAnchored);
        if (item.run) item.run(b);
      });
      node.appendChild(b);
    });
    return node;
  }

  var currentAnchored = null;

  var MENUS = {
    "user-menu": {
      align: "start",
      items: [
        { label: "Avery Rhodes", heading: true },
        {
          label: "Profile",
          icon: "user",
          run: function () {
            toast({
              title: "Profile",
              description: "Avery Rhodes · Owner · 14 members",
              tone: "info",
              duration: 2200,
            });
          },
        },
        {
          label: "Preferences",
          icon: "settings",
          keys: ["cmd", ","],
          run: function () {
            toast({
              title: "Preferences",
              description: "Workspace settings open in a dialog.",
              tone: "info",
              duration: 2200,
            });
          },
        },
        "-",
        {
          label: "Compact rows",
          icon: "layout-grid",
          checked: false,
          keepOpen: true,
          run: function (b, on) {
            if (on) rootEl.setAttribute("data-density", "compact");
            else rootEl.removeAttribute("data-density");
          },
        },
        {
          label: "Show tooltips",
          icon: "info",
          checked: true,
          keepOpen: true,
          run: function (b, on) {
            if (on) rootEl.removeAttribute("data-no-tooltip");
            else {
              rootEl.setAttribute("data-no-tooltip", "true");
              closeTooltip();
            }
          },
        },
        "-",
        {
          label: "Theme",
          icon: "sun",
          run: function () {
            setTheme(
              rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark",
            );
          },
        },
        "-",
        {
          label: "Sign out",
          icon: "log-out",
          tone: "danger",
          run: function () {
            toast({
              title: "Signed out",
              description: "Session ended. Your work is saved.",
              tone: "info",
              duration: 2400,
            });
          },
        },
      ],
    },
    "bell-menu": {
      align: "end",
      items: [
        { label: "Notifications", heading: true },
        { label: "Mina invited you to Q1 planning", icon: "file-text" },
        { label: "3 comments on Release notes", icon: "mail" },
        { label: "Deploy finished in 42s", icon: "rocket" },
      ],
    },
    "filter-menu": {
      align: "start",
      items: [
        { label: "Filter by status", heading: true },
        {
          label: "All members",
          icon: "users",
          checked: true,
          run: function () {
            setStatusFilter("all");
          },
        },
        {
          label: "Active",
          icon: "circle-check",
          run: function () {
            setStatusFilter("Active");
          },
        },
        {
          label: "Invited",
          icon: "clock",
          run: function () {
            setStatusFilter("Invited");
          },
        },
        {
          label: "Suspended",
          icon: "circle-x",
          run: function () {
            setStatusFilter("Suspended");
          },
        },
      ],
    },
  };

  var rowMenuTemplate = function (tr) {
    return [
      { label: tr.getAttribute("data-name"), heading: true },
      {
        label: "Copy email",
        icon: "copy",
        keys: ["cmd", "C"],
        run: function () {
          var email = tr.querySelector(".meta small");
          copyText(email ? email.textContent : "", "Email copied");
        },
      },
      { label: "View profile", icon: "external-link" },
      "-",
      { label: "Change role", icon: "users" },
      { label: "Resend invite", icon: "send" },
      "-",
      {
        label: "Remove member",
        icon: "trash-2",
        tone: "danger",
        run: function () {
          toast({
            title: "Member removed",
            description:
              tr.getAttribute("data-name") + " no longer has access.",
            tone: "success",
            action: {
              label: "Undo",
              run: function () {
                toast({ title: "Access restored", tone: "success" });
              },
            },
          });
        },
      },
    ];
  };

  function openMenu(trigger, items, opts) {
    opts = opts || {};
    var node = menuNode(items, opts);
    currentAnchored = openAnchored({
      trigger: trigger,
      node: node,
      kind: "menu",
      matchWidth: true,
      opts: {
        side: opts.side || "bottom",
        align: opts.align || "start",
        gap: 6,
      },
      onClose: function () {
        trigger.setAttribute("aria-expanded", "false");
      },
      onMount: function (node, layer) {
        node.querySelectorAll(".menu-item").forEach(function (b) {
          b._layerOf = layer;
        });
        var first = node.querySelector(".menu-item");
        if (first) first.focus({ preventScroll: true });
        node.addEventListener("keydown", function (e) {
          var items = $$(".menu-item:not([disabled])", node);
          var i = items.indexOf(document.activeElement);
          if (e.key === "ArrowDown") {
            e.preventDefault();
            (items[i + 1] || items[0]).focus();
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            (items[i - 1] || items[items.length - 1]).focus();
          }
          if (e.key === "Home") {
            e.preventDefault();
            items[0].focus();
          }
          if (e.key === "End") {
            e.preventDefault();
            items[items.length - 1].focus();
          }
        });
      },
    });
    return currentAnchored;
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-menu]");
    if (!trigger) return;
    e.preventDefault();
    var key = trigger.getAttribute("data-menu");
    var cfg = MENUS[key];
    if (cfg) openMenu(trigger, cfg.items, { align: cfg.align });
  });

  /* row menus (portalled out of the table's scroll box) */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-row-menu]");
    if (!btn) return;
    var tr = btn.closest("tr");
    openMenu(btn, rowMenuTemplate(tr), { align: "end" });
  });

  /* ============================================================
     6. Popovers & modals
     ============================================================ */
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-popover]");
    if (!trigger) return;
    var tpl = document.getElementById(
      "tpl-" + trigger.getAttribute("data-popover"),
    );
    if (!tpl) return;
    var node = tpl.content.firstElementChild.cloneNode(true);
    openAnchored({
      trigger: trigger,
      node: node,
      kind: "popover",
      opts: { side: "bottom", align: "end", gap: 8 },
      onClose: function () {
        trigger.setAttribute("aria-expanded", "false");
      },
      onMount: function (node) {
        wireSwitches(node);
        wireChips(node);
      },
    });
  });

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-dialog-open]");
    if (!trigger) return;
    var tpl = document.getElementById(
      "tpl-" + trigger.getAttribute("data-dialog-open"),
    );
    if (!tpl) return;
    var node = tpl.content.firstElementChild.cloneNode(true);
    node.dataset.dialog = trigger.getAttribute("data-dialog-open");
    openModal({
      trigger: trigger,
      node: node,
      kind: "dialog",
      onMount: function (node, layer) {
        wireSwitches(node);
        initSelects(node);
        var submit = node.querySelector("[data-invite-submit]");
        if (submit)
          submit.addEventListener("click", function () {
            var email = node.querySelector("#invite-email");
            if (email && !email.value) {
              email.focus();
              email.closest(".input").dataset.invalid = "true";
              return;
            }
            submit.dataset.state = "loading";
            submit.innerHTML = '<i class="ico" data-i="loader"></i>Sending…';
            hydrateIcons(submit);
            setTimeout(function () {
              closeLayer(layer);
              toast({
                title: "Invite sent",
                description: "They have 7 days to accept.",
                tone: "success",
              });
            }, 900);
          });
        var del = node.querySelector("[data-delete-submit]");
        if (del)
          del.addEventListener("click", function () {
            del.dataset.state = "loading";
            del.innerHTML = '<i class="ico" data-i="loader"></i>Deleting…';
            hydrateIcons(del);
            setTimeout(function () {
              closeLayer(layer);
              toast({ title: "Workspace deleted", tone: "error" });
            }, 1100);
          });
      },
    });
  });

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-sheet-open]");
    if (!trigger) return;
    var tpl = document.getElementById(
      "tpl-" + trigger.getAttribute("data-sheet-open"),
    );
    if (!tpl) return;
    var node = tpl.content.firstElementChild.cloneNode(true);
    openModal({
      trigger: trigger,
      node: node,
      kind: "sheet",
      onMount: function (node) {
        wireSliders(node);
        wireChips(node);
      },
    });
  });

  /* ============================================================
     7. Generic UI wiring
     ============================================================ */
  function wireSwitches(root) {
    $$('[role="switch"]', root || document).forEach(function (sw) {
      if (sw.dataset.wired) return;
      sw.dataset.wired = "1";
      if (!sw.hasAttribute("tabindex")) sw.tabIndex = 0;
      var startX = 0,
        startChecked = false,
        dragging = false,
        moved = false;
      function isOn() {
        return sw.getAttribute("aria-checked") === "true";
      }
      function setSwitch(next) {
        if (isOn() === next) return;
        sw.setAttribute("aria-checked", next ? "true" : "false");
      }
      sw.addEventListener("click", function (e) {
        if (sw.dataset.dragged) {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        setSwitch(!isOn());
      });
      /* the whole track is a drag handle: pull the knob either way to flip */
      sw.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        dragging = true;
        moved = false;
        startX = e.clientX;
        startChecked = isOn();
        try {
          sw.setPointerCapture(e.pointerId);
        } catch (err) {}
      });
      sw.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 3) {
          moved = true;
          sw.classList.add("is-dragging");
        }
        if (!moved) return;
        var base = startChecked ? 12 : 0;
        sw.style.setProperty(
          "--knob-x",
          Math.max(-1, Math.min(13, base + dx)) + "px",
        );
      });
      function endDrag(e) {
        if (!dragging) return;
        dragging = false;
        var dx = e.clientX - startX;
        sw.classList.remove("is-dragging");
        sw.style.removeProperty("--knob-x");
        if (moved && Math.abs(dx) >= 7) {
          setSwitch(dx > 0);
          sw.dataset.dragged = "1";
          setTimeout(function () {
            delete sw.dataset.dragged;
          }, 0);
        }
      }
      sw.addEventListener("pointerup", endDrag);
      sw.addEventListener("pointercancel", endDrag);
      sw.addEventListener("keydown", function (e) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          sw.click();
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setSwitch(true);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setSwitch(false);
        }
      });
    });
  }

  /* Chips leave the row on their own clock, so the neighbours close the gap after
     the chip has gone instead of in the same frame. */
  function removeChip(chip) {
    if (!chip || chip.classList.contains("is-leaving")) return;
    chip.classList.add("is-leaving");
    setTimeout(function () { chip.remove(); }, 150);
  }
  function enterChip(chip) {
    chip.dataset.enter = "true";
    setTimeout(function () { delete chip.dataset.enter; }, 200);
  }

  function wireChips(root) {
    $$(".chip[aria-pressed]", root || document).forEach(function (chip) {
      if (chip.dataset.wired) return;
      chip.dataset.wired = "1";
      chip.addEventListener("click", function () {
        var group = chip.parentElement;
        if (
          group &&
          group.querySelectorAll('.chip[aria-pressed="true"]').length === 1 &&
          chip.getAttribute("aria-pressed") === "true"
        )
          return;
        chip.setAttribute(
          "aria-pressed",
          chip.getAttribute("aria-pressed") === "true" ? "false" : "true",
        );
      });
    });
    $$(".chip-remove", root || document).forEach(function (btn) {
      if (btn.dataset.wired) return;
      btn.dataset.wired = "1";
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        removeChip(btn.closest(".chip"));
      });
    });
  }

  wireSwitches();
  wireChips();

  /* partial-state demo: the beta box toggles between off and the dash, so the
     indeterminate look is inspectable instead of turning into a checked box */
  var partial = $("#cb-partial");
  if (partial) {
    var partialOn = true;
    partial.indeterminate = true;
    partial.addEventListener("click", function () {
      partialOn = !partialOn;
      partial.indeterminate = partialOn;
      partial.checked = false;
    });
  }

  /* textarea counter */
  $$("[data-counter-for]").forEach(function (out) {
    var input = document.getElementById(out.getAttribute("data-counter-for"));
    if (!input || input.dataset.counterWired) return;
    input.dataset.counterWired = "1";
    var max = input.getAttribute("maxlength") || 0;
    var sync = function () {
      out.textContent = input.value.length + " / " + max;
    };
    input.addEventListener("input", sync);
    sync();
  });

  /* ---- numbers: one reel per digit; only the digits that changed move, and
     a fast run of changes retargets the reel it is already spinning ---- */
  var NUM_HOSTS = [];

  function numSlotPx(host) {
    var cs = getComputedStyle(host);
    var lh = parseFloat(cs.lineHeight);
    if (!lh || isNaN(lh)) lh = parseFloat(cs.fontSize) * 1.2;
    return Math.max(12, Math.round(lh));
  }

  function numReflow(host) {
    var st = host._num;
    if (!st) return;
    var r = host.getBoundingClientRect();
    if (!r.height) return;
    var br = st.box.getBoundingClientRect();
    var s = st.el.style;
    s.left = (r.left - br.left).toFixed(2) + "px";
    s.top = (r.top - br.top).toFixed(2) + "px";
    s.width = Math.round(r.width) + "px";
    s.height = Math.round(r.height) + "px";
  }

  function numReflowAll() {
    NUM_HOSTS.forEach(numReflow);
  }

  /* Inter keeps the outline and puts the extra width of a tabular figure on
     its right, so a 7 ends its cell ~1px earlier than a 0 and reads off
     centre. Measure every digit's ink once per font and slide each glyph so
     all ten sit optically centred in their own cell. */
  var NUM_INK = {};
  var NUM_FONT_HOOK = 0;
  function numInk(cs) {
    var key =
      cs.fontStyle +
      " " +
      cs.fontWeight +
      " " +
      cs.fontSize +
      " " +
      cs.fontFamily;
    if (NUM_INK[key]) return NUM_INK[key];
    var S = 120,
      cv = document.createElement("canvas"),
      ctx = null;
    cv.width = cv.height = S * 2;
    try {
      ctx = cv.getContext("2d");
    } catch (e) {
      ctx = null;
    }
    if (!ctx) return null;
    var em = parseFloat(cs.fontSize) / S;
    ctx.font =
      (cs.fontStyle && cs.fontStyle !== "normal" ? cs.fontStyle + " " : "") +
      cs.fontWeight +
      " " +
      S +
      "px " +
      cs.fontFamily;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#fff";
    var out = [];
    for (var d = 0; d < 10; d++) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillText(String(d), S * 0.5, S * 1.5);
      var px = ctx.getImageData(0, 0, cv.width, cv.height).data;
      var x0 = 1e9,
        x1 = -1e9;
      for (var y = 0; y < cv.height; y++) {
        var row = y * cv.width * 4;
        for (var x = 0; x < cv.width; x++) {
          if (px[row + x * 4 + 3] > 60) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
          }
        }
      }
      out.push(x1 < x0 ? 0 : ((x0 + x1 + 1) / 2 - S * 0.5) * em);
    }
    NUM_INK[key] = out;
    return out;
  }

  function numShiftStrip(st, strip) {
    if (!strip || !st.ink) return;
    var half = st.pitch / 2;
    var kids = strip.childNodes;
    for (var k = 0; k < kids.length; k++) {
      kids[k].style.translate = (half - st.ink[k % 10]).toFixed(2) + "px 0";
    }
  }

  function numShifts(st) {
    for (var i = 0; i < st.cols.length; i++)
      numShiftStrip(st, st.cols[i]._strip);
  }

  function numFontHook() {
    if (NUM_FONT_HOOK || !document.fonts || !document.fonts.ready) return;
    NUM_FONT_HOOK = 1;
    document.fonts.ready.then(function () {
      NUM_INK = {};
      NUM_HOSTS.forEach(function (host) {
        var st = host._num;
        if (!st) return;
        st.ink = numInk(getComputedStyle(st.el));
        numShifts(st);
      });
    });
  }

  function numColumn(st, ch) {
    var col = document.createElement("span");
    col.className = "num-col";
    if (!/^[0-9]$/.test(ch)) {
      col.setAttribute("data-static", "true");
      col.textContent = ch;
      return col;
    }
    var strip = document.createElement("span");
    strip.className = "num-strip";
    var out = "";
    for (var i = 0; i < 30; i++) out += "<span>" + (i % 10) + "</span>";
    strip.innerHTML = out;
    var idx = 10 + (ch.charCodeAt(0) - 48);
    strip.style.transform = "translateY(" + -idx * st.slot + "px)";
    col.appendChild(strip);
    col._strip = strip;
    col._idx = idx;
    col._digit = ch.charCodeAt(0) - 48;
    numShiftStrip(st, strip);
    return col;
  }

  function numDrop(st, col) {
    var strip = col._strip;
    if (!strip) return;
    var d = col._digit;
    Array.prototype.forEach.call(strip.getAnimations(), function (a) {
      a.cancel();
    });
    col._idx = 10 + d;
    strip.style.transform = "translateY(" + -col._idx * st.slot + "px)";
    strip.style.filter = "";
  }

  /* one digit, one step: forward when the value grew, back when it fell. A reel
     already in flight is caught where it is, so nothing ever stops or restarts */
  function numMove(st, col, digit, dir, animate) {
    var strip = col._strip;
    if (!strip) return;
    if (!animate) {
      col._digit = digit;
      numDrop(st, col);
      return;
    }
    if (col._digit === digit) return;
    var fast = strip.getAnimations().length > 0;
    var from = getComputedStyle(strip).transform;
    var ty = 0;
    if (from && from !== "none")
      ty = parseFloat(from.slice(from.lastIndexOf(",") + 1, -1)) || 0;
    /* aim at the copy of the strip the reel is already nearest to, so a burst of
       changes can never run the window off the end of the reel and blank a digit */
    var vis = -ty / st.slot;
    var target = 10 + digit;
    while (target - vis > 5) target -= 10;
    while (vis - target > 5) target += 10;
    var steps = Math.abs(target - vis);
    var dur = Math.min(260, 95 + steps * 24);
    var blur = Math.min(1.15, 0.22 + steps * 0.17 + (fast ? 0.35 : 0));
    col._digit = digit;
    col._idx = target;
    Array.prototype.forEach.call(strip.getAnimations(), function (a) {
      a.cancel();
    });
    var move = strip.animate(
      [
        { transform: from },
        { transform: "translateY(" + -target * st.slot + "px)" },
      ],
      { duration: dur, easing: "cubic-bezier(.2,.75,.25,1)", fill: "forwards" },
    );
    strip.animate(
      [
        { filter: "blur(" + blur.toFixed(2) + "px)", offset: 0 },
        { filter: "blur(" + (blur * 0.45).toFixed(2) + "px)", offset: 0.62 },
        { filter: "blur(0px)", offset: 1 },
      ],
      { duration: dur, easing: "linear", fill: "forwards" },
    );
    move.onfinish = function () {
      numDrop(st, col);
    };
    setTimeout(function () {
      if (col._idx === target) numDrop(st, col);
    }, dur + 140);
  }

  function numPaint(st, text, dir, animate) {
    var chars = String(text).split("");
    var cols = st.cols;
    if (cols.length !== chars.length) {
      var drop = cols.length - chars.length;
      var next = [];
      for (var i = 0; i < chars.length; i++) {
        var oi = i + drop;
        var old = oi >= 0 ? cols[oi] : null;
        next.push(old || numColumn(st, chars[i]));
      }
      cols.forEach(function (c) {
        if (next.indexOf(c) === -1) c.remove();
      });
      st.el.textContent = "";
      next.forEach(function (c) {
        st.el.appendChild(c);
      });
      st.cols = cols = next;
      st.el.animate([{ filter: "blur(1.1px)" }, { filter: "blur(0px)" }], {
        duration: 170,
        easing: "ease-out",
      });
    }
    for (var j = 0; j < chars.length; j++) {
      if (!/^[0-9]$/.test(chars[j])) continue;
      numMove(st, cols[j], chars[j].charCodeAt(0) - 48, dir, animate);
    }
    st.text = String(text);
  }

  function numMount(host) {
    var box = host.parentElement;
    if (!box) return null;
    if (getComputedStyle(box).position === "static")
      box.style.position = "relative";
    var cs = getComputedStyle(host);
    var ink = cs.color;
    var slot = numSlotPx(host);
    var ov = document.createElement("span");
    ov.className = "num-roll";
    ov.setAttribute("aria-hidden", "true");
    var probe = document.createElement("span");
    probe.style.cssText =
      "position:absolute;left:0;top:0;visibility:hidden;white-space:pre";
    probe.style.fontFamily = cs.fontFamily;
    probe.style.fontSize = cs.fontSize;
    probe.style.fontWeight = cs.fontWeight;
    probe.style.fontStyle = cs.fontStyle;
    probe.style.letterSpacing = cs.letterSpacing;
    probe.style.fontVariantNumeric = "tabular-nums";
    probe.textContent = "000";
    box.appendChild(probe);
    var pitch = probe.getBoundingClientRect().width / 3;
    probe.remove();
    ov.style.setProperty("--num-slot", slot + "px");
    ov.style.setProperty(
      "--num-w",
      (pitch > 1 ? pitch.toFixed(3) : slot * 0.55) + "px",
    );
    ov.style.fontFamily = cs.fontFamily;
    ov.style.fontSize = cs.fontSize;
    ov.style.fontWeight = cs.fontWeight;
    ov.style.fontStyle = cs.fontStyle;
    ov.style.lineHeight = slot + "px";
    ov.style.letterSpacing =
      cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    ov.style.color = ink;
    ov.style.padding = cs.padding;
    ov.style.justifyContent =
      cs.textAlign === "center"
        ? "center"
        : cs.textAlign === "right" || cs.textAlign === "end"
          ? "flex-end"
          : "flex-start";
    box.appendChild(ov);
    var st = {
      box: box,
      el: ov,
      slot: slot,
      pitch: pitch > 1 ? pitch : slot * 0.55,
      cols: [],
      text: "",
      ink: numInk(cs),
    };
    numFontHook();
    host._num = st;
    /* the input keeps the value and the caret; the overlay is what the eye reads */
    host.style.fontVariantNumeric = "tabular-nums";
    host.style.color = "transparent";
    host.style.caretColor = ink;
    host.addEventListener("input", function () {
      if (!host._num || host._num.text === host.value) return;
      numReflow(host);
      numPaint(host._num, host.value, 1, false);
    });
    host.addEventListener("blur", function () {
      if (!host._num || host._num.text === host.value) return;
      numReflow(host);
      numPaint(host._num, host.value, 1, false);
    });
    NUM_HOSTS.push(host);
    numReflow(host);
    return st;
  }

  function rollNumber(host, dir, prev) {
    if (!host || !host.parentElement || typeof host.animate !== "function")
      return;
    var reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var st = host._num;
    if (!st) {
      st = numMount(host);
      if (!st) return;
      if (prev != null) numPaint(st, prev, 1, false);
    }
    numReflow(host);
    numPaint(st, host.value, dir, !reduce);
  }

  /* steppers: the number is a text field first and a stepper second */
  $$("[data-stepper]").forEach(function (box) {
    if (box.dataset.wired) return;
    box.dataset.wired = "1";
    var input = box.querySelector("input");
    var min = parseInt(box.dataset.min || "0", 10);
    var max = parseInt(box.dataset.max || "99", 10);
    var minus = box.querySelector('[data-step="-1"]');
    var plus = box.querySelector('[data-step="1"]');

    function clampValue() {
      var v = parseInt(String(input.value).replace(/[^\d-]/g, ""), 10);
      if (isNaN(v)) v = min;
      v = Math.max(min, Math.min(max, v));
      input.value = String(v);
      if (minus) minus.toggleAttribute("disabled", v <= min);
      if (plus) plus.toggleAttribute("disabled", v >= max);
      return v;
    }
    function step(by) {
      var prev = input.value;
      input.value = String(clampValue() + by);
      clampValue();
      rollNumber(input, by > 0 ? 1 : -1, prev);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }

    (minus || { addEventListener: function () {} }).addEventListener(
      "click",
      function () {
        step(-1);
      },
    );
    (plus || { addEventListener: function () {} }).addEventListener(
      "click",
      function () {
        step(1);
      },
    );
    input.addEventListener("input", function () {
      input.value = String(input.value).replace(/[^\d]/g, "").slice(0, 3);
    });
    input.addEventListener("blur", clampValue);
    input.addEventListener("change", clampValue);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        clampValue();
      }
    });
    clampValue();
  });

  /* ============================================================
     8. Select (single) — portalled listbox
     ============================================================ */
  var SELECTS = {
    role: [
      { value: "owner", label: "Owner", icon: "lock", note: "Full access" },
      { value: "admin", label: "Admin", icon: "lock" },
      { value: "editor", label: "Editor", icon: "square-pen", selected: true },
      { value: "viewer", label: "Viewer", icon: "eye" },
    ],
    "invite-role": [
      { value: "admin", label: "Can admin", icon: "lock" },
      { value: "edit", label: "Can edit", icon: "square-pen", selected: true },
      { value: "view", label: "Can view", icon: "eye" },
      { value: "none", label: "No access", icon: "circle-x" },
    ],
    "default-role": [
      { value: "editor", label: "Editor", icon: "square-pen" },
      { value: "viewer", label: "Viewer", icon: "eye", selected: true },
    ],
  };

  function initSelects(root) {
    $$("[data-select]", root || document).forEach(function (trigger) {
      if (trigger.dataset.wired) return;
      trigger.dataset.wired = "1";
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openSelect(trigger);
      });
    });
  }

  function openSelect(trigger) {
    var key = trigger.getAttribute("data-select");
    var options = SELECTS[key] || [];
    var valueEl = trigger.querySelector(".select-value");
    var node = el("div", "menu-panel");
    node.setAttribute("role", "listbox");
    node.style.minWidth = Math.max(trigger.offsetWidth, 176) + "px";

    options.forEach(function (opt) {
      var b = el("button", "menu-item");
      b.setAttribute("role", "option");
      var isSel = trigger.dataset.value
        ? trigger.dataset.value === opt.value
        : !!opt.selected;
      b.setAttribute("aria-selected", isSel ? "true" : "false");
      if (isSel) b.setAttribute("aria-checked", "true");
      var html = "";
      if (opt.icon) html += '<i class="ico" data-i="' + opt.icon + '"></i>';
      html += "<span>" + opt.label + "</span>";
      if (opt.note)
        html += '<span class="menu-item-shortcut">' + opt.note + "</span>";
      html += '<i class="ico menu-check" data-i="check"></i>';
      b.innerHTML = html;
      b.addEventListener("click", function () {
        trigger.dataset.value = opt.value;
        if (valueEl) {
          valueEl.textContent = opt.label;
          valueEl.removeAttribute("data-placeholder");
        }
        closeLayer(node._layer);
        if (trigger.hasAttribute("data-on-select")) {
          /* hook */
        }
        toast({
          title: "Role set to " + opt.label,
          tone: "info",
          duration: 2200,
        });
      });
      node.appendChild(b);
    });

    openAnchored({
      trigger: trigger,
      node: node,
      kind: "listbox",
      opts: { side: "bottom", align: "start", gap: 5 },
      onClose: function () {
        trigger.setAttribute("aria-expanded", "false");
      },
      onMount: function (node, layer) {
        trigger.setAttribute("aria-expanded", "true");
        var items = $$(".menu-item", node);
        var active =
          items.filter(function (i) {
            return i.getAttribute("aria-selected") === "true";
          })[0] || items[0];
        if (active) active.focus({ preventScroll: true });
        node.addEventListener("keydown", function (e) {
          var i = items.indexOf(document.activeElement);
          if (e.key === "ArrowDown") {
            e.preventDefault();
            (items[i + 1] || items[0]).focus();
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            (items[i - 1] || items[items.length - 1]).focus();
          }
          if (e.key === "Enter" || e.key === " ") {
            if (document.activeElement.classList.contains("menu-item")) {
              e.preventDefault();
              document.activeElement.click();
            }
          }
        });
      },
    });
  }
  initSelects();

  /* ============================================================
     9. Combobox with an in-panel empty state
     ============================================================ */
  var MEMBERS = [
    { name: "Mina Kato", email: "mina@ledger.studio", tone: 1 },
    { name: "Tobias Lang", email: "tobias@acme.co", tone: 2 },
    { name: "Priya Raman", email: "priya@ledger.studio", tone: 3 },
    { name: "Sofia Marino", email: "sofia@ledger.studio", tone: 1 },
    { name: "Jonas Weber", email: "jonas@acme.co", tone: 5 },
    { name: "Ben Okafor", email: "ben@ledger.studio", tone: 4 },
  ];

  function initials(name) {
    return name
      .split(" ")
      .map(function (p) {
        return p.charAt(0);
      })
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-combobox]");
    if (!trigger) return;
    e.preventDefault();
    openCombobox(trigger);
  });

  function openCombobox(trigger) {
    var node = el("div", "menu-panel combo-panel");
    node.setAttribute("role", "dialog");
    node.style.minWidth = Math.max(trigger.offsetWidth, 232) + "px";
    node.innerHTML =
      '<div class="combo-search"><i class="ico" data-i="search"></i><input placeholder="Search people…" /></div>' +
      '<div class="combo-list" role="listbox"></div>' +
      '<div class="combo-empty" hidden>' +
      '<i class="ico" data-i="search"></i>' +
      "<strong>No matches</strong>" +
      "<span>Try a name or an email address.</span>" +
      "</div>";

    var list = node.querySelector(".combo-list");
    var empty = node.querySelector(".combo-empty");
    var input = node.querySelector("input");

    function render(q) {
      var query = (q || "").trim().toLowerCase();
      var matches = MEMBERS.filter(function (m) {
        return (
          !query || (m.name + " " + m.email).toLowerCase().indexOf(query) > -1
        );
      });
      list.innerHTML = matches
        .map(function (m) {
          return (
            '<button class="menu-item" role="option" data-name="' +
            m.name +
            '" data-email="' +
            m.email +
            '">' +
            '<span class="avatar avatar--sm" data-tone="' +
            m.tone +
            '"><span>' +
            initials(m.name) +
            "</span></span>" +
            "<span>" +
            m.name +
            "</span>" +
            '<span class="menu-item-shortcut">' +
            m.email.split("@")[0] +
            "</span>" +
            "</button>"
          );
        })
        .join("");
      list.hidden = matches.length === 0;
      empty.hidden = matches.length > 0;
      hydrateIcons(list);
      $$(".menu-item", list).forEach(function (b) {
        b.addEventListener("click", function () {
          var valueEl = trigger.querySelector(".select-value");
          var avatar = trigger.querySelector(".avatar");
          if (avatar) {
            avatar.setAttribute(
              "data-tone",
              String(
                (
                  MEMBERS.filter(function (m) {
                    return m.name === b.dataset.name;
                  })[0] || {}
                ).tone || 1,
              ),
            );
            avatar.querySelector("span").textContent = initials(b.dataset.name);
          }
          if (valueEl) {
            valueEl.textContent = b.dataset.name;
            valueEl.removeAttribute("data-placeholder");
          }
          closeLayer(node._layer);
          toast({
            title: b.dataset.name + " assigned",
            description: b.dataset.email,
            tone: "success",
            duration: 2400,
          });
        });
      });
      var first = list.querySelector(".menu-item");
      if (first && document.activeElement !== input)
        first.focus({ preventScroll: true });
    }

    render("");
    openAnchored({
      trigger: trigger,
      node: node,
      kind: "listbox",
      opts: { side: "bottom", align: "start", gap: 5 },
      onClose: function () {
        trigger.setAttribute("aria-expanded", "false");
      },
      onMount: function (node) {
        trigger.setAttribute("aria-expanded", "true");
        input.focus({ preventScroll: true });
        input.addEventListener("input", function () {
          render(input.value);
        });
        node.addEventListener("keydown", function (e) {
          var items = $$(".menu-item", node);
          var i = items.indexOf(document.activeElement);
          if (e.key === "ArrowDown") {
            e.preventDefault();
            items[(i + 1) % items.length].focus();
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            items[(i - 1 + items.length) % items.length].focus();
          }
          if (e.key === "Enter" && i > -1) {
            e.preventDefault();
            document.activeElement.click();
          }
        });
      },
    });
  }

  /* ============================================================
     10. Multi-select chips
     ============================================================ */
  var LABELS = [
    { value: "design", label: "Design", tone: "primary" },
    { value: "docs", label: "Docs", tone: "outline" },
    { value: "eng", label: "Engineering", tone: "outline" },
    { value: "ops", label: "Operations", tone: "warning" },
    { value: "research", label: "Research", tone: "success" },
  ];

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-multiselect]");
    if (!trigger) return;
    e.preventDefault();
    var host = trigger.closest(".input");
    var selected = $$(".chip[data-value]", host).map(function (c) {
      return c.dataset.value;
    });
    var node = el("div", "menu-panel");
    node.setAttribute("role", "listbox");
    node.setAttribute("aria-multiselectable", "true");
    node.style.minWidth = "180px";
    LABELS.forEach(function (label) {
      var b = el("button", "menu-item");
      b.setAttribute("role", "option");
      var on = selected.indexOf(label.value) > -1;
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.innerHTML =
        '<i class="ico" data-i="tag"></i><span>' +
        label.label +
        "</span>" +
        '<i class="ico menu-check" data-i="check"></i>';
      b.addEventListener("click", function () {
        var chip = host.querySelector(
          '.chip[data-value="' + label.value + '"]:not(.is-leaving)',
        );
        if (chip) {
          removeChip(chip);
          b.setAttribute("aria-checked", "false");
          return;
        }
        var newChip = el(
          "span",
          "chip",
          label.label +
            '<button class="chip-remove" aria-label="Remove ' +
            label.label +
            '"><i class="ico" data-i="x"></i></button>',
        );
        newChip.dataset.value = label.value;
        newChip.style.height = "22px";
        newChip.style.fontSize = "11.5px";
        newChip
          .querySelector(".chip-remove")
          .addEventListener("click", function () {
            removeChip(newChip);
          });
        host.insertBefore(newChip, trigger);
        hydrateIcons(newChip);
        enterChip(newChip);
        b.setAttribute("aria-checked", "true");
      });
      node.appendChild(b);
    });
    openAnchored({
      trigger: trigger,
      node: node,
      kind: "listbox",
      opts: { side: "bottom", align: "start", gap: 5 },
    });
  });

  /* ============================================================
     11. Slider — pointer capture, keyboard, single + range
     ============================================================ */
  function wireSliders(root) {
    $$("[data-slider]", root || document).forEach(function (sl) {
      if (sl.dataset.wired) return;
      sl.dataset.wired = "1";

      var min = parseFloat(sl.dataset.min || "0");
      var max = parseFloat(sl.dataset.max || "100");
      var step = parseFloat(sl.dataset.step || "1");
      var track = sl.querySelector(".slider-track");
      var fill = sl.querySelector(".slider-fill");
      var thumbs = $$(".slider-thumb", sl);
      var isRange = thumbs.length > 1;
      var values = isRange
        ? [
            parseFloat(sl.dataset.value || String(min)),
            parseFloat(sl.dataset.value2 || String(max)),
          ]
        : [parseFloat(sl.dataset.value || String(min))];

      function clamp(v) {
        return Math.min(max, Math.max(min, v));
      }
      function snap(v) {
        return Math.round((v - min) / step) * step + min;
      }
      function pct(v) {
        return ((v - min) / (max - min)) * 100;
      }
      /* the pill grows with its number, so "1000" is never clipped */
      function fit(inp) {
        inp.style.width =
          "calc(" + Math.max(2, String(inp.value).length) + "ch + 2px)";
      }

      function paint() {
        thumbs.forEach(function (t, i) {
          t.style.left = pct(values[i]) + "%";
          if (t.getAttribute("role") === "slider") {
            t.setAttribute("aria-valuenow", String(Math.round(values[i])));
            t.setAttribute("aria-valuemin", String(min));
            t.setAttribute("aria-valuemax", String(max));
          }
        });
        var lo = isRange ? Math.min(values[0], values[1]) : min;
        var hi = isRange ? Math.max(values[0], values[1]) : values[0];
        fill.style.left = pct(lo) + "%";
        fill.style.width = pct(hi) - pct(lo) + "%";
        sl.dataset.value = String(values[0]);
        if (isRange) sl.dataset.value2 = String(values[1]);

        var out = document.querySelector(
          '[data-slider-out="' + sl.dataset.slider + '"]',
        );
        if (out) {
          var tpl = out.getAttribute("data-template");
          if (isRange)
            out.textContent =
              "$" + Math.round(values[0]) + " – $" + Math.round(values[1]);
          else if (tpl)
            out.textContent = tpl.replace("{n}", String(Math.round(values[0])));
          else out.textContent = String(Math.round(values[0]));
        }
        $$('[data-slider-in="' + sl.dataset.slider + '"]').forEach(
          function (inp) {
            if (document.activeElement === inp) return;
            var next = String(
              Math.round(values[parseInt(inp.dataset.index || "0", 10)]),
            );
            var prev = inp.value;
            var grew = Number(next) > Number(prev);
            if (next !== prev) inp.value = next;
            fit(inp);
            if (next !== prev) rollNumber(inp, grew ? 1 : -1, prev);
          },
        );
        if (!isRange) {
          if (!sl.hasAttribute("role")) sl.setAttribute("role", "slider");
          if (!sl.hasAttribute("tabindex")) sl.tabIndex = 0;
          sl.setAttribute("aria-valuenow", String(Math.round(values[0])));
          sl.setAttribute("aria-valuemin", String(min));
          sl.setAttribute("aria-valuemax", String(max));
        }
      }

      $$('[data-slider-in="' + sl.dataset.slider + '"]').forEach(
        function (inp) {
          if (inp.dataset.wired) return;
          inp.dataset.wired = "1";
          var idx = parseInt(inp.dataset.index || "0", 10);
          function commit() {
            var v = parseFloat(String(inp.value).replace(/[^0-9.\-]/g, ""));
            if (!isNaN(v)) {
              v = snap(clamp(v));
              if (isRange) {
                if (idx === 0) v = Math.min(v, values[1] - step);
                else v = Math.max(v, values[0] + step);
              }
              values[idx] = v;
            }
            inp.value = String(Math.round(values[idx]));
            fit(inp);
            paint();
          }
          inp.addEventListener("change", commit);
          inp.addEventListener("blur", commit);
          inp.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
              e.preventDefault();
              commit();
              inp.blur();
            } else if (e.key === "Escape") {
              inp.value = String(Math.round(values[idx]));
              inp.blur();
            }
          });
        },
      );

      function setFromPointer(clientX, index) {
        var r = track.getBoundingClientRect();
        var ratio = (clientX - r.left) / r.width;
        var v = snap(clamp(min + ratio * (max - min)));
        if (isRange) {
          if (index === 0) v = Math.min(v, values[1] - step);
          else v = Math.max(v, values[0] + step);
        }
        values[index] = v;
        paint();
      }

      function nearestThumb(clientX) {
        if (!isRange) return 0;
        var r = track.getBoundingClientRect();
        var x = clientX - r.left;
        var d0 = Math.abs(x - (pct(values[0]) / 100) * r.width);
        var d1 = Math.abs(x - (pct(values[1]) / 100) * r.width);
        return d0 <= d1 ? 0 : 1;
      }

      sl.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        var index = nearestThumb(e.clientX);
        var thumb = thumbs[index];
        var startX = e.clientX;
        var onThumb = !!(e.target.closest && e.target.closest(".slider-thumb"));
        thumb.dataset.dragging = "true";
        try {
          thumb.setPointerCapture(e.pointerId);
        } catch (err) {}
        /* A press on the bare track is a jump: the thumb travels there with a
           transition. Pressing the thumb itself is a drag from the first pixel. */
        if (!onThumb) {
          sl.dataset.jump = "true";
          /* The attribute only exists for the length of the travel, so a later
             keyboard change is not animated behind the user's back. */
          setTimeout(function () { delete sl.dataset.jump; }, 260);
        }
        setFromPointer(e.clientX, index);
        function move(ev) {
          if (Math.abs(ev.clientX - startX) > 2) delete sl.dataset.jump;
          setFromPointer(ev.clientX, index);
        }
        function up() {
          delete sl.dataset.jump;
          thumb.dataset.dragging = "false";
          thumb.removeEventListener("pointermove", move);
          thumb.removeEventListener("pointerup", up);
          thumb.removeEventListener("pointercancel", up);
        }
        thumb.addEventListener("pointermove", move);
        thumb.addEventListener("pointerup", up);
        thumb.addEventListener("pointercancel", up);
        e.preventDefault();
      });

      thumbs.forEach(function (thumb) {
        if (isRange && !thumb.hasAttribute("tabindex")) thumb.tabIndex = 0;
      });

      sl.addEventListener("keydown", function (e) {
        var i = isRange
          ? parseInt((e.target.dataset && e.target.dataset.thumb) || "0", 10)
          : 0;
        {
          var delta = 0;
          if (e.key === "ArrowRight" || e.key === "ArrowUp") delta = step;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") delta = -step;
          if (e.key === "PageUp") delta = step * 10;
          if (e.key === "PageDown") delta = -step * 10;
          if (e.key === "Home") {
            e.preventDefault();
            values[i] = min;
            paint();
            return;
          }
          if (e.key === "End") {
            e.preventDefault();
            values[i] = max;
            paint();
            return;
          }
          if (!delta) return;
          e.preventDefault();
          var v = clamp(values[i] + delta);
          if (isRange && i === 0) v = Math.min(v, values[1] - step);
          if (isRange && i === 1) v = Math.max(v, values[0] + step);
          values[i] = v;
          paint();
        }
      });

      paint();
    });
  }
  wireSliders();

  /* ============================================================
     12. Calendar — month/year pickers, keyboard grid, ranges
     ============================================================ */
  var MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  var MONTHS_SHORT = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  var DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function startOfDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  function addDays(d, n) {
    var c = new Date(d.getTime());
    c.setDate(c.getDate() + n);
    return c;
  }
  function sameDay(a, b) {
    return (
      !!a &&
      !!b &&
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }
  function ymd(d) {
    var m = String(d.getMonth() + 1);
    if (m.length < 2) m = "0" + m;
    var day = String(d.getDate());
    if (day.length < 2) day = "0" + day;
    return d.getFullYear() + "-" + m + "-" + day;
  }
  function parseYMD(s) {
    if (!s) return null;
    var p = s.split("-");
    return new Date(
      parseInt(p[0], 10),
      parseInt(p[1], 10) - 1,
      parseInt(p[2], 10),
    );
  }
  function fmtLong(d) {
    return (
      ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()] +
      ", " +
      MONTHS_SHORT[d.getMonth()] +
      " " +
      d.getDate() +
      ", " +
      d.getFullYear()
    );
  }
  function fmtMed(d) {
    return (
      MONTHS_SHORT[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear()
    );
  }
  function fmtShort(d) {
    var sameYear = d.getFullYear() === new Date().getFullYear();
    return (
      MONTHS_SHORT[d.getMonth()] +
      " " +
      d.getDate() +
      (sameYear ? "" : ", " + d.getFullYear())
    );
  }
  function daysBetween(a, b) {
    return Math.round((startOfDay(b) - startOfDay(a)) / 86400000) + 1;
  }

  /* Accepts 2026-03-12, 12/03/2026, 03/12/2026, 12.3.26, 12 Mar 2026, Mar 12, 12 March 2026,
     12th of March, 12032026, 20260312, "today", "tomorrow", a weekday name, or a bare day. */
  function parseDateString(raw, ref) {
    var s = String(raw == null ? "" : raw)
      .trim()
      .toLowerCase();
    if (!s) return null;
    s = s
      .replace(/(\d+)(st|nd|rd|th)\b/g, "$1")
      .replace(/\bof\b/g, " ")
      .replace(/,/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    var today = startOfDay(new Date());
    var base = ref ? new Date(ref.getFullYear(), ref.getMonth(), 1) : today;
    if (s === "today") return today;
    if (s === "tomorrow") return addDays(today, 1);
    if (s === "yesterday") return addDays(today, -1);
    if (s === "next week") return addDays(today, 7);

    function mk(y, mo, d) {
      y = Math.round(y);
      mo = Math.round(mo);
      d = Math.round(d);
      if (y < 100) y += y < 50 ? 2000 : 1900;
      if (!(mo >= 0 && mo <= 11) || !(d >= 1 && d <= 31)) return null;
      var dt = new Date(y, mo, d);
      if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d)
        return null;
      return startOfDay(dt);
    }

    var m = s.match(
      /^(-?\d{1,4})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{1,4})$/,
    );
    if (m) {
      var a = parseInt(m[1], 10),
        b = parseInt(m[2], 10),
        c = parseInt(m[3], 10);
      if (m[1].length === 4) return mk(a, b - 1, c);
      /* day-first unless the second number can only be a day — the widest reading */
      var dayFirst = a > 12 ? true : b > 12 ? false : true;
      return dayFirst ? mk(c, b - 1, a) : mk(c, a - 1, b);
    }

    var digits = s.replace(/\D/g, "");
    if (/^\d{8}$/.test(digits)) {
      if (parseInt(digits.slice(0, 4), 10) > 1900)
        return mk(
          parseInt(digits.slice(0, 4), 10),
          parseInt(digits.slice(4, 6), 10) - 1,
          parseInt(digits.slice(6, 8), 10),
        );
      return mk(
        parseInt(digits.slice(4, 8), 10),
        parseInt(digits.slice(2, 4), 10) - 1,
        parseInt(digits.slice(0, 2), 10),
      );
    }

    var words =
      " " +
      s
        .replace(/[^a-z]+/g, " ")
        .replace(/\s+/g, " ")
        .trim() +
      " ";
    var monthIdx = -1;
    for (var i = 0; i < 12 && monthIdx < 0; i++) {
      var full = MONTHS[i].toLowerCase();
      if (words.indexOf(" " + full + " ") > -1) monthIdx = i;
    }
    for (var j = 0; j < 12 && monthIdx < 0; j++) {
      var short = MONTHS_SHORT[j].toLowerCase();
      if (words.indexOf(" " + short + " ") > -1) monthIdx = j;
    }

    if (monthIdx >= 0) {
      var nums = (s.match(/\d{1,4}/g) || []).map(function (n) {
        return parseInt(n, 10);
      });
      if (!nums.length) return null;
      var day, year;
      if (nums.length === 1) {
        if (nums[0] > 31) {
          day = 1;
          year = nums[0];
        } else {
          day = nums[0];
          year = base.getFullYear();
        }
      } else {
        var first = nums[0],
          last = nums[nums.length - 1];
        if (first > 31) {
          year = first;
          day = last;
        } else {
          day = first;
          year = last < 100 ? last : last;
        }
      }
      return mk(year, monthIdx, day);
    }

    /* weekday name → the next such day, today counts */
    var dowNames = [
      "sunday",
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
    ];
    for (var k = 0; k < 7; k++) {
      if (words.indexOf(" " + dowNames[k] + " ") > -1) {
        var delta = (k - today.getDay() + 7) % 7;
        return addDays(today, delta === 0 ? 7 : delta);
      }
    }

    /* a bare day number belongs to the month on screen */
    if (/^\d{1,2}$/.test(s)) {
      var dnum = parseInt(s, 10);
      if (dnum >= 1 && dnum <= 31)
        return mk(base.getFullYear(), base.getMonth(), dnum);
    }
    return null;
  }

  function createCalendar(opts) {
    opts = opts || {};
    var mode = opts.mode || "single";
    var today = startOfDay(new Date());
    var state = {
      view: opts.value
        ? new Date(opts.value.getFullYear(), opts.value.getMonth(), 1)
        : new Date(today.getFullYear(), today.getMonth(), 1),
      sel: opts.value || null,
      sel2: mode === "range" ? opts.value2 || null : null,
      focus: opts.value || today,
      hover: null,
      typed: null,
    };

    var node = el("div", "cal");
    node.innerHTML =
      '<div class="cal-head">' +
      '<button class="cal-title" data-cal-title aria-haspopup="dialog">' +
      '<span data-cal-label></span><i class="ico" data-i="chevron-down"></i>' +
      "</button>" +
      '<div class="cal-nav">' +
      '<button class="btn btn--icon btn--sm" data-variant="ghost" data-cal-prev aria-label="Previous month"><i class="ico" data-i="chevron-left"></i></button>' +
      '<button class="btn btn--icon btn--sm" data-variant="ghost" data-cal-next aria-label="Next month"><i class="ico" data-i="chevron-right"></i></button>' +
      "</div>" +
      "</div>" +
      '<div class="cal-type">' +
      '<i class="ico" data-i="calendar"></i>' +
      '<input data-cal-input type="text" autocomplete="off" spellcheck="false" aria-label="Type a date" placeholder="Type a date…" />' +
      '<span class="cal-type-out" data-cal-out></span>' +
      "</div>" +
      '<div class="cal-grid" data-cal-dows>' +
      DOW.map(function (d) {
        return '<div class="cal-dow">' + d + "</div>";
      }).join("") +
      "</div>" +
      '<div class="cal-grid" data-cal-grid role="grid"></div>' +
      '<div class="cal-foot"><span data-cal-summary></span><button class="btn btn--sm" data-variant="ghost" data-cal-today>Today</button></div>';
    hydrateIcons(node);

    var grid = node.querySelector("[data-cal-grid]");
    var label = node.querySelector("[data-cal-label]");
    var summary = node.querySelector("[data-cal-summary]");
    var typeInput = node.querySelector("[data-cal-input]");
    var typeOut = node.querySelector("[data-cal-out]");

    /* the band you are about to commit, drawn while the pointer moves */
    function setFlag(elm, name, on) {
      if (on) {
        if (elm.getAttribute(name) !== "true") elm.setAttribute(name, "true");
      } else if (elm.hasAttribute(name)) elm.removeAttribute(name);
    }

    /* the footer previews the range you are hovering, not only the one you committed */
    function paintSummary() {
      if (!summary) return;
      var a = state.sel,
        b = state.sel2;
      if (mode === "range") {
        if (a && !b && state.hover) {
          var lo = a < state.hover ? a : state.hover;
          var hi = a < state.hover ? state.hover : a;
          summary.textContent =
            fmtMed(lo) +
            " – " +
            fmtMed(hi) +
            " · " +
            daysBetween(lo, hi) +
            " days";
        } else if (a && b) {
          var a2 = a < b ? a : b,
            b2 = a < b ? b : a;
          summary.textContent =
            fmtMed(a2) +
            " – " +
            fmtMed(b2) +
            " · " +
            daysBetween(a2, b2) +
            " days";
        } else {
          summary.textContent = a
            ? fmtMed(a) + " – pick an end date"
            : "Pick a start date";
        }
        return;
      }
      summary.textContent = a ? fmtLong(a) : "No date selected";
    }

    function paintPreview() {
      var cells = grid.querySelectorAll(".cal-cell");
      paintSummary();
      if (!cells.length) return;
      var engaged = mode === "range" && state.sel && !state.sel2 && state.hover;
      if (!engaged) {
        if (opts.onPreview) opts.onPreview(null, null, calendar.api);
        cells.forEach(function (c) {
          c.removeAttribute("data-preview");
          c.removeAttribute("data-preview-start");
          c.removeAttribute("data-preview-end");
          c.removeAttribute("data-hover");
        });
        return;
      }
      var a = state.sel < state.hover ? state.sel : state.hover;
      var b = state.sel < state.hover ? state.hover : state.sel;
      if (opts.onPreview) opts.onPreview(a, b, calendar.api);
      cells.forEach(function (c) {
        var d = parseYMD(c.dataset.date);
        setFlag(c, "data-preview", d > a && d < b);
        setFlag(c, "data-preview-start", sameDay(d, a));
        setFlag(
          c,
          "data-preview-end",
          sameDay(d, b) && sameDay(d, state.hover),
        );
        setFlag(c, "data-hover", sameDay(d, state.hover));
      });
    }

    grid.addEventListener("pointerover", function (e) {
      var cell = e.target.closest(".cal-cell");
      if (!cell) return;
      var d = parseYMD(cell.dataset.date);
      if (sameDay(d, state.hover)) return;
      state.hover = d;
      paintPreview();
    });
    grid.addEventListener("pointerleave", function () {
      state.hover = null;
      paintPreview();
    });

    /* typing beats paging: a typed date flips the month and pre-selects the day */
    if (typeInput) {
      typeInput.addEventListener("input", function () {
        var d = parseDateString(typeInput.value, state.view);
        state.typed = d;
        if (d) {
          state.focus = d;
          state.view = new Date(d.getFullYear(), d.getMonth(), 1);
          typeOut.textContent = fmtShort(d);
          typeOut.removeAttribute("data-bad");
        } else {
          typeOut.textContent = typeInput.value ? "no match" : "";
          if (typeInput.value) typeOut.setAttribute("data-bad", "true");
          else typeOut.removeAttribute("data-bad");
        }
        render();
        if (d) {
          var hit = grid.querySelector('.cal-cell[data-date="' + ymd(d) + '"]');
          if (hit) hit.setAttribute("data-typed", "true");
          paintPreview();
        }
      });
      typeInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          var d = state.typed || parseDateString(typeInput.value, state.view);
          if (!d) {
            var shakeRow = typeInput.closest(".cal-type") || typeInput;
            shakeRow.classList.add("is-shake");
            setTimeout(function () {
              shakeRow.classList.remove("is-shake");
            }, 400);
            return;
          }
          select(d);
          typeInput.value = "";
          typeOut.textContent = "";
          if (mode === "single" && node._layer) closeLayer(node._layer);
        } else if (e.key === "Escape") {
          e.preventDefault();
          if (typeInput.value) {
            typeInput.value = "";
            typeOut.textContent = "";
            state.typed = null;
            render();
          } else if (node._layer) closeLayer(node._layer);
          else typeInput.blur();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          var first = grid.querySelector(".cal-cell[tabindex='0']");
          if (first) first.focus();
        }
      });
    }

    function render() {
      label.textContent =
        MONTHS[state.view.getMonth()] + " " + state.view.getFullYear();
      var first = new Date(state.view.getFullYear(), state.view.getMonth(), 1);
      var offset = (first.getDay() + 6) % 7; // Monday-first
      var start = addDays(first, -offset);
      var html = "";
      for (var i = 0; i < 42; i++) {
        var d = addDays(start, i);
        var outside = d.getMonth() !== state.view.getMonth();
        var isSel = sameDay(d, state.sel) || sameDay(d, state.sel2);
        var inRange = false,
          isStart = false,
          isEnd = false;
        if (mode === "range" && state.sel && state.sel2) {
          var lo = state.sel < state.sel2 ? state.sel : state.sel2;
          var hi = state.sel < state.sel2 ? state.sel2 : state.sel;
          inRange = d > lo && d < hi;
          isStart = sameDay(d, lo);
          isEnd = sameDay(d, hi);
        }
        html +=
          '<button class="cal-cell"' +
          ' data-date="' +
          ymd(d) +
          '"' +
          (outside ? ' data-outside="true"' : "") +
          (sameDay(d, today) ? ' data-today="true"' : "") +
          (isSel ? ' data-selected="true"' : "") +
          (inRange ? ' data-in-range="true"' : "") +
          (isStart ? ' data-range-start="true"' : "") +
          (isEnd ? ' data-range-end="true"' : "") +
          ' tabindex="' +
          (sameDay(d, state.focus) ? "0" : "-1") +
          '"' +
          (isSel ? ' aria-selected="true"' : "") +
          ">" +
          d.getDate() +
          "</button>";
      }
      grid.innerHTML = html;
      hydrateIcons(grid);

      paintSummary();
      paintPreview();
      if (opts.onChange) opts.onChange(calendar.api);
    }

    function select(d) {
      if (mode === "range") {
        if (!state.sel || (state.sel && state.sel2)) {
          state.sel = d;
          state.sel2 = null;
        } else if (d < state.sel) {
          state.sel2 = state.sel;
          state.sel = d;
        } else {
          state.sel2 = d;
        }
      } else {
        state.sel = d;
        state.sel2 = null;
      }
      state.focus = d;
      state.hover = null;
      if (d.getMonth() !== state.view.getMonth())
        state.view = new Date(d.getFullYear(), d.getMonth(), 1);
      render();
      if (opts.onSelect)
        opts.onSelect(calendar.api, {
          complete: mode === "range" ? !!state.sel2 : true,
        });
    }

    node.addEventListener("click", function (e) {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      var cell = e.target.closest(".cal-cell");
      if (cell) {
        select(parseYMD(cell.dataset.date));
        return;
      }
      if (e.target.closest("[data-cal-prev]")) {
        state.view = new Date(
          state.view.getFullYear(),
          state.view.getMonth() - 1,
          1,
        );
        render();
        return;
      }
      if (e.target.closest("[data-cal-next]")) {
        state.view = new Date(
          state.view.getFullYear(),
          state.view.getMonth() + 1,
          1,
        );
        render();
        return;
      }
      if (e.target.closest("[data-cal-today]")) {
        state.view = new Date(today.getFullYear(), today.getMonth(), 1);
        select(today);
        return;
      }
      var title = e.target.closest("[data-cal-title]");
      if (title) openMonthPicker(title, state, render);
    });

    /* the second way into a range: grab a handle, drag, let go. A press that
       never leaves its own cell is still an ordinary click. */
    var drag = null;
    var suppressClick = false;

    function gripFor(d) {
      if (mode !== "range") return null;
      var lo = null,
        hi = null;
      if (state.sel && state.sel2) {
        lo = state.sel < state.sel2 ? state.sel : state.sel2;
        hi = state.sel < state.sel2 ? state.sel2 : state.sel;
      }
      if (hi && sameDay(d, lo)) return hi;
      if (hi && sameDay(d, hi)) return lo;
      if (!state.sel2 && state.sel && sameDay(d, state.sel)) return state.sel;
      return null;
    }

    function dragTo(x, y) {
      if (!drag) return;
      var under = document.elementFromPoint(x, y);
      var cell = under && under.closest ? under.closest(".cal-cell") : null;
      if (!cell || !grid.contains(cell)) return;
      var d = parseYMD(cell.dataset.date);
      if (sameDay(d, state.hover)) return;
      if (!drag.moved && sameDay(d, drag.from)) return;
      if (!drag.moved) {
        drag.moved = true;
        /* the opposite end stays put; the band previews the new one */
        state.sel = drag.anchor;
        state.sel2 = null;
        render();
      }
      state.hover = d;
      paintPreview();
    }

    grid.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || mode !== "range") return;
      var cell = e.target.closest(".cal-cell");
      if (!cell) return;
      var d = parseYMD(cell.dataset.date);
      var anchor = gripFor(d);
      if (!anchor) return;
      drag = { anchor: anchor, from: d, moved: false };
      try {
        grid.setPointerCapture(e.pointerId);
      } catch (err) {}
    });

    grid.addEventListener("pointermove", function (e) {
      if (drag) dragTo(e.clientX, e.clientY);
    });

    grid.addEventListener("pointerup", function (e) {
      if (!drag) return;
      dragTo(e.clientX, e.clientY);
      var moved = drag.moved;
      drag = null;
      if (!moved) return;
      suppressClick = true;
      setTimeout(function () {
        suppressClick = false;
      }, 90);
      var d = state.hover;
      state.hover = null;
      if (d) select(d);
    });

    grid.addEventListener("pointercancel", function () {
      drag = null;
      state.hover = null;
      paintPreview();
    });

    node.addEventListener("keydown", function (e) {
      var cell = e.target.closest(".cal-cell");
      if (!cell) return;
      var d = parseYMD(cell.dataset.date);
      var next = null;
      if (e.key === "ArrowLeft") next = addDays(d, -1);
      if (e.key === "ArrowRight") next = addDays(d, 1);
      if (e.key === "ArrowUp") next = addDays(d, -7);
      if (e.key === "ArrowDown") next = addDays(d, 7);
      if (e.key === "PageUp")
        next = new Date(d.getFullYear(), d.getMonth() - 1, d.getDate());
      if (e.key === "PageDown")
        next = new Date(d.getFullYear(), d.getMonth() + 1, d.getDate());
      if (e.key === "Home")
        next = new Date(state.view.getFullYear(), state.view.getMonth(), 1);
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select(d);
        return;
      }
      if (!next) return;
      e.preventDefault();
      state.focus = next;
      if (next.getMonth() !== state.view.getMonth())
        state.view = new Date(next.getFullYear(), next.getMonth(), 1);
      render();
      var again = grid.querySelector(
        '.cal-cell[data-date="' + ymd(next) + '"]',
      );
      if (again) again.focus();
    });

    var calendar = {
      node: node,
      api: {
        state: state,
        getValue: function () {
          if (mode === "range") return { start: state.sel, end: state.sel2 };
          return { start: state.sel, end: null };
        },
        setValue: function (start, end) {
          state.sel = start;
          state.sel2 = end || null;
          render();
        },
      },
    };
    render();
    return calendar;
  }

  function openMonthPicker(trigger, state, render) {
    var node = el("div", "menu-panel");
    node.style.width = "212px";
    function paint() {
      var months = MONTHS_SHORT.map(function (m, i) {
        return (
          '<button class="menu-item" data-month="' +
          i +
          '"' +
          (i === state.view.getMonth()
            ? ' style="background:var(--hover)"'
            : "") +
          ">" +
          m +
          "</button>"
        );
      }).join("");
      node.innerHTML =
        '<div class="row" style="gap:4px;padding:2px 2px 6px">' +
        '<button class="btn btn--icon btn--sm" data-variant="ghost" data-year="-1" aria-label="Previous year"><i class="ico" data-i="chevron-left"></i></button>' +
        '<div style="flex:1;text-align:center;font-size:12.5px;font-weight:600" data-year-label>' +
        state.view.getFullYear() +
        "</div>" +
        '<button class="btn btn--icon btn--sm" data-variant="ghost" data-year="1" aria-label="Next year"><i class="ico" data-i="chevron-right"></i></button>' +
        "</div>" +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">' +
        months +
        "</div>";
      hydrateIcons(node);
    }
    paint();
    openAnchored({
      trigger: trigger,
      node: node,
      kind: "listbox",
      opts: { side: "bottom", align: "start", gap: 6 },
      onMount: function (node, layer) {
        node.addEventListener("click", function (e) {
          var y = e.target.closest("[data-year]");
          if (y) {
            state.view = new Date(
              state.view.getFullYear() + parseInt(y.dataset.year, 10),
              state.view.getMonth(),
              1,
            );
            paint();
            return;
          }
          var m = e.target.closest("[data-month]");
          if (m) {
            state.view = new Date(
              state.view.getFullYear(),
              parseInt(m.dataset.month, 10),
              1,
            );
            closeLayer(layer);
            render();
          }
        });
      },
    });
  }

  function initInlineCalendars() {
    $$("[data-calendar]").forEach(function (host) {
      if (host.dataset.wired) return;
      host.dataset.wired = "1";
      var preset = parseYMD(host.getAttribute("data-preset"));
      var built = createCalendar({
        mode: host.dataset.mode || "single",
        value: preset,
        onChange: function () {
          /* keeps summary in sync */
        },
        onSelect: function (api) {
          var v = api.getValue().start;
          if (v)
            toast({
              title: "Date selected",
              description: fmtLong(v),
              tone: "info",
              duration: 1800,
            });
        },
      });
      host.innerHTML = "";
      host.appendChild(built.node);
    });
  }
  initInlineCalendars();

  /* ---------- destructive actions: hold to confirm ---------- */
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function wireHold(btn) {
    if (btn.dataset.wired) return;
    btn.dataset.wired = "1";
    var fill = btn.querySelector(".hold-fill");
    var tile = btn.closest(".tile");
    var note = tile ? tile.querySelector("[data-hold-note]") : null;
    var idle = note ? note.textContent : "";
    var ms = Math.max(280, parseInt(btn.dataset.hold || "900", 10));
    var raf = 0,
      t0 = 0,
      holding = false,
      committed = false,
      noteTimer = 0;

    function paint(p, dur) {
      if (!fill) return;
      fill.style.transition = dur
        ? "transform " + dur + "ms linear, opacity 160ms var(--ease)"
        : "none";
      fill.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }

    function say(text) {
      if (!note) return;
      clearTimeout(noteTimer);
      note.textContent = text;
      noteTimer = setTimeout(function () {
        note.textContent = idle;
      }, 2100);
    }

    function stop() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function cancel() {
      if (!holding) return;
      holding = false;
      stop();
      btn.removeAttribute("data-holding");
      var p =
        parseFloat(
          ((fill && fill.style.transform.match(/scaleX\(([^)]+)\)/)) || [
            0, 0,
          ])[1],
        ) || 0;
      paint(0, reduceMotion ? 0 : 240);
      if (p > 0.02) say("Press and HOLD to delete.");
    }

    function undo() {
      btn.removeAttribute("data-state");
      committed = false;
      paint(0, 0);
      say("Restored — the workspace is back.");
    }

    function commit() {
      holding = false;
      committed = true;
      stop();
      btn.removeAttribute("data-holding");
      paint(1, 0);
      btn.setAttribute("data-state", "done");
      say("Deleted after 0.9s");
      toast({
        id: "hold-delete",
        tone: "error",
        title: "Workspace deleted",
        description: "Ledger Studio, its projects and 14 members are gone.",
        action: { label: "Undo", run: undo },
      });
      setTimeout(function () {
        if (!committed) return;
        committed = false;
        btn.removeAttribute("data-state");
        paint(0, 0);
        say(idle);
      }, 1600);
    }

    function frame(now) {
      var p = Math.min(1, (now - t0) / ms);
      paint(p, 0);
      if (p >= 1) {
        commit();
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function begin() {
      if (holding || committed || btn.disabled) return;
      holding = true;
      btn.setAttribute("data-holding", "true");
      paint(0, 0);
      t0 = performance.now();
      stop();
      raf = requestAnimationFrame(frame);
    }

    btn.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      begin();
    });
    btn.addEventListener("pointerleave", cancel);
    window.addEventListener("pointerup", cancel);
    window.addEventListener("pointercancel", cancel);
    btn.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        cancel();
        return;
      }
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      if (!e.repeat) begin();
    });
    btn.addEventListener("keyup", function (e) {
      if (e.key !== " " && e.key !== "Enter") return;
      cancel();
    });
    btn.addEventListener("blur", cancel);
  }
  $$("[data-hold]").forEach(wireHold);
  /* ---------- date pickers in a popover ---------- */
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-datepicker]");
    if (!trigger) return;
    e.preventDefault();
    var mode = trigger.getAttribute("data-datepicker");
    var valueEl = trigger.querySelector("[data-datepicker-value]");
    if (
      valueEl.getAttribute("data-placeholder") === "true" &&
      valueEl.textContent.trim()
    )
      valueEl.dataset.empty = valueEl.textContent.trim();

    /* clicking the field again closes it — never leaves a half-built panel behind */
    var openLayer = null;
    stack.forEach(function (l) {
      if (l.opener === trigger && !l.modal) openLayer = l;
    });
    if (openLayer) {
      closeLayer(openLayer);
      trigger.setAttribute("aria-expanded", "false");
      return;
    }
    var cal = createCalendar({
      mode: mode === "range" ? "range" : "single",
      /* reopening lands on the selection the field already shows */
      value: trigger._sel || parseDateString(valueEl.textContent, new Date()),
      value2: mode === "range" ? trigger._sel2 || null : null,
      onPreview: function (a, b, api) {
        if (mode !== "range") return;
        var v = api.getValue();
        var lo = a && b ? (a < b ? a : b) : null;
        var hi = a && b ? (a < b ? b : a) : null;
        /* hovering restates the band; leaving it restores what is committed */
        if (lo) {
          valueEl.textContent = fmtMed(lo) + " – " + fmtMed(hi);
          valueEl.removeAttribute("data-placeholder");
          return;
        }
        if (v.start && v.end) {
          valueEl.textContent = fmtMed(v.start) + " – " + fmtMed(v.end);
          valueEl.removeAttribute("data-placeholder");
          return;
        }
        if (v.start) {
          valueEl.textContent = fmtMed(v.start) + " – …";
          valueEl.removeAttribute("data-placeholder");
          return;
        }
        valueEl.textContent = valueEl.dataset.empty || "Choose a range";
        valueEl.setAttribute("data-placeholder", "true");
      },
      onSelect: function (api, info) {
        var v = api.getValue();
        trigger._sel = v.start || null;
        trigger._sel2 = v.end || null;
        if (mode === "range") {
          if (v.start && v.end) {
            valueEl.textContent = fmtMed(v.start) + " – " + fmtMed(v.end);
            valueEl.removeAttribute("data-placeholder");
            closeLayer(cal.node._layer);
          } else {
            valueEl.textContent = fmtMed(v.start) + " – …";
            valueEl.removeAttribute("data-placeholder");
          }
        } else if (v.start) {
          valueEl.textContent = fmtLong(v.start);
          valueEl.removeAttribute("data-placeholder");
          closeLayer(cal.node._layer);
        }
      },
    });
    var panel = el("div", "menu-panel");
    panel.style.padding = "10px";
    panel.style.width = "252px";
    panel.appendChild(cal.node);
    var layer = openAnchored({
      trigger: trigger,
      node: panel,
      kind: "dialog",
      opts: { side: "bottom", align: "start", gap: 6 },
      onClose: function () {
        trigger.setAttribute("aria-expanded", "false");
      },
    });
    trigger.setAttribute("aria-expanded", "true");
    cal.node._layer = layer;
    var typeField = panel.querySelector("[data-cal-input]");
    if (typeField) typeField.focus();
  });

  /* ============================================================
     13. Data table — sort, filter, select
     ============================================================ */
  var tableState = { key: null, dir: null, status: "all", query: "" };
  var memberTable = $("#member-table");
  var memberRows = $("#member-rows");

  function sortGlyphFor(btn, active, dir) {
    btn.dataset.active = active ? "true" : "false";
    btn.dataset.dir = active ? dir : "none";
    var th = btn.closest("th");
    if (th)
      th.setAttribute(
        "aria-sort",
        active ? (dir === "asc" ? "ascending" : "descending") : "none",
      );
  }

  /* every row glides from where it was to where it lands — nothing fades, nothing staggers */
  function applySort(key, dir) {
    var rows = $$("tr", memberRows);
    var before = new Map();
    rows.forEach(function (tr) {
      if (!tr.hidden) before.set(tr, tr.getBoundingClientRect().top);
    });
    rows.sort(function (a, b) {
      var av = a.dataset[key] || "";
      var bv = b.dataset[key] || "";
      if (key === "active")
        return dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return dir === "asc"
        ? av.localeCompare(bv, undefined, { numeric: true })
        : bv.localeCompare(av, undefined, { numeric: true });
    });
    var frag = document.createDocumentFragment();
    rows.forEach(function (tr) {
      frag.appendChild(tr);
    });
    memberRows.appendChild(frag);

    var still =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    rows.forEach(function (tr) {
      if (!before.has(tr)) return;
      var delta = before.get(tr) - tr.getBoundingClientRect().top;
      if (!delta) return;
      tr.style.transition = "none";
      tr.style.transform = "translateY(" + delta + "px)";
      void tr.offsetWidth;
      tr.classList.add("is-sorting");
      tr.style.transition = "transform 260ms cubic-bezier(.22, 1, .36, 1)";
      tr.style.transform = "";
      tr.addEventListener("transitionend", function done(ev) {
        if (ev.propertyName !== "transform") return;
        tr.style.transition = "";
        tr.classList.remove("is-sorting");
        tr.removeEventListener("transitionend", done);
      });
    });
  }

  function syncSortUI() {
    $$(".th-sort").forEach(function (btn) {
      var active = btn.dataset.sort === tableState.key;
      sortGlyphFor(btn, active, tableState.dir);
    });
    var badge = $("[data-sort-label]");
    if (!badge) return;
    if (tableState.key) {
      var header = $('.th-sort[data-sort="' + tableState.key + '"]');
      var name = header
        ? header.childNodes[0].textContent.trim()
        : tableState.key;
      badge.hidden = false;
      badge.textContent =
        name + " · " + (tableState.dir === "asc" ? "ascending" : "descending");
      badge.setAttribute("data-tone", "primary");
    } else {
      badge.hidden = true;
    }
  }

  function applyFilters() {
    var q = tableState.query.trim().toLowerCase();
    var shown = 0;
    $$("tr", memberRows).forEach(function (tr) {
      var hay = (
        tr.dataset.name +
        " " +
        tr.dataset.role +
        " " +
        tr.dataset.status
      ).toLowerCase();
      var ok =
        (!q || hay.indexOf(q) > -1) &&
        (tableState.status === "all" ||
          tr.dataset.status === tableState.status);
      tr.hidden = !ok;
      if (ok) shown++;
    });
    var empty = $("#table-empty");
    if (empty) empty.hidden = shown > 0;
    if (memberTable) memberTable.style.display = shown === 0 ? "none" : "";
    syncSelection();
  }

  function syncSelection() {
    var visible = $$("tr", memberRows).filter(function (tr) {
      return !tr.hidden;
    });
    var checked = visible.filter(function (tr) {
      var c = tr.querySelector("[data-row-check]");
      return c && c.checked;
    });
    var all = $("[data-check-all]");
    if (all) {
      all.checked = visible.length > 0 && checked.length === visible.length;
      all.indeterminate = checked.length > 0 && checked.length < visible.length;
    }
    var out = $("#table-selection");
    if (out)
      out.textContent = checked.length + " of " + visible.length + " selected";
  }

  function initTable() {
    if (!memberTable) return;
    $$(".th-sort").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.dataset.sort;
        if (tableState.key !== key) {
          tableState.key = key;
          tableState.dir = "asc";
        } else if (tableState.dir === "asc") {
          tableState.dir = "desc";
        } else {
          tableState.key = null;
          tableState.dir = null;
        }
        syncSortUI();
        if (tableState.key) applySort(tableState.key, tableState.dir);
        else applySort("name", "asc");
      });
    });

    var search = $("#table-search");
    if (search)
      search.addEventListener("input", function () {
        tableState.query = search.value;
        applyFilters();
      });

    document.addEventListener("change", function (e) {
      if (e.target.matches("[data-row-check]")) {
        syncSelection();
        return;
      }
      if (e.target.matches("[data-check-all]")) {
        var on = e.target.checked;
        $$("tr", memberRows).forEach(function (tr) {
          if (tr.hidden) return;
          var c = tr.querySelector("[data-row-check]");
          if (c) c.checked = on;
        });
        syncSelection();
      }
    });

    var reset = $("#table-reset");
    if (reset)
      reset.addEventListener("click", function () {
        tableState.query = "";
        tableState.status = "all";
        if (search) search.value = "";
        $$("tr", memberRows).forEach(function (tr) {
          tr.hidden = false;
        });
        applyFilters();
      });

    syncSortUI();
    applyFilters();
  }

  function setStatusFilter(status) {
    tableState.status = status;
    applyFilters();
    if (status !== "all") {
      toast({ title: "Filtered by " + status, tone: "info", duration: 1800 });
    }
  }

  initTable();

  /* ============================================================
     14. Tabs, segmented control, accordion
     ============================================================ */
  function moveIndicator(tabs) {
    var active = tabs.querySelector('.tab[aria-selected="true"]');
    var ind = tabs.querySelector(".tabs-indicator");
    if (!active || !ind) return;
    ind.style.width = active.offsetWidth + "px";
    ind.style.translate = active.offsetLeft + "px 0";
  }

  function initTabs() {
    $$("[data-tabs]").forEach(function (tabs) {
      if (tabs.dataset.wired) return;
      tabs.dataset.wired = "1";
      var buttons = $$(".tab", tabs);
      buttons.forEach(function (btn) {
        btn.tabIndex = btn.getAttribute("aria-selected") === "true" ? 0 : -1;
        btn.addEventListener("click", function () {
          buttons.forEach(function (b) {
            b.setAttribute("aria-selected", b === btn ? "true" : "false");
            b.tabIndex = b === btn ? 0 : -1;
          });
          $$("[data-panel-body]").forEach(function (p) {
            p.hidden = p.getAttribute("data-panel-body") !== btn.dataset.panel;
            if (!p.hidden) {
              p.style.animation = "none";
              void p.offsetWidth;
              p.style.animation = "";
            }
          });
          moveIndicator(tabs);
        });
      });
      /* arrow keys walk the strip the way a tablist is expected to */
      tabs.addEventListener("keydown", function (e) {
        var i = buttons.indexOf(e.target);
        if (i < 0) return;
        var next =
          e.key === "ArrowRight"
            ? i + 1
            : e.key === "ArrowLeft"
              ? i - 1
              : e.key === "Home"
                ? 0
                : e.key === "End"
                  ? buttons.length - 1
                  : -1;
        if (next < 0) return;
        e.preventDefault();
        var target = buttons[(next + buttons.length) % buttons.length];
        target.click();
        target.focus();
      });
      io(function () {
        moveIndicator(tabs);
      });
    });
  }
  initTabs();

  function moveSegmented(seg) {
    var active = seg.querySelector('[aria-selected="true"]');
    var thumb = seg.querySelector(".segmented-thumb");
    if (!active || !thumb) return;
    thumb.style.width = active.offsetWidth + "px";
    thumb.style.translate = active.offsetLeft + "px 0";
  }

  function initSegmented() {
    $$("[data-segmented]").forEach(function (seg) {
      if (seg.dataset.wired) return;
      seg.dataset.wired = "1";
      var buttons = $$("button", seg);
      buttons.forEach(function (btn) {
        btn.tabIndex = btn.getAttribute("aria-selected") === "true" ? 0 : -1;
        btn.addEventListener("click", function () {
          buttons.forEach(function (b) {
            b.setAttribute("aria-selected", b === btn ? "true" : "false");
            b.tabIndex = b === btn ? 0 : -1;
          });
          moveSegmented(seg);
        });
      });
      seg.addEventListener("keydown", function (e) {
        var i = buttons.indexOf(e.target);
        if (i < 0) return;
        var next =
          e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : -1;
        if (next < 0) return;
        e.preventDefault();
        var target = buttons[(next + buttons.length) % buttons.length];
        target.click();
        target.focus();
      });
      io(function () {
        moveSegmented(seg);
      });
    });
  }
  initSegmented();

  function initAccordion() {
    $$("[data-accordion]").forEach(function (acc) {
      $$(".acc-trigger", acc).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var panel = btn.nextElementSibling;
          var open = btn.getAttribute("aria-expanded") === "true";
          /* one at a time unless the group opts in with data-multiple */
          if (!open && !acc.hasAttribute("data-multiple")) {
            $$(".acc-trigger", acc).forEach(function (other) {
              if (other === btn) return;
              other.setAttribute("aria-expanded", "false");
              var otherPanel = other.nextElementSibling;
              if (otherPanel) otherPanel.dataset.state = "closed";
            });
          }
          btn.setAttribute("aria-expanded", open ? "false" : "true");
          if (panel) panel.dataset.state = open ? "closed" : "open";
        });
      });
    });
  }
  initAccordion();

  /* ============================================================
     15. Command palette
     ============================================================ */
  var COMMANDS = [];
  function goPage(path) {
    window.dispatchEvent(
      new CustomEvent("ledger:navigate", { detail: { path: path } }),
    );
  }
  function buildCommands() {
    COMMANDS = [
      {
        label: "Home",
        icon: "layout-grid",
        group: "Pages",
        hint: "overview start",
        run: function () {
          goPage("/");
        },
      },
      {
        label: "Components",
        icon: "layers",
        group: "Pages",
        hint: "gallery library",
        run: function () {
          goPage("/components");
        },
      },
      {
        label: "Icons",
        icon: "sparkles",
        group: "Pages",
        hint: "2181 lucide glyphs",
        run: function () {
          goPage("/icons");
        },
      },
      {
        label: "Getting started",
        icon: "rocket",
        group: "Docs",
        hint: "install components engine",
        run: function () {
          goPage("/docs/getting-started");
        },
      },
      {
        label: "Component API",
        icon: "component",
        group: "Docs",
        hint: "props and examples",
        run: function () {
          goPage("/docs/components");
        },
      },
      {
        label: "Foundations guide",
        icon: "palette",
        group: "Docs",
        hint: "token reference",
        run: function () {
          goPage("/docs/foundations");
        },
      },
      {
        label: "Theming",
        icon: "sliders-horizontal",
        group: "Docs",
        hint: "dark palette custom theme",
        run: function () {
          goPage("/docs/theming");
        },
      },
      {
        label: "Accessibility",
        icon: "keyboard",
        group: "Docs",
        hint: "focus keyboard aria contrast",
        run: function () {
          goPage("/docs/accessibility");
        },
      },
      {
        label: "Changelog",
        icon: "clock",
        group: "Docs",
        hint: "releases history",
        run: function () {
          goPage("/docs/changelog");
        },
      },
      {
        label: "Buttons",
        icon: "mouse-pointer",
        group: "Sections",
        hint: "variants",
        run: function () {
          goTo("#buttons");
        },
      },
      {
        label: "Fields",
        icon: "type",
        group: "Sections",
        hint: "inputs",
        run: function () {
          goTo("#fields");
        },
      },
      {
        label: "Choice & value",
        icon: "circle-dot",
        group: "Sections",
        hint: "checkbox radio switch slider",
        run: function () {
          goTo("#choice");
        },
      },
      {
        label: "Date picker",
        icon: "calendar",
        group: "Sections",
        hint: "calendar range",
        run: function () {
          goTo("#date");
        },
      },
      {
        label: "Data table",
        icon: "table",
        group: "Sections",
        hint: "sort rows",
        run: function () {
          goTo("#table");
        },
      },
      {
        label: "Surfaces",
        icon: "layers",
        group: "Sections",
        hint: "badges avatars progress",
        run: function () {
          goTo("#surfaces");
        },
      },
      {
        label: "Navigation",
        icon: "panel-left",
        group: "Sections",
        hint: "tabs accordion",
        run: function () {
          goTo("#navigation");
        },
      },
      {
        label: "Layers",
        icon: "maximize",
        group: "Sections",
        hint: "dialog menu popover toast",
        run: function () {
          goTo("#overlays");
        },
      },
      {
        label: "For agents",
        icon: "bot",
        group: "Sections",
        hint: "skill regression",
        run: function () {
          goTo("#agents");
        },
      },
      {
        label: "Toggle theme",
        icon: "sun",
        group: "Actions",
        hint: "dark light",
        run: function () {
          setTheme(
            rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark",
          );
        },
      },
      {
        label: "Invite a member",
        icon: "user-plus",
        group: "Actions",
        run: function () {
          openDialogById("invite-dialog");
        },
      },
      {
        label: "Show a toast",
        icon: "bell",
        group: "Actions",
        run: function () {
          toast({ title: "Toast from the palette", tone: "success" });
        },
      },
      {
        label: "Copy the skill file",
        icon: "copy",
        group: "Actions",
        run: function () {
          copyText(skillMarkdown(), "SKILL.md copied");
        },
      },
    ];
  }

  function goTo(hash) {
    var target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
      return;
    }
    /* the section lives on the components route — let the shell take us there */
    goPage("/components#" + String(hash).replace(/^#/, ""));
  }

  function openCommand() {
    if (document.querySelector(".command")) return;
    var node = el("div", "command");
    node.innerHTML =
      '<div class="command-input"><i class="ico" data-i="search"></i>' +
      '<input placeholder="Search pages, components and actions…" aria-label="Command input" />' +
      '<span class="kbd">Esc</span>' +
      "</div>" +
      '<div class="command-list" role="listbox"></div>' +
      '<div class="command-foot"><div class="row"><span class="kbd"><i class="ico" data-i="arrow-up"></i></span><span class="kbd"><i class="ico" data-i="arrow-down"></i></span><span>navigate</span></div>' +
      '<div class="row"><span class="kbd"><i class="ico" data-i="corner-down-left"></i></span><span>select</span></div>' +
      '<div class="row" style="margin-left:auto"><span class="kbd"><i class="ico" data-i="command"></i>K</span><span>toggle</span></div>' +
      "</div>";
    hydrateIcons(node);

    var input = node.querySelector("input");
    var list = node.querySelector(".command-list");
    var active = 0;

    function score(item, q) {
      if (!q) return 1;
      var hay = (
        item.label +
        " " +
        (item.hint || "") +
        " " +
        item.group
      ).toLowerCase();
      if (hay.indexOf(q) > -1) return 3;
      var i = 0;
      for (var c = 0; c < hay.length && i < q.length; c++) {
        if (hay[c] === q[i]) i++;
      }
      return i === q.length ? 1 : 0;
    }

    function render() {
      var q = input.value.trim().toLowerCase();
      var matches = COMMANDS.map(function (c) {
        return { c: c, s: score(c, q) };
      })
        .filter(function (x) {
          return x.s > 0;
        })
        .sort(function (a, b) {
          return b.s - a.s;
        })
        .map(function (x) {
          return x.c;
        });
      if (!matches.length) {
        list.innerHTML =
          '<div class="combo-empty" style="padding:26px 16px"><i class="ico" data-i="search"></i><strong>No commands</strong><span>Nothing matches “' +
          input.value +
          "”.</span></div>";
        hydrateIcons(list);
        return;
      }
      active = Math.min(active, matches.length - 1);
      var html = "";
      var group = null;
      matches.forEach(function (item, i) {
        if (item.group !== group) {
          group = item.group;
          html += '<div class="command-group-label">' + group + "</div>";
        }
        html +=
          '<button class="command-item" data-active="' +
          (i === active ? "true" : "false") +
          '" data-index="' +
          i +
          '" role="option">' +
          '<i class="ico" data-i="' +
          item.icon +
          '"></i><span>' +
          item.label +
          "</span>" +
          (item.hint
            ? '<span class="kbd" style="margin-left:auto;border:0;background:none">' +
              item.hint +
              "</span>"
            : "") +
          "</button>";
      });
      list.innerHTML = html;
      hydrateIcons(list);
      list._matches = matches;
      var current = list.querySelector('[data-active="true"]');
      if (current) current.scrollIntoView({ block: "nearest" });
    }

    render();
    var layer = openModal({
      node: node,
      kind: "dialog",
      trigger: document.activeElement,
      onMount: function (node) {
        input.focus();
        input.addEventListener("input", function () {
          active = 0;
          render();
        });
        list.addEventListener("click", function (e) {
          var item = e.target.closest(".command-item");
          if (!item) return;
          var cmd = list._matches[parseInt(item.dataset.index, 10)];
          closeLayer(layer);
          setTimeout(function () {
            cmd.run();
          }, 60);
        });
        node.addEventListener("keydown", function (e) {
          var matches = list._matches || [];
          if (e.key === "ArrowDown") {
            e.preventDefault();
            active = (active + 1) % matches.length;
            render();
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            active = (active - 1 + matches.length) % matches.length;
            render();
          }
          if (e.key === "Enter") {
            e.preventDefault();
            var cmd = matches[active];
            if (!cmd) return;
            closeLayer(layer);
            setTimeout(function () {
              cmd.run();
            }, 60);
          }
        });
      },
    });
    return layer;
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-command-open]")) {
      e.preventDefault();
      openCommand();
    }
  });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      openCommand();
    }
  });

  function openDialogById(id) {
    var tpl = document.getElementById("tpl-" + id);
    if (!tpl) return;
    if (document.querySelector('.scrim [data-dialog="' + id + '"]')) return;
    var node = tpl.content.firstElementChild.cloneNode(true);
    openModal({
      node: node,
      kind: "dialog",
      onMount: function (node, layer) {
        wireSwitches(node);
        initSelects(node);
        var submit = node.querySelector("[data-invite-submit]");
        if (submit)
          submit.addEventListener("click", function () {
            closeLayer(layer);
            toast({ title: "Invite sent", tone: "success" });
          });
      },
    });
  }

  /* ============================================================
     16. Scroll spy + mobile navigation
     ============================================================ */
  var spyLinks = [];
  var spySections = [];
  var spyScroll = $(".side-scroll");
  var spyPill = null;
  var spyActive = null;
  var spyLocked = false;
  var spyLockTimer = null;

  /* the list belongs to the route, so it is rebound on every mount, not once */
  function bindSpy() {
    spyLinks = $$("[data-spy]");
    spySections = spyLinks
      .map(function (a) {
        return document.getElementById(a.dataset.spy);
      })
      .filter(Boolean);
    spyPill = null;
    spyActive = null;
    spyLocked = false;
    spyLinks.forEach(function (a) {
      if (a.dataset.spyBound) return;
      a.dataset.spyBound = "1";
      a.addEventListener("click", function () {
        spyLocked = true;
        markSpy(a.dataset.spy);
        placeSpy(a);
        spyUnlockSoon();
      });
    });
    if (spySections.length) spySync(true);
  }

  /* the active row is one pill that glides between rows — the rows stay flat */
  function spyPillNode() {
    if (!spyScroll) return null;
    if (!spyPill) spyPill = spyScroll.querySelector(".side-active");
    if (!spyPill) {
      spyPill = el("span", "side-active");
      spyPill.setAttribute("aria-hidden", "true");
      spyScroll.insertBefore(spyPill, spyScroll.firstChild);
    }
    return spyPill;
  }

  function placeSpy(link, instant) {
    var pill = spyPillNode();
    if (!pill || !link) return;
    var r = link.getBoundingClientRect();
    if (!r.height) return;
    var box = spyScroll.getBoundingClientRect();
    spyActive = link;
    /* the flag must be on before the first style lands, or the first paint glides in from zero */
    if (instant) pill.dataset.instant = "true";
    pill.style.width = Math.round(r.width) + "px";
    pill.style.height = Math.round(r.height) + "px";
    pill.style.transform =
      "translateY(" +
      (r.top - box.top + spyScroll.scrollTop).toFixed(2) +
      "px)";
    pill.style.opacity = "1";
    if (instant) {
      void pill.offsetWidth;
      delete pill.dataset.instant;
    }
  }

  function markSpy(id) {
    spyLinks.forEach(function (a) {
      a.setAttribute("aria-current", a.dataset.spy === id ? "true" : "false");
    });
  }

  /* the section that owns the band directly under the top bar — computed from
     geometry, so it never depends on intersection callbacks arriving in order */
  function spySync(instant) {
    if (spyLocked || !spySections.length) return;
    var line = 96;
    var current = spySections[0];
    for (var i = 0; i < spySections.length; i++) {
      if (spySections[i].getBoundingClientRect().top - line <= 0)
        current = spySections[i];
    }
    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4)
      current = spySections[spySections.length - 1];
    if (!instant && spyActive && spyActive.dataset.spy === current.id) return;
    markSpy(current.id);
    var link = spyLinks.filter(function (a) {
      return a.dataset.spy === current.id;
    })[0];
    if (link) placeSpy(link, instant);
  }

  /* a click owns the pill until the page stops moving: the smooth scroll must
     not drag the highlight through every section it passes on the way */
  function spyUnlockSoon() {
    clearTimeout(spyLockTimer);
    spyLockTimer = setTimeout(function () {
      spyLocked = false;
      spySync(false);
    }, 170);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (spyLocked) {
        spyUnlockSoon();
        return;
      }
      spySync(false);
    },
    { passive: true },
  );

  window.addEventListener("resize", function () {
    if (spyActive) placeSpy(spyActive, true);
    numReflowAll();
  });

  bindSpy();
  window.addEventListener("load", function () {
    bindSpy();
  });
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(function () {
      bindSpy();
      numReflowAll();
    });

  var navToggle = $("#nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = rootEl.getAttribute("data-sidebar") === "open";
      if (open) {
        rootEl.removeAttribute("data-sidebar");
        navToggle.setAttribute("aria-expanded", "false");
      } else {
        rootEl.setAttribute("data-sidebar", "open");
        navToggle.setAttribute("aria-expanded", "true");
      }
    });
    document.addEventListener("click", function (e) {
      if (rootEl.getAttribute("data-sidebar") !== "open") return;
      if (e.target.closest(".sidebar") || e.target.closest("#nav-toggle"))
        return;
      rootEl.removeAttribute("data-sidebar");
      navToggle.setAttribute("aria-expanded", "false");
    });
    $$(".side-link").forEach(function (link) {
      link.addEventListener("click", function () {
        rootEl.removeAttribute("data-sidebar");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ============================================================
     17. Clipboard, toasts, skill doc
     ============================================================ */
  document.addEventListener("click", function (e) {
    var iconBtn = e.target.closest("[data-copy-icon]");
    if (iconBtn) {
      copyText(
        '<i class="ico" data-i="' + iconBtn.dataset.copyIcon + '"></i>',
        iconBtn.dataset.copyIcon + " copied",
      );
      return;
    }
    var codeBtn = e.target.closest(".code-copy");
    if (codeBtn) {
      var block = codeBtn.closest(".code-block");
      if (block)
        copyText(
          block.querySelector("code").textContent,
          "Snippet copied",
          codeBtn,
        );
      return;
    }
    if (e.target.closest("[data-copy-skill]")) {
      copyText(skillMarkdown(), "SKILL.md copied");
      return;
    }
    if (e.target.closest("[data-download-skill]")) {
      var blob = new Blob([skillMarkdown()], { type: "text/markdown" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "SKILL.md";
      a.click();
      setTimeout(function () {
        URL.revokeObjectURL(a.href);
      }, 1000);
      toast({ title: "SKILL.md saved", tone: "success" });
      return;
    }

    var trigger = e.target.closest("[data-toast]");
    if (!trigger) return;
    var kind = trigger.getAttribute("data-toast");
    if (kind === "success")
      toast({
        id: "demo",
        title: "Changes published",
        description: "Live in 12 seconds.",
        tone: "success",
      });
    else if (kind === "error")
      toast({
        id: "demo",
        title: "Deploy failed",
        description: "Build 481 exited with code 1.",
        tone: "error",
        duration: 6000,
      });
    else if (kind === "undo")
      toast({
        id: "member-undo",
        title: "Member removed",
        description: "Tobias Lang lost access.",
        tone: "success",
        action: {
          label: "Undo",
          run: function () {
            toast({
              id: "member-undo",
              title: "Access restored",
              description: "Tobias Lang can edit again.",
              tone: "success",
              duration: 2600,
            });
          },
        },
      });
    else if (kind === "loading")
      toast({
        id: "demo",
        title: "Uploading assets…",
        description: "3 of 8 files",
        tone: "loading",
        duration: Infinity,
      });
    else if (kind === "stack") {
      toast({ title: "Autosaved", tone: "success", duration: 3200 });
      setTimeout(function () {
        toast({ title: "3 comments added", tone: "info", duration: 3200 });
      }, 160);
      setTimeout(function () {
        toast({ title: "Invite accepted", tone: "success", duration: 3200 });
      }, 320);
    } else if (kind === "invite") openDialogById("invite-dialog");
    else if (kind === "export")
      toast({
        id: "export",
        title: "Export started",
        description: "We will email a CSV when it is ready.",
        tone: "info",
        duration: 9000,
        action: {
          label: "Send now",
          run: function () {
            toast({
              id: "export",
              title: "Export sent",
              description: "The CSV is in your inbox.",
              tone: "success",
              duration: 2600,
            });
          },
        },
      });
    else toast({ title: "Hello", tone: "info" });
  });

  function skillMarkdown() {
    var node = document.getElementById("skill-md");
    return node ? node.textContent.trim() : "";
  }

  /* A small markdown reader — enough for the SKILL.md that ships in this file. */
  function renderMarkdown(src) {
    var lines = String(src).replace(/\r/g, "").split("\n");
    var out = [],
      i = 0,
      list = null,
      para = [],
      fence = null;
    var esc = function (s) {
      return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    };
    var inline = function (s) {
      return esc(s)
        .replace(/\x60([^\x60]+)\x60/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(
          /\[([^\]]+)\]\(([^)]+)\)/g,
          '<a href="$2" rel="noreferrer">$1</a>',
        );
    };
    function flushPara() {
      if (para.length) {
        out.push("<p>" + inline(para.join(" ")) + "</p>");
        para = [];
      }
    }
    function flushList() {
      if (list) {
        out.push("</" + list + ">");
        list = null;
      }
    }

    if (lines[0] === "---") {
      var end = lines.indexOf("---", 1);
      if (end > 0) i = end + 1;
    }
    for (; i < lines.length; i++) {
      var raw = lines[i];
      var t = raw.trim();
      if (t.slice(0, 3) === "\x60\x60\x60") {
        flushPara();
        flushList();
        if (fence) {
          out.push(
            '<pre class="md-pre"><code>' +
              esc(fence.join("\n")) +
              "</code></pre>",
          );
          fence = null;
        } else fence = [];
        continue;
      }
      if (fence) {
        fence.push(raw);
        continue;
      }
      if (!t) {
        flushPara();
        flushList();
        continue;
      }
      if (t.charAt(0) === "|") {
        flushPara();
        flushList();
        var rows = [];
        while (i < lines.length && lines[i].trim().charAt(0) === "|") {
          rows.push(lines[i].trim());
          i++;
        }
        i--;
        var grid = rows
          .filter(function (r) {
            return !/^\|[\s:|-]+\|$/.test(r);
          })
          .map(function (r) {
            return r
              .replace(/^\||\|$/g, "")
              .split("|")
              .map(function (c) {
                return c.trim();
              });
          });
        if (!grid.length) continue;
        out.push(
          '<table class="md-table"><thead><tr>' +
            grid[0]
              .map(function (c) {
                return "<th>" + inline(c) + "</th>";
              })
              .join("") +
            "</tr></thead><tbody>" +
            grid
              .slice(1)
              .map(function (r) {
                return (
                  "<tr>" +
                  r
                    .map(function (c) {
                      return "<td>" + inline(c) + "</td>";
                    })
                    .join("") +
                  "</tr>"
                );
              })
              .join("") +
            "</tbody></table>",
        );
        continue;
      }
      var hm = t.match(/^(#{1,4})\s+(.*)$/);
      if (hm) {
        flushPara();
        flushList();
        out.push(
          "<h" +
            hm[1].length +
            ">" +
            inline(hm[2]) +
            "</h" +
            hm[1].length +
            ">",
        );
        continue;
      }
      if (/^[-*]\s+/.test(t)) {
        flushPara();
        if (list !== "ul") {
          flushList();
          out.push("<ul>");
          list = "ul";
        }
        out.push("<li>" + inline(t.replace(/^[-*]\s+/, "")) + "</li>");
        continue;
      }
      var om = t.match(/^\d+[.)]\s+(.*)$/);
      if (om) {
        flushPara();
        if (list !== "ol") {
          flushList();
          out.push("<ol>");
          list = "ol";
        }
        out.push("<li>" + inline(om[1]) + "</li>");
        continue;
      }
      if (t.charAt(0) === ">") {
        flushPara();
        flushList();
        out.push(
          "<blockquote>" + inline(t.replace(/^>\s?/, "")) + "</blockquote>",
        );
        continue;
      }
      flushList();
      para.push(t);
    }
    flushPara();
    flushList();
    return out.join("");
  }

  var skillPreview = $("#skill-preview");
  if (skillPreview) skillPreview.innerHTML = renderMarkdown(skillMarkdown());

  /* ============================================================
     18. Init & housekeeping
     ============================================================ */
  buildCommands();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      $$("[data-tabs]").forEach(moveIndicator);
      $$("[data-segmented]").forEach(moveSegmented);
    });
  }
  window.addEventListener("resize", function () {
    $$("[data-tabs]").forEach(moveIndicator);
    $$("[data-segmented]").forEach(moveSegmented);
  });

  /* keep one slider and the sheet slider usable on load */
  wireSliders(document);

  /* React can render a whole new page after this engine started. Every step
     below is guarded or idempotent, so the shell calls it once per route. */
  toastHook = toast;
  remountTree = function () {
    hydrateIcons();
    labelIconButtons();
    wireSwitches();
    wireChips();
    initSelects();
    wireSliders(document);
    $$("[data-hold]").forEach(wireHold);
    bindSpy();
  };
}

/**
 * Re-runs the idempotent wiring against whatever is in the document now.
 * Safe to call on every route change; never binds a document listener twice.
 */
export function remountLedger(): void {
  if (remountTree) remountTree();
}

/** Shows one of the library toasts from React code. */
export function ledgerToast(opts: {
  title: string;
  description?: string;
  tone?: string;
}): void {
  if (toastHook) toastHook(opts);
}
