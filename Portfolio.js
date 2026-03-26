import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { useParams } from "react-router-dom";
import { db } from "../firebase";

function Portfolio() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Portfolio link copied ✅");
  };

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        if (!id) {
          setError("Portfolio ID not found");
          setLoading(false);
          return;
        }

        const docRef = doc(db, "users", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setData(docSnap.data());
        } else {
          setError("Portfolio not found");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Something went wrong while loading portfolio");
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [id]);

  if (loading) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.loadingCard}>
          <h2>Loading portfolio...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.loadingCard}>
          <h2>{error}</h2>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.loadingCard}>
          <h2>No data available</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Top Action Bar */}
        <div style={styles.topBar}>
          <button style={styles.copyButton} onClick={copyLink}>
            Copy Portfolio Link 🔗
          </button>
        </div>

        {/* Hero Section */}
        <div style={styles.heroCard}>
          <div style={styles.heroLeft}>
            <div style={styles.avatarCircle}>
              {(data.name || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 style={styles.name}>{data.name || "Your Name"}</h1>
              <p style={styles.role}>{data.role || "Your Role"}</p>
              <p style={styles.subInfo}>
                {data.location || "Location not added"}
              </p>
            </div>
          </div>

          <div style={styles.heroRight}>
            <div style={styles.infoPill}>Email: {data.email || "-"}</div>
            <div style={styles.infoPill}>Phone: {data.phone || "-"}</div>
          </div>
        </div>

        {/* About */}
        <SectionCard title="About Me">
          <p style={styles.paragraph}>{data.about || "No about section added."}</p>
        </SectionCard>

        {/* Skills */}
        <SectionCard title="Skills">
          <div style={styles.skillsWrap}>
            {Array.isArray(data.skills) && data.skills.length > 0 ? (
              data.skills.map((skill, index) => (
                <span key={index} style={styles.skillBadge}>
                  {skill}
                </span>
              ))
            ) : (
              <p style={styles.paragraph}>No skills added</p>
            )}
          </div>
        </SectionCard>

        {/* Project */}
        <SectionCard title="Featured Project">
          <div style={styles.projectCard}>
            <h3 style={styles.projectTitle}>
              {data.projectName || "No project name"}
            </h3>
            <p style={styles.projectDesc}>
              {data.projectDesc || "No project description"}
            </p>
            <div style={styles.techRow}>
              <span style={styles.techLabel}>Tech Stack</span>
              <span style={styles.techValue}>{data.projectTech || "-"}</span>
            </div>
          </div>
        </SectionCard>

        {/* Education + Links */}
        <div style={styles.grid}>
          <SectionCard title="Education">
            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>College</span>
              <span style={styles.detailValue}>{data.college || "-"}</span>
            </div>
            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>Degree</span>
              <span style={styles.detailValue}>{data.degree || "-"}</span>
            </div>
            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>Year</span>
              <span style={styles.detailValue}>{data.year || "-"}</span>
            </div>
          </SectionCard>

          <SectionCard title="Links">
            <div style={styles.linkBox}>
              <p style={styles.linkText}>
                <strong>GitHub:</strong>{" "}
                {data.github ? (
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.link}
                  >
                    Open GitHub
                  </a>
                ) : (
                  "-"
                )}
              </p>

              <p style={styles.linkText}>
                <strong>LinkedIn:</strong>{" "}
                {data.linkedin ? (
                  <a
                    href={data.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.link}
                  >
                    Open LinkedIn
                  </a>
                ) : (
                  "-"
                )}
              </p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, children }) {
  return (
    <div style={styles.sectionCard}>
      <h2 style={styles.sectionTitle}>{title}</h2>
      {children}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 30%, #312e81 100%)",
    padding: "30px 16px",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  topBar: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "20px",
  },
  copyButton: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 8px 22px rgba(0,0,0,0.18)",
  },
  heroCard: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: "24px",
    padding: "28px",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    boxShadow: "0 14px 30px rgba(0,0,0,0.2)",
  },
  heroLeft: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  avatarCircle: {
    width: "84px",
    height: "84px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "34px",
    fontWeight: "bold",
    color: "#fff",
    boxShadow: "0 10px 24px rgba(0,0,0,0.22)",
  },
  name: {
    margin: 0,
    fontSize: "38px",
    fontWeight: "bold",
  },
  role: {
    margin: "8px 0 4px",
    fontSize: "18px",
    color: "#dbeafe",
  },
  subInfo: {
    margin: 0,
    color: "#cbd5e1",
    fontSize: "14px",
  },
  heroRight: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  infoPill: {
    background: "rgba(255,255,255,0.14)",
    border: "1px solid rgba(255,255,255,0.15)",
    color: "#fff",
    padding: "12px 14px",
    borderRadius: "14px",
    fontSize: "14px",
  },
  sectionCard: {
    background: "#ffffff",
    marginTop: "22px",
    padding: "24px",
    borderRadius: "22px",
    boxShadow: "0 14px 30px rgba(15, 23, 42, 0.12)",
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: "16px",
    fontSize: "24px",
    color: "#0f172a",
  },
  paragraph: {
    margin: 0,
    lineHeight: 1.8,
    color: "#334155",
    fontSize: "16px",
  },
  skillsWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },
  skillBadge: {
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "bold",
    boxShadow: "0 8px 18px rgba(37, 99, 235, 0.18)",
  },
  projectCard: {
    background: "linear-gradient(135deg, #eff6ff, #f5f3ff)",
    borderRadius: "18px",
    padding: "20px",
    border: "1px solid #dbeafe",
  },
  projectTitle: {
    marginTop: 0,
    marginBottom: "10px",
    fontSize: "22px",
    color: "#1e293b",
  },
  projectDesc: {
    marginTop: 0,
    marginBottom: "16px",
    color: "#475569",
    lineHeight: 1.7,
  },
  techRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    alignItems: "center",
  },
  techLabel: {
    background: "#1e293b",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "10px",
    fontSize: "13px",
    fontWeight: "bold",
  },
  techValue: {
    color: "#334155",
    fontWeight: "bold",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "22px",
  },
  detailItem: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "16px",
    padding: "14px",
    background: "#f8fafc",
    borderRadius: "14px",
  },
  detailLabel: {
    fontSize: "13px",
    fontWeight: "bold",
    color: "#64748b",
    textTransform: "uppercase",
  },
  detailValue: {
    fontSize: "16px",
    color: "#0f172a",
    fontWeight: "600",
  },
  linkBox: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  linkText: {
    margin: 0,
    color: "#334155",
    lineHeight: 1.7,
  },
  link: {
    color: "#2563eb",
    fontWeight: "bold",
    textDecoration: "none",
  },
  loadingPage: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 30%, #312e81 100%)",
    fontFamily: "Arial, sans-serif",
  },
  loadingCard: {
    background: "#fff",
    padding: "30px 40px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
};

export default Portfolio;