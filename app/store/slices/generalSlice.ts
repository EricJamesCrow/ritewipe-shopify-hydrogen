import { StateCreator } from "zustand";

// types
import iGeneralSlice from "../types/iGeneralSlice";

const createGeneralSlice: StateCreator<iGeneralSlice> = (set) => ({
    cartOpen: false,
    setCartOpen: (cartOpen) => set({ cartOpen }),
    searchOpen: false,
    setSearchOpen: (searchOpen) => set({ searchOpen }),
    mobileOpen: false,
    setMobileOpen: (mobileOpen) => set({ mobileOpen }),
    reviews: {
        average: 0,
        totalCount: 0,
        counts: [],
        featured: [],
    },
    setReviews: (reviews) => set({ reviews }),
});

export default createGeneralSlice;