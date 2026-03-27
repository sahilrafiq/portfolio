import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

/* ─── DATA ───────────────────────────────────────────────── */
const skills = {
  "Languages":  [{ name:"Python",logo:"🐍"},{ name:"JavaScript",logo:"JS"},{ name:"SQL",logo:"🗃️"}],
  "Frontend":   [{ name:"React",logo:"⚛️"},{ name:"HTML",logo:"🌐"},{ name:"CSS",logo:"🎨"},{ name:"Bootstrap",logo:"🅱️"}],
  "Backend":    [{ name:"Django",logo:"🎸"},{ name:"FastAPI",logo:"⚡"},{ name:"REST APIs",logo:"🔌"}],
  "Database":   [{ name:"MySQL",logo:"🐬"},{ name:"SQLite",logo:"📦"},{ name:"Elasticsearch",logo:"🔍"}],
  "ML & AI":    [{ name:"TensorFlow",logo:"🧠"},{ name:"scikit-learn",logo:"📊"},{ name:"Pandas",logo:"🐼"},{ name:"NumPy",logo:"🔢"}],
  "Tools":      [{ name:"Git",logo:"📂"},{ name:"Docker",logo:"🐳"},{ name:"AWS",logo:"☁️"},{ name:"UiPath",logo:"🤖"},{ name:"Webflow",logo:"🌊"}],
};

const experience = [
  {
    title:"Frontend & Webflow Intern", company:"PROPELLD", period:"Apr 2024 – Jul 2024",
    description:[
      "Edited and optimized web content in Webflow for blog posts and college landing pages",
      "Restructured HTML tables for improved readability and performance",
      "Minimized inline CSS to enhance scalability",
      "Collaborated with teams for responsive, SEO-friendly web pages",
    ],
  },
  {
    title:"RPA Developer Intern", company:"BRISKBOLD AI & AUTOMATION", period:"Nov 2024 – Jan 2025",
    description:[
      "Developed and automated workflows using UiPath",
      "Built and tested automation scripts for real-world implementations",
      "Identified repetitive processes and designed automation solutions",
      "Enhanced problem-solving through end-to-end RPA project cycles",
    ],
  },
];

const projects = [
  {
    title:"Smart Fatigue Analysis Using Gait Sequences",
    period:"Dec 2023 – Apr 2024",
    description:"Computer vision project analyzing worker gait for fatigue detection with 84% accuracy using TensorFlow, MediaPipe and RNN.",
    tech:["Python","TensorFlow","MediaPipe","RNN","Django","Bootstrap"],
    contributions:["Data collection","Data cleaning","Frontend development"],
    icon:"🧠", lang:"Python", langColor:"#3572A5", github:null, featured:true,
  },
  {
    title:"Mess Management System",
    period:"Mar 2022 – Apr 2022",
    description:"Web-based system reducing manual processing time by 40% and delays by 35% using Django and Bootstrap.",
    tech:["Python","Django","JavaScript","Bootstrap","HTML","CSS"],
    contributions:["Frontend development","Data collection"],
    icon:"🍽️", lang:"Python", langColor:"#3572A5", github:null, featured:true,
  },
  {
    title:"beyond-blogs", period:"Updated Jan 2025",
    description:"AI-Powered Article Enhancement Platform that intelligently upgrades and rewrites blog content using machine learning.",
    tech:["Blade","AI","NLP","Laravel"],
    icon:"🤖", lang:"Blade", langColor:"#f7523f",
    github:"https://github.com/sahilrafiq/beyond-blogs", featured:false,
  },
  {
    title:"fullstack-task-manager", period:"Updated Nov 2025",
    description:"Full-stack web application with authentication, task management, search and filtering capabilities.",
    tech:["JavaScript","Node.js","Auth","Full Stack"],
    icon:"✅", lang:"JavaScript", langColor:"#f1e05a",
    github:"https://github.com/sahilrafiq/fullstack-task-manager", featured:false,
  },
  {
    title:"product-filter-cart", period:"Updated Nov 2025",
    description:"Dynamic Product Filter & Cart — E-commerce application built with React featuring real-time filtering and cart management.",
    tech:["React","JavaScript","E-Commerce","CSS"],
    icon:"🛒", lang:"JavaScript", langColor:"#f1e05a",
    github:"https://github.com/sahilrafiq/product-filter-cart", featured:false,
  },
  {
    title:"kanban-component", period:"Updated Nov 2025",
    description:"Interactive Kanban board component built with TypeScript — drag and drop task management system.",
    tech:["TypeScript","React","DnD","Component"],
    icon:"📋", lang:"TypeScript", langColor:"#3178c6",
    github:"https://github.com/sahilrafiq/kanban-component-sahilrafiq", featured:false,
  },
  {
    title:"prompt-engineering-assignment", period:"Updated Dec 2025",
    description:"Exploration of prompt engineering techniques and assignments for working effectively with large language models.",
    tech:["HTML","AI Prompting","LLM","JavaScript"],
    icon:"💬", lang:"HTML", langColor:"#e34c26",
    github:"https://github.com/sahilrafiq/prompt-engineering-assignment", featured:false,
  },
  {
    title:"portfolio", period:"Updated Nov 2025",
    description:"My professional portfolio website — built with React and JavaScript, deployed on Vercel.",
    tech:["JavaScript","React","CSS","Vercel"],
    icon:"🌐", lang:"JavaScript", langColor:"#f1e05a",
    github:"https://github.com/sahilrafiq/portfolio", featured:false,
  },
];

const certifications = [
  { name:"AI Upskilling Certificate: Technical Foundations", org:"Qualcomm Academy", date:"2025", color:"#3253DC" },
  { name:"Python with Data Science & Machine Learning",      org:"NIELIT",           date:"Jun 2022", color:"#7c6df0" },
  { name:"Generative AI Mastermind",                        org:"Outskill",          date:"Aug 2024", color:"#4fc3f7" },
  { name:"Full Stack Development",                          org:"Red Stag Labs",     date:"Jun 2023", color:"#a78bfa" },
  { name:"Artificial Intelligence",                         org:"Pantech ProEd",     date:"Oct 2022", color:"#7c6df0" },
  { name:"Data Science",                                    org:"Pantech ProEd",     date:"Jul 2022", color:"#4fc3f7" },
  { name:"Machine Learning",                                org:"Pantech ProEd",     date:"Jun 2022", color:"#a78bfa" },
  { name:"Agile Project Management",                        org:"HP LIFE",           date:"Feb 2026", color:"#7c6df0" },
  { name:"AI for Beginners",                                org:"HP LIFE",           date:"Feb 2026", color:"#4fc3f7" },
  { name:"Data Science & Analytics",                        org:"HP LIFE",           date:"Feb 2026", color:"#a78bfa" },
  { name:"Automation Developer Associate",                  org:"UiPath Academy",    date:"Dec 2024", color:"#7c6df0" },
  { name:"Automation Business Analyst Associate",           org:"UiPath Academy",    date:"Dec 2024", color:"#4fc3f7" },
];

const tickerItems = ["Machine Learning","React","Python","RPA Automation","Data Science","JavaScript","Django","UiPath","HTML & CSS","scikit-learn","Full Stack","TensorFlow"];

/* ─── HOOKS ──────────────────────────────────────────────── */
function useInView(ref, threshold=0.12){
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{ if(e.isIntersecting) setVisible(true); },{threshold});
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[ref,threshold]);
  return visible;
}

function useIsMobile(){
  const [mobile,setMobile]=useState(()=>typeof window!=='undefined'&&window.innerWidth<=768);
  useEffect(()=>{
    const check=()=>setMobile(window.innerWidth<=768);
    window.addEventListener('resize',check);
    return()=>window.removeEventListener('resize',check);
  },[]);
  return mobile;
}

/* ─── REVEAL ─────────────────────────────────────────────── */
function Reveal({children,delay=0}){
  const ref=useRef();
  const vis=useInView(ref);
  return(
    <div ref={ref} style={{opacity:vis?1:0,transform:vis?'translateY(0)':'translateY(28px)',transition:`opacity .7s ease ${delay}ms,transform .7s ease ${delay}ms`}}>
      {children}
    </div>
  );
}

function SectionLabel({num,text}){
  return <p style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.72rem',letterSpacing:'.14em',textTransform:'uppercase',color:'#7c6df0',marginBottom:'14px'}}>{num} — {text}</p>;
}

/* ─── CURSOR (desktop only) ──────────────────────────────── */
function Cursor({isMobile}){
  const dotRef=useRef(); const ringRef=useRef();
  const fx=useRef(0), fy=useRef(0);
  useEffect(()=>{
    if(isMobile) return;
    let mx=0,my=0;
    const move=e=>{ mx=e.clientX; my=e.clientY; if(dotRef.current){dotRef.current.style.left=mx+'px';dotRef.current.style.top=my+'px';} };
    document.addEventListener('mousemove',move);
    let raf;
    const animate=()=>{ fx.current+=(mx-fx.current)*.12; fy.current+=(my-fy.current)*.12; if(ringRef.current){ringRef.current.style.left=fx.current+'px';ringRef.current.style.top=fy.current+'px';} raf=requestAnimationFrame(animate); };
    animate();
    const big=()=>{ if(dotRef.current) dotRef.current.style.transform='translate(-50%,-50%) scale(2.5)'; if(ringRef.current) ringRef.current.style.transform='translate(-50%,-50%) scale(1.5)'; };
    const norm=()=>{ if(dotRef.current) dotRef.current.style.transform='translate(-50%,-50%) scale(1)'; if(ringRef.current) ringRef.current.style.transform='translate(-50%,-50%) scale(1)'; };
    document.querySelectorAll('a,button').forEach(el=>{ el.addEventListener('mouseenter',big); el.addEventListener('mouseleave',norm); });
    return()=>{ document.removeEventListener('mousemove',move); cancelAnimationFrame(raf); };
  },[isMobile]);
  if(isMobile) return null;
  const base={position:'fixed',pointerEvents:'none',borderRadius:'50%',zIndex:9999,transform:'translate(-50%,-50%)',top:0,left:0};
  return(<><div ref={dotRef} style={{...base,width:10,height:10,background:'#7c6df0',transition:'transform .15s'}}/><div ref={ringRef} style={{...base,width:36,height:36,border:'1.5px solid rgba(124,109,240,.45)',transition:'transform .3s',zIndex:9998}}/></>);
}

/* ─── TICKER ─────────────────────────────────────────────── */
function Ticker(){
  const items=[...tickerItems,...tickerItems];
  return(
    <div style={{overflow:'hidden',borderTop:'1px solid rgba(255,255,255,.06)',borderBottom:'1px solid rgba(255,255,255,.06)',padding:'13px 0',background:'#111118'}}>
      <div style={{display:'flex',width:'max-content',animation:'ticker 28s linear infinite'}}>
        {items.map((t,i)=>(
          <span key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'0 30px',fontFamily:"'JetBrains Mono',monospace",fontSize:'.74rem',color:'#6b6b80',letterSpacing:'.05em',whiteSpace:'nowrap'}}>
            <span style={{color:'#7c6df0',fontSize:'.45rem'}}>◆</span>{t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── CERT CAROUSEL ─────────────────────────────────────── */
function CertCarousel(){
  const doubled=[...certifications,...certifications];
  const trackRef=useRef(); const containerRef=useRef();
  const animOffset=useRef(0); const rafRef=useRef();
  const isDragging=useRef(false); const isHovered=useRef(false);
  const startX=useRef(0); const startOffset=useRef(0);
  const SPEED=0.5;

  useEffect(()=>{
    const tick=()=>{
      if(!isDragging.current&&!isHovered.current){
        animOffset.current+=SPEED;
        const half=trackRef.current?trackRef.current.scrollWidth/2:1;
        if(half>0&&animOffset.current>=half) animOffset.current-=half;
        if(trackRef.current) trackRef.current.style.transform=`translateX(${-animOffset.current}px)`;
      }
      rafRef.current=requestAnimationFrame(tick);
    };
    rafRef.current=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(rafRef.current);
  },[]);

  const doMove=(clientX)=>{
    const delta=startX.current-clientX;
    const half=trackRef.current?trackRef.current.scrollWidth/2:1;
    animOffset.current=((startOffset.current+delta)%half+half)%half;
    if(trackRef.current) trackRef.current.style.transform=`translateX(${-animOffset.current}px)`;
  };

  // Pointer (mouse)
  const onPointerDown=e=>{ if(e.pointerType==='touch') return; isDragging.current=true; startX.current=e.clientX; startOffset.current=animOffset.current; containerRef.current?.setPointerCapture(e.pointerId); };
  const onPointerMove=e=>{ if(!isDragging.current||e.pointerType==='touch') return; doMove(e.clientX); };
  const onPointerUp=()=>{ isDragging.current=false; };

  // Touch (mobile)
  const onTouchStart=e=>{ isDragging.current=true; startX.current=e.touches[0].clientX; startOffset.current=animOffset.current; };
  const onTouchMove=e=>{ if(!isDragging.current) return; e.preventDefault(); doMove(e.touches[0].clientX); };
  const onTouchEnd=()=>{ isDragging.current=false; };

  const cards=doubled.map((c,i)=>{
    const isQ=c.org==='Qualcomm Academy';
    const inner=(
      <div key={i} style={{flexShrink:0,minWidth:230,maxWidth:250,background:isQ?'rgba(50,83,220,.08)':'#0a0a0f',border:`1px solid ${isQ?'rgba(50,83,220,.35)':'rgba(255,255,255,.07)'}`,borderRadius:14,padding:'20px 22px',transition:'border-color .2s,transform .2s',userSelect:'none',WebkitUserSelect:'none'}}
        onMouseEnter={e=>{e.currentTarget.style.borderColor=c.color;e.currentTarget.style.transform='translateY(-5px)';}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor=isQ?'rgba(50,83,220,.35)':'rgba(255,255,255,.07)';e.currentTarget.style.transform='translateY(0)';}}>
        <p style={{fontFamily:"'JetBrains Mono',monospace",fontSize:'.63rem',letterSpacing:'.12em',textTransform:'uppercase',color:c.color,marginBottom:8}}>{c.org}</p>
        <p style={{fontSize:'.87rem',fontWeight:700,color:'#e8e8f0',lineHeight:1.3,marginBottom:6}}>{c.name}</p>
        <p style={{fontSize:'.68rem',color:'#3a3a50',fontFamily:"'JetBrains Mono',monospace"}}>{c.date}</p>
        {isQ&&<p style={{fontSize:'.66rem',color:'#7a9fff',fontFamily:"'JetBrains Mono',monospace",marginTop:10}}>qualcomm academy ↗</p>}
      </div>
    );
    return isQ
      ? <a key={i} href="https://academy.qualcomm.com/course-catalog/Program-Portal-AI-Upskilling-Certificate-Technical-Foundations" target="_blank" rel="noreferrer" style={{textDecoration:'none',display:'contents'}} onClick={e=>{ if(Math.abs(startX.current-(e.clientX||0))>8) e.preventDefault(); }}>{inner}</a>
      : inner;
  });

  return(
    <div ref={containerRef} style={{position:'relative',overflow:'hidden',marginTop:36,touchAction:'pan-y'}}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp}
      onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
      onMouseEnter={()=>{isHovered.current=true;}} onMouseLeave={()=>{isHovered.current=false;isDragging.current=false;}}>
      <div style={{position:'absolute',top:0,bottom:0,left:0,width:60,background:'linear-gradient(to right,#0a0a0f,transparent)',zIndex:2,pointerEvents:'none'}}/>
      <div style={{position:'absolute',top:0,bottom:0,right:0,width:60,background:'linear-gradient(to left,#0a0a0f,transparent)',zIndex:2,pointerEvents:'none'}}/>
      <div style={{position:'absolute',bottom:6,left:'50%',transform:'translateX(-50%)',fontFamily:"'JetBrains Mono',monospace",fontSize:'.56rem',color:'rgba(107,107,128,.35)',letterSpacing:'.08em',zIndex:3,pointerEvents:'none',whiteSpace:'nowrap'}}>drag to explore</div>
      <div ref={trackRef} style={{display:'flex',gap:14,width:'max-content',willChange:'transform',paddingBottom:26}}>{cards}</div>
    </div>
  );
}

/* ─── MAIN ───────────────────────────────────────────────── */
const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [openExp, setOpenExp] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({name:'',email:'',message:''});
  const [formStatus, setFormStatus] = useState('idle'); // idle | sending | success | error
  const isMobile = useIsMobile();

  const handleSend = async () => {
    if(!form.name.trim()||!form.email.trim()||!form.message.trim()){
      setFormStatus('error');
      setTimeout(()=>setFormStatus('idle'),3000);
      return;
    }
    setFormStatus('sending');
    try {
      // Load EmailJS if not already loaded
      if(!window.emailjs){
        await new Promise((res,rej)=>{
          const s=document.createElement('script');
          s.src='https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
          s.onload=res; s.onerror=rej;
          document.head.appendChild(s);
        });
      }
      window.emailjs.init('ECsKjLRRQhM8kQbgT'); // <-- replace with your EmailJS public key
      await window.emailjs.send('service_wmo96sm','template_k0fv2p8',{
        from_name: form.name,
        from_email: form.email,
        message: form.message,
        to_name: 'Sahil',
      });
      setFormStatus('success');
      setForm({name:'',email:'',message:''});
      setTimeout(()=>setFormStatus('idle'),5000);
    } catch(err){
      console.error(err);
      setFormStatus('error');
      setTimeout(()=>setFormStatus('idle'),4000);
    }
  };

  const A='#7c6df0', A3='#a78bfa';
  const S={
    bg:'#0a0a0f', surface:'#111118', surface2:'#1a1a24',
    border:'rgba(255,255,255,0.07)',
    accent:A, accent3:A3,
    text:'#e8e8f0', muted:'#6b6b80', dim:'#3a3a50',
    mono:"'JetBrains Mono',monospace", head:"'Plus Jakarta Sans',sans-serif",
    px: isMobile?20:56,
    secV: isMobile?70:100,
  };
  const px=`${S.px}px`;
  const secPad=`${S.secV}px ${px}`;

  useEffect(()=>{
    const fn=()=>setScrolled(window.scrollY>50);
    window.addEventListener('scroll',fn);
    return()=>window.removeEventListener('scroll',fn);
  },[]);

  useEffect(()=>{
    if(!menuOpen) return;
    const close=(e)=>{ setMenuOpen(false); };
    setTimeout(()=>document.addEventListener('click',close),10);
    return()=>document.removeEventListener('click',close);
  },[menuOpen]);

  const go=(sec)=>{ setActiveSection(sec); setMenuOpen(false); document.getElementById(sec)?.scrollIntoView({behavior:'smooth'}); };

  const navItems=['Home','About','Skills','Experience','Projects','Certifications','Contact'];

  const hov=(accent)=>({
    onMouseEnter:e=>{e.currentTarget.style.borderColor=accent||S.accent;e.currentTarget.style.transform='translateY(-3px)';},
    onMouseLeave:e=>{e.currentTarget.style.borderColor=S.border;e.currentTarget.style.transform='translateY(0)';},
  });

  return(
    <div style={{background:S.bg,color:S.text,fontFamily:S.head,overflowX:'hidden',cursor:isMobile?'auto':'none',minHeight:'100vh'}}>
      <Cursor isMobile={isMobile}/>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=JetBrains+Mono:wght@300;400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        body{cursor:${isMobile?'auto':'none'} !important;}
        a,button{cursor:${isMobile?'pointer':'none'} !important;}
        ::placeholder{color:#3a3a50;}
        input,textarea{font-family:'Plus Jakarta Sans',sans-serif !important; -webkit-appearance:none;}
        @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulseDot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.4)}}
        @keyframes menuSlide{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:#0a0a0f;}
        ::-webkit-scrollbar-thumb{background:#7c6df0;border-radius:2px;}
        @media(max-width:768px){
          nav .desk{display:none!important;}
        }
      `}</style>

      {/* ── NAV ── */}
      <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:500,display:'flex',alignItems:'center',justifyContent:'space-between',padding:scrolled?(isMobile?'11px 20px':'13px 56px'):(isMobile?'15px 20px':'20px 56px'),background:'rgba(10,10,15,.94)',backdropFilter:'blur(20px)',borderBottom:`1px solid ${S.border}`,transition:'padding .3s'}}>

        {/* Logo */}
        <a href="#home" onClick={e=>{e.preventDefault();go('home');}} style={{textDecoration:'none',display:'flex',alignItems:'center',gap:3,zIndex:510}}>
          <span style={{fontSize:'1.15rem',fontWeight:800,color:S.text,letterSpacing:'-.02em'}}>SR</span>
          <span style={{color:S.accent,fontSize:'1.15rem',fontWeight:800}}>.</span>
        </a>

        {/* Desktop links */}
        <div className="desk" style={{display:'flex',gap:30}}>
          {navItems.map(item=>(
            <button key={item} onClick={()=>go(item.toLowerCase())} style={{background:'none',border:'none',cursor:'none',fontFamily:S.mono,fontSize:'.72rem',fontWeight:500,letterSpacing:'.1em',textTransform:'uppercase',color:activeSection===item.toLowerCase()?S.accent:S.muted,transition:'color .2s'}}
            onMouseEnter={e=>e.target.style.color=S.text}
            onMouseLeave={e=>e.target.style.color=activeSection===item.toLowerCase()?S.accent:S.muted}>
              {item}
            </button>
          ))}
        </div>

        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <a href="https://github.com/sahilrafiq" target="_blank" rel="noreferrer" style={{padding:isMobile?'7px 14px':'9px 20px',background:S.accent,color:'#fff',borderRadius:40,fontSize:'.75rem',fontWeight:700,textDecoration:'none',transition:'background .2s'}}
          onMouseEnter={e=>e.target.style.background=S.accent3}
          onMouseLeave={e=>e.target.style.background=S.accent}>
            GitHub ↗
          </a>

          {/* Hamburger */}
          {isMobile&&(
            <button onClick={e=>{e.stopPropagation();setMenuOpen(o=>!o);}} style={{background:'none',border:`1px solid ${S.border}`,borderRadius:8,width:38,height:38,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:5,cursor:'pointer',padding:0}}>
              <span style={{display:'block',width:18,height:2,background:menuOpen?S.accent:S.text,transition:'all .25s',transformOrigin:'center',transform:menuOpen?'rotate(45deg) translate(0px,7px)':'none'}}/>
              <span style={{display:'block',width:18,height:2,background:S.text,transition:'opacity .25s',opacity:menuOpen?0:1}}/>
              <span style={{display:'block',width:18,height:2,background:menuOpen?S.accent:S.text,transition:'all .25s',transformOrigin:'center',transform:menuOpen?'rotate(-45deg) translate(0px,-7px)':'none'}}/>
            </button>
          )}
        </div>

        {/* Mobile dropdown */}
        {isMobile&&menuOpen&&(
          <div onClick={e=>e.stopPropagation()} style={{position:'absolute',top:'100%',left:0,right:0,background:'rgba(10,10,15,.97)',backdropFilter:'blur(20px)',borderBottom:`1px solid ${S.border}`,paddingBottom:16,animation:'menuSlide .2s ease forwards',zIndex:499}}>
            {navItems.map(item=>(
              <button key={item} onClick={()=>go(item.toLowerCase())} style={{display:'block',width:'100%',textAlign:'left',padding:'14px 24px',background:'none',border:'none',borderLeft:`3px solid ${activeSection===item.toLowerCase()?S.accent:'transparent'}`,cursor:'pointer',fontFamily:S.mono,fontSize:'.76rem',letterSpacing:'.1em',textTransform:'uppercase',color:activeSection===item.toLowerCase()?S.accent:S.muted,transition:'color .15s'}}>
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="home" style={{minHeight:'100vh',display:'flex',alignItems:'center',padding:isMobile?'96px 20px 60px':`120px 56px 80px`,position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',width:isMobile?280:600,height:isMobile?280:600,borderRadius:'50%',background:'rgba(124,109,240,.1)',filter:'blur(100px)',top:-80,right:-80,pointerEvents:'none'}}/>
        <div style={{position:'absolute',width:280,height:280,borderRadius:'50%',background:'rgba(79,195,247,.06)',filter:'blur(80px)',bottom:0,left:isMobile?-60:200,pointerEvents:'none'}}/>

        <div style={{position:'relative',zIndex:2,width:'100%',maxWidth:860}}>
          <div style={{display:'inline-flex',alignItems:'center',gap:8,padding:'6px 16px',border:`1px solid ${S.border}`,borderRadius:40,fontFamily:S.mono,fontSize:'.68rem',color:S.muted,marginBottom:24,animation:'fadeUp .8s ease forwards'}}>
            <span style={{width:7,height:7,background:'#22c55e',borderRadius:'50%',animation:'pulseDot 2s ease infinite'}}/>
            Available for Opportunities
          </div>

          <h1 style={{fontSize:isMobile?'clamp(2.8rem,13vw,4.2rem)':'clamp(3rem,8vw,6.5rem)',fontWeight:800,lineHeight:.95,letterSpacing:'-.04em',marginBottom:18,animation:'fadeUp .8s .08s ease both'}}>
            Sahil<br/><span style={{color:S.accent}}>Rafiq.</span>
          </h1>

          <h2 style={{fontSize:isMobile?'1rem':'1.3rem',fontWeight:600,color:'#9999b0',marginBottom:14,animation:'fadeUp .8s .14s ease both'}}>
            Machine Learning Engineer &amp; Web Developer
          </h2>

          <p style={{fontSize:isMobile?'.9rem':'1rem',lineHeight:1.78,color:S.muted,maxWidth:500,marginBottom:32,animation:'fadeUp .8s .2s ease both'}}>
            Passionate about leveraging AI/ML to solve real-world problems and crafting beautiful, functional web applications. Experienced in ML, Data Analysis, React, Django, and automation technologies.
          </p>

          <div style={{display:'flex',gap:10,flexWrap:'wrap',animation:'fadeUp .8s .26s ease both'}}>
            <button onClick={()=>go('contact')} style={{padding:'12px 26px',background:S.accent,color:'#fff',borderRadius:50,border:'none',fontFamily:S.head,fontWeight:700,fontSize:'.88rem',cursor:'pointer',transition:'all .2s'}}
            onMouseEnter={e=>{e.target.style.background=S.accent3;e.target.style.transform='translateY(-2px)';}}
            onMouseLeave={e=>{e.target.style.background=S.accent;e.target.style.transform='translateY(0)';}}>
              Get In Touch
            </button>
            <button onClick={()=>go('projects')} style={{padding:'12px 26px',border:`1px solid ${S.border}`,color:S.text,borderRadius:50,background:'none',fontFamily:S.head,fontWeight:600,fontSize:'.88rem',cursor:'pointer',transition:'all .2s'}}
            onMouseEnter={e=>{e.target.style.borderColor=S.accent;e.target.style.color=S.accent;}}
            onMouseLeave={e=>{e.target.style.borderColor=S.border;e.target.style.color=S.text;}}>
              View Projects
            </button>
          </div>

          <div style={{display:'flex',gap:9,marginTop:24,animation:'fadeUp .8s .32s ease both'}}>
            {[{icon:<Github size={18}/>,href:"https://github.com/sahilrafiq"},{icon:<Linkedin size={18}/>,href:"https://linkedin.com/in/sahil-rafiq"},{icon:<Mail size={18}/>,href:"mailto:sahilrafiq479@gmail.com"},{icon:<Phone size={18}/>,href:"tel:+917889718108"}].map((s,i)=>(
              <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{width:40,height:40,borderRadius:'50%',border:`1px solid ${S.border}`,display:'flex',alignItems:'center',justifyContent:'center',color:S.muted,textDecoration:'none',transition:'all .2s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=S.accent;e.currentTarget.style.color=S.accent;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=S.border;e.currentTarget.style.color=S.muted;}}>
                {s.icon}
              </a>
            ))}
          </div>

          <div style={{display:'flex',gap:isMobile?20:44,marginTop:44,paddingTop:36,borderTop:`1px solid ${S.border}`,flexWrap:'wrap',animation:'fadeUp .8s .38s ease both'}}>
            {[['5+','Years Learning'],['12+','Certifications'],['10+','GitHub Repos'],['84%','ML Accuracy']].map(([n,l])=>(
              <div key={l}>
                <div style={{fontSize:isMobile?'1.6rem':'2rem',fontWeight:800,letterSpacing:'-.03em'}}>{n.replace(/[+%]/,'')}<span style={{color:S.accent}}>{n.includes('+')?'+':n.includes('%')?'%':''}</span></div>
                <div style={{fontFamily:S.mono,fontSize:'.65rem',color:S.muted,letterSpacing:'.06em',textTransform:'uppercase',marginTop:3}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Ticker/>

      {/* ── ABOUT ── */}
      <section id="about" style={{padding:secPad}}>
        <Reveal><SectionLabel num="01" text="About"/>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',fontWeight:800,letterSpacing:'-.03em',lineHeight:1.05,marginBottom:40}}>Building at the intersection<br/>of code &amp; data</h2>
        </Reveal>
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 1fr',gap:isMobile?28:56,alignItems:'start'}}>
          <Reveal delay={80}>
            <p style={{color:S.muted,lineHeight:1.85,marginBottom:16,fontSize:'.94rem'}}>Computer Science graduate from BGSBU with hands-on experience in full-stack web development, ML, and RPA automation. I build production-ready systems — from polished frontends to intelligent ML pipelines.</p>
            <p style={{color:S.muted,lineHeight:1.85,marginBottom:16,fontSize:'.94rem'}}>I've worked with teams at Propelld and Briskbold AI, and I'm always looking for opportunities to ship great products and learn constantly.</p>
            <p style={{color:S.muted,lineHeight:1.85,fontSize:'.94rem'}}>📍 Srinagar, Jammu &amp; Kashmir, India</p>
          </Reveal>
          <Reveal delay={160}>
            {[{icon:'🎓',title:'B.Tech Computer Science',desc:'BGSBU University — CGPA 7.8/10. Focused on ML, Data Structures, and Software Engineering.'},{icon:'⚡',title:'Full Stack Developer',desc:'React, Django, REST APIs — comfortable building end-to-end, from UI to deployment.'},{icon:'🤖',title:'ML & Automation',desc:'TensorFlow, scikit-learn, UiPath RPA — applying intelligent automation to real-world challenges.'}].map((c,i)=>(
              <div key={i} style={{background:S.surface,border:`1px solid ${S.border}`,borderRadius:16,padding:'20px 22px',marginBottom:12,transition:'border-color .2s,transform .2s'}} {...hov()}>
                <div style={{fontSize:'1.4rem',marginBottom:10}}>{c.icon}</div>
                <h3 style={{fontWeight:700,fontSize:'.93rem',marginBottom:6}}>{c.title}</h3>
                <p style={{fontSize:'.82rem',color:S.muted,lineHeight:1.65}}>{c.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{padding:secPad,background:S.surface}}>
        <Reveal><SectionLabel num="02" text="Skills & Technologies"/>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',fontWeight:800,letterSpacing:'-.03em',lineHeight:1.05,marginBottom:44}}>Tools of the Trade</h2>
        </Reveal>
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr 1fr':'repeat(auto-fill,minmax(260px,1fr))',gap:14}}>
          {Object.entries(skills).map(([cat,items],ci)=>(
            <Reveal key={cat} delay={ci*50}>
              <div style={{background:S.bg,border:`1px solid ${S.border}`,borderRadius:16,padding:'20px 20px',transition:'border-color .2s',height:'100%'}}
              onMouseEnter={e=>e.currentTarget.style.borderColor=S.accent}
              onMouseLeave={e=>e.currentTarget.style.borderColor=S.border}>
                <h3 style={{fontSize:'.7rem',fontFamily:S.mono,letterSpacing:'.1em',textTransform:'uppercase',color:S.accent,marginBottom:14}}>{cat}</h3>
                <div style={{display:'flex',flexWrap:'wrap',gap:7}}>
                  {items.map(sk=>(
                    <div key={sk.name} style={{padding:'5px 12px',border:`1px solid ${S.border}`,borderRadius:40,fontSize:isMobile?'.75rem':'.78rem',color:S.muted,display:'flex',alignItems:'center',gap:5,transition:'all .2s'}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=S.accent;e.currentTarget.style.color=S.accent;}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=S.border;e.currentTarget.style.color=S.muted;}}>
                      <span style={{fontSize:'.8rem'}}>{sk.logo}</span>{sk.name}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{padding:secPad}}>
        <Reveal><SectionLabel num="03" text="Experience"/>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',fontWeight:800,letterSpacing:'-.03em',lineHeight:1.05,marginBottom:44}}>Work &amp; Internships</h2>
        </Reveal>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {experience.map((exp,i)=>(
            <Reveal key={i} delay={i*80}>
              <div style={{border:`1px solid ${openExp===i?S.accent:S.border}`,borderRadius:14,overflow:'hidden',transition:'border-color .2s'}}>
                <div onClick={()=>setOpenExp(openExp===i?null:i)} style={{display:'grid',gridTemplateColumns:'9px 1fr auto',alignItems:'center',gap:12,padding:isMobile?'16px 16px':'18px 22px',cursor:'pointer',background:S.surface,transition:'background .2s'}}
                onMouseEnter={e=>e.currentTarget.style.background=S.surface2}
                onMouseLeave={e=>e.currentTarget.style.background=S.surface}>
                  <span style={{width:8,height:8,borderRadius:'50%',background:S.accent,display:'block',flexShrink:0}}/>
                  <div>
                    <div style={{fontWeight:700,fontSize:isMobile?'.9rem':'.98rem'}}>{exp.title}</div>
                    <div style={{color:S.muted,fontSize:'.8rem',marginTop:2}}>{exp.company}</div>
                  </div>
                  <div style={{textAlign:'right',flexShrink:0}}>
                    <div style={{fontFamily:S.mono,fontSize:isMobile?'.58rem':'.63rem',color:S.dim}}>{exp.period}</div>
                    <div style={{color:S.accent,marginTop:4,fontSize:'.72rem'}}>{openExp===i?'▲':'▼'}</div>
                  </div>
                </div>
                <div style={{maxHeight:openExp===i?400:0,overflow:'hidden',transition:'max-height .4s ease',background:S.surface2}}>
                  <div style={{padding:isMobile?'12px 16px 18px 32px':'14px 22px 22px 44px'}}>
                    {exp.description.map((d,di)=>(
                      <p key={di} style={{color:S.muted,fontSize:'.84rem',lineHeight:1.7,display:'flex',alignItems:'start',gap:8,marginBottom:6}}>
                        <span style={{color:S.accent,marginTop:1,flexShrink:0}}>▹</span>{d}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{padding:secPad,background:S.surface}}>
        <Reveal>
          <SectionLabel num="04" text="Projects"/>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,3.2rem)',fontWeight:800,letterSpacing:'-.04em',lineHeight:1.05,marginBottom:10}}>Things I've<br/><span style={{color:S.accent}}>Built</span></h2>
          <p style={{fontSize:'.93rem',color:S.muted,maxWidth:460,lineHeight:1.65,marginBottom:40}}>A mix of academic projects and open-source work — from ML systems to full-stack web apps.</p>
        </Reveal>

        {/* Featured */}
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'repeat(auto-fill,minmax(380px,1fr))',gap:16,marginBottom:16}}>
          {projects.filter(p=>p.featured).map((p,i)=>(
            <Reveal key={i} delay={i*80}>
              <div style={{background:S.bg,border:`1px solid ${S.border}`,borderRadius:18,padding:isMobile?'22px':'26px',position:'relative',overflow:'hidden',transition:'border-color .25s,transform .25s'}} {...hov()}>
                <div style={{position:'absolute',top:-40,right:-40,width:150,height:150,borderRadius:'50%',background:`radial-gradient(circle,${S.accent}15,transparent 70%)`,pointerEvents:'none'}}/>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'start',marginBottom:14}}>
                  <div style={{display:'flex',alignItems:'center',gap:9}}>
                    <span style={{fontSize:'1.5rem'}}>{p.icon}</span>
                    <span style={{padding:'3px 9px',background:'rgba(124,109,240,.12)',border:'1px solid rgba(124,109,240,.25)',borderRadius:20,fontFamily:S.mono,fontSize:'.57rem',color:S.accent,letterSpacing:'.08em'}}>FEATURED</span>
                  </div>
                  <span style={{fontFamily:S.mono,fontSize:'.61rem',color:S.dim}}>{p.period}</span>
                </div>
                <h3 style={{fontWeight:800,fontSize:isMobile?'.95rem':'1.05rem',marginBottom:10,lineHeight:1.25,letterSpacing:'-.02em'}}>{p.title}</h3>
                <p style={{fontSize:'.84rem',color:S.muted,lineHeight:1.7,marginBottom:16}}>{p.description}</p>
                <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:16}}>
                  {p.tech.map(t=>(<span key={t} style={{padding:'4px 10px',border:`1px solid ${S.border}`,borderRadius:20,fontSize:'.65rem',fontFamily:S.mono,color:S.dim}}>{t}</span>))}
                </div>
                {p.contributions&&(
                  <div style={{display:'flex',alignItems:'center',gap:7,flexWrap:'wrap',paddingTop:14,borderTop:`1px solid ${S.border}`}}>
                    <span style={{fontFamily:S.mono,fontSize:'.6rem',color:S.accent,letterSpacing:'.08em',textTransform:'uppercase',flexShrink:0}}>my role</span>
                    {p.contributions.map(c=>(<span key={c} style={{padding:'3px 10px',background:'rgba(124,109,240,.08)',border:'1px solid rgba(124,109,240,.2)',borderRadius:20,fontSize:'.65rem',fontFamily:S.mono,color:'#a78bfa'}}>{c}</span>))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* GitHub repos */}
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'repeat(auto-fill,minmax(260px,1fr))',gap:12}}>
          {projects.filter(p=>!p.featured).map((p,i)=>(
            <Reveal key={i} delay={i*50}>
              <a href={p.github} target="_blank" rel="noreferrer" style={{textDecoration:'none',display:'block',height:'100%'}}>
                <div style={{background:S.bg,border:`1px solid ${S.border}`,borderRadius:16,padding:isMobile?'20px':'22px',height:'100%',transition:'border-color .22s,transform .22s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=S.accent;e.currentTarget.style.transform='translateY(-4px)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=S.border;e.currentTarget.style.transform='translateY(0)';}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:11}}>
                    <span style={{fontSize:'1.25rem'}}>{p.icon}</span>
                    <span style={{color:S.dim,fontSize:'.95rem'}}>↗</span>
                  </div>
                  <h3 style={{fontWeight:700,fontSize:'.9rem',marginBottom:7,lineHeight:1.3,color:'#e8e8f0'}}>{p.title}</h3>
                  <p style={{fontSize:'.79rem',color:S.muted,lineHeight:1.65,marginBottom:14}}>{p.description}</p>
                  <div style={{display:'flex',flexWrap:'wrap',gap:5,marginBottom:12}}>
                    {p.tech.map(t=>(<span key={t} style={{padding:'3px 8px',border:`1px solid ${S.border}`,borderRadius:20,fontSize:'.62rem',fontFamily:S.mono,color:S.dim}}>{t}</span>))}
                  </div>
                  <div style={{display:'flex',alignItems:'center',gap:5}}>
                    <span style={{width:9,height:9,borderRadius:'50%',background:p.langColor,display:'inline-block'}}/>
                    <span style={{fontFamily:S.mono,fontSize:'.63rem',color:S.dim}}>{p.lang}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <div style={{textAlign:'center',marginTop:36}}>
          <a href="https://github.com/sahilrafiq" target="_blank" rel="noreferrer" style={{display:'inline-flex',alignItems:'center',gap:9,padding:'11px 26px',border:`1px solid ${S.border}`,borderRadius:50,color:S.text,textDecoration:'none',fontWeight:600,fontSize:'.86rem',transition:'all .2s'}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor=S.accent;e.currentTarget.style.color=S.accent;}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=S.border;e.currentTarget.style.color=S.text;}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            View all repos on GitHub
          </a>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" style={{padding:isMobile?'70px 0':'100px 0'}}>
        <div style={{padding:`0 ${px}`}}>
          <Reveal>
            <SectionLabel num="05" text="Certifications"/>
            <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',fontWeight:800,letterSpacing:'-.03em',lineHeight:1.05,marginBottom:8}}>Credentials &amp; Learning</h2>
            <p style={{fontSize:'.93rem',color:S.muted,maxWidth:480,lineHeight:1.65}}>Verified certifications from globally recognized institutions across AI, Data Science, RPA, and Full Stack development.</p>
          </Reveal>
        </div>
        <CertCarousel/>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{padding:secPad,background:S.surface}}>
        <div style={{display:'grid',gridTemplateColumns:isMobile?'1fr':'1fr 1fr',gap:isMobile?36:80,alignItems:'start'}}>
          <Reveal>
            <SectionLabel num="06" text="Contact"/>
            <h2 style={{fontSize:'clamp(1.8rem,4vw,3rem)',fontWeight:800,letterSpacing:'-.03em',lineHeight:1.05,marginBottom:14}}>Let's Build Something<br/>Together</h2>
            <p style={{fontSize:'.93rem',color:S.muted,lineHeight:1.65,marginBottom:28,maxWidth:380}}>Open to full-time roles, freelance projects, and internship opportunities. Don't hesitate to reach out!</p>
            {[
              {icon:<Mail size={17}/>,label:'Email',val:'sahilrafiq479@gmail.com',href:'mailto:sahilrafiq479@gmail.com'},
              {icon:<Phone size={17}/>,label:'Phone',val:'+91 7889718108',href:'tel:+917889718108'},
              {icon:<Linkedin size={17}/>,label:'LinkedIn',val:'linkedin.com/in/sahil-rafiq',href:'https://linkedin.com/in/sahil-rafiq'},
              {icon:<Github size={17}/>,label:'GitHub',val:'github.com/sahilrafiq',href:'https://github.com/sahilrafiq'},
            ].map((c,i)=>(
              <a key={i} href={c.href} target="_blank" rel="noreferrer" style={{display:'flex',alignItems:'center',gap:12,padding:'13px 16px',border:`1px solid ${S.border}`,borderRadius:12,textDecoration:'none',color:S.text,background:S.bg,marginBottom:10,transition:'all .2s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=S.accent;if(!isMobile)e.currentTarget.style.transform='translateX(5px)';}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=S.border;e.currentTarget.style.transform='translateX(0)';}}>
                <div style={{width:34,height:34,background:'rgba(124,109,240,.12)',borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',color:S.accent,flexShrink:0}}>{c.icon}</div>
                <div style={{minWidth:0}}>
                  <strong style={{display:'block',fontSize:'.84rem',fontWeight:700}}>{c.label}</strong>
                  <span style={{fontSize:'.7rem',color:S.muted,fontFamily:S.mono,wordBreak:'break-all'}}>{c.val}</span>
                </div>
              </a>
            ))}
          </Reveal>

          <Reveal delay={100}>
            <div style={{display:'flex',flexDirection:'column',gap:10}}>
              <input
                placeholder="Your Name"
                value={form.name}
                onChange={e=>setForm(f=>({...f,name:e.target.value}))}
                style={{background:S.bg,border:`1px solid ${S.border}`,borderRadius:10,padding:'13px 15px',color:S.text,fontSize:'.9rem',outline:'none',transition:'border-color .2s',width:'100%'}}
                onFocus={e=>e.target.style.borderColor=S.accent}
                onBlur={e=>e.target.style.borderColor=S.border}
              />
              <input
                placeholder="Your Email"
                type="email"
                value={form.email}
                onChange={e=>setForm(f=>({...f,email:e.target.value}))}
                style={{background:S.bg,border:`1px solid ${S.border}`,borderRadius:10,padding:'13px 15px',color:S.text,fontSize:'.9rem',outline:'none',transition:'border-color .2s',width:'100%'}}
                onFocus={e=>e.target.style.borderColor=S.accent}
                onBlur={e=>e.target.style.borderColor=S.border}
              />
              <textarea
                placeholder="Tell me about your project or opportunity..."
                value={form.message}
                onChange={e=>setForm(f=>({...f,message:e.target.value}))}
                style={{background:S.bg,border:`1px solid ${S.border}`,borderRadius:10,padding:'13px 15px',color:S.text,fontSize:'.9rem',outline:'none',minHeight:110,resize:'vertical',transition:'border-color .2s',width:'100%'}}
                onFocus={e=>e.target.style.borderColor=S.accent}
                onBlur={e=>e.target.style.borderColor=S.border}
              />

              {/* Status messages */}
              {formStatus==='success' && (
                <div style={{padding:'11px 15px',background:'rgba(34,197,94,.1)',border:'1px solid rgba(34,197,94,.25)',borderRadius:10,color:'#4ade80',fontSize:'.84rem',fontFamily:S.mono}}>
                  ✓ Message sent! I'll get back to you soon.
                </div>
              )}
              {formStatus==='error' && (
                <div style={{padding:'11px 15px',background:'rgba(239,68,68,.1)',border:'1px solid rgba(239,68,68,.25)',borderRadius:10,color:'#f87171',fontSize:'.84rem',fontFamily:S.mono}}>
                  {(!form.name.trim()||!form.email.trim()||!form.message.trim())
                    ? '✗ Please fill in all fields.'
                    : '✗ Something went wrong. Try emailing directly.'}
                </div>
              )}

              <button
                onClick={handleSend}
                disabled={formStatus==='sending'}
                style={{
                  padding:13,
                  background:formStatus==='sending'?'rgba(124,109,240,.5)':S.accent,
                  color:'#fff',border:'none',borderRadius:10,
                  fontFamily:S.head,fontSize:'.9rem',fontWeight:700,
                  cursor:formStatus==='sending'?'not-allowed':'pointer',
                  transition:'all .2s',opacity:formStatus==='sending'?.7:1,
                }}
                onMouseEnter={e=>{ if(formStatus!=='sending'){e.target.style.background=S.accent3;e.target.style.transform='translateY(-2px)';} }}
                onMouseLeave={e=>{ e.target.style.background=formStatus==='sending'?'rgba(124,109,240,.5)':S.accent;e.target.style.transform='translateY(0)'; }}
              >
                {formStatus==='sending' ? 'Sending…' : 'Send Message →'}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{padding:isMobile?`20px ${px}`:`26px 56px`,borderTop:`1px solid ${S.border}`,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
        <span style={{fontFamily:S.mono,fontSize:'.7rem',color:S.dim}}>© 2025 Sahil Rafiq · Made with ❤️ from Srinagar, India</span>
        <div style={{display:'flex',gap:18}}>
          {[['GitHub','https://github.com/sahilrafiq'],['LinkedIn','https://linkedin.com/in/sahil-rafiq'],['Top ↑','#home']].map(([t,h])=>(
            <a key={t} href={h} target={h.startsWith('http')?'_blank':'_self'} rel="noreferrer" style={{fontFamily:S.mono,fontSize:'.7rem',color:S.dim,textDecoration:'none',transition:'color .2s'}}
            onMouseEnter={e=>e.target.style.color=S.accent}
            onMouseLeave={e=>e.target.style.color=S.dim}>{t}</a>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;