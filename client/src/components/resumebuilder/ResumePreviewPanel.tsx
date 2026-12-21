import React, { memo } from "react";
import { motion } from "framer-motion";
import ResumePreview from "./ResumePreview";
import type { ResumeData } from "../../utils/types";
interface ResumePreviewPanelProps { resumeData: ResumeData; }
const ResumePreviewPanel: React.FC<ResumePreviewPanelProps> = memo(({ resumeData }) => (
  <motion.aside className="resume-preview-aside" aria-label="Resume preview"
    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
    <div className="resume-preview-panel-label"><span>Live document preview</span><span>A4 · Print ready</span></div>
    <div id="print-area"><ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color}/></div>
  </motion.aside>
));
ResumePreviewPanel.displayName = "ResumePreviewPanel";
export default ResumePreviewPanel;
