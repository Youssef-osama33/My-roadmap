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
  const [open, setOpen] = useState(null);
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem("youssef_roadmap_v3")) || {}; }
    catch { return {}; }
  });
  const [showDeferred, setShowDeferred] = useState(false);

  const toggle = (k) => setChecked(p => {
    const next = { ...p, [k]: !p[k] };
    try { localStorage.setItem("youssef_roadmap_v3", JSON.stringify(next)); } catch {}
    return next;
  });

  const allCourses = phases.flatMap((p) =>
    p.courses.filter(c => !c.startsWith("──")).map((_, ci) => `${p.id}-${ci}`)
  );
  const doneCount = allCourses.filter(k => checked[k]).length;
  const pct = Math.round(doneCount / allCourses.length * 100);

  const Item = ({phase}) => {
    const isOpen = open === phase.id;
    const phaseCourses = phase.courses.filter(c => !c.startsWith("──"));
    const pDone = phaseCourses.filter((_, ci) => checked[`${phase.id}-${ci}`]).length;

    return (
      <div style={{marginBottom:10}}>
        <div onClick={() => setOpen(isOpen ? null : phase.id)}
          style={{
            background: isOpen ? `${phase.color}0D` : "#FFFFFF",
            border:`1px solid ${isOpen ? phase.color+"60" : "#E7DFC9"}`,
            borderRadius:4, padding:"14px 16px", cursor:"pointer", transition:"all .2s",
            boxShadow: isOpen ? `0 2px 10px ${phase.color}1A` : "0 1px 2px rgba(28,22,17,0.04)"
          }}>
          <div style={{display:"flex", alignItems:"center", gap:12}}>
            <div style={{
              width:38, height:38, minWidth:38, borderRadius:"50%",
              background:`${phase.color}14`, border:`1px solid ${phase.color}55`,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:17
            }}>{phase.icon}</div>
            <div style={{flex:1, minWidth:0}}>
              <div style={{display:"flex", alignItems:"center", gap:7, flexWrap:"wrap"}}>
                <span style={{fontFamily:"'Amiri',serif", fontWeight:700, fontSize:14, color:"#1C1611"}}>{phase.title}</span>
                {phase.badge && (
                  <span style={{background:"#B8860B14", color:"#9A6B16", fontSize:9.5, padding:"2px 8px", borderRadius:20, fontWeight:700, border:"1px solid #B8860B33"}}>{phase.badge}</span>
                )}
                {phase.free && (
                  <span style={{background:"#0F513214", color:"#0F5132", fontSize:9.5, padding:"2px 8px", borderRadius:20, fontWeight:700, border:"1px solid #0F513233"}}>🆓</span>
                )}
              </div>
              <div style={{fontSize:11, color:"#6B6356", marginTop:3, lineHeight:1.6}}>{phase.note}</div>
            </div>
            <div style={{textAlign:"left", flexShrink:0}}>
              <div style={{fontSize:11, color:phase.color, fontWeight:700}}>{phase.hours}</div>
              <div style={{fontSize:9.5, color:"#9A9280"}}>{phase.duration}</div>
              <div style={{display:"flex", alignItems:"center", gap:4, marginTop:5, justifyContent:"flex-end"}}>
                <span style={{fontSize:9.5, color:"#9A9280"}}>{pDone}/{phaseCourses.length}</span>
                <div style={{width:24, height:3, background:"#EFE9D8", borderRadius:2, overflow:"hidden"}}>
                  <div style={{height:"100%", width:`${pDone/phaseCourses.length*100}%`, background:phase.color}}/>
                </div>
              </div>
              <div style={{fontSize:11, color:"#B8A878", marginTop:4}}>{isOpen?"▲":"▼"}</div>
            </div>
          </div>
        </div>

        {isOpen && (
          <div style={{background:"#FFFDF7", border:`1px solid ${phase.color}30`, borderTop:"none", borderRadius:"0 0 4px 4px", padding:14}}>
            {phase.sourceCerts ? (
              <div style={{display:"flex", flexDirection:"column", gap:6, marginBottom:11}}>
                {phase.sourceCerts.map((sc,i) => (
                  sc.url ? (
                    <a key={i} href={sc.url} target="_blank" rel="noopener noreferrer"
                      style={{display:"flex", alignItems:"center", gap:8, background:`${phase.color}0C`, border:`1px solid ${phase.color}2E`, borderRadius:4, padding:"7px 12px", textDecoration:"none"}}>
                      <span style={{fontSize:11.5, fontWeight:600, color:phase.color, flex:1}}>{sc.name}</span>
                      <span style={{fontSize:10, color:phase.color}}>↗</span>
                    </a>
                  ) : (
                    <div key={i} style={{display:"flex", alignItems:"center", gap:8, background:"#F5F0E2", border:"1px dashed #D8CCA8", borderRadius:4, padding:"7px 12px"}}>
                      <span style={{fontSize:11.5, fontWeight:600, color:"#6B6356", flex:1}}>{sc.name}</span>
                      <span style={{fontSize:9.5, color:"#9A9280"}}>مرجع كتاب</span>
                    </div>
                  )
                ))}
              </div>
            ) : phase.url ? (
              <a href={phase.url} target="_blank" rel="noopener noreferrer"
                style={{display:"flex", alignItems:"center", gap:8, background:`${phase.color}0C`, border:`1px solid ${phase.color}2E`, borderRadius:4, padding:"8px 12px", marginBottom:11, textDecoration:"none"}}>
                <span style={{fontSize:11.5, fontWeight:600, color:phase.color, flex:1}}>{phase.title}</span>
                <span style={{fontSize:10, color:phase.color}}>↗</span>
              </a>
            ) : null}

            {phase.courses.map((c, ci) => {
              if (c.startsWith("──")) {
                return (
                  <div key={ci} style={{display:"flex", alignItems:"center", gap:7, margin:"8px 0", padding:"6px 9px", background:"#B8860B0F", border:"1px dashed #B8860B50", borderRadius:4}}>
                    <span style={{fontSize:12}}>🏁</span>
                    <span style={{fontSize:10.5, fontWeight:700, color:"#9A6B16"}}>{c.replace(/^──\s*/, "").replace(/\s*──$/, "")}</span>
                  </div>
                );
              }
              const key = `${phase.id}-${ci}`;
              const isDone = checked[key];
              return (
                <div key={ci} onClick={e => { e.stopPropagation(); toggle(key); }}
                  style={{display:"flex", alignItems:"center", gap:9, padding:"6px 9px", marginBottom:2,
                    background: isDone ? `${phase.color}0D` : "transparent",
                    border:`1px solid ${isDone ? phase.color+"30" : "transparent"}`,
                    borderRadius:4, cursor:"pointer"}}>
                  <div style={{width:16, height:16, minWidth:16, border:`1.5px solid ${isDone ? phase.color : "#D8CCA8"}`, borderRadius:3,
                    background: isDone ? phase.color : "transparent",
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, color:"#FFFDF7", fontWeight:900}}>{isDone ? "✓" : ""}</div>
                  <span style={{flex:1, fontSize:12, color: isDone ? "#B0A890" : "#3A3328", textDecoration: isDone ? "line-through" : "none"}}>{c}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{
      fontFamily:"'Cairo',sans-serif",
      background:"#FAF7F0",
      minHeight:"100vh", color:"#1C1611", direction:"rtl"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Amiri:wght@400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:#D8CCA8;border-radius:2px}
      `}</style>

      {/* Header */}
      <div style={{padding:"34px 20px 24px", borderBottom:"1px solid #E7DFC9", background:"#FFFDF7"}}>
        <div style={{maxWidth:900, margin:"0 auto", textAlign:"center"}}>
          <div style={{fontSize:9.5, color:"#9A9280", letterSpacing:3, marginBottom:12}}>
            يوسف أسامة · مايو 2025 → مستقبل غير محدود
          </div>
          <div style={{width:40, height:1, background:"#B8860B", margin:"0 auto 14px"}}/>
          <h1 style={{fontFamily:"'Amiri',serif", fontSize:"clamp(26px,5vw,42px)", fontWeight:700, lineHeight:1.3, color:"#1C1611"}}>
            من المحاسبة <span style={{color:"#B8860B"}}>إلى الحوسبة الكمية</span>
          </h1>
          <div style={{fontSize:13, color:"#6B6356", marginTop:8}}>رحلة واحدة، ٨ وحدات — طريق أسطوري نحو Quantum ML</div>
          <div style={{width:40, height:1, background:"#B8860B", margin:"14px auto 0"}}/>

          <div style={{display:"flex", gap:10, flexWrap:"wrap", justifyContent:"center", marginTop:22}}>
            {[
              {v:"٨ وحدات", l:"AI + Quantum + Physics", c:"#B8860B"},
              {v:"~420h", l:"قبل التخرج", c:"#0F5132"},
              {v:"~90 ساعة", l:"FGSSR — بعد التخرج مباشرة", c:"#9A6B16"},
              {v:"~600h", l:"ماجستير الحوسبة الكمية", c:"#1E3A8A"},
              {v:"~850h", l:"العمق الفيزيائي بعد الماجستير", c:"#7F1D1D"},
            ].map((s,i) => (
              <div key={i} style={{background:"#FFFFFF", border:`1px solid ${s.c}35`, borderRadius:4, padding:"9px 16px"}}>
                <div style={{fontSize:14, fontWeight:800, color:s.c}}>{s.v}</div>
                <div style={{fontSize:9.5, color:"#9A9280"}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div style={{padding:"18px 20px"}}>
        <div style={{maxWidth:900, margin:"0 auto", display:"flex", alignItems:"center", gap:12}}>
          <span style={{fontSize:11, color:"#9A9280", whiteSpace:"nowrap"}}>التقدم</span>
          <div style={{flex:1, height:5, background:"#EFE9D8", borderRadius:3, overflow:"hidden"}}>
            <div style={{height:"100%", width:`${pct}%`, background:"linear-gradient(90deg,#B8860B,#0F5132)", transition:"width .3s"}}/>
          </div>
          <span style={{fontSize:11, color:"#6B6356", whiteSpace:"nowrap"}}>{doneCount}/{allCourses.length}</span>
        </div>
      </div>

      <div style={{padding:"0 20px 50px", maxWidth:900, margin:"0 auto"}}>
        {units.map((unit, ui) => (
          <div key={unit.key} style={{marginBottom:28, position:"relative"}}>
            {ui < units.length - 1 && (
              <div style={{position:"absolute", right:23, top:56, bottom:-28, width:1, background:"#E7DFC9"}}/>
            )}

            <div style={{display:"flex", alignItems:"center", gap:14, marginBottom:14, position:"relative"}}>
              <div style={{
                width:46, height:46, minWidth:46, borderRadius:"50%",
                background:"#FFFDF7",
                border:`2px solid ${unit.type==="dual" ? "#0F5132" : unit.type==="graduate" ? "#7F1D1D" : "#B8860B"}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontFamily:"'Amiri',serif", fontSize:18, fontWeight:700,
                color: unit.type==="dual" ? "#0F5132" : unit.type==="graduate" ? "#7F1D1D" : "#B8860B"
              }}>{unit.n}</div>
              <div>
                <div style={{fontFamily:"'Amiri',serif", fontSize:17, fontWeight:700, color:"#1C1611"}}>{unit.title}</div>
                <div style={{fontSize:11, color:"#9A9280", marginTop:2}}>{unit.subtitle}</div>
              </div>
              {unit.type === "dual" && (
                <span style={{marginRight:"auto", fontSize:9.5, fontWeight:700, color:"#0F5132", background:"#0F51320F", border:"1px solid #0F513235", padding:"4px 11px", borderRadius:20}}>مزدوجة</span>
              )}
              {unit.type === "graduate" && (
                <span style={{marginRight:"auto", fontSize:9.5, fontWeight:700, color:"#7F1D1D", background:"#7F1D1D0F", border:"1px solid #7F1D1D35", padding:"4px 11px", borderRadius:20}}>
                  {unit.key === "u7" ? "بعد الماجستير" : unit.key === "u5" ? "بعد التخرج مباشرة" : "بعد التخرج"}
                </span>
              )}
            </div>

            <div style={{background:"#FFFFFF", border:"1px solid #E7DFC9", borderRadius:6, padding:18, marginRight:8}}>
              {unit.type === "dual" ? (
                <div style={{display:"flex", gap:14, flexWrap:"wrap"}}>
                  <div style={{flex:"1 1 260px"}}>
                    <div style={{display:"flex", alignItems:"center", gap:7, marginBottom:9}}>
                      <span style={{fontSize:13}}>🤖</span>
                      <span style={{fontSize:11.5, fontWeight:800, color:"#0F5132"}}>جزء AI</span>
                    </div>
                    {unit.ai.map(p => <Item key={p.id} phase={p}/>)}
                  </div>
                  <div style={{width:1, background:"#E7DFC9", alignSelf:"stretch"}}/>
                  <div style={{flex:"1 1 260px"}}>
                    <div style={{display:"flex", alignItems:"center", gap:7, marginBottom:9}}>
                      <span style={{fontSize:13}}>⚛️</span>
                      <span style={{fontSize:11.5, fontWeight:800, color:"#1E3A8A"}}>جزء Quantum</span>
                    </div>
                    {unit.quantum.map(p => <Item key={p.id} phase={p}/>)}
                  </div>
                </div>
              ) : unit.type === "single" ? (
                <>
                  <div style={{display:"flex", alignItems:"center", gap:7, marginBottom:9}}>
                    <span style={{fontSize:13}}>🤖</span>
                    <span style={{fontSize:11.5, fontWeight:800, color:"#0F5132"}}>AI فقط — Quantum خلص قبل كده</span>
                  </div>
                  {unit.ai.map(p => <Item key={p.id} phase={p}/>)}
                </>
              ) : (
                unit.items.map(p => <Item key={p.id} phase={p}/>)
              )}

              {checkpointsByUnit[unit.key] && (
                <div style={{marginTop:12, background:`${checkpointsByUnit[unit.key].color}08`, border:`1px dashed ${checkpointsByUnit[unit.key].color}45`, borderRadius:4, padding:"11px 14px"}}>
                  <div style={{fontSize:10.5, fontWeight:700, color:checkpointsByUnit[unit.key].color, marginBottom:7}}>💠 Checkpoint نهاية الوحدة</div>
                  <div style={{display:"flex", gap:6, flexWrap:"wrap"}}>
                    {checkpointsByUnit[unit.key].items.map((it,i) => (
                      <span key={i} style={{background:"#FFFFFF", border:`1px solid ${checkpointsByUnit[unit.key].color}28`, color:"#4A4336", fontSize:10, padding:"4px 10px", borderRadius:4}}>{it}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Deferred */}
        <div style={{marginTop:22}}>
          <div onClick={() => setShowDeferred(!showDeferred)}
            style={{background:"#F5F0E2", border:"1px dashed #B8860B50", borderRadius:6, padding:"15px 19px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
            <div style={{display:"flex", alignItems:"center", gap:11}}>
              <span style={{fontSize:20}}>📦</span>
              <div>
                <div style={{fontFamily:"'Amiri',serif", fontSize:13, fontWeight:700, color:"#9A6B16"}}>Software Engineering — مؤجل</div>
                <div style={{fontSize:10.5, color:"#9A9280", marginTop:2}}>Data Structures & Algorithms — ~130h، لما تحتاجها فعلياً</div>
              </div>
            </div>
            <span style={{fontSize:14, color:"#9A6B16"}}>{showDeferred ? "▲" : "▼"}</span>
          </div>
          {showDeferred && (
            <div style={{marginTop:11, background:"#FFFFFF", border:"1px solid #E7DFC9", borderRadius:6, padding:18}}>
              {deferredItems.map(p => <Item key={p.id} phase={p}/>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
