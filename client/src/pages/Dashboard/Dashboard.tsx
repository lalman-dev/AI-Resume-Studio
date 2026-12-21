import {
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
  ArrowUpRight,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Resume } from "../../utils/types";
import { useNavigate } from "react-router-dom";
import CreateResumeModal from "./CreateResumeModal";
import UploadResumeModal from "./UploadResumeModal";
import EditResumeModal from "./EditResumeModal";
import { useAppSelector } from "../../app/hooks";
import api from "../../configs/api";
import toast from "react-hot-toast";
import pdfToText from "react-pdftotext";
import { handleAxiosError } from "../../utils/errorHandler";
const SkeletonCard = () => (
  <div className="resume-tile" style={{ height: 282, background: "#eeece5" }} />
);
const ResumeThumb = () => (
  <div className="resume-thumb" aria-hidden="true">
    <div className="thumb-top" />
    <div className="thumb-name">Alex Morgan</div>
    <div className="thumb-role">Professional profile</div>
    <div className="thumb-rule" />
    <p className="thumb-section">PROFILE</p>
    <div className="thumb-line" />
    <div className="thumb-line mid" />
    <div className="thumb-line short" />
    <div className="thumb-rule" />
    <p className="thumb-section">EXPERIENCE</p>
    <div className="thumb-line" />
    <div className="thumb-line mid" />
    <div className="thumb-line" />
    <div className="thumb-line short" />
    <div className="thumb-rule" />
    <p className="thumb-section">EDUCATION</p>
    <div className="thumb-line mid" />
  </div>
);
const Dashboard = () => {
  const { token, user } = useAppSelector((s) => s.auth);
  const [allResumes, setAllResumes] = useState<Resume[]>([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [editResumeId, setEditResumeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const loadAllResumes = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get("/api/users/resumes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAllResumes(data.resumes || []);
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setIsLoading(false);
    }
  }, [token]);
  const createResume = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const { data } = await api.post(
        "/api/resumes/create",
        { title },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setAllResumes((p) => [...p, data.resume]);
      setTitle("");
      setShowCreateResume(false);
      navigate(`/app/builder/${data.resume._id}`);
    } catch (err) {
      handleAxiosError(err);
    }
  };
  const uploadResume = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (!resume) {
        toast.error("Please upload a resume first");
        return;
      }
      const resumeText = await pdfToText(resume);
      const { data } = await api.post(
        "/api/ai/upload-resume",
        { title, resumeText },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setTitle("");
      setResume(null);
      setShowUploadResume(false);
      navigate(`/app/builder/${data.resumeId}`);
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setIsLoading(false);
    }
  };
  const editTitle = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const { data } = await api.put(
        "/api/resumes/update",
        { resumeId: editResumeId, resumeData: { title } },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setAllResumes((p) =>
        p.map((r) => (r._id === editResumeId ? { ...r, title } : r)),
      );
      setTitle("");
      setEditResumeId("");
      toast.success(data.message);
    } catch (err) {
      handleAxiosError(err);
    }
  };
  const deleteResume = async (id: string) => {
    try {
      if (!window.confirm("Delete this resume? This cannot be undone.")) return;
      const { data } = await api.delete(`/api/resumes/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAllResumes((p) => p.filter((r) => r._id !== id));
      toast.success(data.message);
    } catch (err) {
      handleAxiosError(err);
    }
  };
  useEffect(() => {
    void loadAllResumes();
  }, [loadAllResumes]);
  const filtered = useMemo(
    () =>
      allResumes.filter((r) =>
        r.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [allResumes, search],
  );
  const latest = allResumes.length
    ? new Date(
        Math.max(
          ...allResumes.map((r) => new Date(r.updatedAt).getTime() || 0),
        ),
      ).toLocaleDateString("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";
  return (
    <main className="dashboard-shell">
      <div className="dashboard-inner">
        <div className="dashboard-topline">
          <div>
            <div className="dashboard-kicker">Your private workspace</div>
            <h1 className="dashboard-title">
              Good work, {user?.name?.split(" ")[0] || "there"}.
            </h1>
            <p className="dashboard-subtitle">
              A clear place for every version of your next opportunity.
            </p>
          </div>
          <div className="dashboard-actions">
            <button
              className="button-secondary"
              onClick={() => setShowUploadResume(true)}
            >
              <UploadCloudIcon size={14} /> Import PDF
            </button>
            <button
              className="button-primary"
              onClick={() => setShowCreateResume(true)}
            >
              <PlusIcon size={15} /> New resume
            </button>
          </div>
        </div>
        <div className="dashboard-metrics">
          <div className="metric-card">
            <span>Documents in your studio</span>
            <strong>{allResumes.length.toString().padStart(2, "0")}</strong>
          </div>
          <div className="metric-card">
            <span>Last edited</span>
            <strong style={{ fontSize: 25 }}>{latest}</strong>
          </div>
          <div className="metric-card">
            <span>Next step</span>
            <strong style={{ fontSize: 25 }}>Make it yours.</strong>
          </div>
        </div>
        <div className="library-heading">
          <h2>Your documents</h2>
          <span>
            {allResumes.length}{" "}
            {allResumes.length === 1 ? "document" : "documents"}
          </span>
        </div>
        <div
          style={{ display: "flex", justifyContent: "flex-end", marginTop: 15 }}
        >
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              borderBottom: "1px solid var(--line)",
              padding: "8px 2px",
              color: "#85857a",
            }}
          >
            <Search size={14} />
            <input
              aria-label="Search resumes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Find a document"
              style={{
                width: 180,
                border: 0,
                outline: 0,
                background: "transparent",
                fontSize: 11,
              }}
            />
          </label>
        </div>
        <div className="resume-library">
          <button
            className="create-tile"
            onClick={() => setShowCreateResume(true)}
          >
            <span className="create-tile-icon">
              <PlusIcon size={22} />
            </span>
            <strong>Start something new</strong>
            <span>Create a tailored resume from scratch</span>
          </button>
          {isLoading ? (
            [1, 2, 3].map((n) => <SkeletonCard key={n} />)
          ) : filtered.length === 0 ? (
            <div className="dashboard-empty">
              <FileText
                size={25}
                style={{ margin: "0 auto 12px", color: "var(--green)" }}
              />
              <strong
                style={{
                  display: "block",
                  color: "var(--ink)",
                  fontFamily: "var(--serif)",
                  fontSize: 22,
                  fontWeight: 400,
                }}
              >
                {allResumes.length
                  ? "No matching documents"
                  : "Your studio is ready."}
              </strong>
              <span>
                {allResumes.length
                  ? "Try another search term."
                  : "Create a resume or import an existing PDF to begin."}
              </span>
            </div>
          ) : (
            <AnimatePresence>
              {filtered.map((r, i) => (
                <motion.article
                  key={r._id}
                  className="resume-tile"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <button
                    className="resume-open"
                    onClick={() => navigate(`/app/builder/${r._id}`)}
                    aria-label={`Open ${r.title}`}
                  >
                    <ResumeThumb />
                    <div className="resume-tile-meta">
                      <div style={{ minWidth: 0 }}>
                        <strong>{r.title}</strong>
                        <span>
                          Edited{" "}
                          {new Date(r.updatedAt).toLocaleDateString("en", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <ArrowUpRight size={15} color="#77776e" />
                    </div>
                  </button>
                  <div className="resume-tile-actions">
                    <button
                      onClick={() => {
                        setEditResumeId(r._id);
                        setTitle(r.title);
                      }}
                      aria-label={`Rename ${r.title}`}
                    >
                      <PencilIcon size={12} />
                    </button>
                    <button
                      onClick={() => deleteResume(r._id)}
                      aria-label={`Delete ${r.title}`}
                    >
                      <TrashIcon size={12} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          )}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: 40,
            color: "#929287",
            fontSize: 10,
          }}
        >
          <Sparkles size={13} color="var(--green)" /> A good resume is specific,
          honest and always evolving.
        </div>
      </div>
      <CreateResumeModal
        isOpen={showCreateResume}
        title={title}
        onChangeTitle={setTitle}
        onSubmit={createResume}
        onClose={() => {
          setShowCreateResume(false);
          setTitle("");
        }}
      />
      <UploadResumeModal
        isOpen={showUploadResume}
        title={title}
        isLoading={isLoading}
        resumeFile={resume}
        onChangeTitle={setTitle}
        onChangeFile={setResume}
        onSubmit={uploadResume}
        onClose={() => {
          setShowUploadResume(false);
          setTitle("");
          setResume(null);
        }}
      />
      <EditResumeModal
        isOpen={!!editResumeId}
        title={title}
        onChangeTitle={setTitle}
        onSubmit={editTitle}
        onClose={() => {
          setEditResumeId("");
          setTitle("");
        }}
      />
    </main>
  );
};
export default Dashboard;
