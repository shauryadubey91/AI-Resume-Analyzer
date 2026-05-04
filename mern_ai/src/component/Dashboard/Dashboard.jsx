import styles from './Dashboard.module.css';
import CreditScoreIcon from '@mui/icons-material/CreditScore';
import Skeleton from '@mui/material/Skeleton';
import WithAuthHOC from '../../utils/HOC/withAuthHOC';
import { useContext, useState } from 'react';
import axios from '../../utils/axios';
import { AuthContext } from '../../utils/AuthContext';

const Dashboard = () => {
  const [fileName, setFileName] = useState("Upload your resume");
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);

  const { userInfo } = useContext(AuthContext);

  // 📄 File select
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setResumeFile(file);
    setFileName(file.name);
  };

  // 🚀 Upload + Analyze
  const handleUpload = async () => {
    setResult(null);

    // ✅ validation
    if (!jobDesc.trim() || !resumeFile) {
      alert("Please fill Job Description & Upload Resume");
      return;
    }

    if (!userInfo?._id) {
      alert("User not loaded. Please login again.");
      return;
    }

    const formData = new FormData();
    formData.append("file", resumeFile);
    formData.append("job_desc", jobDesc);
    formData.append("user", userInfo._id);

    setLoading(true);

    try {
      const res = await axios.post('/api/resume/add', formData);
      setResult(res.data.data);
    } catch (err) {
      console.log("ERROR:", err);
      alert(err?.response?.data?.message || "Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.Dashboard}>

      {/* LEFT */}
      <div className={styles.DashboardLeft}>
        <div className={styles.DashboardHeader}>
          <div className={styles.DashboardHeaderTitle}>Smart Resume Screening</div>
          <div className={styles.DashboardHeaderLargeTitle}>Resume Match Score</div>
        </div>

        <div className={styles.alertInfo}>
          <div>🔔 Important Instructions:</div>
          <div className={styles.dashboardInstruction}>
            <div>📄 Paste full job description</div>
            <div>📎 Only PDF allowed</div>
          </div>
        </div>

        {/* Upload */}
        <div className={styles.DashboardUploadResume}>
          <div className={styles.DashboardResumeBlock}>
            {fileName}
          </div>

          <label htmlFor='fileInput' className={styles.analyzeAIBtn}>
            Upload Resume
          </label>

          <input
            id='fileInput'
            type='file'
            accept='.pdf'
            hidden
            onChange={handleFileChange}
          />
        </div>

        {/* Job Desc */}
        <div className={styles.jobDesc}>
          <textarea
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
            className={styles.textArea}
            placeholder='Paste Job Description'
          />

          <div className={styles.AnalyzeBtn} onClick={handleUpload}>
            Analyze
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className={styles.DashboardRight}>
        <div className={styles.DashboardRightTopCard}>
          <div>Analyze with AI</div>
          <img className={styles.profileImg} src={userInfo?.photoUrl} alt="profile" />
          <h2>{userInfo?.name}</h2>
        </div>

        {loading && (
          <Skeleton variant="rectangular" width={280} height={280} />
        )}

        {result && (
          <div className={styles.DashboardRightTopCard}>
            <div>Result</div>

            <div style={{ display: "flex", gap: 10 }}>
              <h1>{result.score}%</h1>
              <CreditScoreIcon />
            </div>

            <div className={styles.feedback}>
              <h3>Feedback</h3>
              <p>{result.feedback}</p>
            </div>

            {/* 🔹 Missing Skills */}
      <div style={{ marginTop: "15px" }}>
        <h3>Missing Skills</h3>
      
        {result.missing_skills && result.missing_skills.length > 0 ? (
          result.missing_skills.map((skill, i) => (
            <span
              key={i}
              style={{
                background: "#333",
                padding: "6px 12px",
                margin: "5px",
                borderRadius: "8px",
                display: "inline-block",
                color: "white"
              }}
            >
              {skill}
            </span>
          ))
        ) : (
          <p>No missing skills 🎉</p>
        )}
      </div>
      
      {/* 🔹 Suggestions */}
      <div style={{ marginTop: "15px" }}>
        <h3>Suggestions</h3>
      
        {result.suggestions && result.suggestions.length > 0 ? (
          result.suggestions.map((s, i) => (
            <p key={i}>👉 {s}</p>
          ))
        ) : (
          <p>No suggestions available</p>
        )}
      </div>

          </div>
        )}
      </div>

    </div>
  );
};

export default WithAuthHOC(Dashboard);