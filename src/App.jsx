// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";

// import Home from "./components/Home";
// import Cars from "./components/Cars";
// import Login from "./components/Login";
// import UserRegister from "./components/UserRegister";

// import Dashboard from "./components/Dashboard";
// import CarsManagement from "./components/CarsManagement";
// import UsersManagement from "./components/UsersManagement";
// import Enquiries from "./components/Enquiries";

// import CustomerAccount from "./components/CustomerAccount";
// import CustomerWishlist from "./components/CustomerWishlist";
// import CustomerHistory from "./components/CustomerHistory";
// import CustomerEnquiries from "./components/CustomerEnquiries";
// import Help from "./components/Help";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         {/* PUBLIC */}
//         <Route path="/" element={<Home />} />
//         <Route path="/cars" element={<Cars />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<UserRegister />} />
//         <Route path="/help" element={<Help />} />

//         {/* ADMIN */}
//         <Route path="/admin/dashboard" element={<Dashboard />} />
//         <Route path="/admin/cars" element={<CarsManagement />} />
//         <Route path="/admin/users" element={<UsersManagement />} />
//         <Route path="/admin/enquiries" element={<Enquiries />} />

//         {/* CUSTOMER */}
//         <Route path="/customer/account" element={<CustomerAccount />} />
//         <Route path="/customer/wishlist" element={<CustomerWishlist />} />
//         <Route path="/customer/history" element={<CustomerHistory />} />
//         <Route path="/customer/enquiries" element={<CustomerEnquiries />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";

// /* PUBLIC */
// import Home from "./components/Home";
// import Cars from "./components/Cars";
// import Login from "./components/Login";
// import UserRegister from "./components/UserRegister";
// import Help from "./components/Help";

// /* ADMIN */
// import Dashboard from "./components/Dashboard";

// import UsersManagement from "./components/UsersManagement";
// import Enquiries from "./components/Enquiries";

// /* CUSTOMER */
// import CustomerAccount from "./components/CustomerAccount";
// import CustomerWishlist from "./components/CustomerWishlist";
// import CustomerHistory from "./components/CustomerHistory";
// import CustomerEnquiries from "./components/CustomerEnquiries";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         {/* ===== PUBLIC ===== */}
//         <Route path="/" element={<Home />} />
//         <Route path="/cars" element={<Cars />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<UserRegister />} />
//         <Route path="/help" element={<Help />} />

//         {/* ===== ADMIN ===== */}
//         <Route path="/admin/dashboard" element={<Dashboard />} />
//         {/* <Route path="/admin/cars" element={<CarsManagement />} /> */}
//         <Route path="/admin/users" element={<UsersManagement />} />
//         <Route path="/admin/enquiries" element={<Enquiries />} />

//         {/* ===== CUSTOMER ===== */}
//         <Route path="/customer/account" element={<CustomerAccount />} />
//         <Route path="/customer/wishlist" element={<CustomerWishlist />} />
//         <Route path="/customer/history" element={<CustomerHistory />} />
//         <Route path="/customer/enquiries" element={<CustomerEnquiries />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";

// /* PUBLIC */
// import Home from "./components/Home";
// import Cars from "./components/Cars";
// import Login from "./components/Login";
// import UserRegister from "./components/UserRegister";
// import Help from "./components/Help";

// /* ADMIN */
// import Dashboard from "./components/Dashboard";
// import UsersManagement from "./components/UsersManagement";
// import Enquiries from "./components/Enquiries";

// /* CUSTOMER */
// import CustomerAccount from "./components/CustomerAccount";
// import CustomerWishlist from "./components/CustomerWishlist";
// import CustomerHistory from "./components/CustomerHistory";
// import CustomerEnquiries from "./components/CustomerEnquiries";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         {/* ===== PUBLIC ===== */}
//         <Route path="/" element={<Home />} />
//         <Route path="/cars" element={<Cars />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<UserRegister />} />
//         <Route path="/help" element={<Help />} />

//         {/* ===== ADMIN ===== */}
//         <Route path="/admin/dashboard" element={<Dashboard />} />
//         <Route path="/admin/users" element={<UsersManagement />} />
//         <Route path="/admin/enquiries" element={<Enquiries />} />

//         {/* ===== CUSTOMER ===== */}
//         <Route path="/customer/account" element={<CustomerAccount />} />
//         <Route path="/customer/wishlist" element={<CustomerWishlist />} />
//         <Route path="/customer/history" element={<CustomerHistory />} />
//         <Route path="/customer/enquiries" element={<CustomerEnquiries />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

/* PUBLIC */
import Home from "./components/Home";
import Cars from "./components/Cars";
import Login from "./components/Login";
import UserRegister from "./components/UserRegister";
import Help from "./components/Help";

/* ADMIN */
import Dashboard from "./components/Dashboard";
import UsersManagement from "./components/UsersManagement";
import Enquiries from "./components/Enquiries";

/* CUSTOMER */
import CustomerAccount from "./components/CustomerAccount";

import CustomerEnquiries from "./components/CustomerEnquiries";
import CustomerBookings from "./components/CustomerBookings";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<UserRegister />} />
        <Route path="/help" element={<Help />} />

        {/* ADMIN */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute role="admin"><Dashboard /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute role="admin"><UsersManagement /></ProtectedRoute>
        } />
        <Route path="/admin/enquiries" element={
          <ProtectedRoute role="admin"><Enquiries /></ProtectedRoute>
        } />

        {/* CUSTOMER */}
        <Route path="/customer/account" element={
          <ProtectedRoute role="customer"><CustomerAccount /></ProtectedRoute>
        } />
       <Route
  path="/customer/bookings"
  element={
    <ProtectedRoute role="customer">
      <CustomerBookings />
    </ProtectedRoute>
  }
/>



        <Route path="/customer/enquiries" element={
          <ProtectedRoute role="customer"><CustomerEnquiries /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
