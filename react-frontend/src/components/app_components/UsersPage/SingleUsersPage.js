import { Button } from "primereact/button";
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import client from "../../../services/restClient";
import { Tag } from 'primereact/tag';
import moment from "moment";
import { InputText } from 'primereact/inputtext';

import CartItemsPage from "../CartItemsPage/CartItemsPage";
import UploadFilesToS3 from "../../../services/UploadFilesToS3";
import { Calendar } from 'primereact/calendar';

import ProjectLayout from "../../Layouts/ProjectLayout";
import { TabView, TabPanel } from 'primereact/tabview';

const SingleUsersPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});

    

    useEffect(() => {
        //on mount
        client
            .service("users")
            .get(urlParams.singleUsersId, { query: { $populate: [] }})
            .then((res) => {
                set_entity(res || {});
                
            })
            .catch((error) => {
                console.debug({ error });
                props.alert({ title: "Users", type: "error", message: error.message || "Failed get users" });
            });
    }, [props,urlParams.singleUsersId]);


    const goBack = () => {
        navigate("/users");
    };

    return (
        <ProjectLayout>
        <div className="col-12 flex flex-column align-items-center">
            <div className="col-10">
                <div className="flex align-items-center justify-content-start">
                    <Button className="p-button-text" icon="pi pi-chevron-left" onClick={() => goBack()} />
                    <h3 className="m-0">Users</h3>
                </div>
                <p>users/{urlParams.singleUsersId}</p>
                {/* ~cb-project-dashboard~ */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">email</label><p className="m-0 ml-3" >{_entity?.email}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">username</label><p className="m-0 ml-3" >{_entity?.username}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">fullName</label><p className="m-0 ml-3" >{_entity?.fullName}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">password</label><p className="m-0 ml-3" >{_entity?.password}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">is_active</label><p className="m-0" ><i id="isActive" className={`pi ${_entity?.isActive?"pi-check": "pi-times"}`}  ></i></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">points</label><p className="m-0 ml-3" >{Number(_entity?.points)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">role</label><p className="m-0 ml-3" >{_entity?.role}</p></div>
<div className="col-12"><label className="text-sm text-gray-600">profile_picture</label><div className="m-0 ml-3" ><UploadFilesToS3 type={'single'}/></div></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">googleID</label><p className="m-0 ml-3" >{Number(_entity?.googleId)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">resetToken</label><p className="m-0 ml-3" >{_entity?.resetToken}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">resetTokenExpires</label><p className="m-0 ml-3" ><Calendar id="resetTokenExpires" value={new Date(_entity?.resetTokenExpires)} disabled={true} hourFormat="24"  /></p></div>
            

            <div className="col-12">&nbsp;</div>
                </div>
            </div>
        </div>
        
    <div className="col-12 mt-2">
        <TabView>
    
                    <TabPanel header="Cart Items" leftIcon="pi pi-building-columns mr-2">
                        <CartItemsPage/>
                    </TabPanel>
                    
        </TabView>
    </div>
        </ProjectLayout>
    );
};

const mapState = (state) => {
    const { user, isLoggedIn } = state.auth;
    return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(SingleUsersPage);
