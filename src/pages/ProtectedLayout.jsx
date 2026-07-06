import { Outlet, Navigate } from "react-router-dom";
import useStore from "../store/userStore";
import { Navbar, Footer } from "@layout";

export default function ProtectedLayout() {
  // const { isLoggedIn, isLoading } = useStore();

  // if (isLoading) return null;
  // if (!isLoggedIn) return <Navigate to="/login" replace />;

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}


// import { Navigate } from "react-router-dom";
// import useStore from "../store/userStore";

// export function ProtectedRoute({ children }) {
//   const isLoggedIn = useStore((state) => state.isLoggedIn);
//   const isLoading = useStore((state) => state.isLoading);

//   if (isLoading) {
//     return <div>Loading...</div>;
//   }

//   if (!isLoggedIn) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

// export function PublicOnlyRoute({ children }) {
//   const isLoggedIn = useStore((state) => state.isLoggedIn);
//   const isLoading = useStore((state) => state.isLoading);

//   if (isLoading) {
//     return <div>Loading...</div>;
//   }

//   if (isLoggedIn) {
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }