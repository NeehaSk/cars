// // import "./AdminPanel.css";

// // function Dashboard() {
// //   return (
// //     <div className="admin-page">
// //       <h1>Admin Dashboard</h1>
// //       <p className="admin-sub">
// //         Complete overview of Aurora Motors operations
// //       </p>

// //       {/* STATS */}
// //       <div className="admin-cards">
// //         <div className="admin-card">
// //           <h3>Total Cars Listed</h3>
// //           <span>24</span>
// //         </div>

// //         <div className="admin-card">
// //           <h3>Registered Customers</h3>
// //           <span>312</span>
// //         </div>

// //         <div className="admin-card">
// //           <h3>Active Enquiries</h3>
// //           <span>18</span>
// //         </div>

// //         <div className="admin-card">
// //           <h3>Test Drive Requests</h3>
// //           <span>9</span>
// //         </div>
// //       </div>

// //       {/* QUICK INSIGHTS */}
// //       <div className="admin-section">
// //         <h2>Quick Insights</h2>

// //         <ul className="admin-insights">
// //           <li>🚗 Most viewed car: <b>Mercedes GLC</b></li>
// //           <li>⚡ Fast growing segment: <b>Electric Vehicles</b></li>
// //           <li>📈 Enquiries increased by <b>12%</b> this month</li>
// //           <li>👥 New users registered today: <b>7</b></li>
// //         </ul>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Dashboard;


// // import { useState } from "react";
// // import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// // import { db } from "../firebase";
// // import Table from "./table";

// // function Dashboard() {
// //   const [car, setCar] = useState({
// //     name: "",
// //     brand: "",
// //     type: "",
// //     fuel: "",
// //     price: "",
// //     status: "Available",
// //     imageUrl: ""
// //   });

// //   const handleChange = (e) => {
// //     setCar({ ...car, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       await addDoc(collection(db, "cars"), {
// //         ...car,
// //         price: Number(car.price),
// //         createdAt: serverTimestamp()
// //       });

// //       alert("Car added successfully");
// //       setCar({
// //         name: "",
// //         brand: "",
// //         type: "",
// //         fuel: "",
// //         price: "",
// //         status: "Available",
// //         imageUrl: ""
// //       });
// //     } catch (error) {
// //       console.error(error);
// //     }
// //   };

// //   return (
// //     <>
// //     <form onSubmit={handleSubmit}>
// //       <input name="name" value={car.name} onChange={handleChange} placeholder="Car Name" />
// //       <input name="brand" value={car.brand} onChange={handleChange} placeholder="Brand" />
// //       <input name="type" value={car.type} onChange={handleChange} placeholder="Type" />
// //       <input name="fuel" value={car.fuel} onChange={handleChange} placeholder="Fuel" />
// //       <input name="price" value={car.price} onChange={handleChange} placeholder="Price" />
// //       <input name="imageUrl" value={car.imageUrl} onChange={handleChange} placeholder="Image URL" />

// //       <select name="status" value={car.status} onChange={handleChange}>
// //         <option>Available</option>
// //         <option>Out of Stock</option>
// //       </select>

// //       <button type="submit">Add Car</button>
// //     </form>
// //     <Table/>
// //     </>
// //   );
// // }

// // export default Dashboard;



// // import { useEffect, useState } from "react";
// // import {
// //   collection,
// //   addDoc,
// //   getDocs,
// //   deleteDoc,
// //   updateDoc,
// //   doc,
// //   serverTimestamp
// // } from "firebase/firestore";
// // import { db } from "../firebase";
// // import "bootstrap/dist/css/bootstrap.min.css";

// // function Dashboard() {
// //   /* ================= STATE ================= */
// //   const [car, setCar] = useState({
// //     name: "",
// //     brand: "",
// //     type: "",
// //     fuel: "",
// //     price: "",
// //     status: "Available"
// //   });

// //   const [cars, setCars] = useState([]);
// //   const [editId, setEditId] = useState(null);
// //   const [imagePreview, setImagePreview] = useState(null);

// //   /* ================= FETCH ================= */
// //   const fetchCars = async () => {
// //     const snapshot = await getDocs(collection(db, "cars"));
// //     const data = snapshot.docs.map((doc) => ({
// //       id: doc.id,
// //       ...doc.data()
// //     }));
// //     setCars(data);
// //   };

// //   useEffect(() => {
// //     fetchCars();
// //   }, []);

// //   /* ================= HANDLERS ================= */
// //   const handleChange = (e) => {
// //     setCar({ ...car, [e.target.name]: e.target.value });
// //   };

// //   const handleImageChange = (e) => {
// //     const file = e.target.files[0];
// //     if (file) {
// //       setImagePreview(URL.createObjectURL(file));
// //     }
// //   };

// //   const resetForm = () => {
// //     setCar({
// //       name: "",
// //       brand: "",
// //       type: "",
// //       fuel: "",
// //       price: "",
// //       status: "Available"
// //     });
// //     setImagePreview(null);
// //     setEditId(null);
// //   };

// //   /* ================= ADD / UPDATE ================= */
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       if (editId) {
// //         await updateDoc(doc(db, "cars", editId), {
// //           ...car,
// //           price: Number(car.price)
// //         });
// //       } else {
// //         await addDoc(collection(db, "cars"), {
// //           ...car,
// //           price: Number(car.price),
// //           createdAt: serverTimestamp()
// //         });
// //       }

// //       alert(editId ? "Car updated successfully" : "Car added successfully");
// //       resetForm();
// //       fetchCars();
// //     } catch (error) {
// //       console.error("FIREBASE ERROR 👉", error);
// //     }
// //   };

// //   /* ================= EDIT ================= */
// //   const handleEdit = (item) => {
// //     setEditId(item.id);
// //     setCar({
// //       name: item.name,
// //       brand: item.brand,
// //       type: item.type,
// //       fuel: item.fuel,
// //       price: item.price,
// //       status: item.status
// //     });
// //     setImagePreview(null);
// //   };

// //   /* ================= DELETE ================= */
// //   const handleDelete = async (id) => {
// //     if (window.confirm("Are you sure you want to delete this car?")) {
// //       await deleteDoc(doc(db, "cars", id));
// //       fetchCars();
// //     }
// //   };

// //   /* ================= UI ================= */
// //   return (
// //     <div className="container my-4">
// //       <h3 className="mb-4">Admin – Manage Cars</h3>

// //       {/* ===== FORM ===== */}
// //       <form className="card p-4 mb-4" onSubmit={handleSubmit}>
// //         <div className="row g-3">
// //           <div className="col-md-6">
// //             <label className="form-label">Car Name</label>
// //             <input className="form-control" name="name" value={car.name} onChange={handleChange} required />
// //           </div>

// //           <div className="col-md-6">
// //             <label className="form-label">Brand</label>
// //             <input className="form-control" name="brand" value={car.brand} onChange={handleChange} required />
// //           </div>

// //           <div className="col-md-6">
// //             <label className="form-label">Type</label>
// //             <input className="form-control" name="type" value={car.type} onChange={handleChange} />
// //           </div>

// //           <div className="col-md-6">
// //             <label className="form-label">Fuel</label>
// //             <input className="form-control" name="fuel" value={car.fuel} onChange={handleChange} />
// //           </div>

// //           <div className="col-md-6">
// //             <label className="form-label">Price</label>
// //             <input type="number" className="form-control" name="price" value={car.price} onChange={handleChange} required />
// //           </div>

// //           <div className="col-md-6">
// //             <label className="form-label">Status</label>
// //             <select className="form-select" name="status" value={car.status} onChange={handleChange}>
// //               <option>Available</option>
// //               <option>Out of Stock</option>
// //             </select>
// //           </div>

// //           <div className="col-md-6">
// //             <label className="form-label">Car Image (Preview only)</label>
// //             <input type="file" className="form-control" onChange={handleImageChange} />
// //           </div>

// //           {imagePreview && (
// //             <div className="col-md-6">
// //               <label className="form-label">Preview</label>
// //               <img src={imagePreview} alt="preview" className="img-fluid rounded" />
// //             </div>
// //           )}
// //         </div>

// //         <button className="btn btn-primary mt-4">
// //           {editId ? "Update Car" : "Add Car"}
// //         </button>
// //       </form>

// //       {/* ===== TABLE ===== */}
// //       <div className="table-responsive">
// //         <table className="table table-bordered table-hover align-middle">
// //           <thead className="table-dark">
// //             <tr>
// //               <th>Name</th>
// //               <th>Brand</th>
// //               <th>Fuel</th>
// //               <th>Price</th>
// //               <th>Status</th>
// //               <th width="150">Actions</th>
// //             </tr>
// //           </thead>

// //           <tbody>
// //             {cars.length === 0 && (
// //               <tr>
// //                 <td colSpan="6" className="text-center">No cars added</td>
// //               </tr>
// //             )}

// //             {cars.map((item) => (
// //               <tr key={item.id}>
// //                 <td>{item.name}</td>
// //                 <td>{item.brand}</td>
// //                 <td>{item.fuel}</td>
// //                 <td>₹{item.price}</td>
// //                 <td>{item.status}</td>
// //                 <td>
// //                   <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(item)}>
// //                     Edit
// //                   </button>
// //                   <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>
// //                     Delete
// //                   </button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Dashboard;


// // import { useEffect, useState } from "react";
// // import {
// //   collection,
// //   addDoc,
// //   getDocs,
// //   deleteDoc,
// //   updateDoc,
// //   doc,
// //   serverTimestamp
// // } from "firebase/firestore";
// // import { db } from "../firebase";
// // import { uploadToCloudinary } from "../utils/cloudinary";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "./AdminDashboard.css";

// // function Dashboard() {
// //   /* ================= STATE ================= */
// //   const [car, setCar] = useState({
// //     name: "",
// //     brand: "",
// //     type: "",
// //     fuel: "",
// //     price: "",
// //     status: "Available"
// //   });

// //   const [cars, setCars] = useState([]);
// //   const [enquiries, setEnquiries] = useState([]);
// //   const [editId, setEditId] = useState(null);
// //   const [imageFile, setImageFile] = useState(null);
// //   const [loading, setLoading] = useState(false);

// //   /* ================= FETCH ================= */
// //   const fetchCars = async () => {
// //     const snap = await getDocs(collection(db, "cars"));
// //     setCars(snap.docs.map(d => ({ id: d.id, ...d.data() })));
// //   };

// //   const fetchEnquiries = async () => {
// //     const snap = await getDocs(collection(db, "enquiries"));
// //     setEnquiries(snap.docs.map(d => d.data()));
// //   };

// //   useEffect(() => {
// //     fetchCars();
// //     fetchEnquiries();
// //   }, []);

// //   /* ================= HANDLERS ================= */
// //   const handleChange = (e) => {
// //     setCar({ ...car, [e.target.name]: e.target.value });
// //   };

// //   const handleImageChange = (e) => {
// //     setImageFile(e.target.files[0]);
// //   };

// //   const resetForm = () => {
// //     setCar({
// //       name: "",
// //       brand: "",
// //       type: "",
// //       fuel: "",
// //       price: "",
// //       status: "Available"
// //     });
// //     setImageFile(null);
// //     setEditId(null);
// //   };

// //   /* ================= ADD / UPDATE ================= */
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);

// //     try {
// //       let imageUrl = "";

// //       if (imageFile) {
// //         const result = await uploadToCloudinary(imageFile);
// //         imageUrl = result.secureUrl;
// //       }

// //       if (!imageUrl && !editId) {
// //         alert("Please upload an image");
// //         setLoading(false);
// //         return;
// //       }

// //       if (editId) {
// //         await updateDoc(doc(db, "cars", editId), {
// //           ...car,
// //           price: Number(car.price),
// //           imageUrl
// //         });
// //       } else {
// //         await addDoc(collection(db, "cars"), {
// //           ...car,
// //           price: Number(car.price),
// //           imageUrl,
// //           createdAt: serverTimestamp()
// //         });
// //       }

// //       alert(editId ? "Car updated successfully" : "Car added successfully");
// //       resetForm();
// //       fetchCars();
// //     } catch (err) {
// //       console.error("ERROR 👉", err);
// //       alert("Something went wrong");
// //     }

// //     setLoading(false);
// //   };

// //   /* ================= EDIT ================= */
// //   const handleEdit = (item) => {
// //     setEditId(item.id);
// //     setCar({
// //       name: item.name,
// //       brand: item.brand,
// //       type: item.type,
// //       fuel: item.fuel,
// //       price: item.price,
// //       status: item.status
// //     });
// //   };

// //   /* ================= DELETE ================= */
// //   const handleDelete = async (id) => {
// //     if (window.confirm("Delete this car?")) {
// //       await deleteDoc(doc(db, "cars", id));
// //       fetchCars();
// //     }
// //   };

// //   /* ================= UI ================= */
// //   return (
// //     <div className="container my-4">
// //       <h3 className="mb-3">Admin Dashboard</h3>

// //       {/* ===== REPORTS ===== */}
// //       <div className="admin-reports">
// //         <div className="report-card">
// //           <h5>Total Cars</h5>
// //           <span>{cars.length}</span>
// //         </div>
// //         <div className="report-card">
// //           <h5>Available</h5>
// //           <span>{cars.filter(c => c.status === "Available").length}</span>
// //         </div>
// //         <div className="report-card">
// //           <h5>Out of Stock</h5>
// //           <span>{cars.filter(c => c.status === "Out of Stock").length}</span>
// //         </div>
// //         <div className="report-card">
// //           <h5>Total Enquiries</h5>
// //           <span>{enquiries.length}</span>
// //         </div>
// //       </div>

// //       {/* ===== FORM ===== */}
// //       <form className="card p-4 mb-4" onSubmit={handleSubmit}>
// //         <div className="row g-3">
// //           <div className="col-md-6">
// //             <input className="form-control" name="name" value={car.name} onChange={handleChange} placeholder="Car Name" required />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="brand" value={car.brand} onChange={handleChange} placeholder="Brand" required />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="type" value={car.type} onChange={handleChange} placeholder="Type" />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="fuel" value={car.fuel} onChange={handleChange} placeholder="Fuel" />
// //           </div>
// //           <div className="col-md-6">
// //             <input type="number" className="form-control" name="price" value={car.price} onChange={handleChange} placeholder="Price" required />
// //           </div>
// //           <div className="col-md-6">
// //             <select className="form-select" name="status" value={car.status} onChange={handleChange}>
// //               <option>Available</option>
// //               <option>Out of Stock</option>
// //             </select>
// //           </div>
// //           <div className="col-md-6">
// //             <input type="file" className="form-control" onChange={handleImageChange} />
// //           </div>
// //         </div>

// //         <button className="btn btn-primary mt-3" disabled={loading}>
// //           {loading ? "Uploading..." : editId ? "Update Car" : "Add Car"}
// //         </button>
// //       </form>

// //       {/* ===== TABLE ===== */}
// //       <div className="table-responsive">
// //         <table className="table table-bordered align-middle">
// //           <thead className="table-dark">
// //             <tr>
// //               <th>Image</th>
// //               <th>Name</th>
// //               <th>Brand</th>
// //               <th>Fuel</th>
// //               <th>Price</th>
// //               <th>Status</th>
// //               <th>Actions</th>
// //             </tr>
// //           </thead>

// //           <tbody>
// //             {cars.map(item => (
// //               <tr key={item.id}>
// //                 <td>
// //                   <img src={item.imageUrl} alt={item.name} width="90" />
// //                 </td>
// //                 <td>{item.name}</td>
// //                 <td>{item.brand}</td>
// //                 <td>{item.fuel}</td>
// //                 <td>₹{item.price}</td>
// //                 <td>{item.status}</td>
// //                 <td>
// //                   <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(item)}>Edit</button>
// //                   <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>Delete</button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Dashboard;
// // import { useEffect, useState } from "react";
// // import {
// //   collection,
// //   addDoc,
// //   getDocs,
// //   deleteDoc,
// //   updateDoc,
// //   doc,
// //   serverTimestamp
// // } from "firebase/firestore";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { auth, db } from "../firebase";
// // import { uploadToCloudinary } from "../utils/cloudinary";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "./AdminDashboard.css";

// // function Dashboard() {
// //   /* ================= STATE ================= */
// //   const [car, setCar] = useState({
// //     name: "",
// //     brand: "",
// //     type: "",
// //     fuel: "",
// //     price: "",
// //     status: "Available"
// //   });

// //   const [cars, setCars] = useState([]);
// //   const [enquiries, setEnquiries] = useState([]);
// //   const [editId, setEditId] = useState(null);
// //   const [imageFile, setImageFile] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   /* ================= FETCH ================= */
// //   const fetchCars = async () => {
// //     const snap = await getDocs(collection(db, "cars"));
// //     setCars(snap.docs.map(d => ({ id: d.id, ...d.data() })));
// //   };

// //   const fetchEnquiries = async () => {
// //     const snap = await getDocs(collection(db, "enquiries"));
// //     setEnquiries(snap.docs.map(d => d.data()));
// //   };

// //   /* ================= AUTH GATE ================= */
// //   useEffect(() => {
// //     const unsubscribe = onAuthStateChanged(auth, async (user) => {
// //       if (!user) {
// //         setLoading(false);
// //         return;
// //       }

// //       await fetchCars();
// //       await fetchEnquiries();
// //       setLoading(false);
// //     });

// //     return () => unsubscribe();
// //   }, []);

// //   /* ================= HANDLERS ================= */
// //   const handleChange = (e) => {
// //     setCar({ ...car, [e.target.name]: e.target.value });
// //   };

// //   const handleImageChange = (e) => {
// //     setImageFile(e.target.files[0]);
// //   };

// //   const resetForm = () => {
// //     setCar({
// //       name: "",
// //       brand: "",
// //       type: "",
// //       fuel: "",
// //       price: "",
// //       status: "Available"
// //     });
// //     setImageFile(null);
// //     setEditId(null);
// //   };

// //   /* ================= ADD / UPDATE ================= */
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);

// //     try {
// //       let imageUrl = "";

// //       if (imageFile) {
// //         const result = await uploadToCloudinary(imageFile);
// //         imageUrl = result.secureUrl;
// //       }

// //       if (!imageUrl && !editId) {
// //         alert("Please upload an image");
// //         setLoading(false);
// //         return;
// //       }

// //       if (editId) {
// //         await updateDoc(doc(db, "cars", editId), {
// //           ...car,
// //           price: Number(car.price),
// //           imageUrl
// //         });
// //       } else {
// //         await addDoc(collection(db, "cars"), {
// //           ...car,
// //           price: Number(car.price),
// //           imageUrl,
// //           createdAt: serverTimestamp()
// //         });
// //       }

// //       alert(editId ? "Car updated successfully" : "Car added successfully");
// //       resetForm();
// //       fetchCars();
// //     } catch (err) {
// //       console.error("ERROR 👉", err);
// //       alert("Something went wrong");
// //     }

// //     setLoading(false);
// //   };

// //   /* ================= EDIT ================= */
// //   const handleEdit = (item) => {
// //     setEditId(item.id);
// //     setCar({
// //       name: item.name,
// //       brand: item.brand,
// //       type: item.type,
// //       fuel: item.fuel,
// //       price: item.price,
// //       status: item.status
// //     });
// //   };

// //   /* ================= DELETE ================= */
// //   const handleDelete = async (id) => {
// //     if (window.confirm("Delete this car?")) {
// //       await deleteDoc(doc(db, "cars", id));
// //       fetchCars();
// //     }
// //   };

// //   if (loading) {
// //     return <div className="p-5 text-center">Loading Dashboard...</div>;
// //   }

// //   /* ================= UI ================= */
// //   return (
// //     <div className="container my-4">
// //       <h3 className="mb-3">Admin Dashboard</h3>

// //       {/* ===== REPORTS ===== */}
// //       <div className="admin-reports">
// //         <div className="report-card">
// //           <h5>Total Cars</h5>
// //           <span>{cars.length}</span>
// //         </div>
// //         <div className="report-card">
// //           <h5>Available</h5>
// //           <span>{cars.filter(c => c.status === "Available").length}</span>
// //         </div>
// //         <div className="report-card">
// //           <h5>Out of Stock</h5>
// //           <span>{cars.filter(c => c.status === "Out of Stock").length}</span>
// //         </div>
// //         <div className="report-card">
// //           <h5>Total Enquiries</h5>
// //           <span>{enquiries.length}</span>
// //         </div>
// //       </div>

// //       {/* ===== FORM ===== */}
// //       <form className="card p-4 mb-4" onSubmit={handleSubmit}>
// //         <div className="row g-3">
// //           <div className="col-md-6">
// //             <input className="form-control" name="name" value={car.name} onChange={handleChange} placeholder="Car Name" required />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="brand" value={car.brand} onChange={handleChange} placeholder="Brand" required />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="type" value={car.type} onChange={handleChange} placeholder="Type" />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="fuel" value={car.fuel} onChange={handleChange} placeholder="Fuel" />
// //           </div>
// //           <div className="col-md-6">
// //             <input type="number" className="form-control" name="price" value={car.price} onChange={handleChange} placeholder="Price" required />
// //           </div>
// //           <div className="col-md-6">
// //             <select className="form-select" name="status" value={car.status} onChange={handleChange}>
// //               <option>Available</option>
// //               <option>Out of Stock</option>
// //             </select>
// //           </div>
// //           <div className="col-md-6">
// //             <input type="file" className="form-control" onChange={handleImageChange} />
// //           </div>
// //         </div>

// //         <button className="btn btn-primary mt-3">
// //           {editId ? "Update Car" : "Add Car"}
// //         </button>
// //       </form>

// //       {/* ===== TABLE (MERGED) ===== */}
// //       <div className="table-responsive">
// //         <table className="table table-bordered align-middle">
// //           <thead className="table-dark">
// //             <tr>
// //               <th>Car</th>
// //               <th>Brand</th>
// //               <th>Type</th>
// //               <th>Fuel</th>
// //               <th>Price</th>
// //               <th>Status</th>
// //               <th>Actions</th>
// //             </tr>
// //           </thead>

// //           <tbody>
// //             {cars.map(car => (
// //               <tr key={car.id}>
// //                 <td>{car.name}</td>
// //                 <td>{car.brand}</td>
// //                 <td>{car.type}</td>
// //                 <td>{car.fuel}</td>
// //                 <td>₹{Number(car.price).toLocaleString()}</td>
// //                 <td>{car.status}</td>
// //                 <td>
// //                   <button
// //                     className="btn btn-warning btn-sm me-2"
// //                     onClick={() => handleEdit(car)}
// //                   >
// //                     Edit
// //                   </button>
// //                   <button
// //                     className="btn btn-danger btn-sm"
// //                     onClick={() => handleDelete(car.id)}
// //                   >
// //                     Delete
// //                   </button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Dashboard;

// // import { useEffect, useState } from "react";
// // import {
// //   collection,
// //   addDoc,
// //   getDocs,
// //   deleteDoc,
// //   updateDoc,
// //   doc,
// //   serverTimestamp
// // } from "firebase/firestore";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { auth, db } from "../firebase";
// // import { uploadToCloudinary } from "../utils/cloudinary";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "./AdminDashboard.css";

// // function Dashboard() {
// //   /* ================= STATE ================= */
// //   const [loading, setLoading] = useState(true);

// //   const [car, setCar] = useState({
// //     model: "",
// //     brand: "",
// //     type: "",
// //     fuel: "",
// //     price: "",
// //     status: "Available"
// //   });

// //   const [cars, setCars] = useState([]);
// //   const [enquiries, setEnquiries] = useState([]);
// //   const [editId, setEditId] = useState(null);
// //   const [imageFile, setImageFile] = useState(null);

// //   /* ================= FETCH DATA ================= */
// //   const fetchCars = async () => {
// //     const snap = await getDocs(collection(db, "cars"));
// //     setCars(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
// //   };

// //   const fetchEnquiries = async () => {
// //     const snap = await getDocs(collection(db, "enquiries"));
// //     setEnquiries(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
// //   };

// //   /* ================= AUTH GUARD ================= */
// //   useEffect(() => {
// //     const unsubscribe = onAuthStateChanged(auth, async (user) => {
// //       if (!user) {
// //         window.location.href = "/login"; // 🔐 redirect
// //         return;
// //       }

// //       await fetchCars();
// //       await fetchEnquiries();
// //       setLoading(false);
// //     });

// //     return () => unsubscribe();
// //   }, []);

// //   /* ================= HANDLERS ================= */
// //   const handleChange = (e) => {
// //     setCar({ ...car, [e.target.name]: e.target.value });
// //   };

// //   const handleImageChange = (e) => {
// //     setImageFile(e.target.files[0]);
// //   };

// //   const resetForm = () => {
// //     setCar({
// //       model: "",
// //       brand: "",
// //       type: "",
// //       fuel: "",
// //       price: "",
// //       status: "Available"
// //     });
// //     setImageFile(null);
// //     setEditId(null);
// //   };

// //   /* ================= ADD / UPDATE CAR ================= */
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       let imageUrl = "";

// //       if (imageFile) {
// //         const uploaded = await uploadToCloudinary(imageFile);
// //         imageUrl = uploaded.secureUrl;
// //       }

// //       if (!imageUrl && !editId) {
// //         alert("Please upload car image");
// //         return;
// //       }

// //       if (editId) {
// //         await updateDoc(doc(db, "cars", editId), {
// //           ...car,
// //           price: Number(car.price),
// //           imageUrl
// //         });
// //         alert("Car updated successfully");
// //       } else {
// //         await addDoc(collection(db, "cars"), {
// //           ...car,
// //           price: Number(car.price),
// //           imageUrl,
// //           createdAt: serverTimestamp()
// //         });
// //         alert("Car added successfully");
// //       }

// //       resetForm();
// //       fetchCars();
// //     } catch (err) {
// //       console.error(err);
// //       alert("Something went wrong");
// //     }
// //   };

// //   /* ================= EDIT ================= */
// //   const handleEdit = (item) => {
// //     setEditId(item.id);
// //     setCar({
// //       model: item.model,
// //       brand: item.brand,
// //       type: item.type,
// //       fuel: item.fuel,
// //       price: item.price,
// //       status: item.status
// //     });
// //   };

// //   /* ================= DELETE ================= */
// //   const handleDelete = async (id) => {
// //     if (!window.confirm("Delete this car?")) return;
// //     await deleteDoc(doc(db, "cars", id));
// //     fetchCars();
// //   };

// //   /* ================= LOADER ================= */
// //   if (loading) {
// //     return <div className="p-5 text-center">Loading Admin Dashboard...</div>;
// //   }

// //   /* ================= UI ================= */
// //   return (
// //     <div className="container my-4">
// //       <h3 className="mb-4">Admin Dashboard</h3>

// //       {/* ===== REPORTS ===== */}
// //       <div className="admin-reports mb-4">
// //         <div className="report-card">Total Cars <span>{cars.length}</span></div>
// //         <div className="report-card">Available <span>{cars.filter(c => c.status === "Available").length}</span></div>
// //         <div className="report-card">Out of Stock <span>{cars.filter(c => c.status === "Out of Stock").length}</span></div>
// //         <div className="report-card">Enquiries <span>{enquiries.length}</span></div>
// //       </div>

// //       {/* ===== CAR FORM ===== */}
// //       <form className="card p-4 mb-4" onSubmit={handleSubmit}>
// //         <div className="row g-3">
// //           <div className="col-md-6">
// //             <input className="form-control" name="model" value={car.model} onChange={handleChange} placeholder="Car Model" required />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="brand" value={car.brand} onChange={handleChange} placeholder="Brand" required />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="type" value={car.type} onChange={handleChange} placeholder="Type (SUV / Sedan)" />
// //           </div>
// //           <div className="col-md-6">
// //             <input className="form-control" name="fuel" value={car.fuel} onChange={handleChange} placeholder="Fuel" />
// //           </div>
// //           <div className="col-md-6">
// //             <input type="number" className="form-control" name="price" value={car.price} onChange={handleChange} placeholder="Price" required />
// //           </div>
// //           <div className="col-md-6">
// //             <select className="form-select" name="status" value={car.status} onChange={handleChange}>
// //               <option>Available</option>
// //               <option>Out of Stock</option>
// //             </select>
// //           </div>
// //           <div className="col-md-6">
// //             <input type="file" className="form-control" onChange={handleImageChange} />
// //           </div>
// //         </div>

// //         <button className="btn btn-dark mt-3">
// //           {editId ? "Update Car" : "Add Car"}
// //         </button>
// //       </form>

// //       {/* ===== CAR TABLE ===== */}
// //       <div className="table-responsive">
// //         <table className="table table-bordered align-middle">
// //           <thead className="table-dark">
// //             <tr>
// //               <th>Model</th>
// //               <th>Brand</th>
// //               <th>Fuel</th>
// //               <th>Price</th>
// //               <th>Status</th>
// //               <th>Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {cars.map(car => (
// //               <tr key={car.id}>
// //                 <td>{car.model}</td>
// //                 <td>{car.brand}</td>
// //                 <td>{car.fuel}</td>
// //                 <td>₹{Number(car.price).toLocaleString()}</td>
// //                 <td>{car.status}</td>
// //                 <td>
// //                   <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(car)}>Edit</button>
// //                   <button className="btn btn-danger btn-sm" onClick={() => handleDelete(car.id)}>Delete</button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Dashboard;

// import { useEffect, useState } from "react";
// import {
//   collection,
//   addDoc,
//   getDocs,
//   deleteDoc,
//   updateDoc,
//   doc,
//   serverTimestamp
// } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth, db } from "../firebase";
// import { uploadToCloudinary } from "../utils/cloudinary";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./AdminDashboard.css";

// function Dashboard() {
//   const [loading, setLoading] = useState(true);

//   const [car, setCar] = useState({
//     model: "",
//     brand: "",
//     fuel: "",
//     price: "",
//     status: "Available",
//     bookingStatus: "Not Booked"
//   });

//   const [cars, setCars] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [imageFiles, setImageFiles] = useState([]);

//   /* ===== FETCH CARS ===== */
//   const fetchCars = async () => {
//     const snap = await getDocs(collection(db, "cars"));
//     setCars(snap.docs.map(d => ({ id: d.id, ...d.data() })));
//   };

//   /* ===== AUTH ===== */
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (user) => {
//       if (!user) {
//         window.location.href = "/login";
//         return;
//       }
//       await fetchCars();
//       setLoading(false);
//     });
//     return () => unsub();
//   }, []);

//   /* ===== HANDLERS ===== */
//   const handleChange = (e) => {
//     setCar({ ...car, [e.target.name]: e.target.value });
//   };

//   const handleImageChange = (e) => {
//     setImageFiles(Array.from(e.target.files));
//   };

//   const resetForm = () => {
//     setCar({
//       model: "",
//       brand: "",
//       fuel: "",
//       price: "",
//       status: "Available",
//       bookingStatus: "Not Booked"
//     });
//     setImageFiles([]);
//     setEditId(null);
//   };

//   /* ===== ADD / UPDATE ===== */
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       let imageUrls = [];

//       if (imageFiles.length > 0) {
//         for (let file of imageFiles) {
//           const uploaded = await uploadToCloudinary(file);
//           imageUrls.push(uploaded.secureUrl);
//         }
//       }

//       const payload = {
//         ...car,
//         price: Number(car.price),
//         images:
//           imageUrls.length > 0
//             ? imageUrls
//             : cars.find(c => c.id === editId)?.images || [],
//         updatedAt: serverTimestamp()
//       };

//       if (editId) {
//         await updateDoc(doc(db, "cars", editId), payload);
//         alert("Car updated successfully");
//       } else {
//         await addDoc(collection(db, "cars"), {
//           ...payload,
//           createdAt: serverTimestamp()
//         });
//         alert("Car added successfully");
//       }

//       resetForm();
//       fetchCars();
//     } catch (err) {
//       console.error(err);
//       alert("Image upload failed");
//     }
//   };

//   /* ===== EDIT ===== */
//   const handleEdit = (item) => {
//     setEditId(item.id);
//     setCar({
//       model: item.model,
//       brand: item.brand,
//       fuel: item.fuel,
//       price: item.price,
//       status: item.status,
//       bookingStatus: item.bookingStatus || "Not Booked"
//     });
//   };

//   /* ===== DELETE ===== */
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this car?")) return;
//     await deleteDoc(doc(db, "cars", id));
//     fetchCars();
//   };

//   if (loading) {
//     return <div className="p-5 text-center">Loading Admin Dashboard...</div>;
//   }

//   return (
//     <div className="container my-4 admin-dashboard">
//       <h3 className="mb-4">Admin Dashboard</h3>

//       {/* ===== FORM ===== */}
//       <form className="card p-4 mb-4" onSubmit={handleSubmit}>
//         <div className="row g-3">

//           <div className="col-md-6">
//             <input className="form-control" name="model" value={car.model} onChange={handleChange} placeholder="Car Model" required />
//           </div>

//           <div className="col-md-6">
//             <input className="form-control" name="brand" value={car.brand} onChange={handleChange} placeholder="Brand" required />
//           </div>

//           <div className="col-md-6">
//             <input className="form-control" name="fuel" value={car.fuel} onChange={handleChange} placeholder="Fuel" />
//           </div>

//           <div className="col-md-6">
//             <input type="number" className="form-control" name="price" value={car.price} onChange={handleChange} placeholder="Price" required />
//           </div>

//           <div className="col-md-6">
//             <select className="form-select" name="bookingStatus" value={car.bookingStatus} onChange={handleChange}>
//               <option>Not Booked</option>
//               <option>Test Drive Requested</option>
//               <option>Booked</option>
//               <option>Sold</option>
//             </select>
//           </div>

//           <div className="col-md-12">
//             <input type="file" multiple accept="image/*" className="form-control" onChange={handleImageChange} />
//             {imageFiles.length > 0 && (
//               <div className="mt-2 small">
//                 <b>{imageFiles.length}</b> images selected
//                 <ul>
//                   {imageFiles.map((f, i) => <li key={i}>{f.name}</li>)}
//                 </ul>
//               </div>
//             )}
//           </div>
//         </div>

//         <button className="btn btn-dark mt-3">
//           {editId ? "Update Car" : "Add Car"}
//         </button>
//       </form>

//       {/* ===== TABLE ===== */}
//       <div className="table-responsive">
//         <table className="table table-bordered align-middle">
//           <thead className="table-dark">
//             <tr>
//               <th>Image</th>
//               <th>Model</th>
//               <th>Brand</th>
//               <th>Fuel</th>
//               <th>Price</th>
//               <th>Booking</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {cars.map(car => (
//               <tr key={car.id}>
//                 <td>
//                   {car.images?.[0] && (
//                     <img src={car.images[0]} alt="" className="table-car-img" />
//                   )}
//                 </td>
//                 <td>{car.model}</td>
//                 <td>{car.brand}</td>
//                 <td>{car.fuel}</td>
//                 <td>₹{Number(car.price).toLocaleString()}</td>
//                 <td>{car.bookingStatus}</td>
//                 <td>
//                   <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(car)}>Edit</button>
//                   <button className="btn btn-danger btn-sm" onClick={() => handleDelete(car.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;
import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { uploadToCloudinary } from "../utils/cloudinary";
import toast, { Toaster } from "react-hot-toast";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminDashboard.css";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [car, setCar] = useState({
    name: "",
    brand: "",
    model: "",
    fuel: "",
    price: "",
    status: "Available"
  });

  const [cars, setCars] = useState([]);
  const [editId, setEditId] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);

  /* ===== FETCH ===== */
  const fetchCars = async () => {
    const snap = await getDocs(collection(db, "cars"));
    setCars(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  /* ===== AUTH ===== */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        window.location.href = "/login";
        return;
      }
      await fetchCars();
      setLoading(false);
    });
    return () => unsub();
  }, []);

  /* ===== HANDLERS ===== */
  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImageFiles(Array.from(e.target.files));
  };

  const resetForm = () => {
    setCar({
      name: "",
      brand: "",
      model: "",
      fuel: "",
      price: "",
      status: "Available"
    });
    setImageFiles([]);
    setEditId(null);
  };

  /* ===== SUBMIT ===== */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const tid = toast.loading(editId ? "Updating car..." : "Adding car...");

    try {
      let imageUrls = [];

      for (let file of imageFiles) {
        const uploaded = await uploadToCloudinary(file);
        imageUrls.push(uploaded.secureUrl);
      }

      const payload = {
        ...car,
        price: Number(car.price),
        images:
          imageUrls.length > 0
            ? imageUrls
            : cars.find(c => c.id === editId)?.images || [],
        updatedAt: serverTimestamp()
      };

      if (editId) {
        await updateDoc(doc(db, "cars", editId), payload);
        toast.success("Car updated successfully!", { id: tid });
      } else {
        await addDoc(collection(db, "cars"), {
          ...payload,
          createdAt: serverTimestamp()
        });
        toast.success("Car added successfully!", { id: tid });
      }

      resetForm();
      fetchCars();
    } catch (err) {
      console.error(err);
      toast.error("Image upload failed. Please try again.", { id: tid });
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setCar({
      name: item.name,
      brand: item.brand,
      model: item.model,
      fuel: item.fuel,
      price: item.price,
      status: item.status
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this car?")) return;
    await deleteDoc(doc(db, "cars", id));
    fetchCars();
  };

  if (loading) {
    return <div className="p-5 text-center">Loading Admin Dashboard...</div>;
  }

  return (
    <div className="container my-4">
      <Toaster position="top-center" />
      <h3 className="mb-4">Admin Dashboard</h3>

      {/* ===== FORM ===== */}
      <form className="card p-4 mb-4" onSubmit={handleSubmit}>
        <div className="row g-3">

          <div className="col-md-6">
            <input className="form-control" name="name"
              value={car.name} onChange={handleChange}
              placeholder="Car Name (BMW M4 Coupe)" required />
          </div>

          <div className="col-md-6">
            <input className="form-control" name="brand"
              value={car.brand} onChange={handleChange}
              placeholder="Brand (BMW)" required />
          </div>

          <div className="col-md-6">
            <input className="form-control" name="model"
              value={car.model} onChange={handleChange}
              placeholder="Model (M4 Coupe)" required />
          </div>

          <div className="col-md-6">
            <input className="form-control" name="fuel"
              value={car.fuel} onChange={handleChange}
              placeholder="Fuel (Petrol / Diesel / EV)" />
          </div>

          <div className="col-md-6">
            <input type="number" className="form-control" name="price"
              value={car.price} onChange={handleChange}
              placeholder="Price" required />
          </div>

          {/* ✅ STATUS BACK */}
          <div className="col-md-6">
            <select className="form-select"
              name="status"
              value={car.status}
              onChange={handleChange}>
              <option>Available</option>
              <option>Out of Stock</option>
            </select>
          </div>

          <div className="col-md-12">
            <input type="file" multiple className="form-control"
              onChange={handleImageChange} />
          </div>

        </div>

        <button className="btn btn-dark mt-3">
          {editId ? "Update Car" : "Add Car"}
        </button>
      </form>

      {/* ===== TABLE ===== */}
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Brand</th>
              <th>Model</th>
              <th>Fuel</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(car => (
              <tr key={car.id}>
                <td>{car.images?.[0] && <img src={car.images[0]} width="90" />}</td>
                <td>{car.name}</td>
                <td>{car.brand}</td>
                <td>{car.model}</td>
                <td>{car.fuel}</td>
                <td>₹{Number(car.price).toLocaleString()}</td>
                <td>{car.status}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(car)}>Edit</button>
                  <button className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(car.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
