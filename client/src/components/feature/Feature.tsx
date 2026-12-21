import { motion } from "framer-motion";
import { WandSparkles, PanelsTopLeft, FileDown, ScanSearch, Languages, Layers3 } from "lucide-react";
const items=[
 {icon:WandSparkles,title:"Writing with direction",copy:"Turn rough notes into clear, confident language. Keep the substance yours while AI helps sharpen the story."},
 {icon:PanelsTopLeft,title:"Design that gets out of the way",copy:"Choose a considered layout, adjust the details and keep the focus on what matters: your experience."},
 {icon:ScanSearch,title:"Job-aware refinement",copy:"Use a job description to identify relevant language and gaps before you tailor your application."},
 {icon:FileDown,title:"Documents that travel well",copy:"Create clean, recruiter-friendly documents with careful spacing, hierarchy and print-ready output."},
 {icon:Layers3,title:"Every version, organised",copy:"Keep a focused version for each opportunity instead of rebuilding your story from scratch."},
 {icon:Languages,title:"Your voice, not a template",copy:"Build from your real experience. Suggestions are there to guide you—not invent achievements for you."}
];
const Feature=()=> <section id="feature" className="section-wrap">
 <div className="section-heading"><div><div className="eyebrow">The toolkit</div><h2>Everything you need.<br/><em style={{color:"var(--green)"}}>Nothing you don't.</em></h2></div><p>A calm, capable workspace for shaping your professional story—from the first draft to the final PDF.</p></div>
 <div className="feature-grid">{items.map((item,i)=><motion.article key={item.title} className="feature-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}><div className="feature-icon"><item.icon size={19}/></div><h3>{item.title}</h3><p>{item.copy}</p></motion.article>)}</div>
 </section>;
export default Feature;
