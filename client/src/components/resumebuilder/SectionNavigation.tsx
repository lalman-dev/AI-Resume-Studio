import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check, UserRound, AlignLeft, BriefcaseBusiness, GraduationCap, FolderKanban, Sparkles } from "lucide-react";
import TemplateSelector from "../templates/TemplateSelector";
import ColorPicker from "../templates/ColorPicker";
import type { ResumeData } from "../../utils/types";

interface Props {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  activeIndex: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  total: number;
}
const SECTIONS = [
  {label:"Personal",hint:"Your details",icon:UserRound},
  {label:"Summary",hint:"Your introduction",icon:AlignLeft},
  {label:"Experience",hint:"Your career",icon:BriefcaseBusiness},
  {label:"Education",hint:"Your background",icon:GraduationCap},
  {label:"Projects",hint:"Your work",icon:FolderKanban},
  {label:"Skills",hint:"Your strengths",icon:Sparkles},
];
const SectionNavigation:React.FC<Props>=({resumeData,setResumeData,activeIndex,setActiveIndex,total})=>{
 const isFirst=activeIndex===0; const isLast=activeIndex===total-1;
 const progress=Math.round(((activeIndex+1)/total)*100);
 return <div className="builder-navigation">
  <div className="builder-navigation-top">
   <div><span className="builder-navigation-kicker">YOUR RESUME</span><strong>{SECTIONS[activeIndex]?.hint||"Your details"}</strong></div>
   <div className="builder-navigation-tools">
    <TemplateSelector selectedTemplate={resumeData.template} onChange={template=>setResumeData(p=>({...p,template}))}/>
    <ColorPicker selectedColor={resumeData.accent_color} onChange={accent_color=>setResumeData(p=>({...p,accent_color}))}/>
   </div>
  </div>
  <div className="builder-step-list" aria-label="Resume sections">
   {SECTIONS.slice(0,total).map((section,index)=>{
    const Icon=section.icon; const active=index===activeIndex; const complete=index<activeIndex;
    return <button key={section.label} type="button" className={`builder-step ${active?"is-active":""} ${complete?"is-complete":""}`}
      aria-current={active?"step":undefined} aria-label={`Step ${index+1}: ${section.label}`} onClick={()=>setActiveIndex(index)}>
      <span className="builder-step-icon">{complete?<Check size={14}/>:<Icon size={14}/>}</span>
      <span className="builder-step-label">{section.label}</span>
    </button>;
   })}
  </div>
  <div className="builder-progress-track"><motion.span initial={{width:0}} animate={{width:`${progress}%`}} transition={{duration:.35}}/></div>
  <div className="builder-navigation-bottom">
   <span>STEP {String(activeIndex+1).padStart(2,"0")} <span style={{color:"#aaa99f"}}>/ {String(total).padStart(2,"0")}</span></span>
   <div>
    <button type="button" className="builder-step-direction" disabled={isFirst} onClick={()=>setActiveIndex(p=>Math.max(0,p-1))}><ChevronLeft size={14}/> Previous</button>
    <button type="button" className="builder-step-direction next" disabled={isLast} onClick={()=>setActiveIndex(p=>Math.min(total-1,p+1))}>Next <ChevronRight size={14}/></button>
   </div>
  </div>
 </div>;
};
export default SectionNavigation;
