import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import toast, { Toaster } from "react-hot-toast";
import "./UserAuth.css";

function UserRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const uid = res.user.uid;

      await setDoc(doc(db, "users", uid), {
        name: form.name,
        email: form.email,
        phone: form.phone,
        role: "customer",
        createdAt: serverTimestamp()
      });

      toast.success("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="luxury-auth-wrapper">
      <Toaster position="top-center" />
      
      {/* LEFT SIDE: CREATIVE CAR IMAGE */}
      <div className="luxury-auth-image register-image">
        <div className="auth-image-overlay">
          <div className="logo-container" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "36px", fontWeight: "900", color: "#fff", textTransform: "uppercase" }}>TORQUE <span style={{ color: "#ff2020" }}>X</span></span>
            <img src="/torquex-logo.png" alt="TorqueX Logo" style={{ width: "45px", height: "45px", objectFit: "contain", mixBlendMode: "screen", filter: "drop-shadow(0 0 10px rgba(255, 32, 32, 0.3))" }} />
          </div>
          <h1>Join the Elite</h1>
          <p>Create an account to discover, configure, and book your dream vehicle.</p>
        </div>
      </div>

      {/* RIGHT SIDE: CLEAN FORM */}
      <div className="luxury-auth-form-side">
        <div className="form-content">
          <h2 className="login-title">Create Account</h2>
          <p className="login-sub">Enter your details to register.</p>

          {error && <div className="error-msg">{error}</div>}

          <form className="user-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <input name="name" placeholder="Full Name" onChange={handleChange} required />
            </div>

            <div className="input-group">
              <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
            </div>

            <div className="input-group">
              <input name="phone" placeholder="Phone Number" onChange={handleChange} required />
            </div>

            <div className="input-group">
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
            </div>

            <div className="input-group">
              <input type="password" name="confirm" placeholder="Confirm Password" onChange={handleChange} required />
            </div>

            <button type="submit" className="luxury-btn">Create User Account</button>
          </form>

          <p className="auth-switch">
            Already have an account? <span onClick={() => navigate("/login")}>Sign gently in</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserRegister;
