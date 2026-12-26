import { useState } from "react";

// كل الفيزات — مرجع مسطح، الوحدات بتتجمع منه تحت
const phases = [
  { id:3, title:"الأساس الرياضي", icon:"∑", color:"#B8860B",
    hours:"~60h", duration:"6-8 أسابيع",
    url:"https://www.coursera.org/specializations/mathematics-for-machine-learning-and-data-science",
    note:"إجباري قبل الاتنين — AI وQuantum محتاجينه مع بعض", badge:"🔄 جاري",
    courses:["Linear Algebra for ML ✓","Calculus for ML ✓","Probability & Statistics for ML"] },

  { id:8, title:"Machine Learning Fundamentals", icon:"🤖", color:"#0F5132",
    hours:"~94h", duration:"3-4 شهور",
    url:"https://www.coursera.org/specializations/machine-learning-introduction",
    note:"Andrew Ng × Stanford — مفيش بديل",
    courses:["Supervised ML: Regression & Classification","Advanced Learning Algorithms","Unsupervised Learning, Recommenders, RL"] },
  { id:22, title:"IBM Quantum — الأساس الإجباري", icon:"⚛️", color:"#1E3A8A",
    hours:"~43h", duration:"شهر ونص", free:true,
    note:"يبدأ بالتوازي مع ML", badge:"🏅 Foundational اتاخدت",
    sourceCerts:[
      {name:"Use a Quantum Computer Today (5h) ✓", url:"https://learning.quantum.ibm.com/catalog/courses"},
      {name:"Quantum Computing in Practice (8h)", url:"https://learning.quantum.ibm.com/course/quantum-computing-in-practice"},
      {name:"Course 1: Basics of Quantum Information (15h)", url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information"},
      {name:"Course 2: Fundamentals of Quantum Algorithms (15h)", url:"https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms"},
    ],
    courses:["Use a Quantum Computer Today (5h) ✓","Quantum Computing in Practice (8h)","Course 1 — Basics of Quantum Information (15h)","Course 2 — Fundamentals of Quantum Algorithms (15h)"] },

  { id:9, title:"Deep Learning", icon:"🧠", color:"#0F5132",
    hours:"~85h", duration:"شهرين ونص",
    note:"Andrew Ng × DeepLearning.AI",
    sourceCerts:[
      {name:"Deep Learning Specialization (Andrew Ng)", url:"https://www.coursera.org/specializations/deep-learning"},
      {name:"Andrej Karpathy: Neural Networks Zero to Hero (مجاني)", url:"https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"},
    ],
    courses:["Neural Networks & Deep Learning","Improving DNNs: Hyperparameter Tuning","Structuring ML Projects","Sequence Models: Attention & Transformers فقط","Karpathy: Neural Networks Zero to Hero (بناء GPT بـ PyTorch) ⭐",
      "── 🏁 تخطي الكورس الرابع (CNNs) وواجبات الـ RNN القديمة ──"] },
  { id:33, title:"IBM Quantum — تخصص QML", icon:"🔮", color:"#1E3A8A",
    hours:"~28h + PennyLane", duration:"شهر", free:true, badge:"⭐ الهدف الأساسي",
    note:"دول بالظبط كورسات هدف Quantum ML",
    sourceCerts:[
      {name:"Quantum Machine Learning (10h) ⭐", url:"https://learning.quantum.ibm.com/course/quantum-machine-learning"},
      {name:"Variational Algorithm Design (8h)", url:"https://learning.quantum.ibm.com/course/variational-algorithm-design"},
      {name:"Quantum Diagonalization Algorithms (10h)", url:"https://learning.quantum.ibm.com/course/quantum-diagonalization-algorithms"},
      {name:"PennyLane QML Demos & Codebook (Xanadu، مجاني)", url:"https://pennylane.ai/qml/"},
    ],
    courses:["Quantum Machine Learning (10h) ⭐","Variational Algorithm Design (8h)","Quantum Diagonalization Algorithms (10h)","PennyLane QML — تطبيق عملي ⭐"] },

  { id:10, title:"PyTorch & Hugging Face Ecosystem", icon:"🔥", color:"#0F5132",
    hours:"~45h", duration:"5-6 أسابيع", free:true,
    note:"أساس PyTorch + بيئة Hugging Face القياسية للنصوص العربية",
    sourceCerts:[
      {name:"Hugging Face LLM & NLP Course (مجاني)", url:"https://huggingface.co/learn/llm-course"},
      {name:"Deep Neural Networks with PyTorch (IBM/Coursera)", url:"https://www.coursera.org/learn/deep-neural-networks-with-pytorch"},
    ],
    courses:["PyTorch Tensors, Autograd & Custom Training Loops","Transformers & Tokenizers للنصوص العربية","Fine-tuning Models بـ Hugging Face Trainer API","Datasets, Evaluate & Accelerate Libraries ⭐"] },
  { id:13, title:"Generative AI with LLMs", icon:"⚡", color:"#0F5132",
    hours:"~16h", duration:"6 أسابيع",
    url:"https://www.coursera.org/learn/generative-ai-with-llms",
    note:"DeepLearning.AI × AWS",
    courses:["Transformer Architecture & Scaling Laws","Fine-tuning & PEFT","RLHF & LLM-Powered Apps"] },

  { id:17, title:"MLOps & Deployment", icon:"🚀", color:"#0F5132",
    hours:"~50h", duration:"4-5 أسابيع",
    note:"العقلية الهندسية (Andrew Ng) + التطبيق الفعلي بـ FastAPI و Docker و Cloud",
    sourceCerts:[
      {name:"Intro to ML in Production (Andrew Ng)", url:"https://www.coursera.org/learn/introduction-to-machine-learning-in-production"},
      {name:"MLOps Tools: MLflow & Hugging Face (Duke)", url:"https://www.coursera.org/learn/mlops-tools-mlflow-huggingface"},
      {name:"Azure MLOps Deployment (Microsoft)", url:"https://www.coursera.org/professional-certificates/microsoft-ai-and-ml-engineering"},
    ],
    courses:["Intro to ML in Production (Data-Centric AI & Drift)","بناء AI APIs عالية الأداء بـ FastAPI & Async Python ⭐","تغليف نماذج Hugging Face بـ Docker","MLflow, CI/CD & Cloud Deployment (Azure MLOps) ⭐"] },

  { id:50, title:"دبلوم علوم البيانات — FGSSR (جامعة القاهرة)", icon:"📊", color:"#9A6B16",
    hours:"60 ساعة معتمدة", duration:"4 فصول (~سنتين)",
    note:"الخطوة الأولى مباشرة بعد التخرج",
    sourceCerts:[{name:"الخطة الدراسية الكاملة", url:"https://fgssr.cu.edu.eg/programs/22"}],
    courses:["DS500 — Mathematical Foundations","DS501 — Statistical Methods","DS502 — Programming Foundations","DS503 — Intro to Biostatistics & Demography","DS504 — Intro to Operations Research",
      "── 🏁 15 ساعة متطلبات عامة خلصت ──",
      "DS505, DS510, DS515, DS520, DS530, DS535, DS540, DS545, DS550 — مقررات التخصص","DS598 — Project Preparation Skills","DS599 — Capstone Project ⭐",
      "+ 4 مقررات اختيارية (12 ساعة)"] },
  { id:51, title:"ماجستير علوم البيانات — FGSSR (جامعة القاهرة)", icon:"🎓", color:"#9A6B16",
    hours:"30 ساعة تمهيدي + رسالة 18 ساعة", duration:"سنة تمهيدي + رسالة",
    note:"يتطلب الدبلوم أو مؤهل قريب",
    sourceCerts:[{name:"الخطة الدراسية الكاملة", url:"https://fgssr.cu.edu.eg/programs/23"}],
    courses:["DS605 — Advanced Topics in Statistics","DS610 — Advanced Machine Learning","DS615 — Data Science & Decision Support Systems","DS620 — Intro to Deep Neural Nets","DS625 — R Programming for Data Scientist","DS630 — Advanced Bayesian Inference","DS698 — Ethics & Research Preparation","DS699 — Project",
      "── 🏁 رسالة علمية في علوم البيانات (18 ساعة) ⭐ ──"] },

  { id:23, title:"ماجستير الحوسبة الكمية — كورسات أساسية", icon:"⚛️", color:"#1E3A8A",
    hours:"~300h", duration:"سنة على الأقل",
    note:"جامعة الإسكندرية، أو بديل في الخارج — القرار لسه مفتوح", badge:"🧭 المكان مفتوح",
    courses:["QCIC 761 — Basics of Computer Programming","QCIC 762 — Probability and Statistics","QCIC 763 — Algorithms and Models of Computations","QCIC 764 — Introduction to Quantum Mechanics","QCIC 765 — Introduction to Quantum Computing","QCIC 766 — Project ⭐"] },
  { id:24, title:"ماجستير الحوسبة الكمية — تخصص Quantum ML", icon:"🔮", color:"#1E3A8A",
    hours:"~300h", duration:"سنة تانية", badge:"⭐ الهدف النهائي",
    courses:["QCIC 770 — Quantum Machine Learning ⭐","QCIC 769 — Quantum Algorithms","QCIC 767 — Quantum Circuits","QCIC 772 — Quantum Information Theory","QCIC 773 — Quantum Error-Correction",
      "── 🏁 مناقشة المشروع + درجة الماجستير ──"] },

  { id:39, title:"الفيزياء الكلاسيكية التأسيسية", icon:"🪐", color:"#7F1D1D",
    hours:"~150h", duration:"3-4 شهور (قبل الجسر الرياضي)",
    note:"إضافة لازمة قبل أي حاجة نظرية في الكم", badge:"🧭 بعد الماجستير",
    sourceCerts:[
      {name:"8.01 — Classical Mechanics (MIT OCW)", url:"https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/"},
      {name:"8.223/8.09 — Classical Mechanics II/III (MIT OCW)", url:"https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/"},
      {name:"8.02 — Electricity and Magnetism (MIT OCW)", url:"https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/"},
    ],
    courses:["8.01 — Classical Mechanics","8.223/8.09 — Lagrangian & Hamiltonian Formulation ⭐ (الجسر المباشر للكم)","8.02 — Electricity and Magnetism"] },
  { id:40, title:"الجسر الرياضي للفيزياء", icon:"📐", color:"#7F1D1D",
    hours:"~140h", duration:"3 شهور",
    note:"إجباري قبل ميكانيكا الكم النظرية",
    sourceCerts:[
      {name:"18.06 — Linear Algebra (Strang - MIT OCW)", url:"https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"},
      {name:"18.03 — Differential Equations (MIT OCW)", url:"https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/"},
      {name:"18.04 — Complex Variables with Applications (MIT OCW)", url:"https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/"},
      {name:"18.100A — Real Analysis (MIT OCW)", url:"https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/"},
    ],
    courses:["Linear Algebra (Eigenvalues, Spectral Theorem)","ODEs & PDEs","Complex Analysis","Real Analysis — للصرامة الرياضية","مقدمة Group Theory"] },
  { id:41, title:"ميكانيكا الكم النظرية — MIT", icon:"🌀", color:"#7F1D1D",
    hours:"~300h", duration:"7-8 شهور (8.04←8.05←8.06)", free:true, badge:"⭐ العمود الفقري",
    note:"Griffiths أساسي، Shankar مساند — الـ problem sets هي التعلم الحقيقي",
    sourceCerts:[
      {name:"8.04 — Quantum Physics I (MIT OCW)", url:"https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"},
      {name:"8.05 — Quantum Physics II (MIT OCW)", url:"https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/"},
      {name:"8.06 — Quantum Physics III (MIT OCW)", url:"https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/"},
    ],
    courses:["8.04 — Quantum Physics I","8.05 — Quantum Physics II","8.06 — Quantum Physics III + Term Paper ⭐"] },
  { id:42, title:"الميكانيكا الإحصائية", icon:"🌡️", color:"#7F1D1D",
    hours:"~110h", duration:"شهرين ونص",
    note:"الجسر لـ QIT عن طريق الإنتروبيا الكمية والديناميكا الحرارية",
    sourceCerts:[
      {name:"8.044 — Statistical Physics I (MIT OCW)", url:"https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/"},
      {name:"8.333 — Statistical Mechanics I (MIT OCW، تعمّق)", url:"https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/"},
    ],
    courses:["Classical Statistical Mechanics Foundations","الإنتروبيا والديناميكا الحرارية الكمية"] },
  { id:43, title:"نظرية المعلومات الكمية (QIT)", icon:"🔐", color:"#7F1D1D",
    hours:"~150h", duration:"3-4 شهور", badge:"⭐ القمة",
    note:"Nielsen & Chuang + محاضرات Preskill",
    sourceCerts:[
      {name:"Preskill — PH219 Quantum Computation Notes (Caltech)", url:"https://theory.caltech.edu/~preskill/ph219/"},
      {name:"Nielsen & Chuang — Quantum Computation & Quantum Information", url:""},
    ],
    courses:["Data Compression (Quantum Shannon Theory)","Noisy-Channel Transmission","Holevo Bound","Quantum Shannon Theory",
      "── 🏁 قرار مفتوح: دكتوراه فيزياء رسمية، أو بحث مستقل يفتح تعاون بحثي ──"] },

  { id:4, title:"Data Structures & Algorithms", icon:"🧩", color:"#6B6B6B",
    hours:"~130h", duration:"3-4 شهور",
    note:"UC San Diego + Princeton (Sedgewick) — للمقابلات التقنية",
    sourceCerts:[
      {name:"Data Structures & Algorithms (UC San Diego)", url:"https://www.coursera.org/specializations/data-structures-algorithms"},
      {name:"Algorithms Part I (Princeton)", url:"https://www.coursera.org/learn/algorithms-part1"},
      {name:"Algorithms Part II (Princeton)", url:"https://www.coursera.org/learn/algorithms-part2"},
    ],
    courses:["Algorithmic Toolbox + Data Structures (UCSD)","Algorithms on Graphs & Strings (UCSD)","Union-Find, Red-Black BSTs, MST (Princeton I)","Max Flow, Tries, NP-Complete (Princeton II)"] },
];

const byId = (n) => phases.find(p => p.id === n);

const units = [
  { n:"٠", key:"u0", title:"الأساس الرياضي", subtitle:"آخر حاجة قبل المسارين", type:"shared",
    color:"#B8860B", items:[byId(3)] },
  { n:"١", key:"u1", title:"قاعدة الذكاء + قاعدة الكم", subtitle:"أول وحدة مزدوجة", type:"dual",
    ai:[byId(8)], quantum:[byId(22)] },
  { n:"٢", key:"u2", title:"التعلم العميق + QML", subtitle:"تاني وحدة مزدوجة", type:"dual",
    ai:[byId(9)], quantum:[byId(33)] },
  { n:"٣", key:"u3", title:"تخصص الذكاء الاصطناعي", subtitle:"مسار الكم خلص، AI مستمر لوحده", type:"single",
    ai:[byId(10), byId(13)] },
  { n:"٤", key:"u4", title:"الإنتاج والنشر", subtitle:"آخر وحدة قبل التخرج", type:"single",
    ai:[byId(17)] },
  { n:"٥", key:"u5", title:"علوم البيانات — FGSSR", subtitle:"الخطوة الأولى بعد التخرج مباشرة", type:"graduate",
    items:[byId(50), byId(51)] },
  { n:"٦", key:"u6", title:"ماجستير الحوسبة الكمية", subtitle:"الإسكندرية أو الخارج — المكان لسه مفتوح", type:"graduate",
    items:[byId(23), byId(24)] },
  { n:"٧", key:"u7", title:"المسار الفيزيائي العميق", subtitle:"تأسيس كامل نحو QIT — قرار القبول الرسمي لسه مفتوح", type:"graduate",
    items:[byId(39), byId(40), byId(41), byId(42), byId(43)] },
];

const deferredItems = [byId(4)];

const checkpointsByUnit = {
  u0:{color:"#B8860B", items:["Linear Algebra + Calculus + Probability خلصوا","ابدأ وحدة ١ من هنا"]},
  u1:{color:"#0F5132", items:["نموذج ML بسيط بـ Scikit-learn","Circuit كمي بسيط شغال على IBM Quantum"]},
  u2:{color:"#0F5132", items:["Mini-GPT بـ PyTorch + Fine-tuning لـ AraBERT","أول QML Model — Variational Classifier"]},
  u3:{color:"#0F5132", items:["نموذج كشف أخطاء التجويد — POC ⭐","أول بحث على ResearchGate"]},
  u4:{color:"#0F5132", items:["منتج Deployed — FastAPI + Docker + CI/CD ⭐","جاهز للتخرج"]},
  u5:{color:"#9A6B16", items:["الدبلوم اتجاز","رسالة ماجستير علوم البيانات اتجازت"]},
  u6:{color:"#1E3A8A", items:["مشروع بحثي (QCIC 766) اتجاز ⭐","درجة الماجستير 🎓","Research Paper منشور"]},
  u7:{color:"#7F1D1D", items:["الفيزياء الكلاسيكية + الجسر الرياضي خلصوا","8.04→8.05→8.06 اتجازوا بالترتيب + Term Paper","الإحصائية مبنية كركيزة لـ QIT","Nielsen & Chuang + Preskill اتغطوا","قرار مفتوح: دكتوراه فيزياء رسمية، أو بحث مستقل"]},
};

export default function Roadmap() {
  const allNodes = [...units.map(u => ({...u, kind:"unit"})), {key:"ملحق", kind:"appendix", n:"✦", title:"الملحق المؤجل", subtitle:"Software Engineering"}];
  const [activeKey, setActiveKey] = useState(units[0].key);
  const [openPhase, setOpenPhase] = useState(null);
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem("youssef_roadmap_v4")) || {}; }
    catch { return {}; }
  });

  const toggle = (k) => setChecked(p => {
    const next = { ...p, [k]: !p[k] };
    try { localStorage.setItem("youssef_roadmap_v4", JSON.stringify(next)); } catch {}
    return next;
  });

  const allCourses = phases.flatMap((p) =>
    p.courses.filter(c => !c.startsWith("──")).map((_, ci) => `${p.id}-${ci}`)
  );
  const doneCount = allCourses.filter(k => checked[k]).length;
  const pct = Math.round(doneCount / allCourses.length * 100);

  const activeUnit = units.find(u => u.key === activeKey);
  const isAppendix = activeKey === "ملحق";
  const activeIndex = units.findIndex(u => u.key === activeKey);

  const phasesOfUnit = (u) => {
    if (!u) return [];
    if (u.type === "dual") return [...u.ai, ...u.quantum];
    if (u.type === "single") return u.ai;
    return u.items;
  };

  const roman = ["ⅰ","ⅱ","ⅲ","ⅳ","ⅴ","ⅵ","ⅶ","ⅷ","ⅸ","ⅹ","ⅺ","ⅻ"];

  const Entry = ({phase, idx}) => {
    const isOpen = openPhase === phase.id;
    const phaseCourses = phase.courses.filter(c => !c.startsWith("──"));
    const pDone = phaseCourses.filter((_, ci) => checked[`${phase.id}-${ci}`]).length;
    return (
      <div style={{position:"relative", paddingRight:34, marginBottom:4}}>
        <div style={{position:"absolute", right:0, top:3, width:22, height:22, borderRadius:"50%",
          border:`1.5px solid ${phase.color}`, display:"flex", alignItems:"center", justifyContent:"center",
          fontFamily:"'Amiri',serif", fontSize:12, color:phase.color, background:"#FDFBF4"}}>{roman[idx] || idx+1}</div>
        {idx < 50 && <div style={{position:"absolute", right:11, top:28, bottom:-4, width:1, background:"#E3D9BC"}}/>}
        <div onClick={() => setOpenPhase(isOpen ? null : phase.id)} style={{cursor:"pointer", padding:"6px 2px"}}>
          <div style={{display:"flex", alignItems:"baseline", gap:9, flexWrap:"wrap"}}>
            <span style={{fontFamily:"'Amiri',serif", fontSize:16, fontWeight:700, color:"#241C12"}}>{phase.title}</span>
            {phase.badge && <span style={{fontSize:9.5, color:"#8A5A14", borderBottom:"1px dotted #B8860B"}}>{phase.badge}</span>}
            <span style={{fontSize:10.5, color:phase.color, fontWeight:700, marginRight:"auto"}}>{phase.hours}</span>
          </div>
          <div style={{fontSize:11.5, color:"#7A7262", marginTop:3, fontStyle:"italic"}}>{phase.note} — {phase.duration}</div>
          <div style={{display:"flex", alignItems:"center", gap:6, marginTop:6}}>
            <div style={{flex:1, maxWidth:160, height:2, background:"#EBE3CC"}}>
              <div style={{height:"100%", width:`${pDone/phaseCourses.length*100}%`, background:phase.color}}/>
            </div>
            <span style={{fontSize:9.5, color:"#9A9280"}}>{pDone}/{phaseCourses.length}</span>
            <span style={{fontSize:10, color:"#B8A878"}}>{isOpen ? "طي ▲" : "تفاصيل ▼"}</span>
          </div>
        </div>

        {isOpen && (
          <div style={{marginTop:8, marginBottom:16, paddingRight:4, borderRight:`2px solid ${phase.color}30`, paddingTop:2}}>
            {(phase.sourceCerts || (phase.url ? [{name:phase.title, url:phase.url}] : [])).map((sc,i) => (
              sc.url ? (
                <a key={i} href={sc.url} target="_blank" rel="noopener noreferrer"
                  style={{display:"block", fontSize:11, color:phase.color, marginBottom:4, textDecoration:"underline"}}>
                  {sc.name} ↗
                </a>
              ) : (
                <div key={i} style={{fontSize:11, color:"#9A9280", marginBottom:4}}>{sc.name} — مرجع كتاب</div>
              )
            ))}
            <div style={{marginTop:8}}>
              {phase.courses.map((c, ci) => {
                if (c.startsWith("──")) {
                  return <div key={ci} style={{fontSize:10.5, color:"#8A5A14", fontWeight:700, margin:"8px 0", borderTop:"1px dashed #B8860B50", paddingTop:7}}>🏁 {c.replace(/^──\s*/,"").replace(/\s*──$/,"")}</div>;
                }
                const key = `${phase.id}-${ci}`;
                const isDone = checked[key];
                return (
                  <div key={ci} onClick={e => { e.stopPropagation(); toggle(key); }}
                    style={{display:"flex", alignItems:"center", gap:8, padding:"4px 0", cursor:"pointer"}}>
                    <div style={{width:13, height:13, minWidth:13, border:`1.3px solid ${isDone ? phase.color : "#D8CCA8"}`,
                      background: isDone ? phase.color : "transparent", display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:8, color:"#FDFBF4"}}>{isDone ? "✓" : ""}</div>
                    <span style={{fontSize:12, color: isDone ? "#B0A890" : "#3A3328", textDecoration: isDone ? "line-through" : "none"}}>{c}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{fontFamily:"'Cairo',sans-serif", background:"#FBF8EF", minHeight:"100vh", color:"#241C12", direction:"rtl", position:"relative"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Amiri:wght@400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{height:4px;width:4px} ::-webkit-scrollbar-thumb{background:#D8CCA8;border-radius:2px}
        .bg-weave{
          position:fixed; inset:0; z-index:0; pointer-events:none; opacity:.5;
          background-image:
            radial-gradient(circle at 1px 1px, #D8CCA8 1px, transparent 1.6px),
            repeating-linear-gradient(45deg, transparent 0 27px, #0F513208 27px 28px),
            repeating-linear-gradient(-45deg, transparent 0 27px, #1E3A8A08 27px 28px);
          background-size: 24px 24px, 56px 56px, 56px 56px;
        }
        .frame-corner{position:absolute; width:26px; height:26px; border:2px solid #B8860B; opacity:.55}
        .fc-tl{top:-1px; right:-1px; border-left:none; border-bottom:none}
        .fc-tr{top:-1px; left:-1px; border-right:none; border-bottom:none}
        .fc-bl{bottom:-1px; right:-1px; border-left:none; border-top:none}
        .fc-br{bottom:-1px; left:-1px; border-right:none; border-top:none}
        .divider-motif{display:flex; align-items:center; gap:10px; margin:18px 0; color:#B8860B}
        .divider-motif .line{flex:1; height:1px; background:linear-gradient(90deg,transparent,#B8860B70,transparent)}
      `}</style>
      <div className="bg-weave"/>

      {/* Slim top progress thread */}
      <div style={{height:4, background:"#EFE7D0", position:"relative", zIndex:2}}>
        <div style={{height:"100%", width:`${pct}%`, background:"linear-gradient(90deg,#B8860B,#0F5132,#1E3A8A)"}}/>
      </div>

      {/* Title band */}
      <div style={{padding:"30px 20px 18px", textAlign:"center", position:"relative", zIndex:2}}>
        <div style={{fontSize:9.5, color:"#9A9280", letterSpacing:4}}>يوسف أسامة</div>
        <h1 style={{fontFamily:"'Amiri',serif", fontSize:"clamp(26px,4.8vw,38px)", fontWeight:700, marginTop:8}}>
          سِفر <span style={{color:"#B8860B"}}>الكوانتم</span>
        </h1>
        <div className="divider-motif" style={{maxWidth:280, margin:"14px auto"}}>
          <span className="line"/><span style={{fontSize:13}}>❖</span><span className="line"/>
        </div>
        <div style={{display:"flex", alignItems:"center", justifyContent:"center", gap:14}}>
          <div style={{
            width:58, height:58, borderRadius:"50%",
            border:"2px solid #B8860B", outline:"1px solid #B8860B50", outlineOffset:4,
            display:"flex", alignItems:"center", justifyContent:"center", background:"#FFFDF5"
          }}>
            <span style={{fontFamily:"'Amiri',serif", fontSize:17, fontWeight:700, color:"#8A5A14"}}>{pct}٪</span>
          </div>
          <div style={{textAlign:"right", fontSize:11.5, color:"#7A7262", lineHeight:1.7}}>
            من المحاسبة إلى الحوسبة الكمية<br/>{doneCount} من {allCourses.length} محطة اكتملت
          </div>
        </div>
      </div>

      {/* Chapter spine — horizontal scroll */}
      <div style={{position:"sticky", top:0, zIndex:5, background:"#FBF8EFEE", backdropFilter:"blur(3px)", borderTop:"1px solid #EBE3CC", borderBottom:"1px solid #EBE3CC", padding:"14px 14px", overflowX:"auto", whiteSpace:"nowrap"}}>
        <div style={{display:"inline-flex", alignItems:"center", gap:0}}>
          {allNodes.map((node, i) => (
            <div key={node.key} style={{display:"inline-flex", alignItems:"center"}}>
              {i>0 && <div style={{width:18, height:1, background:"#D8CCA8"}}/>}
              <div onClick={() => setActiveKey(node.key)} style={{display:"inline-flex", flexDirection:"column", alignItems:"center", cursor:"pointer", padding:"0 6px"}}>
                <div style={{
                  width: node.key===activeKey ? 38 : 30, height: node.key===activeKey ? 38 : 30, borderRadius:"50%",
                  border: node.kind==="appendix" ? "1.5px dashed #9A6B16" : `1.5px solid ${node.key===activeKey ? "#B8860B" : "#D8CCA8"}`,
                  background: node.key===activeKey ? "#B8860B14" : "#FFFFFF",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontFamily:"'Amiri',serif", fontWeight:700, fontSize: node.key===activeKey?16:13,
                  color: node.key===activeKey ? "#8A5A14" : "#B0A890", transition:"all .2s"
                }}>{node.n}</div>
                <div style={{fontSize:9, color: node.key===activeKey ? "#241C12" : "#B0A890", marginTop:4, maxWidth:64, whiteSpace:"normal", textAlign:"center", lineHeight:1.3}}>{node.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Open chapter */}
      <div style={{maxWidth:760, margin:"24px auto 0", padding:"8px 22px 60px", position:"relative", zIndex:2}}>
        <div style={{position:"relative", background:"#FFFEF8", border:"1px solid #EBE3CC", padding:"34px 30px", boxShadow:"0 4px 24px rgba(184,134,11,0.06)"}}>
        <span className="frame-corner fc-tl"/><span className="frame-corner fc-tr"/><span className="frame-corner fc-bl"/><span className="frame-corner fc-br"/>
        {!isAppendix ? (
          <>
            <div style={{display:"flex", alignItems:"center", gap:16, marginBottom:6}}>
              <div style={{fontFamily:"'Amiri',serif", fontSize:56, fontWeight:700, color:"#B8860B", lineHeight:1}}>{activeUnit.n}</div>
              <div>
                <div style={{fontFamily:"'Amiri',serif", fontSize:21, fontWeight:700}}>{activeUnit.title}</div>
                <div style={{fontSize:12, color:"#9A9280", marginTop:2}}>{activeUnit.subtitle}</div>
              </div>
            </div>
            <div className="divider-motif"><span className="line"/><span style={{fontSize:12}}>⚜</span><span className="line"/></div>

            {activeUnit.type === "dual" ? (
              <div style={{display:"flex", gap:28, flexWrap:"wrap"}}>
                <div style={{flex:"1 1 260px"}}>
                  <div style={{fontSize:11.5, fontWeight:800, color:"#0F5132", marginBottom:12}}>🤖 جزء AI</div>
                  {activeUnit.ai.map((p,i) => <Entry key={p.id} phase={p} idx={i}/>)}
                </div>
                <div style={{flex:"1 1 260px"}}>
                  <div style={{fontSize:11.5, fontWeight:800, color:"#1E3A8A", marginBottom:12}}>⚛️ جزء Quantum</div>
                  {activeUnit.quantum.map((p,i) => <Entry key={p.id} phase={p} idx={i}/>)}
                </div>
              </div>
            ) : (
              phasesOfUnit(activeUnit).map((p,i) => <Entry key={p.id} phase={p} idx={i}/>)
            )}

            {checkpointsByUnit[activeUnit.key] && (
              <div style={{marginTop:22, padding:"16px 18px", background:"#B8860B08", border:"1px solid #B8860B30"}}>
                <div style={{fontSize:11, fontWeight:700, color:"#8A5A14", marginBottom:8}}>💠 Checkpoint نهاية الفصل</div>
                <div style={{display:"flex", flexWrap:"wrap", gap:6}}>
                  {checkpointsByUnit[activeUnit.key].items.map((it,i) => (
                    <span key={i} style={{fontSize:10.5, color:"#4A4336", background:"#FFFFFF", border:"1px solid #E3D9BC", padding:"4px 10px"}}>{it}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{display:"flex", justifyContent:"space-between", marginTop:34, paddingTop:16, borderTop:"1px solid #EBE3CC"}}>
              <button disabled={activeIndex<=0} onClick={() => setActiveKey(units[activeIndex-1].key)}
                style={{background:"none", border:"none", fontFamily:"'Cairo',sans-serif", fontSize:12.5,
                  color: activeIndex<=0 ? "#D8CCA8" : "#8A5A14", cursor: activeIndex<=0 ? "default":"pointer"}}>→ الفصل السابق</button>
              <button onClick={() => setActiveKey(activeIndex < units.length-1 ? units[activeIndex+1].key : "ملحق")}
                style={{background:"none", border:"none", fontFamily:"'Cairo',sans-serif", fontSize:12.5, color:"#8A5A14", cursor:"pointer"}}>
                {activeIndex < units.length-1 ? "الفصل التالي ←" : "الملحق ←"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div style={{display:"flex", alignItems:"center", gap:16, marginBottom:6}}>
              <div style={{fontFamily:"'Amiri',serif", fontSize:48, fontWeight:700, color:"#9A6B16"}}>✦</div>
              <div>
                <div style={{fontFamily:"'Amiri',serif", fontSize:21, fontWeight:700}}>الملحق المؤجل</div>
                <div style={{fontSize:12, color:"#9A9280", marginTop:2}}>Software Engineering — لما تحتاجها فعلياً</div>
              </div>
            </div>
            <div className="divider-motif"><span className="line"/><span style={{fontSize:12}}>✦</span><span className="line"/></div>
            {deferredItems.map((p,i) => <Entry key={p.id} phase={p} idx={i}/>)}
            <div style={{marginTop:34, paddingTop:16, borderTop:"1px solid #EBE3CC"}}>
              <button onClick={() => setActiveKey(units[units.length-1].key)}
                style={{background:"none", border:"none", fontFamily:"'Cairo',sans-serif", fontSize:12.5, color:"#8A5A14", cursor:"pointer"}}>→ الرجوع للفصل الأخير</button>
            </div>
          </>
        )}
        </div>
      </div>
    </div>
  );
}
