(function () {
  "use strict";

  var imgs = Array.prototype.slice.call(
    document.querySelectorAll("main figure img")
  );
  if (!imgs.length) return;

  var style = document.createElement("style");
  style.textContent =
    "main figure img{cursor:zoom-in;transition:transform .18s ease,opacity .18s ease;}" +
    "main figure img:hover{opacity:.93;}" +
    ".np-lb-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(4,7,14,.92);" +
    "backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;" +
    "flex-direction:column;padding:24px;box-sizing:border-box;}" +
    ".np-lb-backdrop.open{display:flex;}" +
    ".np-lb-img{max-width:94vw;max-height:84vh;border-radius:12px;" +
    "border:1px solid rgba(34,211,238,.35);box-shadow:0 24px 70px rgba(0,0,0,.75);background:#070B12;}" +
    ".np-lb-cap{margin-top:12px;font-size:13px;color:#CBD5E1;text-align:center;max-width:85vw;font-family:Inter,system-ui,sans-serif;}" +
    ".np-lb-btn{position:fixed;background:rgba(15,23,42,.88);color:#F1F5F9;border:1px solid rgba(148,163,184,.35);" +
    "border-radius:999px;width:44px;height:44px;font-size:22px;line-height:1;cursor:pointer;" +
    "display:flex;align-items:center;justify-content:center;transition:border-color .15s ease,background .15s ease;}" +
    ".np-lb-btn:hover{border-color:#22D3EE;background:#0F172A;}" +
    ".np-lb-close{top:18px;right:22px;font-size:26px;}" +
    ".np-lb-prev{left:18px;top:50%;transform:translateY(-50%);}" +
    ".np-lb-next{right:18px;top:50%;transform:translateY(-50%);}";
  document.head.appendChild(style);

  var backdrop = document.createElement("div");
  backdrop.className = "np-lb-backdrop";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-label", "Image preview");

  var fullImg = document.createElement("img");
  fullImg.className = "np-lb-img";

  var caption = document.createElement("div");
  caption.className = "np-lb-cap";

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "np-lb-btn np-lb-close";
  closeBtn.setAttribute("aria-label", "Close preview");
  closeBtn.textContent = "\u00D7";

  var prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "np-lb-btn np-lb-prev";
  prevBtn.setAttribute("aria-label", "Previous image");
  prevBtn.textContent = "\u2039";

  var nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "np-lb-btn np-lb-next";
  nextBtn.setAttribute("aria-label", "Next image");
  nextBtn.textContent = "\u203A";

  backdrop.appendChild(closeBtn);
  if (imgs.length > 1) {
    backdrop.appendChild(prevBtn);
    backdrop.appendChild(nextBtn);
  }
  backdrop.appendChild(fullImg);
  backdrop.appendChild(caption);
  document.body.appendChild(backdrop);

  var current = 0;

  function show(idx) {
    current = (idx + imgs.length) % imgs.length;
    var el = imgs[current];
    fullImg.src = el.currentSrc || el.src;
    fullImg.alt = el.alt || "";
    caption.textContent =
      (el.alt ? el.alt + "  (" : "(") +
      (current + 1) +
      " / " +
      imgs.length +
      ")";
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  imgs.forEach(function (img, idx) {
    img.addEventListener("click", function (e) {
      e.preventDefault();
      show(idx);
    });
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    show(current - 1);
  });
  nextBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    show(current + 1);
  });
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", function (e) {
    if (!backdrop.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && imgs.length > 1) show(current - 1);
    else if (e.key === "ArrowRight" && imgs.length > 1) show(current + 1);
  });
})();
