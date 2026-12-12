/* Theme switch for /dsa/: device (default), light or dark. Saved in this browser only. */
(function () {
  var KEY = "dsa-theme", root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY) || "auto"; } catch (e) { return "auto"; } }
  function apply(m) { if (m === "light" || m === "dark") root.setAttribute("data-theme", m); else root.removeAttribute("data-theme"); }
  apply(saved());
  document.addEventListener("DOMContentLoaded", function () {
    var host = document.querySelector("[data-theme-slot]") || document.querySelector("header.top");
    if (!host) return;
    var box = document.createElement("div");
    box.className = "themesw"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Colour theme");
    [["auto", "device"], ["light", "light"], ["dark", "dark"]].forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = o[1]; b.dataset.m = o[0];
      b.addEventListener("click", function () {
        try { o[0] === "auto" ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, o[0]); } catch (e) {}
        apply(o[0]); mark();
      });
      box.appendChild(b);
    });
    function mark() { var m = saved(); box.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.m === m)); }); }
    mark(); host.appendChild(box);
  });
})();
