/* Scroll / hover animation layer. Runs once, then re-scans every page after it mounts. */
export default function initFx() {
  try {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    var T = (document.body.className.match(/\bv[a-h]\b/) || [""])[0],
      root = document.documentElement;
    function R(a, b) {
      return +(a + Math.random() * (b - a)).toFixed(1);
    }
    /* progress bar */
    var pb = document.createElement("div");
    pb.id = "spb";
    document.body.appendChild(pb);
    function sp() {
      var h = root.scrollHeight - innerHeight;
      pb.style.setProperty("--p", h > 0 ? Math.min(scrollY / h, 1) : 0);
    }
    addEventListener("scroll", sp, { passive: true });
    sp();
    /* split headings into words */
    function split(h) {
      if (h.dataset.sp) return;
      h.dataset.sp = 1;
      var n = 0;
      (function walk(node) {
        [].slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var f = document.createDocumentFragment();
            c.textContent.split(/(\s+)/).forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) {
                f.appendChild(document.createTextNode(p));
                return;
              }
              var w = document.createElement("span");
              w.className = "wd";
              var i = document.createElement("span");
              i.className = "wi";
              i.style.setProperty("--w", n++);
              i.textContent = p;
              w.appendChild(i);
              f.appendChild(w);
            });
            c.parentNode.replaceChild(f, c);
          } else if (c.nodeType === 1 && c.tagName !== "BR" && !c.classList.contains("wd")) walk(c);
        });
      })(h);
      h.classList.add("hs");
      io.observe(h);
    }
    var els = [];
    function add(el, i) {
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.hidden || el.classList.contains("fx-deco")) return;
      el.classList.add("an");
      if (i % 2) el.classList.add("alt");
      el.style.setProperty("--i", Math.min(i, 5));
      els.push(el);
    }
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          var t = e.target;
          if (e.isIntersecting) {
            if (!t.classList.contains("in")) {
              t.classList.add("in");
              count(t);
              if (t.classList.contains("an")) {
                var d = (+t.style.getPropertyValue("--i") || 0) * 110 + 1300;
                setTimeout(function () {
                  if (t.classList.contains("in")) t.classList.add("ok");
                }, d);
              }
              t.querySelectorAll &&
                t.querySelectorAll("img.wp").forEach(function (im) {
                  setTimeout(function () {
                    im.classList.add("fin");
                  }, 1700);
                });
            }
          } else if (t.offsetParent === null && getComputedStyle(t).position !== "fixed") {
            t.classList.remove("in", "ok");
            t.querySelectorAll &&
              t.querySelectorAll("img.wp").forEach(function (im) {
                im.classList.remove("fin");
              });
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -5% 0px" },
    );
    var re = /^(\u20B9)?([\d,]+)(\.\d+)?( lakh)?\+$/;
    function count(el) {
      if (!el.querySelectorAll) return;
      [].slice
        .call(el.querySelectorAll("b,strong,span,div"))
        .concat([el])
        .forEach(function (n) {
          if (n.children.length || n.dataset.cn) return;
          var m = (n.textContent || "").trim().match(re);
          if (!m) return;
          n.dataset.cn = 1;
          var end = parseFloat((m[2] + (m[3] || "")).replace(/,/g, "")),
            dec = m[3] ? m[3].length - 1 : 0,
            t0 = null;
          function step(t) {
            if (!t0) t0 = t;
            var p = Math.min((t - t0) / 1500, 1),
              v = end * (1 - Math.pow(1 - p, 3));
            n.textContent =
              (m[1] || "") + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN")) + (m[4] || "") + "+";
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
    }
    function scan() {
      /* targets */
      document.querySelectorAll("[data-page] .w").forEach(function (w) {
        if (w.closest("header,footer,.tb")) return;
        [].slice.call(w.children).forEach(function (c, i) {
          var d = getComputedStyle(c).display,
            k = [].slice.call(c.children);
          if (
            (d === "grid" || d === "flex" || d === "inline-flex") &&
            k.length >= 3 &&
            k.length <= 12 &&
            !c.matches("form,[data-login],.ds-tabs,.ip-pills,a,button,nav")
          )
            k.forEach(add);
          else add(c, i);
        });
      });
      document.querySelectorAll("[data-page] h1,[data-page] h2").forEach(function (h) {
        if (!h.closest('header,footer,[data-page="login"],[data-page="dashboard"]')) split(h);
      });
      /* wipe photos */
      if (T !== "vf") {
        document.querySelectorAll("img").forEach(function (im) {
          if (!im.closest(".an") || im.closest("header,footer")) return;
          if (!im.classList.contains("an") && getComputedStyle(im).clipPath === "none") im.classList.add("wp");
        });
      }
      /* decorations in the first home section */
      var host = document.querySelector('[data-page="home"] section');
      function deco(list, cls) {
        if (!host || host.querySelector(".fx-deco")) return;
        host.classList.add("fx-host");
        var d = document.createElement("div");
        d.className = "fx-deco";
        d.setAttribute("aria-hidden", "true");
        list.forEach(function (s) {
          var i = document.createElement("i");
          i.style.cssText = s;
          if (cls) i.className = cls;
          d.appendChild(i);
        });
        host.insertBefore(d, host.firstChild);
      }
      if (T === "va")
        deco([
          "left:4%;top:14%;width:90px;height:90px;background:rgba(242,106,27,.15)",
          "left:48%;bottom:6%;width:56px;height:56px;background:rgba(36,30,107,.1);animation-delay:-3s",
          "right:5%;top:5%;width:160px;height:160px;background:rgba(242,106,27,.1);animation-delay:-5s",
          "left:28%;top:4%;width:42px;height:42px;background:none;border:3px solid rgba(36,30,107,.2);animation-delay:-2s",
        ]);
      if (T === "vb") {
        var a = [];
        for (var q = 0; q < 18; q++) {
          var s = R(3, 6);
          a.push(
            "left:" +
              R(2, 98) +
              "%;bottom:-10px;width:" +
              s +
              "px;height:" +
              s +
              "px;opacity:0;animation-duration:" +
              R(9, 17) +
              "s;animation-delay:-" +
              R(0, 14) +
              "s",
          );
        }
        deco(a);
      }
      if (T === "vd") {
        var b = [];
        for (var q = 0; q < 34; q++) {
          var s = R(1.5, 3.2);
          b.push(
            "left:" +
              R(1, 99) +
              "%;top:" +
              R(2, 98) +
              "%;width:" +
              s +
              "px;height:" +
              s +
              "px;border-radius:50%;background:#fff;animation-duration:" +
              R(2.4, 5) +
              "s;animation-delay:-" +
              R(0, 5) +
              "s",
          );
        }
        b.push(
          "left:6%;top:12%;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(246,184,60,.2),transparent 66%)",
          "right:4%;bottom:-40px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,.28),transparent 66%);animation-delay:-5s",
        );
        deco(b);
        var os = host && host.querySelectorAll(".fx-deco i");
        if (os) {
          os[os.length - 1].className = "o";
          os[os.length - 2].className = "o";
        }
      }
      if (T === "ve") {
        var c = [];
        for (var q = 0; q < 7; q++) {
          var s = R(14, 34);
          c.push(
            "left:" +
              R(1, 46) +
              "%;top:" +
              R(6, 86) +
              "%;width:" +
              s +
              "px;height:" +
              s +
              "px;animation-duration:" +
              R(14, 30) +
              "s;animation-delay:-" +
              R(0, 10) +
              "s",
          );
        }
        deco(c);
      }
      if (T === "vh")
        deco([
          "left:-70px;top:70px;width:320px;height:320px;background:rgba(184,216,232,.6)",
          "right:-50px;top:230px;width:250px;height:250px;background:rgba(158,59,44,.12);animation-delay:-4s,-3s",
        ]);
      /* signal: running ticker */
      if (T === "vg") {
        var tk = document.querySelector(".g-tick .w");
        if (tk) {
          var one =
            '<span>URGENT ▸ FOOD AND LEARNING FOR CHILDREN IN NEED ▸ 60% FUNDED ▸ <a href="#campaigns">DONATE NOW →</a> ▸ 80G TAX RECEIPT ▸ </span>';
          var s2 = "";
          for (var q = 0; q < 8; q++) s2 += one;
          tk.innerHTML = '<div class="mq"><div class="mqt">' + s2 + "</div></div>";
          tk.style.display = "block";
        }
      }
    }
    /* pointer-driven hover */
    document.addEventListener(
      "pointermove",
      function (e) {
        var tg = e.target;
        if (!tg.closest) return;
        var bt = tg.closest('a[class*="btn"],button[class*="btn"]');
        if (bt) {
          var r = bt.getBoundingClientRect();
          bt.style.setProperty("--bx", ((e.clientX - r.left) / r.width - 0.5) * 10 + "px");
          bt.style.setProperty("--by", ((e.clientY - r.top) / r.height - 0.5) * 8 + "px");
        }
        var el = tg.closest(".an");
        if (!el) return;
        if (el._cd === undefined) {
          var cs = getComputedStyle(el),
            w = el.offsetWidth,
            h = el.offsetHeight;
          el._cd =
            w > 150 &&
            w < 1220 &&
            h > 90 &&
            h < 640 &&
            (!!el.querySelector("img") ||
              cs.backgroundColor !== "rgba(0, 0, 0, 0)" ||
              cs.boxShadow !== "none" ||
              parseFloat(cs.borderTopWidth) > 0 ||
              cs.backgroundImage !== "none");
          if (el._cd) {
            el.classList.add("cd");
            if (cs.position === "static") el.style.position = "relative";
          }
        }
        if (!el._cd) return;
        var r2 = el.getBoundingClientRect(),
          x = (e.clientX - r2.left) / r2.width,
          y = (e.clientY - r2.top) / r2.height;
        el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        el.style.setProperty("--ry", ((x - 0.5) * 11).toFixed(2) + "deg");
        el.style.setProperty("--rx", ((0.5 - y) * 9).toFixed(2) + "deg");
      },
      { passive: true },
    );
    document.addEventListener("pointerout", function (e) {
      var el = e.target.closest && e.target.closest(".an.cd");
      if (el && !el.contains(e.relatedTarget)) {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      }
    });
    function sweep() {
      document.querySelectorAll(".an:not(.in),.hs:not(.in)").forEach(function (e) {
        if (e.offsetParent !== null) {
          var r = e.getBoundingClientRect();
          if (r.top < innerHeight * 0.97 && r.bottom > 0) {
            e.classList.add("in");
            if (e.classList.contains("an"))
              setTimeout(function () {
                e.classList.add("ok");
              }, 1400);
          }
        }
      });
    }
    var st;
    addEventListener(
      "scroll",
      function () {
        clearTimeout(st);
        st = setTimeout(sweep, 700);
      },
      { passive: true },
    );
    root.classList.add("anim-on");
    window.__fxScan = function () {
      scan();
      els.forEach(function (e) {
        io.observe(e);
      });
      setTimeout(function () {
        document.querySelectorAll(".an,.hs").forEach(function (e) {
          if (e.offsetParent !== null) {
            var r = e.getBoundingClientRect();
            if (r.top < innerHeight && r.bottom > 0 && !e.classList.contains("in")) {
              e.classList.add("in");
            }
          }
        });
      }, 1500);
      setTimeout(sweep, 450);
      setTimeout(sweep, 1100);
    };
  } catch (err) {
    document.documentElement.classList.remove("anim-on");
    if (window.console) console.error(err);
  }
}
