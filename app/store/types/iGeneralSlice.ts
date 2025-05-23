import type { ReviewsSummary } from '~/components/Reviews';

type iGeneralSlice = {
    cartOpen: boolean;
    setCartOpen: (cartOpen: boolean) => void;
    searchOpen: boolean;
    setSearchOpen: (searchOpen: boolean) => void;
    mobileOpen: boolean;
    setMobileOpen: (mobileOpen: boolean) => void;
    reviews: ReviewsSummary;
    setReviews: (reviews: ReviewsSummary) => void;
};

export default iGeneralSlice;
