import { useState } from "react";

// كل الفيزات — مرجع مسطح، الوحدات بتتجمع منه تحت
const phases = [
  { id:8, title:"Machine Learning Fundamentals", icon:"🤖", color:"#22C55E",
    hours:"~94h", duration:"3-4 شهور",
    url:"https://www.coursera.org/specializations/machine-learning-introduction",
    note:"Andrew Ng × Stanford — مفيش بديل", badge:"✅ Kaggle Intro خلصت",
    courses:["Supervised ML: Regression & Classification","Advanced Learning Algorithms","Unsupervised Learning, Recommenders, RL"] },
  { id:22, title:"IBM Quantum — الأساس الإجباري", icon:"⚛️", color:"#8B5CF6",
    hours:"~43h", duration:"شهر ونص", free:true,
    note:"✅ مؤكد من الكتالوج الرسمي — يبدأ بالتوازي مع ML", badge:"🔗 موازي لـ ML",
    sourceCerts:[
      {name:"Catalog: Use a Quantum Computer Today (5h)", url:"https://learning.quantum.ibm.com/catalog/courses"},
      {name:"Quantum Computing in Practice (8h)", url:"https://learning.quantum.ibm.com/course/quantum-computing-in-practice"},
      {name:"Course 1: Basics of Quantum Information (15h)", url:"https://learning.quantum.ibm.com/course/basics-of-quantum-information"},
      {name:"Course 2: Fundamentals of Quantum Algorithms (15h)", url:"https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms"},
    ],
    courses:["Use a Quantum Computer Today (5h)","Quantum Computing in Practice (8h)","Course 1 — Basics of Quantum Information (15h)","Course 2 — Fundamentals of Quantum Algorithms (15h)"] },

  { id:9, title:"Deep Learning", icon:"🧠", color:"#818CF8",
    hours:"~85h", duration:"شهرين ونص",
    note:"Andrew Ng × DeepLearning.AI",
    sourceCerts:[
      {name:"Deep Learning Specialization (Andrew Ng)", url:"https://www.coursera.org/specializations/deep-learning"},
      {name:"Andrej Karpathy: Neural Networks Zero to Hero (مجاني)", url:"https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"},
    ],
    courses:["Neural Networks & Deep Learning","Improving DNNs: Hyperparameter Tuning","Structuring ML Projects (عقلية الـ Tech Lead)","Sequence Models: Attention & Transformers","Karpathy: Neural Networks Zero to Hero (بناء GPT بـ PyTorch) ⭐",
      "── 🏁 تخطي الكورس الرابع (CNNs) وواجبات الـ RNN القديمة ──"] },
  { id:33, title:"IBM Quantum — تخصص QML", icon:"🔮", color:"#C084FC",
    hours:"~28h + PennyLane", duration:"شهر", free:true,
    note:"✅ مؤكد — دول بالظبط كورسات هدف Quantum ML", badge:"⭐ الهدف الأساسي",
    sourceCerts:[
      {name:"Quantum Machine Learning (10h) ⭐", url:"https://learning.quantum.ibm.com/course/quantum-machine-learning"},
      {name:"Variational Algorithm Design (8h)", url:"https://learning.quantum.ibm.com/course/variational-algorithm-design"},
      {name:"Quantum Diagonalization Algorithms (10h)", url:"https://learning.quantum.ibm.com/course/quantum-diagonalization-algorithms"},
      {name:"PennyLane QML Demos & Codebook (Xanadu، مجاني)", url:"https://pennylane.ai/qml/"},
    ],
    courses:["Quantum Machine Learning (10h) 🌙⭐","Variational Algorithm Design (8h) 🌙","Quantum Diagonalization Algorithms (10h)","PennyLane QML — تطبيق عملي 🌙⭐",
      "── 🏁 اختياري بعدين: QEC، Utility-Scale، VQE Chemistry، HPC ──"] },

  { id:10, title:"PyTorch & Hugging Face Ecosystem", icon:"💬", color:"#A78BFA",
    hours:"~45h", duration:"5-6 أسابيع", free:true, badge:"🔥 أساس NLP وLLM",
    note:"أساس PyTorch وبيئة Hugging Face القياسية لبناء نماذج التعلم العميق والتعامل مع Transformers",
    sourceCerts:[
      {name:"Hugging Face LLM & NLP Course (مجاني)", url:"https://huggingface.co/learn/llm-course"},
      {name:"Deep Neural Networks with PyTorch (IBM/Coursera)", url:"https://www.coursera.org/learn/deep-neural-networks-with-pytorch"},
    ],
    courses:["PyTorch Tensors, Autograd & Custom Training Loops","Transformers & Tokenizers","Fine-tuning Models بـ Hugging Face Trainer API","Datasets, Evaluate & Accelerate Libraries"] },
  { id:12, title:"IBM RAG & Agentic AI", icon:"🔗", color:"#8B5CF6",
    hours:"~45h (انتقاء جراحي)", duration:"6 أسابيع",
    url:"https://www.coursera.org/professional-certificates/ibm-rag-and-agentic-ai",
    note:"تخصص عام في أنظمة RAG والوكلاء وتقييم تطبيقات LLM — ركّز على المختبرات العملية", badge:"تخصص LLM Systems",
    courses:["Advanced RAG Architecture & Vector DBs 🌙⭐","LangChain & LlamaIndex","Multi-Agent Systems: LangGraph, CrewAI & AutoGen 🌙⭐","Model Context Protocol (MCP) & Tool Calling 🌙","LLM & RAG Evaluation (RAGAS / Benchmarks)",
      "── 🏁 تخطي الفيديوهات التمهيدية وتاريخ الـ GenAI ──"] },
  { id:13, title:"Generative AI with LLMs", icon:"⚡", color:"#FACC15",
    hours:"~16h", duration:"6 أسابيع",
    url:"https://www.coursera.org/learn/generative-ai-with-llms",
    note:"DeepLearning.AI × AWS",
    courses:["Transformer Architecture & Scaling Laws","Fine-tuning & PEFT 🌙","RLHF & LLM-Powered Apps"] },

  { id:17, title:"MLOps & Deployment", icon:"🚀", color:"#F87171",
    hours:"~50h", duration:"4-5 أسابيع",
    note:"العقلية الهندسية (Andrew Ng) + التطبيق الفعلي بـ FastAPI و Docker و Cloud",
    sourceCerts:[
      {name:"Intro to ML in Production (Andrew Ng)", url:"https://www.coursera.org/learn/introduction-to-machine-learning-in-production"},
      {name:"MLOps Tools: MLflow & Hugging Face (Duke)", url:"https://www.coursera.org/learn/mlops-tools-mlflow-huggingface"},
      {name:"Azure MLOps Deployment (Microsoft)", url:"https://www.coursera.org/professional-certificates/microsoft-ai-and-ml-engineering"},
    ],
    courses:["Intro to ML in Production (Data-Centric AI & Drift)","بناء AI APIs عالية الأداء بـ FastAPI & Async Python 🌙⭐","تغليف نماذج Hugging Face بـ Docker","MLflow, CI/CD & Cloud Deployment (Azure MLOps) 🌙⭐"] },

  { id:23, title:"الماجستير — كورسات أساسية", icon:"🎓", color:"#A855F7",
    hours:"~300h", duration:"سنة على الأقل",
    note:"جامعة الإسكندرية. متطلبات البرنامج الأكاديمية تُراجع وفق اللائحة الرسمية وقت التقديم", badge:"🏛️ 15 ساعة معتمدة",
    sourceCerts:[{name:"لائحة البرنامج الكاملة", url:""}],
    courses:["QCIC 761 — Basics of Computer Programming","QCIC 762 — Probability and Statistics","QCIC 763 — Algorithms and Models of Computations","QCIC 764 — Introduction to Quantum Mechanics","QCIC 765 — Introduction to Quantum Computing","QCIC 766 — Project 🌙⭐"] },
  { id:24, title:"الماجستير — تخصص Quantum ML", icon:"🔮", color:"#C084FC",
    hours:"~300h", duration:"سنة تانية",
    note:"اخترتلك أقصر مسار لـ QCIC 770", badge:"⭐ الهدف النهائي",
    courses:["QCIC 770 — Quantum Machine Learning 🌙⭐","QCIC 769 — Quantum Algorithms","QCIC 767 — Quantum Circuits","QCIC 772 — Quantum Information Theory","QCIC 773 — Quantum Error-Correction",
      "── 🏁 مناقشة المشروع + درجة الماجستير ──"] },

  { id:50, title:"دبلوم علوم البيانات — FGSSR (جامعة القاهرة)", icon:"📊", color:"#2DD4BF",
    hours:"60 ساعة معتمدة", duration:"4 فصول (~سنتين)",
    note:"🤔 مسار بديل محتمل لماجستير الإسكندرية — القرار بينهم لسه مفتوح", badge:"🤔 بديل محتمل",
    sourceCerts:[{name:"الخطة الدراسية الكاملة (FGSSR)", url:"https://fgssr.cu.edu.eg/programs/22"}],
    courses:["DS500 — Mathematical Foundations","DS501 — Statistical Methods","DS502 — Programming Foundations","DS503 — Intro to Biostatistics & Demography","DS504 — Intro to Operations Research",
      "── 🏁 15 ساعة متطلبات عامة خلصت ──",
      "DS505 — Linear Algebra","DS510 — Artificial Intelligence","DS515 — Intro to Data Mining","DS520 — Probability & Statistical Distributions I","DS530 — Applied Statistical Inference","DS535 — Decision Support Systems & BI","DS540 — Practical Machine Learning 🌙","DS545 — Intro to Big Data Technologies","DS550 — Fundamentals of Data Science","DS598 — Project Preparation Skills","DS599 — Capstone Project 🌙⭐",
      "+ 4 مقررات اختيارية (12 ساعة) من قائمة التخصص"] },
  { id:51, title:"ماجستير علوم البيانات — FGSSR (جامعة القاهرة)", icon:"🎓", color:"#14B8A6",
    hours:"30 ساعة تمهيدي + رسالة 18 ساعة", duration:"سنة تمهيدي + سنة+ رسالة",
    note:"يتطلب دبلوم DS أو مؤهل قريب؛ غير القادمين من تخصص علوم بيانات ممكن يتكلفوا بمقررات تكميلية",
    sourceCerts:[{name:"الخطة الدراسية الكاملة (FGSSR)", url:"https://fgssr.cu.edu.eg/programs/23"}],
    courses:["DS605 — Advanced Topics in Statistics","DS610 — Advanced Machine Learning 🌙","DS615 — Data Science & Decision Support Systems","DS620 — Intro to Deep Neural Nets 🌙","DS625 — R Programming for Data Scientist","DS630 — Advanced Bayesian Inference for Data Science","DS698 — Ethics & Scientific Research Preparation","DS699 — Project",
      "+ مقرر اختياري كل فصل (6 ساعة)",
      "── 🏁 رسالة علمية في علوم البيانات (18 ساعة) 🌙⭐ ──"] },

  { id:40, title:"الجسر الرياضي للفيزياء", icon:"📐", color:"#06B6D4",
    hours:"~120h", duration:"3 شهور (قبل 8.04)",
    note:"إجباري قبل ميكانيكا الكم النظرية — (الـ Spectral Theorem يُدرس مبكراً أثناء الماجستير u5)", badge:"🧭 بعد الماجستير",
    sourceCerts:[
      {name:"18.06 — Linear Algebra (Gilbert Strang - MIT OCW)", url:"https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"},
      {name:"18.03 — Differential Equations (MIT OCW)", url:"https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/"},
      {name:"18.04 — Complex Variables with Applications (MIT OCW)", url:"https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/"},
    ],
    courses:["Advanced Linear Algebra (Eigenvalues/Eigenvectors, Spectral Theorem)","ODEs & PDEs","Complex Analysis","Fourier Analysis","مقدمة Group Theory"] },
  { id:41, title:"ميكانيكا الكم النظرية — MIT", icon:"🌀", color:"#8B5CF6",
    hours:"~300h", duration:"7-8 شهور (8.04←8.05←8.06)", free:true, badge:"⭐ العمود الفقري",
    note:"MIT OpenCourseWare — Griffiths كمرجع أساسي وShankar كمرجع مساند — الـ problem sets هي التعلم الحقيقي مش مجرد تقييم",
    sourceCerts:[
      {name:"8.04 — Quantum Physics I (MIT OCW)", url:"https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"},
      {name:"8.05 — Quantum Physics II (MIT OCW)", url:"https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/"},
      {name:"8.06 — Quantum Physics III (MIT OCW)", url:"https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/"},
      {name:"Griffiths — Introduction to Quantum Mechanics (مرجع أساسي)", url:""},
      {name:"Shankar — Principles of Quantum Mechanics (مرجع مساند)", url:""},
    ],
    courses:["8.04 — Quantum Physics I","8.05 — Quantum Physics II","8.06 — Quantum Physics III + Term Paper على نظام كمي واحد بعمق 🌙⭐"] },
  { id:42, title:"الميكانيكا الإحصائية", icon:"🌡️", color:"#FB923C",
    hours:"~80h", duration:"شهرين (بعد 8.06)",
    note:"ركيزة كانت ناقصة — بتبني الجسر لـ QIT عن طريق الإنتروبيا الكمية والديناميكا الحرارية",
    sourceCerts:[
      {name:"8.044 — Statistical Physics I (MIT OCW)", url:"https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/"},
      {name:"Amit & Verbin — Statistical Thermodynamics (مرجع أساسي)", url:""},
    ],
    courses:["Classical Statistical Mechanics Foundations","الإنتروبيا والديناميكا الحرارية الكمية 🌙"] },
  { id:43, title:"نظرية المعلومات الكمية (QIT)", icon:"🔐", color:"#C084FC",
    hours:"~150h", duration:"3-4 شهور", badge:"⭐ الهدف النهائي للعمق الفيزيائي",
    note:"Nielsen & Chuang + محاضرات Preskill — (يُستخدم أيضاً كمرجع أساسي لمادتي QCIC 772 و 773 في الماجستير)",
    sourceCerts:[
      {name:"Preskill — PH219/CS219 Quantum Computation Notes (Caltech)", url:"https://theory.caltech.edu/~preskill/ph219/"},
      {name:"Nielsen & Chuang — Quantum Computation & Quantum Information (مرجع أساسي)", url:""},
    ],
    courses:["Data Compression (Quantum Shannon Theory)","Noisy-Channel Transmission","Holevo Bound","Quantum Shannon Theory — تطبيقات متقدمة 🌙",
      "── 🏁 قرار مفتوح: ماجستير/دكتوراه فيزياء رسمي، أو بحث مستقل قوي كفاية لفتح تعاون مع فريق بحثي حقيقي — الدراسة الذاتية وحدها مش مقبولة للقبول الرسمي ──"] },

  { id:4, title:"Data Structures & Algorithms", icon:"🧩", color:"#F97316",
    hours:"~60h", duration:"2-3 شهور",
    url:"https://www.coursera.org/specializations/data-structures-algorithms",
    note:"UC San Diego — مهم لمادة الخوارزميات QCIC 763 ولحل المشكلات", badge:"⚠️ شرط لمادة QCIC 763",
    courses:["Algorithmic Toolbox","Data Structures","Algorithms on Graphs","Algorithms on Strings"] },
  { id:27, title:"Software Engineering Essentials", icon:"🛠️", color:"#F472B6",
    hours:"~20h", duration:"2-3 أسابيع", free:true,
    note:"الحد الأدنى الذي يخدم AI Engineering والبحث: Git وLinux وSQL وتصميم قواعد البيانات — دون Frontend أو Full Stack",
    sourceCerts:[
      {name:"SQLBolt — SQL interactive lessons", url:"https://sqlbolt.com/"},
      {name:"Pro Git Book", url:"https://git-scm.com/book/en/v2"},
      {name:"Linux Journey", url:"https://linuxjourney.com/"},
    ],
    courses:["Git & GitHub: branches, commits, pull requests","Linux CLI, shell basics & environment management","SQL: SELECT, JOIN, GROUP BY, subqueries","Database design: keys, normalization & indexes"] },
  { id:25, title:"Web Application Security", icon:"🔒", color:"#EF4444",
    hours:"~12h", duration:"2-3 أسابيع", free:true,
    note:"أساسيات أمان تطبيقات AI وواجهات API — ادرسها بعد فهم APIs والنشر",
    url:"https://portswigger.net/web-security",
    courses:["Authentication & Sessions","Broken Access Control","SQL Injection","Security Misconfiguration","API Security Basics","Prompt Injection & LLM Security"] },
  { id:26, title:"DSA — Princeton", icon:"🏛️", color:"#818CF8",
    hours:"~70h", duration:"2-3 شهور",
    note:"مسار تكميلي اختياري — لا تكرره كاملًا بعد UC San Diego؛ اختر الموضوعات المتقدمة حسب احتياجك البحثي",
    sourceCerts:[
      {name:"Algorithms Part I", url:"https://www.coursera.org/learn/algorithms-part1"},
      {name:"Algorithms Part II", url:"https://www.coursera.org/learn/algorithms-part2"},
    ],
    courses:["Union-Find & Amortized Analysis","Red-Black BSTs","MST — Kruskal & Prim","Max Flow & Min Cut","NP-Completeness"] },
];

const byId = (n) => phases.find(p => p.id === n);

// الوحدات — كل وحدة فيها جزء AI وجزء Quantum مع بعض
const units = [
  { n:"١", key:"u1", title:"قاعدة الذكاء + قاعدة الكم", subtitle:"بداية المسارين بالتوازي", type:"dual",
    color:"#22C55E", ai:[byId(8)], quantum:[byId(22)] },
  { n:"٢", key:"u2", title:"التعلم العميق + QML", subtitle:"بناء الأساس التطبيقي والتخصص الكمي", type:"dual",
    ai:[byId(9)], quantum:[byId(33)] },
  { n:"٣", key:"u3", title:"تخصص الذكاء الاصطناعي", subtitle:"PyTorch وLLMs وRAG والأنظمة الوكيلة", type:"single",
    ai:[byId(10), byId(13), byId(12)] },
  { n:"٤", key:"u4", title:"هندسة النماذج والإنتاج والنشر", subtitle:"تحويل النماذج إلى أنظمة قابلة للاستخدام", type:"single",
    ai:[byId(17)] },
  { n:"٥", key:"u5", title:"علوم البيانات — FGSSR", subtitle:"مسار بديل محتمل — القرار مع ماجستير الإسكندرية لسه مفتوح", type:"graduate",
    items:[byId(50), byId(51)] },
  { n:"٦", key:"u6", title:"الماجستير الرسمي — Quantum Computing", subtitle:"المسار الأكاديمي بجامعة الإسكندرية", type:"graduate",
    items:[byId(23), byId(24)] },
  { n:"٧", key:"u7", title:"المسار العميق بعد الماجستير", subtitle:"تأسيس فيزيائي متقدم نحو Quantum Information Theory", type:"graduate",
    items:[byId(40), byId(41), byId(42), byId(43)] },
];

const deferredItems = [byId(4), byId(27), byId(25), byId(26)];

const checkpointsByUnit = {
  u1:{color:"#22C55E", items:["نموذج ML بسيط بـ Scikit-learn","Circuit كمي بسيط شغال على IBM Quantum"]},
  u2:{color:"#818CF8", items:["بناء Mini-GPT بـ PyTorch","Fine-tuning لنموذج Transformer","أول QML Model — Variational Classifier"]},
  u3:{color:"#A78BFA", items:["بناء تطبيق RAG عام مع تقييم الاسترجاع والإجابات","تجربة Multi-Agent موثقة","أول مشروع بحثي قابل لإعادة الإنتاج"]},
  u4:{color:"#F87171", items:["نشر نموذج عبر FastAPI وDocker","إعداد MLflow وCI/CD ومراقبة النموذج","إنهاء DSA (UC San Diego) استعداداً لـ QCIC 763"]},
  u5:{color:"#2DD4BF", items:["الدبلوم اتجاز بالساعات المطلوبة","قرار: دخول الماجستير هنا، ولا الماجستير الكمي في الإسكندرية؟","لو اتقرر الماجستير هنا: رسالة علمية في علوم البيانات"]},
  u6:{color:"#A855F7", items:["مشروع بحثي (QCIC 766) اتجاز 🌙⭐","درجة الماجستير 🎓","Research Paper منشور"]},
  u7:{color:"#C084FC", items:["الجسر الرياضي خلص","8.04 → 8.05 → 8.06 اتجازوا بالترتيب + Term Paper","الميكانيكا الإحصائية مبنية كركيزة لـ QIT","Nielsen & Chuang + محاضرات Preskill اتغطت","قرار مفتوح: دكتوراه فيزياء رسمية ولا بحث مستقل لفتح تعاون بحثي"]},
};

export default function Roadmap() {
  const [open, setOpen] = useState(null);
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem("youssef_roadmap_v2")) || {}; }
    catch { return {}; }
  });
  const [showDeferred, setShowDeferred] = useState(false);

  const toggle = (k) => setChecked(p => {
    const next = { ...p, [k]: !p[k] };
    try { localStorage.setItem("youssef_roadmap_v2", JSON.stringify(next)); } catch {}
    return next;
  });

  const allCourses = phases.flatMap((p) =>
    p.courses.map((course, ci) => course.startsWith("──") ? null : `${p.id}-${ci}`).filter(Boolean)
  );
  const doneCount = allCourses.filter(k => checked[k]).length;
  const pct = Math.round(doneCount / allCourses.length * 100);

  const Item = ({phase}) => {
    const isOpen = open === phase.id;
    const phaseCourses = phase.courses.map((course, ci) => ({ course, ci })).filter(x => !x.course.startsWith("──"));
    const pDone = phaseCourses.filter(x => checked[`${phase.id}-${x.ci}`]).length;

    return (
      <div style={{marginBottom:8}}>
        <div
          onClick={() => setOpen(isOpen ? null : phase.id)}
          style={{
            background: isOpen ? `linear-gradient(135deg,${phase.color}18,#12122200)` : "rgba(255,255,255,0.03)",
            border:`1px solid ${isOpen ? phase.color+"55" : "rgba(255,255,255,0.08)"}`,
            borderRadius:14, padding:"12px 15px",
            cursor:"pointer", transition:"all .25s",
            backdropFilter:"blur(8px)"
          }}
        >
          <div style={{display:"flex", alignItems:"center", gap:10}}>
            <div style={{
              width:38, height:38, minWidth:38, borderRadius:11,
              background:`${phase.color}22`, border:`1px solid ${phase.color}44`,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:16
            }}>{phase.icon}</div>
            <div style={{flex:1, minWidth:0}}>
              <div style={{display:"flex", alignItems:"center", gap:6, flexWrap:"wrap"}}>
                <span style={{fontWeight:700, fontSize:12.5, color:"#F0F0F5"}}>{phase.title}</span>
                {phase.badge && (
                  <span style={{background:"#FFD21E1E", color:"#FFD21E", fontSize:9, padding:"1px 7px", borderRadius:20, fontWeight:700}}>{phase.badge}</span>
                )}
                {phase.free && (
                  <span style={{background:"#22C55E1E", color:"#4ADE80", fontSize:9, padding:"1px 7px", borderRadius:20, fontWeight:700}}>🆓</span>
                )}
              </div>
              <div style={{fontSize:10, color:"#8888A0", marginTop:2, lineHeight:1.5}}>{phase.note}</div>
            </div>
            <div style={{textAlign:"left", flexShrink:0}}>
              <div style={{fontSize:10.5, color:phase.color, fontWeight:700}}>{phase.hours}</div>
              <div style={{fontSize:9, color:"#666"}}>{phase.duration}</div>
              <div style={{display:"flex", alignItems:"center", gap:3, marginTop:4}}>
                <span style={{fontSize:9, color:"#666"}}>{pDone}/{phaseCourses.length}</span>
                <div style={{width:20, height:2, background:"rgba(255,255,255,0.1)", borderRadius:1, overflow:"hidden"}}>
                  <div style={{height:"100%", width:`${pDone/phaseCourses.length*100}%`, background:phase.color}}/>
                </div>
              </div>
              <div style={{fontSize:11, color:"#555", marginTop:3}}>{isOpen?"▲":"▼"}</div>
            </div>
          </div>
        </div>

        {isOpen && (
          <div style={{
            background:"rgba(0,0,0,0.3)", border:`1px solid ${phase.color}30`,
            borderTop:"none", borderRadius:"0 0 14px 14px", padding:13,
            animation:"fd .2s ease"
          }}>
            {phase.sourceCerts ? (
              <div style={{display:"flex", flexDirection:"column", gap:5, marginBottom:10}}>
                {phase.sourceCerts.map((sc,i) => (
                  sc.url ? (
                    <a key={i} href={sc.url} target="_blank" rel="noopener noreferrer"
                      style={{display:"flex", alignItems:"center", gap:8, background:`${phase.color}14`, border:`1px solid ${phase.color}30`, borderRadius:8, padding:"6px 11px", textDecoration:"none"}}>
                      <span style={{fontSize:11, fontWeight:600, color:phase.color, flex:1}}>{sc.name}</span>
                      <span style={{fontSize:10, color:phase.color}}>↗</span>
                    </a>
                  ) : (
                    <div key={i} style={{display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.03)", border:"1px dashed rgba(255,255,255,0.15)", borderRadius:8, padding:"6px 11px"}}>
                      <span style={{fontSize:11, fontWeight:600, color:"#888", flex:1}}>{sc.name}</span>
                      <span style={{fontSize:9, color:"#555"}}>لا يوجد رابط</span>
                    </div>
                  )
                ))}
              </div>
            ) : phase.url ? (
              <a href={phase.url} target="_blank" rel="noopener noreferrer"
                style={{display:"flex", alignItems:"center", gap:8, background:`${phase.color}14`, border:`1px solid ${phase.color}30`, borderRadius:8, padding:"7px 11px", marginBottom:10, textDecoration:"none"}}>
                <span style={{fontSize:11, fontWeight:600, color:phase.color, flex:1}}>{phase.title}</span>
                <span style={{fontSize:10, color:phase.color}}>↗</span>
              </a>
            ) : null}

            {phase.courses.map((c, ci) => {
              if (c.startsWith("──")) {
                return (
                  <div key={ci} style={{display:"flex", alignItems:"center", gap:6, margin:"7px 0", padding:"5px 8px", background:"rgba(74,222,128,0.08)", border:"1px dashed rgba(74,222,128,0.3)", borderRadius:7}}>
                    <span style={{fontSize:12}}>🏁</span>
                    <span style={{fontSize:10, fontWeight:700, color:"#4ADE80"}}>{c.replace(/^──\s*/, "").replace(/\s*──$/, "")}</span>
                  </div>
                );
              }
              const key = `${phase.id}-${ci}`;
              const isDone = checked[key];
              return (
                <div key={ci} onClick={e => { e.stopPropagation(); toggle(key); }}
                  style={{display:"flex", alignItems:"center", gap:8, padding:"5px 8px", marginBottom:2,
                    background: isDone ? `${phase.color}12` : "transparent",
                    border:`1px solid ${isDone ? phase.color+"30" : "transparent"}`,
                    borderRadius:7, cursor:"pointer", transition:"all .15s"}}>
                  <div style={{width:15, height:15, minWidth:15, border:`1.5px solid ${isDone ? phase.color : "#3A3A4A"}`, borderRadius:3,
                    background: isDone ? phase.color : "transparent",
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, color:"#060609", fontWeight:900}}>{isDone ? "✓" : ""}</div>
                  <span style={{flex:1, fontSize:11.5, color: isDone ? "#555" : "#B8B8C8", textDecoration: isDone ? "line-through" : "none"}}>{c}</span>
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
      fontFamily:"'Sora','Cairo',sans-serif",
      background:"radial-gradient(ellipse at top, #1a1035 0%, #0a0a14 45%, #060609 100%)",
      minHeight:"100vh", color:"#E8E8F4", direction:"rtl"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800;900&family=Cairo:wght@400;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:3px} ::-webkit-scrollbar-thumb{background:#3A2A5A;border-radius:2px}
        @keyframes fd{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
        @keyframes glow{0%,100%{opacity:.5}50%{opacity:1}}
      `}</style>

      {/* Header */}
      <div style={{padding:"28px 20px 20px", position:"relative", overflow:"hidden"}}>
        <div style={{
          position:"absolute", top:-100, left:"50%", transform:"translateX(-50%)",
          width:400, height:300, background:"radial-gradient(circle,#7C3AED30,transparent 70%)",
          filter:"blur(40px)", animation:"glow 4s ease-in-out infinite"
        }}/>
        <div style={{maxWidth:900, margin:"0 auto", position:"relative"}}>
          <div style={{fontSize:9, color:"#8888A0", letterSpacing:3, marginBottom:10, textAlign:"center"}}>
            يوسف أسامة · خطة AI + Quantum منقحة
          </div>
          <h1 style={{fontSize:"clamp(22px,5vw,36px)", fontWeight:900, marginBottom:8, lineHeight:1.25, textAlign:"center"}}>
            <span style={{background:"linear-gradient(135deg,#4ADE80,#22C55E)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent"}}>AI</span>
            <span style={{color:"#555", margin:"0 8px"}}>+</span>
            <span style={{background:"linear-gradient(135deg,#C084FC,#8B5CF6)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent"}}>Quantum</span>
            <br/>
            <span style={{fontSize:"0.55em", color:"#AAA", fontWeight:600}}>رحلة واحدة، ٧ وحدات</span>
          </h1>

          <div style={{display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center", marginTop:16}}>
            {[
              {v:"7 وحدات", l:"AI + Quantum + Academic", c:"#C084FC"},
              {v:"AI + QML", l:"المسار الأساسي", c:"#4ADE80"},
              {v:"FGSSR", l:"دبلوم + ماجستير محفوظان", c:"#2DD4BF"},
              {v:"~600h", l:"الماجستير بعد التخرج", c:"#A855F7"},
              {v:"~650h", l:"عمق فيزيائي بعد الماجستير", c:"#06B6D4"},
              {v:"SWE مختار", l:"المهارات المساندة فقط", c:"#F472B6"},
            ].map((s,i) => (
              <div key={i} style={{
                background:"rgba(255,255,255,0.04)", border:`1px solid ${s.c}30`,
                borderRadius:12, padding:"7px 14px", backdropFilter:"blur(8px)"
              }}>
                <div style={{fontSize:13, fontWeight:800, color:s.c}}>{s.v}</div>
                <div style={{fontSize:9, color:"#8888A0"}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div style={{padding:"0 20px 20px"}}>
        <div style={{maxWidth:900, margin:"0 auto", display:"flex", alignItems:"center", gap:10}}>
          <span style={{fontSize:10, color:"#8888A0", whiteSpace:"nowrap"}}>التقدم</span>
          <div style={{flex:1, height:4, background:"rgba(255,255,255,0.06)", borderRadius:2, overflow:"hidden"}}>
            <div style={{height:"100%", width:`${pct}%`, background:"linear-gradient(90deg,#4ADE80,#8B5CF6,#C084FC)", transition:"width .3s"}}/>
          </div>
          <span style={{fontSize:10, color:"#AAA", whiteSpace:"nowrap"}}>{doneCount}/{allCourses.length}</span>
        </div>
      </div>

      <div style={{padding:"0 20px 40px", maxWidth:900, margin:"0 auto"}}>

        {units.map((unit, ui) => (
          <div key={unit.key} style={{marginBottom:22, position:"relative"}}>

            {/* connector line to next unit */}
            {ui < units.length - 1 && (
              <div style={{
                position:"absolute", right:23, top:56, bottom:-22, width:2,
                background:"linear-gradient(180deg, rgba(255,255,255,0.15), transparent)"
              }}/>
            )}

            {/* unit header */}
            <div style={{display:"flex", alignItems:"center", gap:12, marginBottom:12, position:"relative"}}>
              <div style={{
                width:46, height:46, minWidth:46, borderRadius:"50%",
                background: unit.type === "dual"
                  ? "linear-gradient(135deg,#22C55E,#8B5CF6)"
                  : unit.type === "graduate"
                  ? "linear-gradient(135deg,#A855F7,#C084FC)"
                  : `${unit.color}30`,
                border:`2px solid ${unit.type==="shared"?unit.color:"transparent"}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:18, fontWeight:900, color:"#fff",
                boxShadow: unit.type !== "shared" ? "0 0 20px rgba(139,92,246,0.4)" : "none"
              }}>{unit.n}</div>
              <div>
                <div style={{fontSize:15, fontWeight:800, color:"#F0F0F5"}}>{unit.title}</div>
                <div style={{fontSize:10.5, color:"#8888A0", marginTop:1}}>{unit.subtitle}</div>
              </div>
              {unit.type === "dual" && (
                <span style={{
                  marginRight:"auto", fontSize:9, fontWeight:700, color:"#C084FC",
                  background:"rgba(192,132,252,0.12)", border:"1px solid rgba(192,132,252,0.3)",
                  padding:"3px 10px", borderRadius:20
                }}>مزدوجة</span>
              )}
              {unit.type === "graduate" && (
                <span style={{
                  marginRight:"auto", fontSize:9, fontWeight:700, color:"#A855F7",
                  background:"rgba(168,85,247,0.12)", border:"1px solid rgba(168,85,247,0.3)",
                  padding:"3px 10px", borderRadius:20
                }}>{unit.key === "u7" ? "بعد الماجستير" : unit.key === "u5" ? "FGSSR" : "دراسات عليا"}</span>
              )}
            </div>

            {/* unit body */}
            <div style={{
              background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)",
              borderRadius:18, padding:16, marginRight:8
            }}>
              {unit.type === "dual" ? (
                <div style={{display:"flex", gap:12, flexWrap:"wrap"}}>
                  <div style={{flex:"1 1 260px"}}>
                    <div style={{display:"flex", alignItems:"center", gap:6, marginBottom:8}}>
                      <span style={{fontSize:13}}>🤖</span>
                      <span style={{fontSize:11, fontWeight:800, color:"#4ADE80"}}>جزء AI</span>
                    </div>
                    {unit.ai.map(p => <Item key={p.id} phase={p}/>)}
                  </div>
                  <div style={{width:1, background:"rgba(255,255,255,0.08)", alignSelf:"stretch"}}/>
                  <div style={{flex:"1 1 260px"}}>
                    <div style={{display:"flex", alignItems:"center", gap:6, marginBottom:8}}>
                      <span style={{fontSize:13}}>⚛️</span>
                      <span style={{fontSize:11, fontWeight:800, color:"#C084FC"}}>جزء Quantum</span>
                    </div>
                    {unit.quantum.map(p => <Item key={p.id} phase={p}/>)}
                  </div>
                </div>
              ) : unit.type === "single" ? (
                <>
                  <div style={{display:"flex", alignItems:"center", gap:6, marginBottom:8}}>
                    <span style={{fontSize:13}}>🤖</span>
                    <span style={{fontSize:11, fontWeight:800, color:"#4ADE80"}}>مسار AI</span>
                  </div>
                  {unit.ai.map(p => <Item key={p.id} phase={p}/>)}
                </>
              ) : (
                unit.items.map(p => <Item key={p.id} phase={p}/>)
              )}

              {/* checkpoint */}
              {checkpointsByUnit[unit.key] && (
                <div style={{
                  marginTop:10, background:`${checkpointsByUnit[unit.key].color}0C`,
                  border:`1px dashed ${checkpointsByUnit[unit.key].color}40`,
                  borderRadius:10, padding:"10px 13px"
                }}>
                  <div style={{fontSize:10, fontWeight:700, color:checkpointsByUnit[unit.key].color, marginBottom:6}}>
                    💼 Checkpoint نهاية الوحدة
                  </div>
                  <div style={{display:"flex", gap:5, flexWrap:"wrap"}}>
                    {checkpointsByUnit[unit.key].items.map((it,i) => (
                      <span key={i} style={{
                        background:"rgba(255,255,255,0.04)", border:`1px solid ${checkpointsByUnit[unit.key].color}25`,
                        color:"#AAA", fontSize:9.5, padding:"3px 9px", borderRadius:7
                      }}>{it}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Deferred SWE */}
        <div style={{marginTop:20}}>
          <div
            onClick={() => setShowDeferred(!showDeferred)}
            style={{
              background:"rgba(244,114,182,0.06)", border:"1px dashed rgba(244,114,182,0.35)",
              borderRadius:16, padding:"14px 18px", cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"space-between"
            }}
          >
            <div style={{display:"flex", alignItems:"center", gap:10}}>
              <span style={{fontSize:20}}>📦</span>
              <div>
                <div style={{fontSize:12, fontWeight:800, color:"#F472B6"}}>Software Engineering — مؤجل</div>
                <div style={{fontSize:10, color:"#8888A0", marginTop:2}}>DSA + أساسيات هندسة البرمجيات + الأمان — مهارات مساندة لـ AI والبحث</div>
              </div>
            </div>
            <span style={{fontSize:14, color:"#F472B6"}}>{showDeferred ? "▲" : "▼"}</span>
          </div>
          {showDeferred && (
            <div style={{
              marginTop:10, background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)",
              borderRadius:18, padding:16, animation:"fd .2s ease"
            }}>
              {deferredItems.map(p => <Item key={p.id} phase={p}/>)}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
