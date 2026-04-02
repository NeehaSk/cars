// // import "./Cars.css";

// // function Cars() {
// //   return (
// //     <div className="cars-page">

// //       {/* ===== TITLE ===== */}
// //       <div className="cars-header">
// //         <h1>Our Cars</h1>
// //         <p>
// //           Explore the complete range of luxury, performance, and innovation
// //           crafted by Aurora Motors.
// //         </p>
// //       </div>

// //       {/* ===== IMAGE CAROUSEL ===== */}
// //       <div className="cars-carousel">
// //         <div className="carousel-track">
// //           {[
// //             "https://cdn.pixabay.com/photo/2018/05/03/22/27/mercedes-benz-3371956_1280.jpg",
// //             "https://cdn.pixabay.com/photo/2019/09/20/16/48/bmw-4494068_1280.jpg",
// //             "https://cdn.pixabay.com/photo/2017/06/18/23/09/audi-2413694_1280.jpg",
// //             "https://cdn.pixabay.com/photo/2020/04/09/18/03/electric-car-5015921_1280.jpg",
// //             "https://cdn.pixabay.com/photo/2016/11/29/09/32/car-1869616_1280.jpg",
// //             "https://cdn.pixabay.com/photo/2016/03/27/22/22/ferrari-1281666_1280.jpg",
// //             "https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg",
// //           ].map((img, i) => (
// //             <div className="carousel-img" key={i}>
// //               <img src={img} alt="Car" />
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* ===== CAR CARDS ===== */}
// //       <div className="cars-grid">

// //         <div className="car-card">
// //           <img src="https://cdn.pixabay.com/photo/2018/05/03/22/27/mercedes-benz-3371956_1280.jpg" />
// //           <div className="card-text">
// //             <h3>Luxury Sedans</h3>
// //             <p>Elegance and comfort designed for refined driving.</p>
// //           </div>
// //         </div>

// //         <div className="car-card">
// //           <img src="https://cdn.pixabay.com/photo/2019/09/20/16/48/bmw-4494068_1280.jpg" />
// //           <div className="card-text">
// //             <h3>Performance SUVs</h3>
// //             <p>Powerful presence with uncompromising performance.</p>
// //           </div>
// //         </div>

// //         <div className="car-card">
// //           <img src="https://cdn.pixabay.com/photo/2017/06/18/23/09/audi-2413694_1280.jpg" />
// //           <div className="card-text">
// //             <h3>Sports Cars</h3>
// //             <p>Precision engineering crafted for thrill seekers.</p>
// //           </div>
// //         </div>

// //         <div className="car-card">
// //           <img src="https://cdn.pixabay.com/photo/2020/04/09/18/03/electric-car-5015921_1280.jpg" />
// //           <div className="card-text">
// //             <h3>Electric Vehicles</h3>
// //             <p>The future of sustainable luxury mobility.</p>
// //           </div>
// //         </div>

// //       </div>

// //     </div>
// //   );
// // }

// // export default Cars;



// // import { useEffect, useState } from "react";
// // import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
// // import { auth, db } from "../firebase";
// // import "./Cars.css";

// // function Cars() {
// //   const [cars, setCars] = useState([]);

// //   useEffect(() => {
// //     const fetchCars = async () => {
// //       const snap = await getDocs(collection(db, "cars"));
// //       setCars(snap.docs.map(d => ({ id: d.id, ...d.data() })));
// //     };
// //     fetchCars();
// //   }, []);

// //   // ✅ ADD TO WISHLIST (NEW)
// //   const addToWishlist = async (car) => {
// //     const user = auth.currentUser;

// //     if (!user) {
// //       alert("Please login to add wishlist");
// //       return;
// //     }

// //     await addDoc(
// //       collection(db, "wishlists", user.uid, "items"),
// //       {
// //         name: car.name,
// //         brand: car.brand,
// //         fuel: car.fuel,
// //         price: car.price,
// //         image: car.imageUrl,
// //         createdAt: serverTimestamp()
// //       }
// //     );

// //     alert("Added to Wishlist ❤️");
// //   };

// //   return (
// //     <div className="cars-page">
// //       <div className="cars-header">
// //         <h1>Our Cars</h1>
// //         <p>Explore luxury and performance vehicles.</p>
// //       </div>

// //       <div className="cars-grid">
// //         {cars.map(car => (
// //           <div className="car-card" key={car.id}>
// //             <img src={car.imageUrl} alt={car.name} />

// //             <div className="card-text">
// //               <h3>{car.name}</h3>
// //               <p><b>Brand:</b> {car.brand}</p>
// //               <p><b>Fuel:</b> {car.fuel}</p>
// //               <p><b>Status:</b> {car.status}</p>
// //               <p><b>Price:</b> ₹{car.price}</p>

// //               {/* ✅ NEW BUTTON (NO CSS CHANGE) */}
// //               <button
// //                 style={{
// //                   marginTop: "10px",
// //                   padding: "6px 14px",
// //                   borderRadius: "20px",
// //                   border: "1px solid #000",
// //                   background: "transparent",
// //                   cursor: "pointer"
// //                 }}
// //                 onClick={() => addToWishlist(car)}
// //               >
// //                 ❤️ Add to Wishlist
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // export default Cars;

// // import { useEffect, useState } from "react";
// // import { collection, getDocs } from "firebase/firestore";
// // import { db } from "../firebase";
// // import "./Cars.css";

// // function Cars() {
// //   const [cars, setCars] = useState([]);
// //   const [brandFilter, setBrandFilter] = useState("All");
// //   const [selectedCar, setSelectedCar] = useState(null);

// //   /* ================= FETCH CARS ================= */
// //   useEffect(() => {
// //     const fetchCars = async () => {
// //       try {
// //         const snap = await getDocs(collection(db, "cars"));
// //         const data = snap.docs.map((doc) => ({
// //           id: doc.id,
// //           ...doc.data()
// //         }));
// //         setCars(data);
// //       } catch (err) {
// //         console.error("Firestore error:", err);
// //       }
// //     };

// //     fetchCars();
// //   }, []);

// //   /* ================= FILTER ================= */
// //   const filteredCars =
// //     brandFilter === "All"
// //       ? cars
// //       : cars.filter((car) => car.brand === brandFilter);

// //   /* ================= UI ================= */
// //   return (
// //     <div className="cars-page">

// //       {/* ===== HEADER ===== */}
// //       <div className="cars-header">
// //         <h1>Our Cars</h1>
// //         <p>Explore luxury cars from iconic brands</p>
// //       </div>

// //       {/* ===== FILTERS ===== */}
// //       <div className="cars-filters">
// //         {["All", "BMW", "Mercedes-Benz", "Audi", "Porsche"].map((brand) => (
// //           <button
// //             key={brand}
// //             className={brandFilter === brand ? "active" : ""}
// //             onClick={() => setBrandFilter(brand)}
// //           >
// //             {brand}
// //           </button>
// //         ))}
// //       </div>

// //       {/* ===== GRID ===== */}
// //       <div className="cars-grid">
// //         {filteredCars.map((car) => (
// //           <div
// //             key={car.id}
// //             className="car-card"
// //             onClick={() => setSelectedCar(car)}
// //           >
// //             <img
// //               src={car.imageUrl}
// //               alt={car.model || "Car"}
// //             />

// //             <div className="car-info">
// //               <h3>{car.model}</h3>
// //               <p>{car.brand}</p>
// //               <span>
// //                 ₹ {Number(car.price || 0).toLocaleString()}
// //               </span>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* ===== MODAL ===== */}
// //       {selectedCar && (
// //         <div className="car-modal">
// //           <div className="modal-content">

// //             {/* ❌ CLOSE */}
// //             <button
// //               className="close-btn"
// //               onClick={() => setSelectedCar(null)}
// //             >
// //               ✕
// //             </button>

// //             {/* IMAGE */}
// //             <img
// //               src={selectedCar.imageUrl}
// //               alt={selectedCar.model}
// //             />

// //             {/* DETAILS */}
// //             <div className="modal-info">
// //               <h2>{selectedCar.model}</h2>
// //               <p><b>Brand:</b> {selectedCar.brand}</p>
// //               <p><b>Fuel:</b> {selectedCar.fuel || "—"}</p>
// //               <p><b>Type:</b> {selectedCar.type || "—"}</p>
// //               <p><b>Price:</b> ₹ {Number(selectedCar.price || 0).toLocaleString()}</p>

// //               <div className="modal-actions">
// //                 <button>Book Test Drive</button>
// //                 <button className="outline">Enquire</button>
// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       )}

// //     </div>
// //   );
// // }

// // export default Cars;

// // import { useEffect, useState } from "react";
// // import { collection, getDocs } from "firebase/firestore";
// // import { useNavigate } from "react-router-dom";
// // import { auth, db } from "../firebase";
// // import "./Cars.css";

// // function Cars() {
// //   const navigate = useNavigate();

// //   const [cars, setCars] = useState([]);
// //   const [brand, setBrand] = useState("All");
// //   const [fuel, setFuel] = useState("All");
// //   const [maxPrice, setMaxPrice] = useState("");

// //   /* ================= FETCH ================= */
// //   useEffect(() => {
// //     const fetchCars = async () => {
// //       const snap = await getDocs(collection(db, "cars"));
// //       const list = snap.docs.map((doc) => ({
// //         id: doc.id,
// //         ...doc.data()
// //       }));
// //       setCars(list);
// //     };
// //     fetchCars();
// //   }, []);

// //   /* ================= FILTER LOGIC ================= */
// //   const filteredCars = cars.filter((car) => {
// //     if (brand !== "All" && car.brand !== brand) return false;
// //     if (fuel !== "All" && car.fuel !== fuel) return false;
// //     if (maxPrice && car.price > maxPrice) return false;
// //     return true;
// //   });

// //   /* ================= AUTH CHECK ================= */
// //   const handleProtectedAction = () => {
// //     if (!auth.currentUser) {
// //       navigate("/login");
// //       return false;
// //     }
// //     return true;
// //   };

// //   return (
// //     <div className="cars-page">

// //       {/* ===== HEADER ===== */}
// //       <div className="cars-header">
// //         <h1>Our Cars</h1>
// //         <p>Select your perfect luxury drive</p>
// //       </div>

// //       {/* ===== FILTER FORM ===== */}
// //       <div className="cars-filters">
// //         <select value={brand} onChange={(e) => setBrand(e.target.value)}>
// //           <option value="All">All Brands</option>
// //           <option value="BMW">BMW</option>
// //           <option value="Mercedes-Benz">Mercedes-Benz</option>
// //           <option value="Audi">Audi</option>
// //           <option value="Porsche">Porsche</option>
// //         </select>

// //         <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
// //           <option value="All">All Fuel</option>
// //           <option value="Petrol">Petrol</option>
// //           <option value="Diesel">Diesel</option>
// //           <option value="Electric">Electric</option>
// //         </select>

// //         <input
// //           type="number"
// //           placeholder="Max Price"
// //           value={maxPrice}
// //           onChange={(e) => setMaxPrice(e.target.value)}
// //         />
// //       </div>

// //       {/* ===== GRID ===== */}
// //       <div className="cars-grid">
// //         {filteredCars.map((car) => (
// //           <div className="car-card" key={car.id}>

// //             <img src={car.imageUrl} alt={car.model} />

// //             <div className="car-info">
// //               <h3>{car.model}</h3>
// //               <p className="brand">{car.brand}</p>
// //               <p className="fuel">Fuel: {car.fuel}</p>
// //               <span className="price">
// //                 ₹ {Number(car.price).toLocaleString()}
// //               </span>

// //               <div className="car-actions">
// //                 <button
// //                   onClick={() => handleProtectedAction() && alert("Test Drive Booked")}
// //                 >
// //                   Test Drive
// //                 </button>

// //                 <button
// //                   className="outline"
// //                   onClick={() => handleProtectedAction() && alert("Enquiry Sent")}
// //                 >
// //                   Enquiry
// //                 </button>

// //                 <button
// //                   className="outline"
// //                   onClick={() => handleProtectedAction() && alert("Booking Started")}
// //                 >
// //                   Book Now
// //                 </button>
// //               </div>
// //             </div>

// //           </div>
// //         ))}
// //       </div>

// //     </div>
// //   );
// // }

// // export default Cars;

// import { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// import { auth, db } from "../firebase";
// import "./Cars.css";

// function Cars() {
//   const navigate = useNavigate();

//   const [cars, setCars] = useState([]);
//   const [brand, setBrand] = useState("All");
//   const [fuel, setFuel] = useState("All");
//   const [sort, setSort] = useState("");

//   // image modal
//   const [activeCar, setActiveCar] = useState(null);
//   const [imgIndex, setImgIndex] = useState(0);

//   /* ================= FETCH ================= */
//   useEffect(() => {
//     const fetchCars = async () => {
//       const snap = await getDocs(collection(db, "cars"));
//       const list = snap.docs.map(doc => ({
//         id: doc.id,
//         ...doc.data()
//       }));
//       setCars(list);
//     };
//     fetchCars();
//   }, []);

//   /* ================= FILTER ================= */
//   const filteredCars = cars
//     .filter(car => {
//       if (brand !== "All" && car.brand?.toLowerCase() !== brand.toLowerCase()) {
//         return false;
//       }

//       if (fuel !== "All" && car.fuel?.toLowerCase() !== fuel.toLowerCase()) {
//         return false;
//       }

//       return true;
//     })
//     .sort((a, b) => {
//       if (sort === "low-high") return a.price - b.price;
//       if (sort === "high-low") return b.price - a.price;
//       return 0;
//     });

//   /* ================= AUTH GUARD ================= */
//   const requireLogin = () => {
//     if (!auth.currentUser) {
//       navigate("/login");
//       return false;
//     }
//     return true;
//   };

//   return (
//     <div className="cars-page">

//       {/* ===== HEADER ===== */}
//       <div className="cars-header">
//         <h1>Our Cars</h1>
//         <p>Explore premium luxury vehicles</p>
//       </div>

//       {/* ===== FILTERS ===== */}
//       <div className="cars-filters">

//         <select value={brand} onChange={(e) => setBrand(e.target.value)}>
//           <option value="All">All Brands</option>
//           <option value="BMW">BMW</option>
//           <option value="Mercedes-Benz">Mercedes-Benz</option>
//           <option value="Audi">Audi</option>
//           <option value="Porsche">Porsche</option>
//         </select>

//         <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
//           <option value="All">All Fuel</option>
//           <option value="Petrol">Petrol</option>
//           <option value="Diesel">Diesel</option>
//           <option value="Electric">Electric</option>
//         </select>

//         <select value={sort} onChange={(e) => setSort(e.target.value)}>
//           <option value="">Sort by Price</option>
//           <option value="low-high">Low → High</option>
//           <option value="high-low">High → Low</option>
//         </select>

//       </div>

//       {/* ===== GRID ===== */}
//       <div className="cars-grid">
//         {filteredCars.map(car => (
//           <div className="car-card" key={car.id}>

//             <div className="car-image">
//               <img
//                 src={car.images?.[0]}
//                 alt={car.model}
//                 onClick={() => {
//                   setActiveCar(car);
//                   setImgIndex(0);
//                 }}
//               />
//             </div>

//             <div className="car-info">
//               <h3>{car.model}</h3>
//               <p className="brand">{car.brand}</p>
//               <p className="fuel">Fuel: {car.fuel}</p>
//               <span className="price">
//                 ₹ {Number(car.price).toLocaleString()}
//               </span>

//               <div className="car-actions">
//                 <button onClick={() => requireLogin() && alert("Test Drive Requested")}>
//                   Test Drive
//                 </button>

//                 <button
//                   className="outline"
//                   onClick={() => requireLogin() && alert("Enquiry Sent")}
//                 >
//                   Enquiry
//                 </button>

//                 <button
//                   className="outline"
//                   onClick={() => requireLogin() && alert("Booking Started")}
//                 >
//                   Book Now
//                 </button>
//               </div>
//             </div>

//           </div>
//         ))}
//       </div>

//       {/* ===== IMAGE MODAL ===== */}
//       {activeCar && (
//         <div className="image-modal">
//           <span
//             className="close"
//             onClick={() => setActiveCar(null)}
//           >
//             ✕
//           </span>

//           <button
//             className="nav left"
//             onClick={() =>
//               setImgIndex(
//                 (imgIndex - 1 + activeCar.images.length) %
//                 activeCar.images.length
//               )
//             }
//           >
//             ‹
//           </button>

//           <img src={activeCar.images[imgIndex]} alt="" />

//           <button
//             className="nav right"
//             onClick={() =>
//               setImgIndex((imgIndex + 1) % activeCar.images.length)
//             }
//           >
//             ›
//           </button>
//         </div>
//       )}

//     </div>
//   );
// }

// export default Cars;

// import { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// import { auth, db } from "../firebase";
// import "./Cars.css";

// function Cars() {
//   const navigate = useNavigate();

//   const [cars, setCars] = useState([]);
//   const [brand, setBrand] = useState("All");
//   const [fuel, setFuel] = useState("All");
//   const [sort, setSort] = useState("");

//   // image modal
//   const [activeCar, setActiveCar] = useState(null);
//   const [imgIndex, setImgIndex] = useState(0);

//   /* ================= FETCH ================= */
//   useEffect(() => {
//     const fetchCars = async () => {
//       const snap = await getDocs(collection(db, "cars"));
//       const list = snap.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setCars(list);
//     };
//     fetchCars();
//   }, []);

//   /* ================= FILTER + SORT ================= */
//   const filteredCars = cars
//     .filter((car) => {
//       // BRAND FILTER
//       if (
//         brand !== "All" &&
//         car.brand?.toLowerCase().trim() !== brand.toLowerCase()
//       ) {
//         return false;
//       }

//       // FUEL FILTER
//       if (
//         fuel !== "All" &&
//         car.fuel?.toLowerCase().trim() !== fuel.toLowerCase()
//       ) {
//         return false;
//       }

//       return true;
//     })
//     .sort((a, b) => {
//       const priceA = Number(a.price);
//       const priceB = Number(b.price);

//       if (sort === "low-high") return priceA - priceB;
//       if (sort === "high-low") return priceB - priceA;
//       return 0;
//     });

//   /* ================= AUTH GUARD ================= */
//   const requireLogin = () => {
//     if (!auth.currentUser) {
//       navigate("/login");
//       return false;
//     }
//     return true;
//   };

//   return (
//     <div className="cars-page">
//       {/* ===== HEADER ===== */}
//       <div className="cars-header">
//         <h1>Our Cars</h1>
//         <p>Explore premium luxury vehicles</p>
//       </div>

//       {/* ===== FILTERS ===== */}
//       <div className="cars-filters">
//         <select value={brand} onChange={(e) => setBrand(e.target.value)}>
//           <option value="All">All Brands</option>
//           <option value="BMW">BMW</option>
//           <option value="Mercedes-Benz">Mercedes-Benz</option>
//           <option value="Audi">Audi</option>
//           <option value="Porsche">Porsche</option>
//         </select>

//         <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
//           <option value="All">All Fuel</option>
//           <option value="Petrol">Petrol</option>
//           <option value="Diesel">Diesel</option>
//           <option value="Electric">Electric</option>
//         </select>

//         <select value={sort} onChange={(e) => setSort(e.target.value)}>
//           <option value="">Sort by Price</option>
//           <option value="low-high">Low → High</option>
//           <option value="high-low">High → Low</option>
//         </select>
//       </div>

//       {/* ===== GRID ===== */}
//       <div className="cars-grid">
//         {filteredCars.map((car) => (
//           <div className="car-card" key={car.id}>
//             <div className="car-image">
//               <img
//                 src={car.images?.[0]}
//                 alt={car.model}
//                 onClick={() => {
//                   setActiveCar(car);
//                   setImgIndex(0);
//                 }}
//               />
//             </div>

//             <div className="car-info">
//               <p className="brand">{car.brand}</p>
//               <h3>{car.model}</h3>
//               <p className="fuel">Fuel: {car.fuel}</p>

//               <span className="price">
//                 ₹ {Number(car.price).toLocaleString()}
//               </span>

//               <div className="car-actions">
//                 <button
//                   onClick={() =>
//                     requireLogin() && alert("Test Drive Requested")
//                   }
//                 >
//                   Test Drive
//                 </button>

//                 <button
//                   onClick={() => requireLogin() && alert("Enquiry Sent")}
//                 >
//                   Enquiry
//                 </button>

//                 <button
//                   onClick={() => requireLogin() && alert("Booking Started")}
//                 >
//                   Book Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* ===== IMAGE MODAL ===== */}
//       {activeCar && (
//         <div className="image-modal">
//           <span className="close" onClick={() => setActiveCar(null)}>
//             ✕
//           </span>

//           <button
//             className="nav left"
//             onClick={() =>
//               setImgIndex(
//                 (imgIndex - 1 + activeCar.images.length) %
//                   activeCar.images.length
//               )
//             }
//           >
//             ‹
//           </button>

//           <img src={activeCar.images[imgIndex]} alt="Car" />

//           <button
//             className="nav right"
//             onClick={() =>
//               setImgIndex((imgIndex + 1) % activeCar.images.length)
//             }
//           >
//             ›
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Cars;

// import { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth, db } from "../firebase";
// import "./Cars.css";

// function Cars() {
//   const navigate = useNavigate();

//   const [cars, setCars] = useState([]);
//   const [brand, setBrand] = useState("All");
//   const [fuel, setFuel] = useState("All");
//   const [sort, setSort] = useState("");

//   // 🔐 AUTH STATES
//   const [authReady, setAuthReady] = useState(false);
//   const [user, setUser] = useState(null);

//   // image modal
//   const [activeCar, setActiveCar] = useState(null);
//   const [imgIndex, setImgIndex] = useState(0);

//   /* ================= AUTH LISTENER ================= */
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (u) => {
//       setUser(u);
//       setAuthReady(true); // ✅ auth state resolved
//     });

//     return () => unsubscribe();
//   }, []);

//   /* ================= FETCH CARS ================= */
//   useEffect(() => {
//     const fetchCars = async () => {
//       const snap = await getDocs(collection(db, "cars"));
//       setCars(
//         snap.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }))
//       );
//     };
//     fetchCars();
//   }, []);

//   /* ================= FILTER + SORT ================= */
//   const filteredCars = cars
//     .filter((car) => {
//       if (
//         brand !== "All" &&
//         car.brand?.toLowerCase().trim() !== brand.toLowerCase()
//       ) return false;

//       if (
//         fuel !== "All" &&
//         car.fuel?.toLowerCase().trim() !== fuel.toLowerCase()
//       ) return false;

//       return true;
//     })
//     .sort((a, b) => {
//       const pa = Number(a.price);
//       const pb = Number(b.price);
//       if (sort === "low-high") return pa - pb;
//       if (sort === "high-low") return pb - pa;
//       return 0;
//     });

//   /* ================= HARD LOGIN GUARD ================= */
//   const handleProtectedAction = (message) => {
//     // 🚫 auth not ready yet → BLOCK
//     if (!authReady) return;

//     // 🚫 NOT logged in → FORCE redirect
//     if (!user) {
//       navigate("/login", { replace: true });
//       return;
//     }

//     // ✅ logged in → allow
//     alert(message);
//   };

//   return (
//     <div className="cars-page">
//       <div className="cars-header">
//         <h1>Our Cars</h1>
//         <p>Explore premium luxury vehicles</p>
//       </div>

//       <div className="cars-filters">
//         <select value={brand} onChange={(e) => setBrand(e.target.value)}>
//           <option value="All">All Brands</option>
//           <option value="BMW">BMW</option>
//           <option value="Mercedes-Benz">Mercedes-Benz</option>
//           <option value="Audi">Audi</option>
//           <option value="Porsche">Porsche</option>
//         </select>

//         <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
//           <option value="All">All Fuel</option>
//           <option value="Petrol">Petrol</option>
//           <option value="Diesel">Diesel</option>
//           <option value="Electric">Electric</option>
//         </select>

//         <select value={sort} onChange={(e) => setSort(e.target.value)}>
//           <option value="">Sort by Price</option>
//           <option value="low-high">Low → High</option>
//           <option value="high-low">High → Low</option>
//         </select>
//       </div>

//       <div className="cars-grid">
//         {filteredCars.map((car) => (
//           <div className="car-card" key={car.id}>
//             <div className="car-image">
//               <img
//                 src={car.images?.[0]}
//                 alt={car.model}
//                 onClick={() => {
//                   setActiveCar(car);
//                   setImgIndex(0);
//                 }}
//               />
//             </div>

//             <div className="car-info">
//               <p className="brand">{car.brand}</p>
//               <h3>{car.model}</h3>
//               <p className="fuel">Fuel: {car.fuel}</p>

//               <span className="price">
//                 ₹ {Number(car.price).toLocaleString()}
//               </span>

//               <div className="car-actions">
//                 <button
//                   onClick={() =>
//                     handleProtectedAction("Test Drive Requested")
//                   }
//                 >
//                   Test Drive
//                 </button>

//                 <button
//                   onClick={() =>
//                     handleProtectedAction("Enquiry Sent")
//                   }
//                 >
//                   Enquiry
//                 </button>

//                 <button
//                   onClick={() =>
//                     handleProtectedAction("Booking Started")
//                   }
//                 >
//                   Book Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {activeCar && (
//         <div className="image-modal">
//           <span className="close" onClick={() => setActiveCar(null)}>✕</span>

//           <button
//             className="nav left"
//             onClick={() =>
//               setImgIndex(
//                 (imgIndex - 1 + activeCar.images.length) %
//                 activeCar.images.length
//               )
//             }
//           >
//             ‹
//           </button>

//           <img src={activeCar.images[imgIndex]} alt="Car" />

//           <button
//             className="nav right"
//             onClick={() =>
//               setImgIndex((imgIndex + 1) % activeCar.images.length)
//             }
//           >
//             ›
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Cars;


import { useEffect, useState } from "react";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";
import { auth, db } from "../firebase";
import toast, { Toaster } from "react-hot-toast";
import "./Cars.css";

function Cars() {
  const navigate = useNavigate();
  const location = useLocation();

  const [cars, setCars] = useState([]);
  const [brand, setBrand] = useState("All");
  const [fuel, setFuel] = useState("All");
  const [sort, setSort] = useState("");

  // Update brand based on URL parameter when navigating from Home
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const urlBrand = searchParams.get("brand");

    if (urlBrand && cars.length > 0) {
      // Create a list of available brands from actual data
      const availableBrands = ["All", ...new Set(cars.map(c => c.brand?.trim()).filter(Boolean))];
      
      // Try to find an exact or fuzzy match (ignoring case, spaces, and dashes)
      const cleanUrlBrand = urlBrand.toLowerCase().replace(/[- ]/g, "");
      const matched = availableBrands.find(b => b.toLowerCase().replace(/[- ]/g, "") === cleanUrlBrand);
      
      if (matched) {
        setBrand(matched);
      } else {
        setBrand(urlBrand);
      }
    } else if (!urlBrand) {
      setBrand("All");
    }
  }, [location.search, cars]);

  // image modal
  const [activeCar, setActiveCar] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);

  // form modals
  const [testDriveCar, setTestDriveCar] = useState(null);
  const [tdDate, setTdDate] = useState("");
  const [tdTime, setTdTime] = useState("");

  const [enquiryCar, setEnquiryCar] = useState(null);
  const [enquiryMsg, setEnquiryMsg] = useState("");

  /* ================= FETCH ================= */
  useEffect(() => {
    const fetchCars = async () => {
      const snap = await getDocs(collection(db, "cars"));
      const list = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCars(list);
    };

    fetchCars();
  }, []);

  /* ================= SCROLL REVEAL ANIMATIONS ================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    // Give React a tick to render new filtered cards before observing
    setTimeout(() => {
      const elements = document.querySelectorAll('.scroll-reveal');
      elements.forEach(el => observer.observe(el));
    }, 50);

    return () => observer.disconnect();
  }, [cars, brand, fuel, sort]);

  /* ================= DYNAMIC FILTER OPTIONS ================= */
  // Build brand list dynamically from actual DB data
  const brandOptions = ["All", ...new Set(
    cars.map(c => c.brand?.trim()).filter(Boolean)
  )].sort();

  // Build fuel list dynamically (handles "petrol/Diesel" compound values)
  const fuelOptions = ["All", ...new Set(
    cars.flatMap(c =>
      (c.fuel || "").split("/").map(f => f.trim()).filter(Boolean)
    ).map(f => f.charAt(0).toUpperCase() + f.slice(1).toLowerCase())
  )].sort();

  /* ================= FILTER + SORT ================= */
  const filteredCars = cars
    .filter((car) => {
      // Brand filter — highly robust fuzzy match
      if (brand !== "All") {
        const dbBrand = (car.brand || "").toLowerCase().replace(/[-_ ]/g, "");
        const searchBrand = brand.toLowerCase().replace(/[-_ ]/g, "");
        
        // if neither string contains the other, it's not a match!
        if (!dbBrand.includes(searchBrand) && !searchBrand.includes(dbBrand)) {
          return false;
        }
      }

      // Fuel filter — handles compound values like "petrol/Diesel"
      if (fuel !== "All") {
        const carFuels = (car.fuel || "")
          .split("/")
          .map(f => f.trim().toLowerCase());
        if (!carFuels.includes(fuel.toLowerCase())) return false;
      }

      return true;
    })
    .sort((a, b) => {
      const priceA = Number(a.price);
      const priceB = Number(b.price);
      if (sort === "low-high") return priceA - priceB;
      if (sort === "high-low") return priceB - priceA;
      return 0;
    });

  /* ================= HARD AUTH GUARD ================= */
  const forceLoginIfGuest = () => {
    const user = auth.currentUser;                 // Firebase auth
    const role = localStorage.getItem("role");    // Your app role

    // 🚫 BLOCK if either is missing
    if (!user || !role) {
      navigate("/login", { replace: true });
      return false;
    }

    return true;
  };

  return (
    <div className="cars-page">
      <Toaster position="top-center" reverseOrder={false} />
      
      {/* ===== HEADER ===== */}
      <div className="cars-header scroll-reveal">
        <h1>Our Cars</h1>
        <p>Explore premium luxury vehicles</p>
      </div>

      {/* ===== FILTERS ===== */}
      <div className="cars-filters scroll-reveal">
        <div className="filter-group">
          <label>Brand</label>
          <select value={brand} onChange={(e) => setBrand(e.target.value)}>
            {brandOptions.map(b => (
              <option key={b} value={b}>{b === "All" ? "All Brands" : b}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Fuel Type</label>
          <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
            {fuelOptions.map(f => (
              <option key={f} value={f}>{f === "All" ? "All Fuel Types" : f}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by Price</label>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Default</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>

        {(brand !== "All" || fuel !== "All" || sort !== "") && (
          <button
            className="filter-clear"
            onClick={() => { setBrand("All"); setFuel("All"); setSort(""); }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* ===== RESULTS COUNT ===== */}
      <p className="cars-count scroll-reveal">
        {filteredCars.length} vehicle{filteredCars.length !== 1 ? "s" : ""} found
      </p>

      {/* ===== GRID ===== */}
      <div className="cars-grid">
        {filteredCars.map((car, index) => (
          <div 
            className="car-card scroll-reveal" 
            key={car.id} 
            style={{ transitionDelay: `${index * 0.05}s` }}
          >
            <div className="car-image">
              <img
                src={car.images?.[0]}
                alt={car.model}
                onClick={() => {
                  setActiveCar(car);
                  setImgIndex(0);
                }}
              />
            </div>

            <div className="car-info">
              <p className="brand">{car.brand}</p>
              <h3>{car.model}</h3>
              <p className="fuel">Fuel: {car.fuel}</p>

              <span className="price">
                ₹ {Number(car.price).toLocaleString()}
              </span>

              <div className="car-actions">
                <button
                  onClick={() => {
                    if (!forceLoginIfGuest()) return;
                    setTestDriveCar(car);
                  }}
                >
                  Test Drive
                </button>

                <button
                  onClick={() => {
                    if (!forceLoginIfGuest()) return;
                    setEnquiryCar(car);
                  }}
                >
                  Enquiry
                </button>

                <button
                  disabled={car.status === "Out of Stock" || car.status === "Booked"}
                  style={
                    (car.status === "Out of Stock" || car.status === "Booked") 
                      ? { opacity: 0.6, cursor: "not-allowed", background: "#e0e0e0", color: "#888", border: "none" }
                      : {}
                  }
                  onClick={async () => {
                    if (car.status === "Out of Stock" || car.status === "Booked") return;
                    if (!forceLoginIfGuest()) return;
                    
                    const loadingToast = toast.loading("Confirming your booking...");

                    try {
                      await addDoc(collection(db, "bookings"), {
                        carId: car.id || "Unknown ID",
                        carName: car.model || "Unknown Model",
                        brand: car.brand || "Unknown Brand",
                        price: car.price || 0,
                        carImage: car.images?.[0] || "",
                        customerId: auth.currentUser.uid,
                        email: auth.currentUser.email || "No Email",
                        name: auth.currentUser.displayName || "Customer",
                        status: "pending",
                        createdAt: serverTimestamp()
                      });
                      
                      toast.success("Booking confirmed successfully!", { id: loadingToast });
                    } catch(err) {
                      toast.error("Error booking: " + err.message, { id: loadingToast });
                      console.error("Booking Error:", err);
                    }
                  }}
                >
                  {car.status === "Out of Stock" || car.status === "Booked" ? "Booked" : "Book Now"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== IMAGE MODAL ===== */}
      {activeCar && (
        <div className="image-modal">
          <span className="close" onClick={() => setActiveCar(null)}>✕</span>

          <button
            className="nav left"
            onClick={() =>
              setImgIndex(
                (imgIndex - 1 + activeCar.images.length) %
                activeCar.images.length
              )
            }
          >
            ‹
          </button>

          <img src={activeCar.images[imgIndex]} alt="Car" />

          <button
            className="nav right"
            onClick={() =>
              setImgIndex((imgIndex + 1) % activeCar.images.length)
            }
          >
            ›
          </button>
        </div>
      )}

      {/* ===== TEST DRIVE MODAL ===== */}
      {testDriveCar && (
        <div className="form-modal">
          <div className="form-modal-content">
            <span className="close-btn" onClick={() => setTestDriveCar(null)}>✕</span>
            <h2>Book Test Drive</h2>
            <p>Schedule a test drive for {testDriveCar.brand} {testDriveCar.model}</p>
            
            <div className="form-group">
              <label>Select Date</label>
              <input type="date" value={tdDate} onChange={(e) => setTdDate(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Select Time</label>
              <input type="time" value={tdTime} onChange={(e) => setTdTime(e.target.value)} required />
            </div>

            <button 
              className="submit-btn" 
              onClick={async () => {
                if (!tdDate || !tdTime) {
                  toast.error("Please select a date and time.");
                  return;
                }
                const loadingToast = toast.loading("Scheduling test drive...");
                try {
                  await addDoc(collection(db, "testDrives"), {
                      carId: testDriveCar.id || "Unknown",
                      carName: testDriveCar.model || "Unknown",
                      brand: testDriveCar.brand || "Unknown",
                      carImage: testDriveCar.images?.[0] || "",
                      customerId: auth.currentUser.uid,
                      name: auth.currentUser.displayName || "Customer",
                      email: auth.currentUser.email || "No Email",
                      date: tdDate,
                      time: tdTime,
                      status: "pending",
                      createdAt: serverTimestamp()
                  });
                  toast.success("Test drive scheduled successfully!", { id: loadingToast });
                  setTestDriveCar(null);
                  setTdDate("");
                  setTdTime("");
                } catch(err) {
                  toast.error("Error scheduling test drive.", { id: loadingToast });
                  console.error(err);
                }
              }}
            >
              Confirm Schedule
            </button>
          </div>
        </div>
      )}

      {/* ===== ENQUIRY MODAL ===== */}
      {enquiryCar && (
        <div className="form-modal">
          <div className="form-modal-content">
            <span className="close-btn" onClick={() => setEnquiryCar(null)}>✕</span>
            <h2>Send Enquiry</h2>
            <p>Ask us anything about the {enquiryCar.brand} {enquiryCar.model}</p>
            
            <div className="form-group">
              <textarea 
                rows="5" 
                placeholder="Type your questions here..." 
                value={enquiryMsg} 
                onChange={(e) => setEnquiryMsg(e.target.value)} 
                required 
              />
            </div>

            <button 
              className="submit-btn" 
              onClick={async () => {
                if (!enquiryMsg.trim()) {
                  toast.error("Please enter a message.");
                  return;
                }
                const loadingToast = toast.loading("Sending enquiry...");
                try {
                  await addDoc(collection(db, "enquiries"), {
                      carId: enquiryCar.id || "Unknown",
                      carName: enquiryCar.model || "Unknown",
                      customerId: auth.currentUser.uid,
                      email: auth.currentUser.email || "No Email",
                      name: auth.currentUser.displayName || "Customer",
                      message: enquiryMsg,
                      status: "pending",
                      reply: "",
                      createdAt: serverTimestamp()
                  });
                  toast.success("Enquiry sent successfully!", { id: loadingToast });
                  setEnquiryCar(null);
                  setEnquiryMsg("");
                } catch(err) {
                  toast.error("Error sending enquiry.", { id: loadingToast });
                  console.error(err);
                }
              }}
            >
              Submit Enquiry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cars;
