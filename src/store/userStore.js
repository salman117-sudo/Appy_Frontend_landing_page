import { create } from "zustand";

const useStore = create((set) => ({
  userData: null,
  isLoggedIn: false,
  isLoading: true,
  error: null,

  initializeAuth: async () => {
    set({ isLoading: true });

    const loggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const storedUser = sessionStorage.getItem("userData");

    set({
      isLoggedIn: loggedIn,
      userData: storedUser ? JSON.parse(storedUser) : null,
      isLoading: false,
    });
  },

  login: (user) => {
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("userData", JSON.stringify(user));

    set({
      userData: user,
      isLoggedIn: true,
      error: null,
    });
  },

  logout: () => {
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("userData");

    set({
      userData: null,
      isLoggedIn: false,
      error: null,
    });
  },
}));

export default useStore;

// import { create } from "zustand";

// const useStore = create((set) => ({
//   userData: null,
//   isLoggedIn: false,
//   isLoading: true,
//   error: null,

//   initializeAuth: async () => {
//     set({ isLoading: true });

//     const loggedIn = localStorage.getItem("isLoggedIn") === "true";
//     const storedUser = localStorage.getItem("userData");

//     set({
//       isLoggedIn: loggedIn,
//       userData: storedUser ? JSON.parse(storedUser) : null,
//       isLoading: false,
//     });
//   },

//   login: (user) => {
//     localStorage.setItem("isLoggedIn", "true");
//     localStorage.setItem("userData", JSON.stringify(user));

//     set({
//       userData: user,
//       isLoggedIn: true,
//       error: null,
//     });
//   },

//   logout: () => {
//     localStorage.removeItem("isLoggedIn");
//     localStorage.removeItem("userData");

//     set({
//       userData: null,
//       isLoggedIn: false,
//       error: null,
//     });
//   },
// }));

// export default useStore;

// import { create } from "zustand";

// const useStore = create((set) => ({
//   userData: null,
//   isLoggedIn: false,
//   isLoading: true,
//   error: null,

//   initializeAuth: async () => {
//     set({ isLoading: true });

//     const loggedIn = localStorage.getItem("isLoggedIn") === "true";

//     set({
//       isLoggedIn: loggedIn,
//       isLoading: false,
//     });
//   },

//   login: (user) => {
//     localStorage.setItem("isLoggedIn", "true");

//     set({
//       userData: user,
//       isLoggedIn: true,
//       error: null,
//     });
//   },

//   logout: () => {
//     localStorage.removeItem("isLoggedIn");

//     set({
//       userData: null,
//       isLoggedIn: false,
//       error: null,
//     });
//   },
// }));

// export default useStore;



// import { create } from "zustand";

// const useStore = create((set) => ({
//   userData: null,
//   isLoggedIn: false,
//   isLoading: true,
//   error: null,

//   initializeAuth: () => {
//     const loggedIn = localStorage.getItem("isLoggedIn") === "true";

//     set({
//       isLoggedIn: loggedIn,
//       isLoading: false,
//     });
//   },

//   login: (user) => {
//     localStorage.setItem("isLoggedIn", "true");

//     set({
//       userData: user,
//       isLoggedIn: true,
//       error: null,
//     });
//   },

//   logout: () => {
//     localStorage.removeItem("isLoggedIn");

//     set({
//       userData: null,
//       isLoggedIn: false,
//       error: null,
//     });
//   },
// }));

// export default useStore;