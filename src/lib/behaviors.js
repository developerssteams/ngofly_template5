// Page behaviours (login OTP steps, tabs, filters, membership form, lightbox...).
// Each init function works only inside the page element it is given.
import { getDonor, setDonor, clearDonor } from "./auth";

const $ = (root, sel) => root.querySelector(sel);
const $$ = (root, sel) => [].slice.call(root.querySelectorAll(sel));
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MOBILE = /^[6-9][0-9]{9}$/;

function paintDonor(root) {
  const donor = getDonor();
  $$(root, "[data-donor-name]").forEach((x) => {
    x.textContent = donor ? donor.name : "Donor";
  });
  const n = $(root, "[data-profile-name]");
  if (n && donor) {
    n.value = donor.name;
    const em = donor.contact.indexOf("@") > -1;
    $(root, "[data-profile-email]").value = em ? donor.contact : "";
    $(root, "[data-profile-phone]").value = em ? "" : donor.contact;
  }
}

function initLogin(root, ctx) {
  const L = $(root, "[data-login]");
  if (!L) return;
  const s1 = $(L, '[data-step="1"]');
  const s2 = $(L, '[data-step="2"]');
  const err = $(L, "[data-login-error]");
  const inp = $(L, "[data-contact-input]");
  const boxes = $$(L, ".ip-otp input");
  let contact = "";

  const step = (n) => {
    s1.hidden = n !== 1;
    s2.hidden = n !== 2;
    err.hidden = true;
    $$(L, "[data-step-tab]").forEach((t) => {
      t.classList.toggle("on", t.getAttribute("data-step-tab") == n);
    });
  };
  const fail = (m) => {
    err.textContent = m;
    err.hidden = false;
  };

  s1.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = inp.value.trim();
    if (!EMAIL.test(v) && !MOBILE.test(v)) {
      fail("Enter a valid email address or 10-digit mobile number.");
      return;
    }
    contact = v;
    $(L, "[data-sent-to]").textContent = v;
    boxes.forEach((b) => (b.value = ""));
    step(2);
    boxes[0].focus();
  });

  boxes.forEach((b, i) => {
    b.addEventListener("input", () => {
      b.value = b.value.replace(/\D/g, "").slice(0, 1);
      if (b.value && boxes[i + 1]) boxes[i + 1].focus();
    });
    b.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !b.value && boxes[i - 1]) boxes[i - 1].focus();
    });
    b.addEventListener("paste", (e) => {
      const d = ((e.clipboardData && e.clipboardData.getData("text")) || "").replace(/\D/g, "").slice(0, 6);
      if (!d) return;
      e.preventDefault();
      boxes.forEach((x, n) => (x.value = d[n] || ""));
    });
  });

  s2.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = boxes.map((b) => b.value).join("");
    if (!/^[0-9]{6}$/.test(code)) {
      fail("Enter the 6-digit code.");
      return;
    }
    let nm =
      contact.indexOf("@") > -1
        ? contact
            .split("@")[0]
            .replace(/[._0-9-]+/g, " ")
            .trim()
        : "";
    nm = nm
      ? nm
          .split(" ")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ")
      : "Donor";
    setDonor({ name: nm, contact });
    ctx.navigate("/dashboard");
  });

  $(L, "[data-change]").addEventListener("click", () => {
    step(1);
    inp.focus();
  });
}

function initDashboard(root, ctx) {
  paintDonor(root);
  $$(root, "[data-logout]").forEach((b) => {
    b.addEventListener("click", () => {
      ctx.navigate("/");
      clearDonor();
    });
  });
  $$(root, "[data-tabs]").forEach((sc) => {
    const tb = $$(sc, "[data-tab]");
    tb.forEach((b) => {
      b.addEventListener("click", () => {
        tb.forEach((x) => x.classList.toggle("on", x === b));
        $$(sc, "[data-panel]").forEach((p) => {
          p.hidden = p.getAttribute("data-panel") !== b.getAttribute("data-tab");
        });
      });
    });
  });
  const pf = $(root, "[data-profile]");
  if (pf) {
    pf.addEventListener("submit", (e) => {
      e.preventDefault();
      $(pf, "[data-profile-note]").hidden = false;
    });
  }
}

function initMembership(root) {
  const MF = $(root, "[data-member]");
  if (!MF) return;
  const sel = MF.plan;
  const merr = $(MF, "[data-member-error]");
  const picks = $$(root, "[data-plan-pick]");
  const done = $(root, "[data-member-done]");
  const plans = $(root, ".mb-plans");

  const syncPlan = () => {
    const o = sel.options[sel.selectedIndex];
    MF.amount.value = o && o.value ? "₹" + o.getAttribute("data-amt") : "";
    MF.validity.value = o && o.value ? o.getAttribute("data-val") : "";
    picks.forEach((p) => p.classList.toggle("on", p.getAttribute("data-plan-pick") === sel.value));
  };
  sel.addEventListener("change", syncPlan);
  picks.forEach((p) => {
    p.addEventListener("click", () => {
      sel.value = p.getAttribute("data-plan-pick");
      syncPlan();
      MF.scrollIntoView({ block: "nearest" });
    });
  });

  MF.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = MF;
    let m = "";
    const ph = f.photo.files[0];
    if (!f.name.value.trim()) m = "Enter your full name.";
    else if (!MOBILE.test(f.phone.value.trim())) m = "Enter a valid 10-digit mobile number.";
    else if (!EMAIL.test(f.email.value.trim())) m = "Enter a valid email address.";
    else if (!f.gender.value) m = "Select your gender.";
    else if (!f.address.value.trim()) m = "Enter your full address.";
    else if (ph && (ph.size > 2097152 || !/^image\/(jpeg|png)$/.test(ph.type)))
      m = "Photo must be a JPG or PNG up to 2 MB.";
    else if (!sel.value) m = "Select a plan.";
    if (m) {
      merr.textContent = m;
      merr.hidden = false;
      return;
    }
    merr.hidden = true;

    const o = sel.options[sel.selectedIndex];
    const yrs = +o.getAttribute("data-years");
    const d = new Date();
    let valid = "Lifetime";
    if (yrs) {
      d.setFullYear(d.getFullYear() + yrs);
      valid = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    }
    const nm = f.name.value.trim();
    $(done, "[data-m-name]").textContent = nm;
    $(done, "[data-m-name2]").textContent = nm;
    $(done, "[data-m-id]").textContent =
      "Member ID: UCF-" + new Date().getFullYear() + "-" + String(Date.now()).slice(-4);
    $(done, "[data-m-plan]").textContent = sel.value + " · " + MF.amount.value;
    $(done, "[data-m-valid]").textContent = "Valid till: " + valid;
    $(done, "[data-m-addr]").textContent = f.address.value.trim();
    const im = $(done, "[data-m-photo]");
    const ini = $(done, "[data-m-initial]");
    if (ph) {
      im.src = URL.createObjectURL(ph);
      im.hidden = false;
      ini.hidden = true;
    } else {
      im.hidden = true;
      ini.hidden = false;
      ini.textContent = nm.charAt(0).toUpperCase();
    }
    MF.hidden = true;
    if (plans) plans.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ block: "start" });
  });
}

function initFilter(root, btnAttr, itemAttr) {
  const btns = $$(root, "[" + btnAttr + "]");
  const items = $$(root, "[" + itemAttr + "]");
  btns.forEach((b) => {
    b.addEventListener("click", () => {
      const c = b.getAttribute(btnAttr);
      btns.forEach((x) => x.classList.toggle("on", x === b));
      items.forEach((i) => {
        i.hidden = !(c === "all" || i.getAttribute(itemAttr) === c);
      });
    });
  });
}

function initLightbox(root) {
  const box = $(root, ".ip-light");
  if (!box) return () => {};
  const img = $(box, "img");
  const cap = $(box, "p");
  $$(root, ".ip-photo").forEach((p) => {
    p.addEventListener("click", () => {
      img.src = $(p, "img").src;
      img.alt = p.dataset.title;
      cap.textContent = p.dataset.title;
      box.hidden = false;
    });
  });
  box.addEventListener("click", (e) => {
    if (e.target !== img) box.hidden = true;
  });
  const onKey = (e) => {
    if (e.key === "Escape") box.hidden = true;
  };
  document.addEventListener("keydown", onKey);
  return () => document.removeEventListener("keydown", onKey);
}

function initContact(root) {
  const f = $(root, "[data-contact]");
  if (f) {
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      $(f, "[data-contact-note]").hidden = false;
    });
  }
}

function initPlainForms(root) {
  $$(root, "form:not([data-contact]):not([data-step]):not([data-profile]):not([data-member])").forEach((x) => {
    x.addEventListener("submit", (e) => e.preventDefault());
  });
}

// returns an optional cleanup function
export function initPage(name, root, ctx) {
  const offs = [];
  initPlainForms(root);
  if (name === "login") initLogin(root, ctx);
  if (name === "dashboard") initDashboard(root, ctx);
  if (name === "membership") initMembership(root);
  if (name === "campaigns") initFilter(root, "data-cause", "data-cause-item");
  if (name === "gallery") {
    initFilter(root, "data-gal", "data-gal-item");
    offs.push(initLightbox(root));
  }
  if (name === "contact") initContact(root);
  return () => offs.forEach((f) => f && f());
}
