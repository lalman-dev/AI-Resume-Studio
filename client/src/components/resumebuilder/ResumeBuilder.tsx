import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  Share2Icon,
  Sparkles,
} from "lucide-react";
import type { ResumeData } from "../../utils/types";
import ProgressBar from "./ProgressBar";
import SectionNavigation from "./SectionNavigation";
import SectionContent from "./SectionContent";
import ResumePreviewPanel from "./ResumePreviewPanel";
import { useAppSelector } from "../../app/hooks";
import api from "../../configs/api";
import toast from "react-hot-toast";
import { handleAxiosError } from "../../utils/errorHandler";
const emptyResume: ResumeData = {
  _id: "",
  title: "",
  personal_info: {
    full_name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
    profession: "",
    image: "",
  },
  professional_summary: "",
  experience: [],
  education: [],
  project: [],
  skills: [],
  template: "classic",
  accent_color: "#294b3b",
  public: false,
  createdAt: "",
  updatedAt: "",
  userId: "",
};
const ResumeBuilder: React.FC = () => {
  const { resumeId } = useParams<{ resumeId: string }>();
  const { token } = useAppSelector((s) => s.auth);
  const [resumeData, setResumeData] = useState<ResumeData>(emptyResume);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [removeBackground, setRemoveBackGround] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const loadExistingResume = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/api/resumes/get/${resumeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.resume) {
        setResumeData(data.resume);
        document.title = `${data.resume.title} — Resume Studio`;
      } else toast.error("Resume could not be found.");
    } catch (err) {
      handleAxiosError(err, "Failed to load resume");
    } finally {
      setLoading(false);
    }
  }, [resumeId, token]);
  useEffect(() => {
    if (resumeId) void loadExistingResume();
  }, [loadExistingResume, resumeId]);
  const changeResumeVisibility = async () => {
    try {
      if (!resumeId) throw new Error("resumeId is required");
      const updated = { ...resumeData, public: !resumeData.public };
      const { data } = await api.put(
        "/api/resumes/update",
        { resumeId, resumeData: updated },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setResumeData(data.resume);
      toast.success(data.message);
    } catch (err) {
      handleAxiosError(err, "Failed to update visibility");
    }
  };
  const handleShare = async () => {
    const base = window.location.href.split("/app/")[0];
    try {
      await navigator.clipboard.writeText(`${base}/view/${resumeId}`);
      setCopied(true);
      toast.success("Link copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  };
  if (loading)
    return (
      <div className="builder-shell">
        <div
          className="builder-form-panel"
          style={{ maxWidth: 600, margin: "10vh auto", padding: 40 }}
        >
          Opening your document…
        </div>
      </div>
    );
  return (
    <main className="builder-shell">
      <div className="builder-toolbar">
        <Link to="/app" className="button-secondary">
          <ArrowLeftIcon size={14} /> Back to library
        </Link>
        <div className="builder-toolbar-title">
          <strong>{resumeData.title || "Untitled resume"}</strong>Changes are
          reflected in the preview
        </div>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {resumeData.public && (
            <button onClick={handleShare} className="button-secondary">
              <Share2Icon size={13} />
              {copied ? "Copied" : "Share"}
            </button>
          )}
          <button onClick={changeResumeVisibility} className="button-secondary">
            {resumeData.public ? (
              <EyeIcon size={13} />
            ) : (
              <EyeOffIcon size={13} />
            )}{" "}
            {resumeData.public ? "Public" : "Private"}
          </button>
          <button onClick={() => window.print()} className="button-primary">
            <DownloadIcon size={13} /> Export PDF
          </button>
        </div>
      </div>
      <div className="builder-layout">
        <section className="builder-form-panel" aria-label="Resume editor">
          <div className="eyebrow" style={{ marginBottom: 16 }}>
            <Sparkles size={12} /> The editing studio
          </div>
          <ProgressBar activeIndex={activeSectionIndex} total={6} />
          <SectionNavigation
            resumeData={resumeData}
            setResumeData={setResumeData}
            activeIndex={activeSectionIndex}
            setActiveIndex={setActiveSectionIndex}
            total={6}
          />
          <SectionContent
            activeIndex={activeSectionIndex}
            resumeData={resumeData}
            setResumeData={setResumeData}
            removeBackground={removeBackground}
            setRemoveBackGround={setRemoveBackGround}
          />
        </section>
        <section
          className="builder-preview-panel"
          aria-label="Live resume preview"
        >
          <ResumePreviewPanel resumeData={resumeData} />
        </section>
      </div>
    </main>
  );
};
export default ResumeBuilder;
