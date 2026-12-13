import {motion,useReducedMotion,useScroll,useTransform} from 'framer-motion';
import {useRef} from 'react';
import {ArrowDown,ArrowRight,Download,Mail} from 'lucide-react';
import {student} from '../data';
export function Hero(){
 const ref=useRef<HTMLElement>(null);const reduce=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 const scale=useTransform(scrollYProgress,[0,1],[1,.78]);
 const y=useTransform(scrollYProgress,[0,1],[0,-42]);
 const opacity=useTransform(scrollYProgress,[0,.65,1],[1,1,.65]);
 const gridOpacity=useTransform(scrollYProgress,[0,1],[.85,.15]);
 return <section ref={ref} className="portrait-hero" aria-labelledby="hero-title"><div className="portrait-stage">
 <motion.div aria-hidden="true" className="portrait-grid" style={reduce?undefined:{opacity:gridOpacity}}/><div className="portrait-halo" aria-hidden="true"/>
 <div className="portrait-stage-inner"><div className="portrait-intro"><p className="eyebrow"><i className="dot"/> B.Tech · AI &amp; DS</p><h1 id="hero-title" className="gold-text">{student.name}</h1><p className="portrait-role">Artificial Intelligence &amp; Data Science</p><div className="portrait-rule"/><p className="muted small">{student.college}</p></div>
 <motion.div className="portrait-motion" style={reduce?undefined:{scale,y,opacity}}><div className="portrait-frame"><div className="portrait-orbit"/><div className="portrait-viewport">{student.portrait?<img className="portrait-image" src={student.portrait} alt={`Portrait of ${student.name}`} width={420} height={530} fetchPriority="high"/>:<div className="empty-portrait" role="img" aria-label="Empty portrait placeholder; photo not provided"><div className="empty-outline"/><span>PHOTO PLACEHOLDER</span><small>No photo added</small></div>}<div className="portrait-scanlines"/><div className="portrait-sweep"/></div><span className="portrait-marker left">01 / PROFILE</span><span className="portrait-marker right">AI · DS</span></div></motion.div>
 <div className="portrait-summary"><p className="eyebrow">Building with purpose</p><h2>Turning curiosity into <em>real solutions.</em></h2><p className="muted">{student.tagline}</p><div className="portrait-actions"><a className="button gold" href="#projects">View projects <ArrowRight size={16}/></a>{student.resume?<a className="text-link" href={student.resume} download><Download size={16}/> Download résumé</a>:<span className="muted small"><Download size={15}/> Résumé not added</span>}<a className="text-link" href="#contact"><Mail size={16}/> Contact</a></div></div></div>
 <div className="portrait-stage-bottom"><span className="portrait-index">01 — Introduction</span><a className="scroll-link" href="#about"><ArrowDown size={16}/> Explore my portfolio</a><div className="portrait-progress"><motion.span style={reduce?{scaleX:1}:{scaleX:scrollYProgress}}/></div></div></div></section>;
}
