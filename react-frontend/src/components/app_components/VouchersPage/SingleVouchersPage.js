import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { classNames } from "primereact/utils";
import { Button } from "primereact/button";
import { TabView, TabPanel } from "primereact/tabview";
import { SplitButton } from "primereact/splitbutton";
import client from "../../../services/restClient";
import CommentsSection from "../../common/CommentsSection";
import ProjectLayout from "../../Layouts/ProjectLayout";

import CartItemsPage from "../CartItemsPage/CartItemsPage";
import { Calendar } from 'primereact/calendar';

const SingleVouchersPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [categoryId, setCategoryId] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("vouchers")
            .get(urlParams.singleVouchersId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"categoryId"] }})
            .then((res) => {
                set_entity(res || {});
                const categoryId = Array.isArray(res.categoryId)
            ? res.categoryId.map((elem) => ({ _id: elem._id, name: elem.name }))
            : res.categoryId
                ? [{ _id: res.categoryId._id, name: res.categoryId.name }]
                : [];
        setCategoryId(categoryId);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "Vouchers", type: "error", message: error.message || "Failed get vouchers" });
            });
    }, [props,urlParams.singleVouchersId]);


    const goBack = () => {
        navigate("/app/vouchers");
    };

      const toggleHelpSidebar = () => {
    setHelpSidebarVisible(!isHelpSidebarVisible);
  };

  const copyPageLink = () => {
    const currentUrl = window.location.href;

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        props.alert({
          title: "Link Copied",
          type: "success",
          message: "Page link copied to clipboard!",
        });
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
        props.alert({
          title: "Error",
          type: "error",
          message: "Failed to copy page link.",
        });
      });
  };

    const menuItems = [
        {
            label: "Copy link",
            icon: "pi pi-copy",
            command: () => copyPageLink(),
        },
        {
            label: "Help",
            icon: "pi pi-question-circle",
            command: () => toggleHelpSidebar(),
        },
    ];

    return (
        <ProjectLayout>
        <div className="col-12 flex flex-column align-items-center">
            <div className="col-12">
                <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center">
                    <Button className="p-button-text" icon="pi pi-chevron-left" onClick={() => goBack()} />
                    <h3 className="m-0">Vouchers</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>vouchers/{urlParams.singleVouchersId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">title</label><p className="m-0 ml-3" >{_entity?.title}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">description</label><p className="m-0 ml-3" >{_entity?.description}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">image</label><p className="m-0 ml-3" >{_entity?.image}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">points</label><p className="m-0 ml-3" >{Number(_entity?.points)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">brand</label><p className="m-0 ml-3" >{_entity?.brand}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">discountAmount</label><p className="m-0 ml-3" >{Number(_entity?.discountAmount)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">code</label><p className="m-0 ml-3" >{_entity?.code}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">expiresAt</label><p className="m-0 ml-3" ><Calendar id="expiresAt" value={new Date(_entity?.expiresAt)} disabled={true} hourFormat="24"  /></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">storeName</label><p className="m-0 ml-3" >{_entity?.storeName}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">tagline</label><p className="m-0 ml-3" >{_entity?.tagline}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">brandURL</label><p className="m-0 ml-3" >{_entity?.brandUrl}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">usageCount</label><p className="m-0 ml-3" >{Number(_entity?.usageCount)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">quantity</label><p className="m-0 ml-3" >{Number(_entity?.quantity)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">status</label><p className="m-0 ml-3" >{_entity?.status}</p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">category_id</label>
                    {categoryId.map((elem) => (
                        <Link key={elem._id} to={`/categories/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.name}</p>
                            </div>
                        </Link>
                    ))}</div>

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


      <CommentsSection
        recordId={urlParams.singleVouchersId}
        user={props.user}
        alert={props.alert}
        serviceName="vouchers"
      />
      <div
        id="rightsidebar"
        className={classNames("overlay-auto z-1 surface-overlay shadow-2 absolute right-0 w-20rem animation-duration-150 animation-ease-in-out", { "hidden" : !isHelpSidebarVisible })}
        style={{ top: "60px", height: "calc(100% - 60px)" }}
      >
        <div className="flex flex-column h-full p-4">
          <span className="text-xl font-medium text-900 mb-3">Help bar</span>
          <div className="border-2 border-dashed surface-border border-round surface-section flex-auto"></div>
        </div>
      </div>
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

export default connect(mapState, mapDispatch)(SingleVouchersPage);
