import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import useStore from "../store/userStore";

const navLinks = [
  { label: "Products", path: "/products", hasDropdown: true },
  { label: "Business Solutions", path: "/business", hasDropdown: true },
  { label: "Help Center", path: "/help", hasDropdown: true },
  { label: "Pricing", path: "/pricing", hasDropdown: false },
];

function Navbar() {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:3000/api/user/logout",
        {},
        {
          withCredentials: true,
        }
      );
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      logout();
      navigate("/login", { replace: true });
      setIsMobileMenuOpen(false);
    }
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="w-full bg-white border-b border-b-border">
      <div className="max-w-384 min-w-75 flex justify-between items-center mx-auto p-3 sm:p-4 lg:p-6 gap-2">
        {/* Left Side */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-10 min-w-0">
          <h5
            className="font-bold text-[24px] sm:text-[28px] lg:text-[32px] text-brand cursor-pointer whitespace-nowrap shrink-0"
            onClick={() => handleNavigate("/")}
          >
            Appy
          </h5>

          <div className="hidden sm:flex items-center gap-1 md:gap-3 lg:gap-6 min-w-0 overflow-x-auto">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-1 py-2 px-1 md:py-3 md:px-2 text-[12px] md:text-[14px] lg:text-[16px] font-medium whitespace-nowrap shrink-0 ${
                    isActive
                      ? "text-brand"
                      : "text-navtext hover:text-brand"
                  }`
                }
              >
                {link.label}
                {link.hasDropdown && (
                  <img
                    src="/ui/navbar/chevron-down.svg"
                    alt="dropdown"
                    className="shrink-0 w-3 h-3 md:w-4 md:h-4"
                  />
                )}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="hidden sm:flex gap-1.5 md:gap-3 items-center shrink-0">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="h-9 md:h-12 px-3 md:px-5 rounded-lg bg-red-500 text-white font-medium text-[12px] md:text-[15px] hover:bg-red-600 whitespace-nowrap"
            >
              Logout
            </button>
          ) : (
            <>
              <button
                onClick={() => handleNavigate("/login")}
                className="h-9 md:h-12 px-3 md:px-5 rounded-lg border border-brand text-brand font-medium text-[12px] md:text-[15px] hover:bg-brand/5 whitespace-nowrap"
              >
                Log In
              </button>
              <button
                onClick={() => handleNavigate("/signup")}
                className="h-9 md:h-12 px-3 md:px-5 rounded-lg border-2 border-primary bg-primary text-white font-medium text-[12px] md:text-[15px] whitespace-nowrap"
              >
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <img
          src="/ui/navbar/Buttons Group.svg"
          alt="menu"
          className="sm:hidden cursor-pointer shrink-0"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        />
      </div>

      {/* Mobile Dropdown Panel */}
      {isMobileMenuOpen && (
        <div className="sm:hidden border-t border-b-border bg-white">
          <div className="flex flex-col px-4 py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between py-3 text-[16px] font-medium border-b border-b-border last:border-b-0 ${
                    isActive
                      ? "text-brand"
                      : "text-navtext hover:text-brand"
                  }`
                }
              >
                {link.label}
                {link.hasDropdown && (
                  <img
                    src="/ui/navbar/chevron-down.svg"
                    alt="dropdown"
                    className="w-4 h-4"
                  />
                )}
              </NavLink>
            ))}

            <div className="flex flex-col gap-2 mt-4">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="h-11 px-5 rounded-lg bg-red-500 text-white font-medium text-[15px] hover:bg-red-600"
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handleNavigate("/login")}
                    className="h-11 px-5 rounded-lg border border-brand text-brand font-medium text-[15px] hover:bg-brand/5"
                  >
                    Log In
                  </button>
                  <button
                    onClick={() => handleNavigate("/signup")}
                    className="h-11 px-5 rounded-lg border-2 border-primary bg-primary text-white font-medium text-[15px]"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;


// import { NavLink, useNavigate } from "react-router-dom";
// import axios from "axios";
// import useStore from "../store/userStore";

// const navLinks = [
//   { label: "Products", path: "/products", hasDropdown: true },
//   { label: "Business Solutions", path: "/business", hasDropdown: true },
//   { label: "Help Center", path: "/help", hasDropdown: true },
//   { label: "Pricing", path: "/pricing", hasDropdown: false },
// ];

// function Navbar() {
//   const navigate = useNavigate();
//   const { isLoggedIn, logout } = useStore();

//   const handleLogout = async () => {
//     try {
//       await axios.post(
//         "http://localhost:3000/api/user/logout",
//         {},
//         {
//           withCredentials: true,
//         }
//       );
//     } catch (error) {
//       console.error("Logout Error:", error);
//     } finally {
//       logout();
//       navigate("/login", { replace: true });
//     }
//   };

//   return (
//     <div className="max-w-384 min-w-75 flex justify-between items-center mx-auto p-3 sm:p-4 lg:p-6 border-b border-b-border bg-white gap-2">
//       {/* Left Side */}
//       <div className="flex items-center gap-2 sm:gap-4 lg:gap-10 min-w-0">
//         <h5
//           className="font-bold text-[24px] sm:text-[28px] lg:text-[32px] text-brand cursor-pointer whitespace-nowrap shrink-0"
//           onClick={() => navigate("/")}
//         >
//           Appy
//         </h5>

//         <div className="hidden sm:flex items-center gap-1 md:gap-3 lg:gap-6 min-w-0 overflow-x-auto">
//           {navLinks.map((link) => (
//             <NavLink
//               key={link.label}
//               to={link.path}
//               className={({ isActive }) =>
//                 `flex items-center gap-1 py-2 px-1 md:py-3 md:px-2 text-[12px] md:text-[14px] lg:text-[16px] font-medium whitespace-nowrap shrink-0 ${
//                   isActive
//                     ? "text-brand"
//                     : "text-navtext hover:text-brand"
//                 }`
//               }
//             >
//               {link.label}
//               {link.hasDropdown && (
//                 <img
//                   src="/ui/navbar/chevron-down.svg"
//                   alt="dropdown"
//                   className="shrink-0 w-3 h-3 md:w-4 md:h-4"
//                 />
//               )}
//             </NavLink>
//           ))}
//         </div>
//       </div>

//       {/* Right Side */}
//       <div className="hidden sm:flex gap-1.5 md:gap-3 items-center shrink-0">
//         {isLoggedIn ? (
//           <button
//             onClick={handleLogout}
//             className="h-9 md:h-12 px-3 md:px-5 rounded-lg bg-red-500 text-white font-medium text-[12px] md:text-[15px] hover:bg-red-600 whitespace-nowrap"
//           >
//             Logout
//           </button>
//         ) : (
//           <>
//             <button
//               onClick={() => navigate("/login")}
//               className="h-9 md:h-12 px-3 md:px-5 rounded-lg border border-brand text-brand font-medium text-[12px] md:text-[15px] hover:bg-brand/5 whitespace-nowrap"
//             >
//               Log In
//             </button>
//             <button
//               onClick={() => navigate("/signup")}
//               className="h-9 md:h-12 px-3 md:px-5 rounded-lg border-2 border-primary bg-primary text-white font-medium text-[12px] md:text-[15px] whitespace-nowrap"
//             >
//               Get Started
//             </button>
//           </>
//         )}
//       </div>

//       {/* Mobile Menu */}
//       <img
//         src="/ui/navbar/Buttons Group.svg"
//         alt="menu"
//         className="sm:hidden cursor-pointer shrink-0"
//       />
//     </div>
//   );
// }

// export default Navbar;






