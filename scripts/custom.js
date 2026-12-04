(function () {
  "use strict";

  function currentPath() {
    var path = (location.pathname || "/")
      .replace(/\/index\.html$/i, "/")
      .replace(/\/$/, "");
    return path || "/";
  }

  function initLang() {
    var btn = document.getElementById("lang-switcher");
    if (!btn) return;
    var paths = ["/", "/ru/", "/en/", "/ar/", "/de/", "/fr/", "/pt/", "/hi/", "/es/", "/zh-cn/"];
    var labels = ["🌐 EN", "🌐 RU", "🌐 EN", "🌐 AR", "🌐 DE", "🌐 FR", "🌐 PT", "🌐 HI", "🌐 ES", "🌐 ZH"];
    var path = currentPath();
    var idx = 0;
    var best = -1;
    for (var i = 0; i < paths.length; i++) {
      var x = paths[i].replace(/\/$/, "") || "/";
      var ok = x === "/" ? path === "/" : path === x || path.indexOf(x + "/") === 0;
      if (ok && paths[i].length > best) {
        best = paths[i].length;
        idx = i;
      }
    }
    btn.type = "button";
    btn.textContent = labels[idx];
    btn.addEventListener("click", function () {
      idx = (idx + 1) % paths.length;
      location.href = paths[idx];
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (e) {
        reject(e);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  function initCopy() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".top-exc-st-id-sub, .top_exc_start_clip");
      if (!btn) return;
      e.preventDefault();
      var root = btn.closest(".top-exc-st-id") || document;
      var input =
        root.querySelector(".top-exc-st-id-input") ||
        document.querySelector(btn.getAttribute("data-clipboard-target") || "");
      var text = (input && (input.value || input.textContent)) || btn.getAttribute("data-clipboard-text") || "";
      if (!text) return;
      copyText(text.trim()).then(function () {
        var note = root.querySelector(".top-exc-st-id-copied");
        if (!note) return;
        note.style.display = "block";
        clearTimeout(note._hide);
        note._hide = setTimeout(function () {
          note.style.display = "none";
        }, 1600);
      });
    });
  }

  function initHeroArt() {
    var img = document.querySelector("img.hero-art[data-src]");
    if (!img) return;
    var full = img.getAttribute("data-src");
    if (!full) return;
    function swap() {
      var next = new Image();
      next.onload = function () {
        img.src = full;
        img.removeAttribute("data-src");
      };
      next.src = full;
    }
    if (document.readyState === "complete") swap();
    else window.addEventListener("load", swap);
  }

  function wrapTables() {
    var tables = document.querySelectorAll(".entry table, main table");
    for (var i = 0; i < tables.length; i++) {
      var t = tables[i];
      if (t.parentElement && t.parentElement.classList.contains("entry_table")) continue;
      var wrap = document.createElement("div");
      wrap.className = "entry_table";
      t.parentNode.insertBefore(wrap, t);
      wrap.appendChild(t);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initLang();
      initCopy();
      wrapTables();
      initHeroArt();
    });
  } else {
    initLang();
    initCopy();
    wrapTables();
    initHeroArt();
  }
})();

