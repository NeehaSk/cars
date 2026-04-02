// import { useLocation, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import "./Navbar.css";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showRegister, setShowRegister] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // one navigation handler (mobile safe)
//   const goTo = (path) => {
//     setMenuOpen(false);
//     setShowRegister(false);
//     setShowLogin(false);
//     navigate(path);
//   };

//   return (
//     <nav className="navbar-main">
//       <div className="nav-container">

//         {/* TITLE (NO RADIUS EVER) */}
//         <div className="nav-title" onClick={() => goTo("/")}>
//           AURORA MOTORS
//         </div>

//         {/* TOGGLER */}
//         <button
//           className="nav-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           ☰
//         </button>

//         {/* MENU */}
//         <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

//           <li className={location.pathname === "/" ? "active" : ""}>
//             <span onClick={() => goTo("/")}>Home</span>
//           </li>

//           <li className={location.pathname === "/cars" ? "active" : ""}>
//             <span onClick={() => goTo("/cars")}>Cars</span>
//           </li>

//           {/* REGISTER */}
//           <li className="dropdown">
//             <span
//               onClick={() => {
//                 setShowRegister(!showRegister);
//                 setShowLogin(false);
//               }}
//             >
//               Register ▾
//             </span>

//             {showRegister && (
//               <div className="dropdown-box">
//                 <div onClick={() => goTo("/register/admin")}>Admin</div>
//                 <div onClick={() => goTo("/register/user")}>Customer</div>
//               </div>
//             )}
//           </li>

//           {/* LOGIN */}
//           <li className="dropdown">
//             <span
//               onClick={() => {
//                 setShowLogin(!showLogin);
//                 setShowRegister(false);
//               }}
//             >
//               Login ▾
//             </span>

//             {showLogin && (
//               <div className="dropdown-box">
//                 <div onClick={() => goTo("/login?role=admin")}>Admin</div>
//                 <div onClick={() => goTo("/login?role=user")}>Customer</div>
//               </div>
//             )}
//           </li>

//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import { useLocation, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import "./Navbar.css";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showRegister, setShowRegister] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [isAdmin, setIsAdmin] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   // check admin role
//   useEffect(() => {
//     const role = localStorage.getItem("role");
//     setIsAdmin(role === "admin");
//   }, []);

//   // one navigation handler (mobile safe)
//   const goTo = (path) => {
//     setMenuOpen(false);
//     setShowRegister(false);
//     setShowLogin(false);
//     navigate(path);
//   };

//   const logout = () => {
//     localStorage.removeItem("role");
//     setIsAdmin(false);
//     goTo("/");
//   };

//   return (
//     <nav className="navbar-main">
//       <div className="nav-container">

//         {/* TITLE (NO RADIUS EVER) */}
//         <div className="nav-title" onClick={() => goTo("/")}>
//           AURORA MOTORS
//         </div>

//         {/* TOGGLER */}
//         <button
//           className="nav-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           ☰
//         </button>

//         {/* MENU */}
//         <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

//           {/* HOME – COMMON */}
//           <li className={location.pathname === "/" ? "active" : ""}>
//             <span onClick={() => goTo("/")}>Home</span>
//           </li>

//           {/* ================= USER / GUEST ================= */}
//           {!isAdmin && (
//             <>
//               <li className={location.pathname === "/cars" ? "active" : ""}>
//                 <span onClick={() => goTo("/cars")}>Cars</span>
//               </li>

//               {/* REGISTER */}
//               <li className="dropdown">
//                 <span
//                   onClick={() => {
//                     setShowRegister(!showRegister);
//                     setShowLogin(false);
//                   }}
//                 >
//                   Register ▾
//                 </span>

//                 {showRegister && (
//                   <div className="dropdown-box">
//                     <div onClick={() => goTo("/register/admin")}>Admin</div>
//                     <div onClick={() => goTo("/register/user")}>Customer</div>
//                   </div>
//                 )}
//               </li>

//               {/* LOGIN */}
//               <li className="dropdown">
//                 <span
//                   onClick={() => {
//                     setShowLogin(!showLogin);
//                     setShowRegister(false);
//                   }}
//                 >
//                   Login ▾
//                 </span>

//                 {showLogin && (
//                   <div className="dropdown-box">
//                     <div onClick={() => goTo("/login?role=admin")}>Admin</div>
//                     <div onClick={() => goTo("/login?role=user")}>Customer</div>
//                   </div>
//                 )}
//               </li>
//             </>
//           )}

//           {/* ================= ADMIN ================= */}
//           {isAdmin && (
//             <>
//               <li>
//                 <span onClick={() => goTo("/admin/dashboard")}>
//                   Dashboard
//                 </span>
//               </li>

//               <li>
//                 <span onClick={() => goTo("/admin/cars")}>
//                   Cars Management
//                 </span>
//               </li>

//               <li>
//                 <span onClick={() => goTo("/admin/users")}>
//                   Users Management
//                 </span>
//               </li>

//               <li>
//                 <span onClick={() => goTo("/admin/enquiries")}>
//                   Enquiries
//                 </span>
//               </li>

//               <li>
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


//                import { useLocation, useNavigate, NavLink } from "react-router-dom";
// import { useState, useEffect } from "react";
// import "./Navbar.css";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showRegister, setShowRegister] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [role, setRole] = useState(null); // admin | customer | null

//   const location = useLocation();
//   const navigate = useNavigate();

//   // ✅ EXISTING EFFECT (kept)
//   useEffect(() => {
//     setRole(localStorage.getItem("role"));
//   }, []);

//   // ✅ ROLE SYNC EFFECT (kept)
//   useEffect(() => {
//     const syncRole = () => {
//       setRole(localStorage.getItem("role"));
//     };

//     window.addEventListener("storage", syncRole);
//     syncRole();

//     return () => {
//       window.removeEventListener("storage", syncRole);
//     };
//   }, []);

//   const closeMenu = () => {
//     setMenuOpen(false);
//     setShowRegister(false);
//     setShowLogin(false);
//   };

//   const goTo = (path) => {
//     closeMenu();
//     navigate(path);
//   };

//   const logout = () => {
//     localStorage.removeItem("role");
//     setRole(null);
//     goTo("/");
//   };

//   return (
//     <nav className="navbar-main">
//       <div className="nav-container">

//         <div className="nav-title" onClick={() => goTo("/")}>
//           AURORA MOTORS
//         </div>

//         <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </button>

//         <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

//           {/* HOME */}
//           <li className={location.pathname === "/" ? "active" : ""}>
//             <span onClick={() => goTo("/")}>Home</span>
//           </li>

//           {/* CARS */}
//           <li className={location.pathname === "/cars" ? "active" : ""}>
//             <span onClick={() => goTo("/cars")}>Cars</span>
//           </li>

//           {/* ===== GUEST ===== */}
//           {!role && (
//             <>
//               <li className="dropdown">
//                 <span
//                   onClick={() => {
//                     setShowRegister(!showRegister);
//                     setShowLogin(false);
//                   }}
//                 >
//                   Register ▾
//                 </span>

//                 {showRegister && (
//                   <div className="dropdown-box">
//                     <div onClick={() => goTo("/register?role=customer")}>
//                       Customer
//                     </div>
//                     <div onClick={() => goTo("/register?role=admin")}>
//                       Admin
//                     </div>
//                   </div>
//                 )}
//               </li>

//               <li className="dropdown">
//                 <span
//                   onClick={() => {
//                     setShowLogin(!showLogin);
//                     setShowRegister(false);
//                   }}
//                 >
//                   Login ▾
//                 </span>

//                 {showLogin && (
//                   <div className="dropdown-box">
//                     <div onClick={() => goTo("/login?role=customer")}>
//                       Customer
//                     </div>
//                     <div onClick={() => goTo("/login?role=admin")}>
//                       Admin
//                     </div>
//                   </div>
//                 )}
//               </li>
//             </>
//           )}

//           {/* ===== ADMIN ===== */}
//           {role === "admin" && (
//             <>
//               <li>
//                 <NavLink to="/admin/dashboard" onClick={closeMenu}>
//                   Dashboard
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/users" onClick={closeMenu}>
//                   Users
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li>
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//           {/* ===== CUSTOMER ===== */}
//           {role === "customer" && (
//             <>
//               {/* ❌ My Account REMOVED */}

//               <li>
//                 <NavLink to="/customer/wishlist" onClick={closeMenu}>
//                   Wishlist
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/history" onClick={closeMenu}>
//                   History
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li>
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import { useLocation, useNavigate, NavLink } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { signOut } from "firebase/auth";
// import { auth } from "../firebase";
// import "./Navbar.css";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showRegister, setShowRegister] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [role, setRole] = useState(null); // admin | customer | null

//   const location = useLocation();
//   const navigate = useNavigate();

//   // ✅ EXISTING EFFECT (unchanged)
//   useEffect(() => {
//     setRole(localStorage.getItem("role"));
//   }, []);

//   // ✅ ROLE SYNC EFFECT (unchanged)
//   useEffect(() => {
//     const syncRole = () => {
//       setRole(localStorage.getItem("role"));
//     };

//     window.addEventListener("storage", syncRole);
//     syncRole();

//     return () => {
//       window.removeEventListener("storage", syncRole);
//     };
//   }, []);

//   const closeMenu = () => {
//     setMenuOpen(false);
//     setShowRegister(false);
//     setShowLogin(false);
//   };

//   const goTo = (path) => {
//     closeMenu();
//     navigate(path);
//   };

//   // 🔥 FIXED LOGOUT (Firebase + your existing logic)
//   const logout = async () => {
//     try {
//       await signOut(auth); // ✅ THIS WAS MISSING
//     } catch (err) {
//       console.error("Logout error:", err);
//     }

//     localStorage.removeItem("role"); // keep existing logic
//     setRole(null);
//     goTo("/login"); // force user to login page
//   };

//   return (
//     <nav className="navbar-main">
//       <div className="nav-container">

//         <div className="nav-title" onClick={() => goTo("/")}>
//           AURORA MOTORS
//         </div>

//         <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </button>

//         <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

//           {/* HOME */}
//           <li className={location.pathname === "/" ? "active" : ""}>
//             <span onClick={() => goTo("/")}>Home</span>
//           </li>

//           {/* CARS */}
//           <li className={location.pathname === "/cars" ? "active" : ""}>
//             <span onClick={() => goTo("/cars")}>Cars</span>
//           </li>

//           {/* ===== GUEST ===== */}
//           {!role && (
//             <>
//               <li className="dropdown">
//                 <span
//                   onClick={() => {
//                     setShowRegister(!showRegister);
//                     setShowLogin(false);
//                   }}
//                 >
//                   Register ▾
//                 </span>

//                 {showRegister && (
//                   <div className="dropdown-box">
//                     <div onClick={() => goTo("/register?role=customer")}>
//                       Customer
//                     </div>
//                     <div onClick={() => goTo("/register?role=admin")}>
//                       Admin
//                     </div>
//                   </div>
//                 )}
//               </li>

//               <li className="dropdown">
//                 <span
//                   onClick={() => {
//                     setShowLogin(!showLogin);
//                     setShowRegister(false);
//                   }}
//                 >
//                   Login ▾
//                 </span>

//                 {showLogin && (
//                   <div className="dropdown-box">
//                     <div onClick={() => goTo("/login?role=customer")}>
//                       Customer
//                     </div>
//                     <div onClick={() => goTo("/login?role=admin")}>
//                       Admin
//                     </div>
//                   </div>
//                 )}
//               </li>
//             </>
//           )}

//           {/* ===== ADMIN ===== */}
//           {role === "admin" && (
//             <>
//               <li>
//                 <NavLink to="/admin/dashboard" onClick={closeMenu}>
//                   Dashboard
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/users" onClick={closeMenu}>
//                   Users
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li>
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//           {/* ===== CUSTOMER ===== */}
//           {role === "customer" && (
//             <>
//               <li>
//                 <NavLink to="/customer/wishlist" onClick={closeMenu}>
//                   Wishlist
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/history" onClick={closeMenu}>
//                   History
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li>
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


// import { useLocation, useNavigate, NavLink } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { signOut } from "firebase/auth";
// import { auth } from "../firebase";
// import "./Navbar.css";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [role, setRole] = useState(null); // admin | customer | null

//   const location = useLocation();
//   const navigate = useNavigate();

//   /* ===== ROLE SYNC ===== */
//   useEffect(() => {
//     setRole(localStorage.getItem("role"));

//     const syncRole = () => {
//       setRole(localStorage.getItem("role"));
//     };

//     window.addEventListener("storage", syncRole);
//     return () => window.removeEventListener("storage", syncRole);
//   }, []);

//   const closeMenu = () => setMenuOpen(false);

//   const goTo = (path) => {
//     closeMenu();
//     navigate(path);
//   };

//   /* ===== LOGOUT ===== */
//   const logout = async () => {
//     try {
//       await signOut(auth);
//     } catch (err) {
//       console.error("Logout error:", err);
//     }

//     localStorage.removeItem("role");
//     setRole(null);
//     goTo("/login");
//   };

//   return (
//     <nav className="navbar-main">
//       <div className="nav-container">

//         {/* LOGO */}
//         <div className="nav-title" onClick={() => goTo("/")}>
//           AURORA MOTORS
//         </div>

//         {/* TOGGLE */}
//         <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </button>

//         <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

//           {/* HOME */}
//           <li className={location.pathname === "/" ? "active" : ""}>
//             <span onClick={() => goTo("/")}>Home</span>
//           </li>

//           {/* CARS */}
//           <li className={location.pathname === "/cars" ? "active" : ""}>
//             <span onClick={() => goTo("/cars")}>Cars</span>
//           </li>

//           {/* ===== GUEST ===== */}
//           {!role && (
//             <>
//               <li className={location.pathname.includes("/register") ? "active" : ""}>
//                 <span onClick={() => goTo("/register")}>Register</span>
//               </li>

//               <li className={location.pathname.includes("/login") ? "active" : ""}>
//                 <span onClick={() => goTo("/login")}>Login</span>
//               </li>
//             </>
//           )}

//           {/* ===== ADMIN ===== */}
//           {role === "admin" && (
//             <>
//               <li>
//                 <NavLink to="/admin/dashboard" onClick={closeMenu}>
//                   Dashboard
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/users" onClick={closeMenu}>
//                   Users
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li className="logout">
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//           {/* ===== CUSTOMER ===== */}
//           {role === "customer" && (
//             <>
//               <li>
//                 <NavLink to="/customer/wishlist" onClick={closeMenu}>
//                   Wishlist
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/history" onClick={closeMenu}>
//                   History
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li className="logout">
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


// import { useLocation, useNavigate, NavLink } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { signOut, onAuthStateChanged } from "firebase/auth";
// import { auth } from "../firebase";
// import "./Navbar.css";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [role, setRole] = useState(null); // admin | customer | null

//   const location = useLocation();
//   const navigate = useNavigate();

//   /* ===== ROLE + AUTH SYNC (LOGIC FIX ONLY) ===== */
//   useEffect(() => {
//     // initial role
//     setRole(localStorage.getItem("role"));

//     // 🔥 listen to firebase auth changes
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (!user) {
//         localStorage.removeItem("role");
//         setRole(null);
//       } else {
//         setRole(localStorage.getItem("role"));
//       }
//     });

//     // keep your storage sync
//     const syncRole = () => {
//       setRole(localStorage.getItem("role"));
//     };

//     window.addEventListener("storage", syncRole);

//     return () => {
//       unsubscribe();
//       window.removeEventListener("storage", syncRole);
//     };
//   }, []);

//   const closeMenu = () => setMenuOpen(false);

//   const goTo = (path) => {
//     closeMenu();
//     navigate(path);
//   };

//   /* ===== LOGOUT (UNCHANGED LOGIC + SAFE) ===== */
//   const logout = async () => {
//     try {
//       await signOut(auth);
//     } catch (err) {
//       console.error("Logout error:", err);
//     }

//     localStorage.removeItem("role");
//     setRole(null);
//     goTo("/login");
//   };

//   return (
//     <nav className="navbar-main">
//       <div className="nav-container">

//         {/* LOGO */}
//         <div className="nav-title" onClick={() => goTo("/")}>
//           AURORA MOTORS
//         </div>

//         {/* TOGGLE */}
//         <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </button>

//         {/* 🔥 FIXED className */}
//         <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

//           {/* HOME */}
//           <li className={location.pathname === "/" ? "active" : ""}>
//             <span onClick={() => goTo("/")}>Home</span>
//           </li>

//           {/* CARS */}
//           <li className={location.pathname === "/cars" ? "active" : ""}>
//             <span onClick={() => goTo("/cars")}>Cars</span>
//           </li>

//           {/* ===== GUEST ===== */}
//           {!role && (
//             <>
//               <li className={location.pathname.includes("/register") ? "active" : ""}>
//                 <span onClick={() => goTo("/register")}>Register</span>
//               </li>

//               <li className={location.pathname.includes("/login") ? "active" : ""}>
//                 <span onClick={() => goTo("/login")}>Login</span>
//               </li>
//             </>
//           )}

//           {/* ===== ADMIN ===== */}
//           {role === "admin" && (
//             <>
//               <li>
//                 <NavLink to="/admin/dashboard" onClick={closeMenu}>
//                   Dashboard
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/users" onClick={closeMenu}>
//                   Users
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/admin/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li className="logout">
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//           {/* ===== CUSTOMER ===== */}
//           {role === "customer" && (
//             <>
//               <li>
//                 <NavLink to="/customer/wishlist" onClick={closeMenu}>
//                   Wishlist
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/history" onClick={closeMenu}>
//                   History
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink to="/customer/enquiries" onClick={closeMenu}>
//                   Enquiries
//                 </NavLink>
//               </li>
//               <li className="logout">
//                 <span onClick={logout}>Logout</span>
//               </li>
//             </>
//           )}

//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import { useLocation, useNavigate, NavLink } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { signOut, onAuthStateChanged } from "firebase/auth";
// import { auth } from "../firebase";
// import "./Navbar.css";

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [role, setRole] = useState(null);

//   const location = useLocation();
//   const navigate = useNavigate();

//   /* ===== AUTH + ROLE SYNC ===== */
//   useEffect(() => {
//     setRole(localStorage.getItem("role"));

//     const unsub = onAuthStateChanged(auth, (user) => {
//       if (!user) {
//         localStorage.removeItem("role");
//         setRole(null);
//       }
//     });

//     return () => unsub();
//   }, []);

//   const goTo = (path) => {
//     setMenuOpen(false);
//     navigate(path);
//   };

//   const logout = async () => {
//     await signOut(auth);
//     localStorage.removeItem("role");
//     setRole(null);
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar-main">
//       <div className="nav-container">

//         <div className="nav-title" onClick={() => goTo("/")}>
//           AURORA MOTORS
//         </div>

//         <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </button>

//         <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

//           <li className={location.pathname === "/" ? "active" : ""}>
//             <span onClick={() => goTo("/")}>Home</span>
//           </li>

//           <li className={location.pathname === "/cars" ? "active" : ""}>
//             <span onClick={() => goTo("/cars")}>Cars</span>
//           </li>

//           {/* ===== GUEST ===== */}
//           {!role && (
//             <>
//               <li>
//                 <span onClick={() => goTo("/register")}>Register</span>
//               </li>
//               <li>
//                 <span onClick={() => goTo("/login")}>Login</span>
//               </li>
//             </>
//           )}

//           {/* ===== ADMIN ===== */}
//           {role === "admin" && (
//             <>
//               <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
//               <li><NavLink to="/admin/users">Users</NavLink></li>
//               <li><NavLink to="/admin/enquiries">Enquiries</NavLink></li>
//               <li className="logout"><span onClick={logout}>Logout</span></li>
//             </>
//           )}

//           {/* ===== CUSTOMER ===== */}
//           {role === "customer" && (
//             <>
//               <li><NavLink to="/customer/bookings">Bookings</NavLink></li>
//               <li><NavLink to="/customer/enquiries">Enquiries</NavLink></li>
//               <li className="logout"><span onClick={logout}>Logout</span></li>
//             </>
//           )}

//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import { useLocation, useNavigate, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  /* ===== AUTH + ROLE SYNC (FIXED) ===== */
  useEffect(() => {
    // initial role
    setRole(localStorage.getItem("role"));

    // firebase auth listener
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        localStorage.removeItem("role");
        setRole(null);
      } else {
        setRole(localStorage.getItem("role"));
      }
    });

    // storage sync (IMPORTANT)
    const syncRole = () => {
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", syncRole);

    return () => {
      unsub();
      window.removeEventListener("storage", syncRole);
    };
  }, []);

  const goTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("role");
    setRole(null);
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar-main">
      <div className="nav-container">

        <div className="nav-title" onClick={() => goTo("/")} style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "900", cursor: "pointer" }}>
          <span style={{ fontSize: "26px", color: "#fff", textTransform: "uppercase", letterSpacing: "1px" }}>TORQUE <span style={{ color: "#ff2020" }}>X</span></span>
          <img src="/torquex-logo.png" alt="TorqueX Logo" style={{ width: "42px", height: "42px", objectFit: "contain" }} />
        </div>

        {/* TOGGLE */}
        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <ul className={`nav-menu ${menuOpen ? "show" : ""}`}>

          {/* HOME */}
          {role !== "admin" && (
            <li className={location.pathname === "/" ? "active" : ""}>
              <span onClick={() => goTo("/")}>Home</span>
            </li>
          )}

          {/* CARS */}
          <li className={location.pathname === "/cars" ? "active" : ""}>
            <span onClick={() => goTo("/cars")}>Cars</span>
          </li>

          {/* ===== GUEST ===== */}
          {!role && (
            <>
              <li>
                <span onClick={() => goTo("/register")}>Register</span>
              </li>
              <li>
                <span onClick={() => goTo("/login")}>Login</span>
              </li>
            </>
          )}

          {/* ===== ADMIN ===== */}
          {role === "admin" && (
            <>
              <li>
                <NavLink to="/admin/dashboard" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin/users" onClick={() => setMenuOpen(false)}>
                  Users
                </NavLink>
              </li>
              <li>
                <NavLink to="/admin/enquiries" onClick={() => setMenuOpen(false)}>
                  Enquiries
                </NavLink>
              </li>
              <li className="logout">
                <span onClick={logout}>Logout</span>
              </li>
            </>
          )}

          {/* ===== CUSTOMER ===== */}
          {role === "customer" && (
            <>
              <li>
                <NavLink to="/customer/bookings" onClick={() => setMenuOpen(false)}>
                  Bookings
                </NavLink>
              </li>
              <li>
                <NavLink to="/customer/enquiries" onClick={() => setMenuOpen(false)}>
                  Enquiries
                </NavLink>
              </li>
              <li className="logout">
                <span onClick={logout}>Logout</span>
              </li>
            </>
          )}

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
