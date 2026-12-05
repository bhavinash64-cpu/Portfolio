import { motion, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { easeOut, usePointerDepth } from './motion';
import portrait from '@/assets/bhavinash-portrait.jpg.asset.json';
export function DigitalId() {
 const constraints = useRef<HTMLDivElement>(null); const reduced = useReducedMotion();
 const depth = usePointerDepth(9);
 return <div ref={constraints} className="id-perspective relative flex h-full w-full items-center justify-center" data-testid="id-stage" onPointerMove={depth.onPointerMove} onPointerLeave={depth.onPointerLeave}>
  <motion.div drag dragConstraints={constraints} dragElastic={.12} dragMomentum={false} whileDrag={reduced ? {} : { scale: 1.04, rotate: -3 }} initial={{ y: reduced ? 0 : 100, rotate: reduced ? 0 : 8 }} animate={{ y: 0, rotate: reduced ? 0 : -5 }} transition={{ duration: reduced ? 0 : 1.4, delay: reduced ? 0 : .6, ease: easeOut }} className="relative w-[280px] max-w-[88%] cursor-grab touch-none active:cursor-grabbing" data-testid="digital-id">
   <motion.div style={{rotateX:depth.rotateX,rotateY:depth.rotateY}} className="digital-id relative border border-border bg-background p-5 text-foreground" data-testid="id-depth">
   <div className="flex justify-between border-b border-border pb-3 font-mono text-[10px] uppercase"><span>Personal identity</span><span className="text-primary">B®</span></div>
   <motion.div className="relative my-5 aspect-[4/3] overflow-hidden bg-card" initial={{clipPath:reduced?'inset(0%)':'inset(100% 0 0 0)'}} animate={{clipPath:'inset(0%)'}} transition={{duration:reduced?0:1.1,delay:reduced?0:.9,ease:easeOut}}>
    <motion.img src={portrait.url} alt="Bhavinash" draggable={false} width={200} height={200} initial={{scale:reduced?1:1.16}} animate={{scale:1}} transition={{duration:reduced?0:1.8,delay:reduced?0:.8,ease:easeOut}} className="h-full w-full select-none object-contain" />
    <span aria-hidden className="portrait-corner absolute bottom-2 right-2 h-4 w-4 border-b border-r border-primary" />
   </motion.div>
   <p className="font-sans text-xl font-medium">BHAVINASH®</p><p className="mt-1 text-xs text-muted-foreground">Developer · Designer · Builder</p>
   <div className="mt-5 border-t border-border pt-3 font-mono text-[10px] uppercase leading-loose">Grade 11 student<br />Hyderabad, India</div>
   </motion.div>
  </motion.div>
 </div>;
}
