/* Mohsin Educator - Demo Result Project (education purpose only)
   Sab data FARZI hai. Asli students ka data yahan kabhi na daalein.
   Photo: Images/<roll>.jpg | QR: qr<roll>.png | Logo: mono.jpg | Watermark: watermark.jpg (root) */

const BOARD_NAME = "MOHSIN EDUCATOR DEMO BOARD";
const DECLARED_ON = "15 Oct 2025";

const STUDENTS = [
  {
    roll: "100001", reg: "DEMO-1001-2024",
    level: "Intermediate", examType: "PART-I (ANNUAL)", year: "2025",
    name: "AYESHA DEMO", father: "FATHER DEMO ONE",
    idNo: "00000-0000001-1", fatherIdNo: "00000-0000002-2",
    institution: "DEMO GOVT. COLLEGE FOR WOMEN, DEMO CITY",
    group: "HUMANITIES",
    subjects: [
      { name: "TRANSLATION OF THE HOLY QURAN", max: 50,  got: 41 },
      { name: "URDU",                          max: 100, got: 49 },
      { name: "ENGLISH",                       max: 100, got: 27 },
      { name: "ISLAMIC EDUCATION",             max: 50,  got: 23 },
      { name: "ISLAMIC STUDIES",               max: 100, got: 83 },
      { name: "CIVICS",                        max: 100, got: 63 }
    ]
  },
  {
    roll: "100002", reg: "DEMO-1002-2024",
    level: "Intermediate", examType: "PART-I (ANNUAL)", year: "2025",
    name: "BILAL DEMO", father: "FATHER DEMO TWO",
    idNo: "00000-0000003-3", fatherIdNo: "00000-0000004-4",
    institution: "DEMO GOVT. COLLEGE FOR BOYS, DEMO CITY",
    group: "SCIENCE",
    subjects: [
      { name: "TRANSLATION OF THE HOLY QURAN", max: 50,  got: 36 },
      { name: "URDU",                          max: 100, got: 71 },
      { name: "ENGLISH",                       max: 100, got: 58 },
      { name: "PHYSICS",                       max: 100, got: 66 },
      { name: "CHEMISTRY",                     max: 100, got: 59 },
      { name: "MATHEMATICS",                   max: 100, got: 74 }
    ]
  }
];

function gradeOf(p){ if(p>=90)return"A+"; if(p>=80)return"A"; if(p>=70)return"B+"; if(p>=60)return"B";
  if(p>=50)return"C+"; if(p>=45)return"C"; if(p>=40)return"D+"; if(p>=33)return"D"; return "-"; }
function findStudent(roll){ return STUDENTS.find(s=>s.roll===String(roll).trim()); }
function esc(t){ return String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

/* ---- red text watermark over the whole page (fixed, screenshot mein hamesha aayega) ---- */
function addTextWatermark(){
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='360' height='220'>"+
    "<text x='180' y='110' text-anchor='middle' transform='rotate(-30 180 110)' "+
    "font-family='Arial' font-weight='bold' font-size='20' fill='red' fill-opacity='0.28'>"+
    "DEMO PROJECT - NOT OFFICIAL</text>"+
    "<text x='180' y='136' text-anchor='middle' transform='rotate(-30 180 136)' "+
    "font-family='Arial' font-size='13' fill='red' fill-opacity='0.28'>Education purpose only | Mohsin Educator</text></svg>";
  const d = document.createElement("div");
  d.id = "textWatermark";
  d.style.cssText = "position:fixed;inset:0;z-index:99999;pointer-events:none;background-image:url(\"data:image/svg+xml;utf8,"+
    encodeURIComponent(svg)+"\");background-repeat:repeat;";
  document.body.appendChild(d);
}

/* ---- search page ---- */
let currentCaptcha = "";
function makeCaptcha(){
  const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; currentCaptcha="";
  for(let i=0;i<6;i++) currentCaptcha+=chars[Math.floor(Math.random()*chars.length)];
  const b=document.getElementById("captchaText"); if(b) b.textContent=currentCaptcha;
}
function initSearchPage(){
  makeCaptcha();
  document.getElementById("refreshCaptcha").addEventListener("click",makeCaptcha);
  document.getElementById("viewBtn").addEventListener("click",function(){
    const level=document.querySelector("input[name=level]:checked").value;
    const roll=document.getElementById("rollNo").value.trim();
    const examType=document.getElementById("examType").value;
    const year=document.getElementById("year").value;
    const cap=document.getElementById("captchaInput").value.trim().toUpperCase();
    const err=document.getElementById("errorMsg"); err.textContent="";
    const fail=m=>{err.textContent=m;makeCaptcha();document.getElementById("captchaInput").value="";};
    if(!roll) return fail("Roll number likhein.");
    if(cap!==currentCaptcha) return fail("Captcha match nahi hua.");
    const s=findStudent(roll);
    if(!s||s.level!==level||s.examType!==examType||s.year!==year) return fail("Record nahi mila. Details check karein.");
    sessionStorage.setItem("me_roll",s.roll);
    window.location.href="result.html";
  });
}

/* ---- result page ---- */
function initResultPage(){
  const roll=sessionStorage.getItem("me_roll"); const s=roll&&findStudent(roll);
  if(!s){ window.location.replace("index.html"); return; }
  let failed=false;
  const rows=s.subjects.map(sub=>{
    const pct=sub.got/sub.max*100, pass=pct>=33; if(!pass) failed=true;
    return "<tr><td class='left'>"+esc(sub.name)+"</td><td>"+sub.max+"</td><td>"+sub.got+"</td><td>"+
      (pass?gradeOf(pct):"-")+"</td><td>"+(pass?pct.toFixed(2):"-")+"</td><td>"+(pass?"PASS":"LESS THAN 33%")+"</td></tr>";
  }).join("");
  const set=(id,v)=>{document.getElementById(id).textContent=v;};
  set("boardName",BOARD_NAME); set("rollView",s.roll); set("regView",s.reg);
  set("examView",s.level.toUpperCase()+" ("+s.examType.split(" ")[0]+") EXAMINATION, "+s.year);
  set("groupView",s.group); set("nameView",s.name); set("idView",s.idNo);
  set("fatherView",s.father); set("fatherIdView",s.fatherIdNo); set("instView",s.institution);
  set("statusView",failed?"E.I":"PASS"); set("dateView",DECLARED_ON);
  document.getElementById("rows").innerHTML=rows;
  const p=document.getElementById("photo"); p.src="Images/"+s.roll+".jpg"; p.onerror=function(){this.style.visibility="hidden";};
  const q=document.getElementById("qr"); q.src="qr"+s.roll+".png"; q.onerror=function(){this.style.visibility="hidden";};
}

document.addEventListener("DOMContentLoaded",function(){
  addTextWatermark();
  if(document.getElementById("viewBtn")) initSearchPage();
  if(document.getElementById("rows")) initResultPage();
});
