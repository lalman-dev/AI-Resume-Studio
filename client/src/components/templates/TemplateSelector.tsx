import { Check, LayoutGrid } from "lucide-react";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type TemplateId="classic"|"minimal"|"minimal-image"|"modern";
interface Template {id:TemplateId;name:string;description:string;style:"serif"|"plain"|"sidebar"|"bold";}
interface Props {selectedTemplate:TemplateId;onChange:(id:TemplateId)=>void;}
const templates:Template[]=[
 {id:"classic",name:"The Classic",description:"Traditional hierarchy, confident and familiar.",style:"serif"},
 {id:"modern",name:"The Modern",description:"A strong header with contemporary structure.",style:"bold"},
 {id:"minimal",name:"The Minimal",description:"Quiet typography and generous breathing room.",style:"plain"},
 {id:"minimal-image",name:"The Portrait",description:"A profile-led layout with a compact sidebar.",style:"sidebar"}
];
const TemplateSelector:React.FC<Props>=({selectedTemplate,onChange})=>{
 const [open,setOpen]=useState(false); const selected=templates.find(t=>t.id===selectedTemplate)||templates[0];
 return <div className="relative">
  <button type="button" className="template-trigger" onClick={()=>setOpen(v=>!v)} aria-expanded={open}><LayoutGrid size={14}/><span>{selected.name}</span><span className="template-trigger-caret">⌄</span></button>
  <AnimatePresence>{open&&<motion.div className="template-picker-popover" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} transition={{duration:.16}} role="listbox" aria-label="Choose a resume template">
   <div className="template-picker-heading"><strong>Choose a layout</strong><span>04 DESIGNS</span></div>
   <div className="template-choice-list">{templates.map(t=><button type="button" key={t.id} className="template-choice" role="option" aria-selected={selectedTemplate===t.id} onClick={()=>{onChange(t.id);setOpen(false);}}>
    <span className={`template-mini template-mini-${t.style}`}><i/><i/><i/><i/><i/></span>
    <span className="template-choice-copy"><strong>{t.name}</strong><small>{t.description}</small></span>
    {selectedTemplate===t.id&&<Check size={14} className="template-choice-check"/>}
   </button>)}</div>
  </motion.div>}</AnimatePresence>
 </div>;
};
export default TemplateSelector;
