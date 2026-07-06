import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

import {
  Home, Business, Help, Pricing, Products, Signup, Login,
  Success, Cancel, AuthLayout, ProtectedLayout,
} from "@pages";

import useStore from "./store/userStore";

function App() {
  const initializeAuth = useStore((state) => state.initializeAuth);
  const isLoading = useStore((state) => state.isLoading);

  useEffect(() => {
    initializeAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center"></div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Guest routes */}
        {/* <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route> */}

        {/* Protected routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/business" element={<Business />} />
          <Route path="/help" element={<Help />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
        </Route>

        {/* <Route path="*" element={<Navigate to="/login" replace />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import { useEffect } from "react";

// import { Navbar, Footer } from "@layout";
// import { ProtectedRoute, PublicOnlyRoute } from "@pages/ProtectedRoute";

// import {
//   Home,Business,Help,Pricing,Products, Signup,Login,Success, Cancel,
// } from "@pages";

// import useStore from "./store/userStore";

// function Layout() {
//   const location = useLocation();

//   const hideLayout =
//     location.pathname === "/login" ||
//     location.pathname === "/signup";

//   return (
//     <>
//       {!hideLayout && <Navbar />}

//       <Routes>
//         {/* Public Routes */}
//         <Route
//           path="/login"
//           element={
//             <PublicOnlyRoute>
//               <Login />
//             </PublicOnlyRoute>
//           }
//         />

//         <Route
//           path="/signup"
//           element={
//             <PublicOnlyRoute>
//               <Signup />
//             </PublicOnlyRoute>
//           }
//         />

//         {/* Protected Routes */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Home />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/products"
//           element={
//             <ProtectedRoute>
//               <Products />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/business"
//           element={
//             <ProtectedRoute>
//               <Business />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/help"
//           element={
//             <ProtectedRoute>
//               <Help />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/pricing"
//           element={
//             <ProtectedRoute>
//               <Pricing />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/success"
//           element={
//             <ProtectedRoute>
//               <Success />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/cancel"
//           element={
//             <ProtectedRoute>
//               <Cancel />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>

//       {!hideLayout && <Footer />}
//     </>
//   );
// }

// function App() {
//   const initializeAuth = useStore((state) => state.initializeAuth);
//   const isLoading = useStore((state) => state.isLoading);

//   useEffect(() => {
//     initializeAuth();
//   }, []);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center"></div>
//     );
//   }

//   return (
//     <BrowserRouter>
//       <Layout />
//     </BrowserRouter>
//   );
// }

// export default App;


// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import { useEffect } from "react";

// import { Navbar, Footer } from "@layout";
// import { ProtectedRoute, PublicOnlyRoute } from "./pages/ProtectedRoute";

// import Home from "./pages/home";


// import useStore from "./store/userStore";

// function Layout() {
//   const location = useLocation();

//   const hideLayout =
//     location.pathname === "/login" ||
//     location.pathname === "/signup";

//   return (
//     <>
//       {!hideLayout && <Navbar />}

//       <Routes>
//         {/* Public Routes */}
//         <Route
//           path="/login"
//           element={
//             <PublicOnlyRoute>
//               <Login />
//             </PublicOnlyRoute>
//           }
//         />

//         <Route
//           path="/signup"
//           element={
//             <PublicOnlyRoute>
//               <Signup />
//             </PublicOnlyRoute>
//           }
//         />

//         {/* Protected Routes */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Home />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/products"
//           element={
//             <ProtectedRoute>
//               <Products />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/business"
//           element={
//             <ProtectedRoute>
//               <Business />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/help"
//           element={
//             <ProtectedRoute>
//               <Help />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/pricing"
//           element={
//             <ProtectedRoute>
//               <Pricing />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/success"
//           element={
//             <ProtectedRoute>
//               <Success />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/cancel"
//           element={
//             <ProtectedRoute>
//               <Cancel />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>

//       {!hideLayout && <Footer />}
//     </>
//   );
// }

// function App() {
//   const initializeAuth = useStore((state) => state.initializeAuth);
//   const isLoading = useStore((state) => state.isLoading);

//   useEffect(() => {
//     initializeAuth();
//   }, []);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white flex items-center justify-center">
//       </div>
//     );
//   }

//   return (
//     <BrowserRouter>
//       <Layout />
//     </BrowserRouter>
//   );
// }

// export default App;


// import Business from "./pages/business";
// import Help from "./pages/help";
// import Pricing from "./pages/pricing";
// import Products from "./pages/products";
// import Signup from "./pages/signup";
// import Login from "./pages/login";
// import Success from "./pages/Success";
// import Cancel from "./pages/Cancel";

// function App() {


//   const initializeAuth = useStore((state) => state.initializeAuth);
//   const isLoading = useStore((state) => state.isLoading);

//   useEffect(() => {
//     initializeAuth();
//   }, []);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <BrowserRouter>
//       <Layout />
//     </BrowserRouter>
//   );
// }

// export default App;