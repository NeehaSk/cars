// import { useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();

//   const role = searchParams.get("role"); // admin | customer

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const API_KEY = "AIzaSyAIuT9jrXC1JPoN1F7L1VTuG79YfotioCQ";

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!role) {
//       setError("Role missing. Please login again.");
//       return;
//     }

//     try {
//       const response = await fetch(
//         `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             email,
//             password,
//             returnSecureToken: true,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error.message);
//       }

//       // ✅ SAVE ROLE (THIS IS KEY)
//       localStorage.setItem("role", role);
//       localStorage.setItem("token", data.idToken);

//       // ✅ REDIRECT + FORCE NAVBAR REFRESH
//       if (role === "admin") {
//         navigate("/admin/dashboard", { replace: true });
//       } else {
//         navigate("/customer/account", { replace: true });
//       }

//       // 🔥 THIS LINE FIXES EVERYTHING
//       window.location.reload();

//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="login-wrapper">
//       <h2>{role === "admin" ? "Admin Login" : "Customer Login"}</h2>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default Login;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase";

// const ADMIN_EMAILS = ["shaikneeha737@gmail.com"]; // admin emails

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       await signInWithEmailAndPassword(auth, email, password);

//       const normalizedEmail = email.trim().toLowerCase();

//       const role = ADMIN_EMAILS.includes(normalizedEmail)
//         ? "admin"
//         : "customer";

//       localStorage.setItem("role", role);

//       if (role === "admin") {
//         navigate("/admin/dashboard");
//       } else {
//         navigate("/customer/account");
//       }

//     } catch (err) {
//       setError("Invalid email or password");
//     }
//   };

//   return (
//     <div className="login-wrapper">
//       <h2>Login</h2>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default Login;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../firebase";

// const ADMIN_EMAILS = ["shaikneeha737@gmail.com"];

// function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       await signInWithEmailAndPassword(auth, email, password);

//       const role = ADMIN_EMAILS.includes(email.toLowerCase())
//         ? "admin"
//         : "customer";

//       localStorage.setItem("role", role);

//       role === "admin"
//         ? navigate("/admin/dashboard")
//         : navigate("/customer/bookings");

//     } catch {
//       setError("Invalid email or password");
//     }
//   };

//   return (
//     <div className="login-wrapper">
//       <h2>Login</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <form onSubmit={handleSubmit}>
//         <input type="email" placeholder="Email" required
//           value={email} onChange={(e) => setEmail(e.target.value)} />
//         <input type="password" placeholder="Password" required
//           value={password} onChange={(e) => setPassword(e.target.value)} />
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Login.css";

const ADMIN_EMAILS = ["shaikneeha737@gmail.com"];

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);

      const role = ADMIN_EMAILS.includes(email.toLowerCase())
        ? "admin"
        : "customer";

      localStorage.setItem("role", role);
      window.dispatchEvent(new Event("storage")); // instantly updates the navbar

      role === "admin"
        ? navigate("/admin/dashboard")
        : navigate("/customer/bookings");

    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="luxury-auth-wrapper">
      {/* LEFT SIDE: CREATIVE CAR IMAGE */}
      <div className="luxury-auth-image login-image">
        <div className="auth-image-overlay">
          <div className="logo-container" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "36px", fontWeight: "900", color: "#fff", textTransform: "uppercase" }}>TORQUE <span style={{ color: "#ff2020" }}>X</span></span>
            <img src="/torquex-logo.png" alt="TorqueX Logo" style={{ width: "45px", height: "45px", objectFit: "contain", mixBlendMode: "screen", filter: "drop-shadow(0 0 10px rgba(255, 32, 32, 0.3))" }} />
          </div>
          <h1>Welcome Back</h1>
          <p>Access your dashboard to manage bookings and test drives.</p>
        </div>
      </div>

      {/* RIGHT SIDE: CLEAN FORM */}
      <div className="luxury-auth-form-side">
        <div className="form-content">
          <h2 className="login-title">Sign In</h2>
          <p className="login-sub">Enter your credentials below.</p>

          {error && <div className="error-msg">{error}</div>}

          <form onSubmit={handleSubmit} className="user-form">
            <div className="input-group">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="luxury-btn">Complete Sign In</button>
          </form>
          
          <p className="auth-switch">
            Don't have an account? <span onClick={() => navigate("/register")}>Register here</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
