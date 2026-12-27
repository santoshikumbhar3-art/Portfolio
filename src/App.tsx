import {useEffect,useRef,useState,ReactNode} from "react";
import {motion,animate,useInView,useScroll,useTransform,useReducedMotion,AnimatePresence} from "framer-motion";
import {Github,Linkedin,Mail,Menu,X,Code2,Layout,Server,Database,Brain,Wrench} from "lucide-react";
import {links,projects,skills,Project} from "./data";
const ext={target:"_blank",rel:"noopener noreferrer"};
const nav=["about","skills","projects","open-source","internships","freelance","contact"];
const icons=[Code2,Layout,Server,Database,Brain,Wrench];

function Btn({children,href,onClick,ghost,...p}:{children:ReactNode;href?:string;onClick?:(e:React.MouseEvent)=>void;ghost?:boolean;target?:string;rel?:string}){
 const [o,set]=useState({x:0,y:0});const still=useReducedMotion();
 const move=(e:React.MouseEvent<HTMLElement>)=>{if(still)return;const r=e.currentTarget.getBoundingClientRect();set({x:(e.clientX-r.left-r.width/2)*.2,y:(e.clientY-r.top-r.height/2)*.3})};
 const M:any=href?motion.a:motion.button;
 return <M {...p} href={href} onClick={onClick} className={ghost?"btn ghost":"btn"} animate={o} whileTap={{scale:.96}} onMouseMove={move} onMouseLeave={()=>set({x:0,y:0})}>{children}</M>;
}
function Resume(){
 const [msg,setMsg]=useState("");
 const get=async()=>{try{const r=await fetch(links.resume,{method:"HEAD"});
  if(r.ok&&r.headers.get("content-type")?.includes("pdf")){const a=document.createElement("a");a.href=links.resume;a.download="";a.click();return}}catch{}
  setMsg("Resume not uploaded yet. Please email me for a copy.")};
 return <><Btn ghost onClick={get}>Download Resume</Btn>{msg&&<span role="status" className="w-full muted">{msg}</span>}</>;
}
const Sec=({id,title,children}:{id:string;title:string;children:ReactNode})=>
 <motion.section id={id} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} className="wrap py-20 scroll-mt-12"><h2>{title}</h2>{children}</motion.section>;
function Count({to,label,pre=""}:{to:number;label:string;pre?:string}){
 const ref=useRef<HTMLDivElement>(null),seen=useInView(ref,{once:true}),[n,set]=useState(0),still=useReducedMotion();
 useEffect(()=>{if(!seen)return;if(still){set(to);return}const c=animate(0,to,{duration:1.4,onUpdate:v=>set(Math.round(v))});return()=>c.stop()},[seen]);
 return <div ref={ref} className="card"><b className="grad text-4xl">{pre}{n}</b><p className="muted">{label}</p></div>;
}
const Socials=()=><div className="flex gap-4">
 <a href={links.github} {...ext} aria-label="GitHub"><Github/></a><a href={links.linkedin} {...ext} aria-label="LinkedIn"><Linkedin/></a><a href={"mailto:"+links.email} aria-label="Email"><Mail/></a></div>;
const Fiverr=()=>links.fiverr?<Btn ghost href={links.fiverr} {...ext}>Fiverr profile</Btn>:<span className="chip">Fiverr profile coming soon</span>;
const go=(id:string)=>()=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});

export default function App(){
 const [loading,setLoading]=useState(()=>{try{return !sessionStorage.getItem("seen")}catch{return true}});
 const [active,setActive]=useState(""),[menu,setMenu]=useState(false),[role,setRole]=useState(0),[cat,setCat]=useState("Programming"),[tip,setTip]=useState(""),[open,setOpen]=useState<Project|null>(null);
 const dlg=useRef<HTMLDialogElement>(null);
 const {scrollYProgress,scrollY}=useScroll(),drift=useTransform(scrollY,[0,1200],[0,220]);
 const roles=["AI Enthusiast","Software Developer","Computer Engineering Student","Open Source Contributor"];
 useEffect(()=>{const t=setTimeout(()=>{setLoading(false);try{sessionStorage.setItem("seen","1")}catch{}},1500);
  const r=setInterval(()=>setRole(v=>(v+1)%4),2600);
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:"-45% 0px -50% 0px"});
  document.querySelectorAll("section[id]").forEach(s=>io.observe(s));
  return()=>{clearTimeout(t);clearInterval(r);io.disconnect()}},[]);
 useEffect(()=>{if(open)dlg.current?.showModal()},[open]);
 const chars=(s:string,d=0)=><span aria-label={s} role="text">{s.split(" ").map((w,i)=><span aria-hidden key={i} className="inline-block whitespace-nowrap mr-[.25em]">{[...w].map((c,j)=><motion.span key={j} className="inline-block grad" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:d+(i*7+j)*.035}}>{c}</motion.span>)}</span>)}</span>;
 return <div onPointerMove={e=>{const s=document.documentElement.style;s.setProperty("--x",e.clientX+"px");s.setProperty("--y",e.clientY+"px")}}>
  <AnimatePresence>{loading&&<motion.div className="loader" exit={{opacity:0}}><p className="text-3xl font-extrabold">{chars("Santoshi Kumbhar")}</p></motion.div>}</AnimatePresence>
  <div aria-hidden className="bg"><motion.i style={{y:drift}} className="orb a"/><motion.i style={{y:drift}} className="orb b"/>{Array.from({length:18},(_,i)=><span key={i} style={{left:(i*37)%100+"%",top:(i*53)%100+"%",animationDelay:-i+"s"}}/>)}</div>
  <motion.div className="progress" style={{scaleX:scrollYProgress}}/>
  <header><nav className="wrap flex items-center justify-between py-3"><a href="#home" className="font-bold">SK</a>
   <button className="lg:hidden" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
   <ul className={(menu?"flex":"hidden")+" menu lg:flex"}>{nav.map(n=><li key={n}><a href={"#"+n} onClick={()=>setMenu(false)} className={active===n?"on":""}>{n.replace("-"," ")}</a></li>)}</ul></nav></header>
  <main>
  <section id="home" className="wrap min-h-screen flex flex-col justify-center gap-5 pt-16">
   {!loading&&<><p className="text-xl font-semibold tracking-wide">SANTOSHI KUMBHAR</p>
   <h1>{chars("Building Intelligent Experiences Through Code.")}</h1>
   <p className="muted max-w-xl">Exploring the intersection of Artificial Intelligence, Software Engineering and Innovation. Computer Engineering student in Nashik, India.</p>
   <motion.p key={role} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="text-violet-300 text-lg">{roles[role]}</motion.p>
   <div className="flex flex-wrap gap-3"><Btn onClick={go("projects")}>Explore My Work</Btn><Resume/><Btn ghost onClick={go("contact")}>Let's Connect</Btn></div><Socials/>
   <a href="#about" aria-label="Scroll to About" className="scroll"/></>}
  </section>
  <Sec id="about" title="About me"><div className="grid md:grid-cols-[220px_1fr] gap-8">
   <div className="photo" role="img" aria-label="Photo placeholder">SK</div>
   <div className="space-y-4"><p>I'm Santoshi, a Computer Engineering student interested in artificial intelligence, software development and building technology that solves real problems.</p>
   <p>My journey involves experimenting with software, developing practical projects, exploring AI technologies and contributing to open-source communities.</p>
   <p>I believe in learning by building, solving problems and continuously improving as an engineer.</p>
   <dl className="grid sm:grid-cols-2 gap-4">{[["Education","BE Computer Engineering, Guru Gobind Singh College of Engineering and Research Centre, Savitribai Phule Pune University"],["Interests","AI, machine learning, software and backend development"],["Career goal","Contribute to real engineering and R&D work, starting with an internship"],["Open source","GirlScript Summer of Code contributor"]].map(([k,v])=><div key={k} className="card"><dt className="font-semibold">{k}</dt><dd className="muted">{v}</dd></div>)}</dl></div></div></Sec>
  <Sec id="skills" title="Technical skills"><div className="flex flex-wrap gap-2 mb-6">{Object.keys(skills).map((k,i)=>{const I=icons[i];return <button key={k} aria-pressed={cat===k} onClick={()=>{setCat(k);setTip("")}} className="chip"><I size={16}/>{k}</button>})}</div>
   <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{skills[cat].map(([s,d])=><motion.button layout key={s} whileHover={{y:-4}} className="card text-left" aria-expanded={tip===s} onClick={()=>setTip(tip===s?"":s)}><b>{s}</b>{tip===s&&<p className="muted">{d}</p>}</motion.button>)}</div></Sec>
  <Sec id="projects" title="Featured projects"><p className="muted mb-4">Swipe or scroll sideways, then open a case study.</p><div className="rail">{projects.map((p,i)=><article key={p.name} className="card project">
   <div className="thumb" style={{filter:`hue-rotate(${i*25}deg)`}} aria-hidden>{p.name}</div><h3>{p.name}</h3><p className="muted">{p.text}</p>
   <div className="flex flex-wrap gap-2">{p.stack.map(s=><span className="chip" key={s}>{s}</span>)}</div>
   <div className="flex flex-wrap gap-3 mt-auto"><Btn onClick={()=>setOpen(p)}>Case study</Btn>{p.repo&&<Btn ghost href={p.repo} {...ext}>GitHub</Btn>}{p.live&&<Btn ghost href={p.live} {...ext}>Live demo</Btn>}</div></article>)}</div></Sec>
  <Sec id="open-source" title="Open-source contributions"><p className="mb-6 max-w-2xl">In GirlScript Summer of Code, I work with other people's code, respond to review and ship changes that others depend on. That is practice for working on an engineering team.</p>
   <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"><Count to={188} pre="#" label="Rank"/><Count to={46} label="Merged PRs"/><Count to={4} label="Projects"/><Count to={13} label="Badges"/></div><Btn href={links.github} {...ext}>View GitHub profile</Btn></Sec>
  <Sec id="certifications" title="Certifications and learning"><div className="grid sm:grid-cols-2 gap-3">{[{n:"Google AI Essentials Specialization",url:"",date:""},{n:"Deloitte Australia Technology Job Simulation",url:"",date:""}].map(c=><div key={c.n} className="card"><h3>{c.n}</h3>{c.date&&<p className="muted">{c.date}</p>}{c.url&&<a href={c.url} {...ext}>View credential</a>}</div>)}</div></Sec>
  <Sec id="internships" title="Let's Build Something Meaningful."><p className="max-w-2xl mb-4">I am actively interested in internship opportunities where I can contribute to real engineering projects, learn from experienced developers and grow through practical problem-solving.</p>
   <div className="flex flex-wrap gap-2 mb-6">{["AI/ML","Software Development","Software Engineering","AI Engineering","Backend Development"].map(r=><span key={r} className="chip">{r} Intern</span>)}</div>
   <div className="flex flex-wrap gap-3"><Resume/><Btn ghost href={links.github} {...ext}>View GitHub</Btn><Btn ghost href={links.linkedin} {...ext}>Connect on LinkedIn</Btn><Btn href={"mailto:"+links.email}>Email me</Btn></div></Sec>
  <Sec id="freelance" title="Freelance services"><p className="mb-6">Have an idea? Let's turn it into a working product.</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">{["Responsive websites","Landing pages","Frontend development","Business websites","Improvements and bug fixes"].map(s=><div key={s} className="card">{s}</div>)}</div><Fiverr/></Sec>
  <Sec id="contact" title="Have an Interesting Idea? Let's Build It."><p className="max-w-2xl mb-6">Whether you're looking for an enthusiastic engineering intern, a developer for your next project, or someone passionate about technology, I'd love to connect.</p>
   <div className="flex flex-wrap items-center gap-4"><Btn href={"mailto:"+links.email}>{links.email}</Btn><Socials/><Fiverr/></div><p className="grad text-2xl font-extrabold mt-16">THANK YOU FOR EXPLORING MY WORK.</p></Sec>
  </main>
  <footer className="wrap py-8 muted">Santoshi Kumbhar, AI and Software Developer</footer>
  {open&&<dialog ref={dlg} onClose={()=>setOpen(null)} aria-label={open.name}><button autoFocus aria-label="Close" className="float-right" onClick={()=>dlg.current?.close()}><X/></button><h3>{open.name}</h3>
   {([["Overview",open.text],["Problem",open.problem],["Solution",open.solution],["Technology",open.stack.join(", ")],["Highlights",open.points.join(". ")],["Architecture",open.architecture],["My role",open.role],["Challenges",open.challenges],["Key learnings",open.learnings]] as const).map(([k,v])=>v&&<div key={k} className="mt-4"><h4 className="font-semibold">{k}</h4><p className="muted">{v}</p></div>)}
   {open.screenshots?.map(s=><img key={s} src={s} alt={open.name+" screenshot"} loading="lazy" className="mt-4 rounded-lg"/>)}
   <div className="flex gap-3 mt-6">{open.repo&&<Btn href={open.repo} {...ext}>GitHub</Btn>}{open.live&&<Btn ghost href={open.live} {...ext}>Live demo</Btn>}</div></dialog>}
 </div>;
}
