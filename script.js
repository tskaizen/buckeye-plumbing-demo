(function () {
  document.documentElement.classList.remove("no-js");

  // mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    var header = document.querySelector(".site-header");
    var setMenu = function (open) {
      if (open) {
        // start the panel right under the header, wherever the header sits (the demo bar can push it down)
        nav.style.top = Math.max(0, header.getBoundingClientRect().bottom) + "px";
      }
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    };
    menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
      if (mq.matches) { setMenu(false); nav.style.top = ""; }
    });
  }

  // services dropdown
  document.querySelectorAll(".has-drop").forEach(function (item) {
    var btn = item.querySelector("button");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { item.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.focus(); }
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".has-drop.open").forEach(function (item) {
      if (!item.contains(e.target)) { item.classList.remove("open"); item.querySelector("button").setAttribute("aria-expanded", "false"); }
    });
  });

  // reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  // year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // home page quick quote: carry the answers into the full quote form
  var qq = document.getElementById("qq-form");
  if (qq) {
    qq.addEventListener("submit", function (e) {
      e.preventDefault();
      var svc = qq.elements["service"].value;
      var name = qq.elements["name"].value.trim();
      var phone = qq.elements["phone"].value.trim();
      var err = document.getElementById("qq-err");
      if (!svc || !name || phone.replace(/\D/g, "").length < 10) { err.hidden = false; return; }
      err.hidden = true;
      try { sessionStorage.setItem("bp-quick", JSON.stringify({ name: name, phone: phone })); } catch (x) {}
      window.location.href = "contact.html?service=" + encodeURIComponent(svc) + "&from=home";
    });
  }

  // quote form
  var form = document.getElementById("quote-form");
  if (!form) return;
  var steps = Array.prototype.slice.call(form.querySelectorAll(".step"));
  var marks = Array.prototype.slice.call(document.querySelectorAll(".progress li"));
  var alertBox = document.getElementById("form-alert");
  var current = 0;

  function show(i, initial) {
    steps.forEach(function (s, n) { s.hidden = n !== i; });
    marks.forEach(function (m, n) {
      m.classList.toggle("is-active", n === i);
      m.classList.toggle("is-done", n < i);
      if (n === i) m.setAttribute("aria-current", "step"); else m.removeAttribute("aria-current");
    });
    current = i;
    var legend = steps[i].querySelector("legend");
    // move focus only when the visitor changes steps, so the page doesn't jump past the header on load
    if (legend && !initial) { legend.setAttribute("tabindex", "-1"); legend.focus(); }
  }

  function valid(i) {
    var ok = true;
    steps[i].querySelectorAll("[required]").forEach(function (f) {
      if (f.type === "radio") {
        if (!form.querySelector('input[name="' + f.name + '"]:checked')) ok = false;
      } else if (!f.value.trim()) { ok = false; }
      else if (f.type === "tel" && f.value.replace(/\D/g, "").length < 10) { ok = false; }
    });
    alertBox.hidden = ok;
    return ok;
  }

  form.querySelectorAll("[data-next]").forEach(function (b) {
    b.addEventListener("click", function () { if (valid(current)) show(current + 1); });
  });
  form.querySelectorAll("[data-back]").forEach(function (b) {
    b.addEventListener("click", function () { alertBox.hidden = true; show(current - 1); });
  });

  // emergency notice
  var urgentNote = document.getElementById("urgent-note");
  form.querySelectorAll('input[name="timing"]').forEach(function (r) {
    r.addEventListener("change", function () { urgentNote.hidden = r.value !== "Emergency, right now" || !r.checked; });
  });

  // prefill from ?service=
  var params = new URLSearchParams(window.location.search);
  var svc = params.get("service");
  if (svc) {
    var match = form.querySelector('input[name="service"][value="' + svc + '"]');
    if (match) match.checked = true;
  }
  var job = params.get("job");
  if (job) {
    var details = form.querySelector("#details");
    if (details && !details.value) details.value = "I need a quote for: " + job + ". ";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!valid(current)) return;
    var data = new FormData(form);
    var list = document.getElementById("summary");
    var labels = { service: "Service", timing: "Timing", property: "Property", town: "Town", name: "Name", phone: "Phone" };
    list.innerHTML = "";
    Object.keys(labels).forEach(function (k) {
      var v = data.get(k);
      if (k === "service" && v) {
        var picked = form.querySelector('input[name="service"]:checked');
        var strong = picked && picked.closest("label").querySelector("strong");
        if (strong) v = strong.textContent;
      }
      if (v) {
        var li = document.createElement("li");
        var b = document.createElement("strong");
        b.textContent = labels[k] + ": ";
        li.appendChild(b);
        li.appendChild(document.createTextNode(v));
        list.appendChild(li);
      }
    });
    form.hidden = true;
    document.querySelector(".progress").hidden = true;
    var done = document.getElementById("quote-done");
    done.hidden = false;
    done.querySelector("h2").setAttribute("tabindex", "-1");
    done.querySelector("h2").focus();
  });

  // answers carried over from the home page box
  var quick = null;
  try { quick = JSON.parse(sessionStorage.getItem("bp-quick") || "null"); sessionStorage.removeItem("bp-quick"); } catch (x) {}
  if (quick) {
    ["name", "phone"].forEach(function (k) {
      var f = form.querySelector("#" + k);
      if (f && quick[k] && !f.value) f.value = quick[k];
    });
  }

  show(params.get("from") === "home" && form.querySelector('input[name="service"]:checked') ? 1 : 0, true);
})();
