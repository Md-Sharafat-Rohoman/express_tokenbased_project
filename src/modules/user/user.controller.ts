import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.createUserIntoDB(req.body);
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: result.rows[0]
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "User Not Found",
            error: error
        })
    }
}
const getAllUsers = async (req: Request, res: Response) => {
    try {
        const result = await userService.getAllUsersIntoDB();
        res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data: result
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "User Not Found",
            error: error
        })
    }
}
const getSingleUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.getSingleUserIntoDB(id as string);
        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found",
                data: {}
            })
        }
        res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data: result.rows[0]
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "User Not Found",
            error: error
        })
    }
}
const updateUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.updateUserIntoDB(req.body, id as string)
        if (result.rows.length === 0) {
           return res.status(404).json({
                success: false,
                message: "User Not Found",
                data: {}
            })
        }
        res.status(200).json({
            success: true,
            message: "User Updated successfully",
            data: result.rows[0]
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "User Not Found",
            error: error
        })
    }
}
const deleteUser = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await userService.deleteUserIntoDB(id as string)
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User Not Found",
                data: {}
            })
        }
        res.status(200).json({
            success: true,
            message: "User Updated successfully",
            data: result.rows[0]
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "User Not Found",
            error: error
        })
    }
}

export const userController = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser
}