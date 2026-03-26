import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup Successful ✅");
      navigate("/form");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful ✅");
      navigate("/form");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <div style={styles.left}>
          <p style={styles.badge}>Portfolio Builder</p>
          <h1 style={styles.title}>Create your portfolio in minutes</h1>
          <p style={styles.subtitle}>
            Sign up or log in to build a clean, modern, shareable portfolio with
            beautiful templates.
          </p>

          <div style={styles.featureBox}>
            <div style={styles.featureItem}>✨ Modern templates</div>
            <div style={styles.featureItem}>🔗 Shareable portfolio links</div>
            <div style={styles.featureItem}>🔥 Firebase powered</div>
          </div>
        </div>

        <div style={styles.right}>
          <h2 style={styles.formTitle}>Login / Signup</h2>
          <p style={styles.formSubtitle}>Welcome back. Start building.</p>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button onClick={handleLogin} style={styles.loginButton}>
            Login
          </button>

          <button onClick={handleSignup} style={styles.signupButton}>
            Signup
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 35%, #312e81 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    position: "relative",
    overflow: "hidden",
    fontFamily: "Arial, sans-serif",
  },
  overlay: {
    position: "absolute",
    width: "420px",
    height: "420px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    top: "-100px",
    left: "-100px",
    filter: "blur(10px)",
  },
  card: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "1050px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: "28px",
    overflow: "hidden",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    boxShadow: "0 20px 45px rgba(0,0,0,0.25)",
  },
  left: {
    padding: "50px 40px",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  badge: {
    display: "inline-block",
    alignSelf: "flex-start",
    background: "rgba(255,255,255,0.14)",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "bold",
    marginBottom: "22px",
  },
  title: {
    fontSize: "42px",
    margin: "0 0 16px 0",
    lineHeight: 1.15,
  },
  subtitle: {
    fontSize: "17px",
    lineHeight: 1.8,
    color: "#dbeafe",
    marginBottom: "28px",
  },
  featureBox: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  featureItem: {
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "14px 16px",
    borderRadius: "14px",
    color: "#f8fafc",
    fontWeight: "bold",
  },
  right: {
    background: "white",
    padding: "50px 35px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  formTitle: {
    margin: 0,
    fontSize: "32px",
    color: "#0f172a",
  },
  formSubtitle: {
    marginTop: "10px",
    marginBottom: "28px",
    color: "#64748b",
    fontSize: "15px",
  },
  input: {
    padding: "15px 16px",
    marginBottom: "16px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    outline: "none",
    background: "#f8fafc",
  },
  loginButton: {
    padding: "14px",
    border: "none",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "8px",
    boxShadow: "0 10px 22px rgba(37, 99, 235, 0.22)",
  },
  signupButton: {
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid #cbd5e1",
    background: "#fff",
    color: "#0f172a",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "14px",
  },
};

export default Login;