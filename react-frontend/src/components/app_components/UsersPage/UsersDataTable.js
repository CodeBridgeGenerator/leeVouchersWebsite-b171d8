import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import React, { useState, useRef, useEffect} from 'react';
import _ from 'lodash';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { useParams } from "react-router-dom";
import moment from "moment";
import UploadService from "../../../services/UploadService";
import { InputText } from 'primereact/inputtext';
import { Dialog } from "primereact/dialog";
import { MultiSelect } from "primereact/multiselect";
import DownloadCSV from "../../../utils/DownloadCSV";

const UsersDataTable = ({ items, fields, onEditRow, onRowDelete, onRowClick, searchDialog, setSearchDialog,  showUpload, setShowUpload,
    showFilter, setShowFilter,
    showColumns,
    setShowColumns,
    onClickSaveFilteredfields,
    selectedFilterFields, setSelectedFilterFields,
    selectedHideFields, setSelectedHideFields,onClickSaveHiddenfields
}) => {
    const dt = useRef(null);
    const urlParams = useParams();
    const [globalFilter, setGlobalFilter] = useState('');

const pEmailTemplate0 = (rowData, { rowIndex }) => <p >{rowData.email}</p>
const pUsernameTemplate1 = (rowData, { rowIndex }) => <p >{rowData.username}</p>
const pFullNameTemplate2 = (rowData, { rowIndex }) => <p >{rowData.fullName}</p>
const pPasswordTemplate3 = (rowData, { rowIndex }) => <p >{rowData.password}</p>
const p_booleanIsActiveTemplate4 = (rowData, { rowIndex }) => <p >{String(rowData.isActive)}</p>
const p_numberPointsTemplate5 = (rowData, { rowIndex }) => <p >{rowData.points}</p>
const pRoleTemplate6 = (rowData, { rowIndex }) => <p >{rowData.role}</p>
const file_uploadProfilePictureTemplate7 = (rowData, { rowIndex }) => <div  > </div>
const p_numberGoogleIdTemplate8 = (rowData, { rowIndex }) => <p >{rowData.googleId}</p>
const pResetTokenTemplate9 = (rowData, { rowIndex }) => <p >{rowData.resetToken}</p>
const calendar_12ResetTokenExpiresTemplate10 = (rowData, { rowIndex }) => <p>{new Date(rowData.resetTokenExpires).toLocaleDateString()}</p>
    const editTemplate = (rowData, { rowIndex }) => <Button onClick={() => onEditRow(rowData, rowIndex)} icon={`pi ${rowData.isEdit ? "pi-check" : "pi-pencil"}`} className={`p-button-rounded p-button-text ${rowData.isEdit ? "p-button-success" : "p-button-warning"}`} />;
    const deleteTemplate = (rowData, { rowIndex }) => <Button onClick={() => onRowDelete(rowIndex)} icon="pi pi-times" className="p-button-rounded p-button-danger p-button-text" />;
    const pCreatedAt = (rowData, { rowIndex }) => <p>{moment(rowData.createdAt).fromNow()}</p>;
    const pUpdatedAt = (rowData, { rowIndex }) => <p>{moment(rowData.updatedAt).fromNow()}</p>;
    const paginatorLeft = <Button type="button" icon="pi pi-upload" text onClick={() => setShowUpload(true)} disabled={!true}/>;
    const paginatorRight = DownloadCSV({ data : items, fileName : "users"});
    const exportCSV = () => {dt.current?.exportCSV();};

    return (
        <>
        <DataTable value={items} ref={dt} removableSort onRowClick={onRowClick} scrollable rowHover stripedRows paginator rows={10} rowsPerPageOptions={[10, 50, 250, 500]} size={"small"}  paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
        currentPageReportTemplate="{first} to {last} of {totalRecords}" paginatorLeft={paginatorLeft} paginatorRight={paginatorRight} rowClassName="cursor-pointer" alwaysShowPaginator={!urlParams.singleUsersId}>
<Column field="email" header="Email" body={pEmailTemplate0} filter={selectedFilterFields.includes("email")} hidden={selectedHideFields?.includes("email")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="username" header="Username" body={pUsernameTemplate1} filter={selectedFilterFields.includes("username")} hidden={selectedHideFields?.includes("username")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="fullName" header="Full Name" body={pFullNameTemplate2} filter={selectedFilterFields.includes("fullName")} hidden={selectedHideFields?.includes("fullName")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="password" header="Password" body={pPasswordTemplate3} filter={selectedFilterFields.includes("password")} hidden={selectedHideFields?.includes("password")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="isActive" header="Is Active" body={p_booleanIsActiveTemplate4} filter={selectedFilterFields.includes("isActive")} hidden={selectedHideFields?.includes("isActive")}    style={{ minWidth: "8rem" }} />
<Column field="points" header="Points" body={p_numberPointsTemplate5} filter={selectedFilterFields.includes("points")} hidden={selectedHideFields?.includes("points")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="role" header="Role" body={pRoleTemplate6} filter={selectedFilterFields.includes("role")} hidden={selectedHideFields?.includes("role")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="profilePicture" header="Profile Picture" body={file_uploadProfilePictureTemplate7} filter={selectedFilterFields.includes("profilePicture")} hidden={selectedHideFields?.includes("profilePicture")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="googleId" header="Google ID" body={p_numberGoogleIdTemplate8} filter={selectedFilterFields.includes("googleId")} hidden={selectedHideFields?.includes("googleId")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="resetToken" header="Reset Token" body={pResetTokenTemplate9} filter={selectedFilterFields.includes("resetToken")} hidden={selectedHideFields?.includes("resetToken")}  sortable  style={{ minWidth: "8rem" }} />
<Column field="resetTokenExpires" header="Reset Token Expires" body={calendar_12ResetTokenExpiresTemplate10} filter={selectedFilterFields.includes("resetTokenExpires")} hidden={selectedHideFields?.includes("resetTokenExpires")}  sortable  style={{ minWidth: "8rem" }} />
            <Column header="Edit" body={editTemplate} />
            <Column header="Delete" body={deleteTemplate} />
        </DataTable>
        <Dialog header="Upload Users Data" visible={showUpload} onHide={() => setShowUpload(false)}>
        <UploadService user={user} serviceName="users" />
      </Dialog>
      <Dialog header="Search Users" visible={searchDialog} onHide={() => setSearchDialog(false)}>
      SearchService
    </Dialog>
    <Dialog
        header="Filter Users"
        visible={showFilter}
        onHide={() => setShowFilter(false)}
      >
        <div className="card flex justify-content-center">
          <MultiSelect
            value={selectedFilterFields}
            onChange={(e) => setSelectedFilterFields(e.value)}
            options={fields}
            optionLabel="name"
            optionValue="value"
            filter
            placeholder="Select Fields"
            maxSelectedLabels={6}
            className="w-full md:w-20rem"
          />
        </div>
        <Button
          text
          label="save"
          onClick={() => {
            console.debug(selectedFilterFields);
            onClickSaveFilteredfields(selectedFilterFields);
            setSelectedFilterFields(selectedFilterFields);
            setShowFilter(false)
          }}
        ></Button>
      </Dialog>

      <Dialog
        header="Hide Columns"
        visible={showColumns}
        onHide={() => setShowColumns(false)}
      >
        <div className="card flex justify-content-center">
          <MultiSelect
            value={selectedHideFields}
            onChange={(e) => setSelectedHideFields(e.value)}
            options={fields}
            optionLabel="name"
            optionValue="value"
            filter
            placeholder="Select Fields"
            maxSelectedLabels={6}
            className="w-full md:w-20rem"
          />
        </div>
        <Button
          text
          label="save"
          onClick={() => {
            console.debug(selectedHideFields);
            onClickSaveHiddenfields(selectedHideFields);
            setSelectedHideFields(selectedHideFields);
            setShowColumns(false)
          }}
        ></Button>
      </Dialog>
        </>
    );
};

export default UsersDataTable;