import React, { useState } from "react";
import './styles/Users.css';
import { Button, Typography } from "@mui/material";
import { useDispatch } from 'react-redux';
import { fetchUsers, updateUser, deleteUser } from '../../redux/users/user.thunk';
import { toast } from "react-toastify";
import UserDialog from "./components/UserDialog";
import { useTranslation } from "react-i18next";

export default function UsersTable({ users }) {
    const { t } = useTranslation();
    const [openDialog, setOpenDialog] = useState(false);
    const [formData, setFormData] = useState({ username: "", email: "", phoneNo: "" });

    const handleEdit = (user) => {
        setFormData({ username: user.username, email: user.email, phoneNo: user.phoneNo || "" });
        setOpenDialog(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const dispatch = useDispatch();

    const handleUpdate = async () => {
        const resultAction = await dispatch(updateUser({ email: formData.email, username: formData.username, phoneNo: formData.phoneNo }));

        if (updateUser.fulfilled.match(resultAction)) {
            toast.success("User updated successfully!");
            setOpenDialog(false);
            dispatch(fetchUsers());
        } else {
            toast.error(resultAction.payload || "Failed to update user");
        }
    };

    const handleDelete = async (user) => {
        if (!window.confirm(`Delete user "${user.username}"?`)) return;

        const resultAction = await dispatch(deleteUser(user.email));

        if (deleteUser.fulfilled.match(resultAction)) {
            toast.success("User deleted successfully!");
            dispatch(fetchUsers());
        } else {
            toast.error(resultAction.payload || "Failed to delete user");
        }
    };

    return (
        <>
            <div className="table-card">
                <div className="table-header">
                    <div>
                        <Typography variant="subtitle2" color="text.secondary">User directory</Typography>
                        <Typography variant="h6" fontWeight={700}>Active user roster</Typography>
                    </div>
                </div>
                <div className="table-container">
                    <table className='table'>
                        <thead>
                            <tr>
                                <th>{t('Id')}</th>
                                <th>{t('UserName')}</th>
                                <th>{t('EmailId')}</th>
                                <th>{t('PhoneNo')}</th>
                                <th>{t('createdAt')}</th>
                                <th>{t('updatedAt')}</th>
                                <th>{t('Actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>
                                    <td>{user.phoneNo}</td>
                                    <td>{user.createdAt}</td>
                                    <td>{user.updatedAt}</td>
                                    <td>
                                        <Button variant="outlined" size="small" sx={{ mr: 1 }} onClick={() => handleEdit(user)}>{t('Edit')}</Button>
                                        <Button variant="outlined" size="small" color="error" onClick={() => handleDelete(user)}>{t('Delete')}</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <UserDialog
                open={openDialog}
                formData={formData}
                onChange={handleChange}
                onClose={() => setOpenDialog(false)}
                onUpdate={handleUpdate}
                setFormData={setFormData}
            />
        </>
    )
}