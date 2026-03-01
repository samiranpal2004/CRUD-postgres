import { CreateUserService, deleteUserService, getAllUserByIdService, getAllUsersService, updateUserService } from "../models/user.model.js";

//Standarized response function
const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({
    status,
    message,
    data
  });
};

export const createUser = async (req, res, next) => {
    const {name, email} = req.body;
    try {
        const newUser = await CreateUserService({name, email});
        handleResponse(res, 201, "User created successfully", newUser);
    } catch (error) {
        next(error);
    }
}
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, 200, "Users fetched successfully", users);
    } catch (error) {
        next(error);
    }
}
export const getUserById = async (req, res, next) => {
    const {id} = req.params;
    try {
        const user = await getAllUserByIdService(id);
        if (!user) {
            return handleResponse(res, 404, "User not found");
        }
        handleResponse(res, 200, "User fetched successfully", user);
    } catch (error) {
        next(error);
    }
}
export const updateUser = async (req, res, next) => {
    const {id} = req.params;
    const {name, email} = req.body;
    try {
        const updatedUser = await updateUserService(id, {name, email});
        if (!updatedUser) {
            return handleResponse(res, 404, "User not found");
        }
        handleResponse(res, 200, "User updated successfully", updatedUser);
    } catch (error) {
        next(error);
    }
}
export const deleteUser = async (req, res, next) => {
    const {id} = req.params;
    try {
        const deletedUser = await deleteUserService(id);
        if (!deletedUser) {
            return handleResponse(res, 404, "User not found");
        }
        handleResponse(res, 200, "User deleted successfully", deletedUser);
    } catch (error) {
        next(error);
    }
}

export default {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};