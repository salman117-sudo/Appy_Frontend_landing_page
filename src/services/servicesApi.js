// const BASE_URL    = "http://localhost:3000/api";
// const AUTH_URL    = `${BASE_URL}/auth`;
// const PAYMENT_URL = `${BASE_URL}/stripe`;

// const handleResponse = async (response) => {
//     const data = await response.json();
//     if (!response.ok) {
//         throw new Error(data.message || "Something went wrong");
//     }
//     return data;
// };

// // ══════════════════════════════════════════════════════
// //  AUTH
// // ══════════════════════════════════════════════════════

// export const loginUser = async ({ email, password }) => {
//     try {
//         const response = await fetch(`${AUTH_URL}/login`, {
//             method:      "POST",
//             headers:     { "Content-Type": "application/json" },
//             credentials: "include",
//             body:        JSON.stringify({ email, password }),
//         });
//         const data = await handleResponse(response);
//         return { success: true, user: data.user };
//     } catch (error) {
//         return { success: false, message: error.message };
//     }
// };

// export const registerUser = async ({ name, email, password }) => {
//     try {
//         const response = await fetch(`${AUTH_URL}/register`, {
//             method:      "POST",
//             headers:     { "Content-Type": "application/json" },
//             credentials: "include",
//             body:        JSON.stringify({ name, email, password }),
//         });
//         const data = await handleResponse(response);
//         return { success: true, user: data.user };
//     } catch (error) {
//         return { success: false, message: error.message };
//     }
// };

// export const logoutUser = async () => {
//     try {
//         const response = await fetch(`${AUTH_URL}/logout`, {
//             method:      "POST",
//             credentials: "include",
//         });
//         await handleResponse(response);
//         return { success: true };
//     } catch (error) {
//         return { success: false, message: error.message };
//     }
// };

// export const getMe = async () => {
//     try {
//         const response = await fetch(`${AUTH_URL}/me`, {
//             credentials: "include",
//         });
//         const data = await handleResponse(response);
//         return { success: true, user: data.user };
//     } catch (error) {
//         return { success: false, message: error.message };
//     }
// };

// // ══════════════════════════════════════════════════════
// //  PAYMENTS
// // ══════════════════════════════════════════════════════

// export const createPaymentIntent = async ({ productName, amount }) => {
//     try {
//         const response = await fetch(`${PAYMENT_URL}/create-checkout-session`, {
//             method:      "POST",
//             headers:     { "Content-Type": "application/json" },
//             credentials: "include",
//             body:        JSON.stringify({ productName, amount }),
//         });
//         const data = await handleResponse(response);
//         return { success: true, clientSecret: data.clientSecret };
//     } catch (error) {
//         return { success: false, message: error.message };
//     }
// };

// export const getUserPayments = async () => {
//     try {
//         const response = await fetch(`${PAYMENT_URL}/history`, {
//             credentials: "include",
//         });
//         const data = await handleResponse(response);
//         return data.payments ?? [];
//     } catch {
//         return [];
//     }
// };




const BASE_URL    = "http://localhost:3000/api";
const AUTH_URL    = `${BASE_URL}/auth`;
const PAYMENT_URL = `${BASE_URL}/stripe`;

const handleResponse = async (response) => {
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }
    return data;
};

/* ══════════════════════════════════════════════════════
   AUTH
══════════════════════════════════════════════════════ */

export const loginUser = async ({ email, password }) => {
    try {
        const response = await fetch(`${AUTH_URL}/login`, {
            method:      "POST",
            headers:     { "Content-Type": "application/json" },
            credentials: "include",
            body:        JSON.stringify({ email, password }),
        });
        const data = await handleResponse(response);
        return { success: true, user: data.user };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

export const registerUser = async ({ name, email, password }) => {
    try {
        const response = await fetch(`${AUTH_URL}/register`, {
            method:      "POST",
            headers:     { "Content-Type": "application/json" },
            credentials: "include",
            body:        JSON.stringify({ name, email, password }),
        });
        const data = await handleResponse(response);
        return { success: true, user: data.user };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

export const logoutUser = async () => {
    try {
        const response = await fetch(`${AUTH_URL}/logout`, {
            method:      "POST",
            credentials: "include",
        });
        await handleResponse(response);
        return { success: true };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

export const getMe = async () => {
    try {
        const response = await fetch(`${AUTH_URL}/me`, {
            credentials: "include",
        });
        const data = await handleResponse(response);
        return { success: true, user: data.user };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

/* ══════════════════════════════════════════════════════
   PAYMENTS
══════════════════════════════════════════════════════ */

// Step 1: Create PaymentIntent + save 'pending' order in DB
export const createPaymentIntent = async ({ productName, amount }) => {
    try {
        const response = await fetch(`${PAYMENT_URL}/create-checkout-session`, {
            method:      "POST",
            headers:     { "Content-Type": "application/json" },
            credentials: "include",
            body:        JSON.stringify({ productName, amount }),
        });
        const data = await handleResponse(response);
        return { success: true, clientSecret: data.clientSecret };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Step 2: Tell backend payment succeeded → mark order as 'paid' in DB
export const confirmPayment = async (paymentIntentId) => {
    try {
        const response = await fetch(`${PAYMENT_URL}/confirm-payment`, {
            method:      "POST",
            headers:     { "Content-Type": "application/json" },
            credentials: "include",
            body:        JSON.stringify({ paymentIntentId }),
        });
        const data = await handleResponse(response);
        return { success: true, data };
    } catch (error) {
        return { success: false, message: error.message };
    }
};

// Get all orders for the logged-in user
export const getUserPayments = async () => {
    try {
        const response = await fetch(`${PAYMENT_URL}/history`, {
            credentials: "include",
        });
        const data = await handleResponse(response);
        return data.payments ?? [];
    } catch {
        return [];
    }
};





