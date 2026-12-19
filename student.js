/* Mohsin Educator - Demo Result System (student project)
   Sab data FARZI hai. Asli students ka data yahan na daalein. */

const SESSION_NAME = "Mock Result 2025";
const SESSION_DATE = "15 Oct 2025";

// Har student: roll, reg, name, father, institution, group
// Photo:  Images/<roll>.jpg    QR: qr<roll>.png  (root folder mein)
const STUDENTS = [
  {
    roll: "100001",
    reg: "DEMO-0001-2024",
    name: "AYESHA DEMO",
    father: "FATHER DEMO ONE",
    institution: "MOHSIN EDUCATOR DEMO COLLEGE, LAHORE",
    group: "HUMANITIES",
    subjects: [
      { name: "TRANSLATION OF THE HOLY QURAN", max: 50,  got: 41 },
      { name: "URDU",                          max: 100, got: 62 },
      { name: "ENGLISH",                       max: 100, got: 58 },
      { name: "ISLAMIC EDUCATION",             max: 50,  got: 33 },
      { name: "ISLAMIC STUDIES",               max: 100, got: 83 },
      { name: "CIVICS",                        max: 100, got: 63 }
    ]
  },
  {
    roll: "100002",
    reg: "DEMO-0002-2024",
    name: "BILAL DEMO",
    father: "FATHER DEMO TWO",
    institution: "MOHSIN EDUCATOR DEMO COLLEGE, LAHORE",
    group: "SCIENCE",
    subjects: [
      { name: "TRANSLATION OF THE HOLY QURAN", max: 50,  got: 36 },
      { name: "URDU",                          max: 100, got: 71 },
      { name: "ENGLISH",                       max: 100, got: 27 },
      { name: "PHYSICS",                       max: 100, got: 66 },
      { name: "CHEMISTRY",                     max: 100, got: 59 },
      { name: "MATHEMATICS",                   max: 100, got: 74 }
    ]
  }
];

/* ---------- helpers ---------- */
function gradeOf(pct) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  if (pct >= 40) return "D";
  if (pct >= 33) return "E";
  return "-";
}
function findStudent(roll) {
  return STUDENTS.find(s => s.roll === String(roll).trim());
}
function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

/* ---------- captcha (search page) ---------- */
let currentCaptcha = "";
function makeCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  currentCaptcha = "";
  for (let i = 0; i < 6; i++) currentCaptcha += chars[Math.floor(Math.random() * chars.length)];
  const box = document.getElementById("captchaText");
  if (box) {
    box.textContent = currentCaptcha;
    box.style.letterSpacing = (4 + Math.random() * 4).toFixed(1) + "px";
    box.style.transform = "skew(" + (Math.random() * 10 - 5).toFixed(1) + "deg)";
  }
}

function initSearchPage() {
  makeCaptcha();
  document.getElementById("refreshCaptcha").addEventListener("click", makeCaptcha);
  document.getElementById("searchForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const roll = document.getElementById("rollNo").value.trim();
    const cap  = document.getElementById("captchaInput").value.trim().toUpperCase();
    const err  = document.getElementById("errorMsg");
    err.textContent = "";

    if (!roll) { err.textContent = "Roll number likhein."; return; }
    if (cap !== currentCaptcha) {
      err.textContent = "Captcha match nahi hua. Dobara koshish karein.";
      makeCaptcha(); document.getElementById("captchaInput").value = ""; return;
    }
    const s = findStudent(roll);
    if (!s) {
      err.textContent = "Is roll number ka koi record nahi mila.";
      makeCaptcha(); document.getElementById("captchaInput").value = ""; return;
    }
    sessionStorage.setItem("me_roll", s.roll);
    window.location.href = "result.html";
  });
}

/* ---------- result page ---------- */
function initResultPage() {
  const roll = sessionStorage.getItem("me_roll");
  const s = roll && findStudent(roll);
  if (!s) { window.location.replace("index.html"); return; }

  let total = 0, maxTotal = 0, failed = false;
  const rows = s.subjects.map(sub => {
    const pct = sub.got / sub.max * 100;
    const pass = pct >= 33;
    total += sub.got; maxTotal += sub.max;
    if (!pass) failed = true;
    return `<tr class="${pass ? "" : "fail"}">
      <td class="sub">${esc(sub.name)}</td>
      <td>${sub.max}</td><td>${sub.got}</td>
      <td>${pass ? gradeOf(pct) : "-"}</td>
      <td>${pass ? "PASS" : "LESS THAN 33%"}</td></tr>`;
  }).join("");

  document.getElementById("rollView").textContent = s.roll;
  document.getElementById("regView").textContent = s.reg;
  document.getElementById("nameView").textContent = s.name;
  document.getElementById("fatherView").textContent = s.father;
  document.getElementById("instView").textContent = s.institution;
  document.getElementById("groupView").textContent = s.group;
  document.getElementById("sessionView").textContent = SESSION_NAME;
  document.getElementById("dateView").textContent = SESSION_DATE;
  document.getElementById("rows").innerHTML = rows;
  document.getElementById("totalView").textContent = total + " / " + maxTotal;
  const st = document.getElementById("statusView");
  st.textContent = failed ? "E.I (Examination Incomplete)" : "PASS";
  st.className = failed ? "bad" : "good";

  const photo = document.getElementById("photo");
  photo.src = "Images/" + s.roll + ".jpg";
  photo.onerror = function () { this.style.visibility = "hidden"; };
  const qr = document.getElementById("qr");
  qr.src = "qr" + s.roll + ".png";
  qr.onerror = function () { this.style.visibility = "hidden"; };
}

document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("searchForm")) initSearchPage();
  if (document.getElementById("rows")) initResultPage();
});
