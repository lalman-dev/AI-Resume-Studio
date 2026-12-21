import React from "react";
import ClassicTemplate from "../templates/ClassicTemplate";
import ModernTemplate from "../templates/ModernTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";
import MinimalImageTemplate from "../templates/MinimalImageTemplate";
import type { ResumeData } from "../../utils/types";
export interface ResumePreviewProps {
  data: ResumeData; template: "classic" | "modern" | "minimal" | "minimal-image";
  accentColor: string; classes?: string;
}
const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template, accentColor, classes = "" }) => {
  const renderTemplate = () => {
    switch (template) {
      case "modern": return <ModernTemplate data={data} accentColor={accentColor}/>;
      case "minimal": return <MinimalTemplate data={data} accentColor={accentColor}/>;
      case "minimal-image": return <MinimalImageTemplate data={data} accentColor={accentColor}/>;
      case "classic":
      default: return <ClassicTemplate data={data} accentColor={accentColor}/>;
    }
  };
  return <div className="w-full bg-transparent"><div id="resume-preview" className={`border border-gray-200 print:shadow-none print:border-none ${classes}`}>{renderTemplate()}</div></div>;
};
export default ResumePreview;
