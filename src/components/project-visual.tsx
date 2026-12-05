import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease, usePointerDepth } from './motion';
import type { Project } from "@/lib/content";
export function ProjectVisual({ project, className = "" }: { project: Project; className?: string }) {
 const ref = useRef<HTMLDivElement>(null);
 const reduced = useReducedMotion();
 const visible = useInView(ref, {once:true,amount:.1});
 const depth = usePointerDepth(5);
 const {scrollYProgress} = useScroll({target:ref,offset:['start end','end start']});
 const gridY = useTransform(scrollYProgress,[0,1],reduced?[0,0]:[-22,22]);
 const symbolY = useTransform(scrollYProgress,[0,1],reduced?[0,0]:[18,-18]);
 const symbolX = useTransform(depth.x,v=>v*20);
 return <div ref={ref} className={`project-art art-${project.visual} project-depth relative aspect-[16/10] overflow-hidden ${className}`} aria-label={`${project.title} ${project.screenshot?'website screenshot':'title artwork'}`} onPointerMove={depth.onPointerMove} onPointerLeave={depth.onPointerLeave} data-testid="project-visual">
  <motion.div className="absolute inset-0" initial={{clipPath:reduced?'inset(0%)':'inset(0 100% 0 0)'}} animate={{clipPath:visible||reduced?'inset(0%)':'inset(0 100% 0 0)'}} transition={{duration:reduced?0:1.2,ease}}>
   {project.screenshot ? <motion.img src={project.screenshot.url} alt={project.screenshot.alt} width={1366} height={768} loading="lazy" className="absolute inset-0 h-full w-full object-contain" initial={{scale:reduced?1:1.1}} animate={{scale:visible?1:1.1}} transition={{duration:reduced?0:1.6,ease}} /> : <motion.div className="relative flex h-full items-center justify-center" style={{rotateX:depth.rotateX,rotateY:depth.rotateY}}>
    <motion.div className="art-grid absolute -inset-8" style={{y:gridY}} aria-hidden />
    <motion.div className="art-echo pointer-events-none absolute font-display" style={{y:gridY}} aria-hidden>{project.mark}</motion.div>
    <motion.div className="art-symbol relative font-display" style={{x:symbolX,y:symbolY}} whileHover={reduced?{}:{rotate:-6,scale:1.08}} transition={{duration:.7}}>{project.mark}</motion.div>
    <div className="absolute bottom-5 left-5 right-5 flex justify-between gap-4 font-mono text-[10px] uppercase"><span>{project.title}</span><span>{project.discipline}</span></div>
   </motion.div>}
  </motion.div>
 </div>;
}
