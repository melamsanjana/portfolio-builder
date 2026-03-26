import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { db, auth } from "../firebase";

function Form() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    location: "",
    about: "",
    skills: "",
    projectName: "",
    projectDesc: "",
    projectTech: "",
    college: "",
    degree: "",
    year: "",
    github: "",
    linkedin: "",
    template: "modern",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      await setDoc(doc(db, "users", user.uid), {
        ...formData,
        skills: formData.skills
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s !== ""),
      });

      alert("Portfolio Generated ✅");
      navigate(`/portfolio/${user.uid}`);
    } catch (error) {
      console.error("Save error:", error);
      alert(error.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.headerCard}>
          <div>
            <p style={styles.smallTag}>Portfolio Form</p>
            <h1 style={styles.mainTitle}>Build your professional portfolio</h1>
            <p style={styles.mainSubtitle}>
              Fill in your details carefully. Your portfolio link will be
              generated from this information.
            </p>
          </div>
        </div>

        <div style={styles.formCard}>
          <SectionTitle title="Basic Information" />
          <div style={styles.grid}>
            <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} style={styles.input} />
            <input name="role" placeholder="Role / Title" value={formData.role} onChange={handleChange} style={styles.input} />
            <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={styles.input} />
            <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} style={styles.input} />
            <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} style={styles.input} />
          </div>

          <SectionTitle title="About" />
          <textarea
            name="about"
            placeholder="Write a short introduction about yourself"
            value={formData.about}
            onChange={handleChange}
            style={styles.textarea}
          />

          <SectionTitle title="Skills" />
          <input
            name="skills"
            placeholder="Skills (comma separated)"
            value={formData.skills}
            onChange={handleChange}
            style={styles.input}
          />

          <SectionTitle title="Project Details" />
          <div style={styles.grid}>
            <input
              name="projectName"
              placeholder="Project Name"
              value={formData.projectName}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="projectTech"
              placeholder="Tech Used"
              value={formData.projectTech}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <textarea
            name="projectDesc"
            placeholder="Project Description"
            value={formData.projectDesc}
            onChange={handleChange}
            style={styles.textarea}
          />

          <SectionTitle title="Education" />
          <div style={styles.grid}>
            <input
              name="college"
              placeholder="College Name"
              value={formData.college}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="degree"
              placeholder="Degree"
              value={formData.degree}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="year"
              placeholder="Year"
              value={formData.year}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <SectionTitle title="Professional Links" />
          <div style={styles.grid}>
            <input
              name="github"
              placeholder="GitHub URL"
              value={formData.github}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="linkedin"
              placeholder="LinkedIn URL"
              value={formData.linkedin}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <SectionTitle title="Choose Template" />
          <select
            name="template"
            value={formData.template}
            onChange={handleChange}
            style={styles.select}
          >
            <option value="modern">Modern</option>
            <option value="minimal">Minimal</option>
          </select>

          <button onClick={handleSubmit} style={styles.submitButton}>
            Generate Portfolio 🚀
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title }) {
  return <h2 style={styles.sectionTitle}>{title}</h2>;
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 35%, #312e81 100%)",
    padding: "28px 16px",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "1050px",
    margin: "0 auto",
  },
  headerCard: {
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.18)",
    color: "white",
    borderRadius: "24px",
    padding: "30px",
    marginBottom: "24px",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    boxShadow: "0 18px 40px rgba(0,0,0,0.2)",
  },
  smallTag: {
    display: "inline-block",
    background: "rgba(255,255,255,0.14)",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "bold",
    margin: 0,
    marginBottom: "16px",
  },
  mainTitle: {
    margin: 0,
    fontSize: "38px",
    lineHeight: 1.2,
  },
  mainSubtitle: {
    marginTop: "14px",
    color: "#dbeafe",
    fontSize: "16px",
    lineHeight: 1.8,
  },
  formCard: {
    background: "#ffffff",
    borderRadius: "24px",
    padding: "28px",
    boxShadow: "0 18px 40px rgba(15, 23, 42, 0.14)",
  },
  sectionTitle: {
    marginTop: "10px",
    marginBottom: "14px",
    color: "#0f172a",
    fontSize: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "16px",
    marginBottom: "18px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "15px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    fontSize: "15px",
    outline: "none",
  },
  textarea: {
    width: "100%",
    minHeight: "120px",
    boxSizing: "border-box",
    padding: "15px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    fontSize: "15px",
    outline: "none",
    marginBottom: "18px",
    resize: "vertical",
    fontFamily: "Arial, sans-serif",
  },
  select: {
    width: "100%",
    boxSizing: "border-box",
    padding: "15px 16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    fontSize: "15px",
    outline: "none",
    marginBottom: "22px",
  },
  submitButton: {
    width: "100%",
    padding: "16px",
    border: "none",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    color: "white",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "8px",
    boxShadow: "0 12px 24px rgba(37, 99, 235, 0.22)",
  },
};

export default Form;