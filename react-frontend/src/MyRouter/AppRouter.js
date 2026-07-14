import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleUsersPage from "../components/app_components/UsersPage/SingleUsersPage";
import UserProjectLayoutPage from "../components/app_components/UsersPage/UserProjectLayoutPage";
import SingleVouchersPage from "../components/app_components/VouchersPage/SingleVouchersPage";
import VoucherProjectLayoutPage from "../components/app_components/VouchersPage/VoucherProjectLayoutPage";
import SingleCategoriesPage from "../components/app_components/CategoriesPage/SingleCategoriesPage";
import CategoryProjectLayoutPage from "../components/app_components/CategoriesPage/CategoryProjectLayoutPage";
import SingleCartItemsPage from "../components/app_components/CartItemsPage/SingleCartItemsPage";
import CartItemProjectLayoutPage from "../components/app_components/CartItemsPage/CartItemProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/users/:singleUsersId" exact element={<SingleUsersPage />} />
<Route path="/users" exact element={<UserProjectLayoutPage />} />
<Route path="/vouchers/:singleVouchersId" exact element={<SingleVouchersPage />} />
<Route path="/vouchers" exact element={<VoucherProjectLayoutPage />} />
<Route path="/categories/:singleCategoriesId" exact element={<SingleCategoriesPage />} />
<Route path="/categories" exact element={<CategoryProjectLayoutPage />} />
<Route path="/cartItems/:singleCartItemsId" exact element={<SingleCartItemsPage />} />
<Route path="/cartItems" exact element={<CartItemProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
