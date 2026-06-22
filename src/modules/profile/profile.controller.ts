import type { Request, Response } from "express";
import { profileService } from "./profile.service";

const createProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.createProfileIntoDB(req.body);

        res.status(201).json({
            success: true,
            message: "Profile created successfully",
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
const getAllProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.getAllProfileIntoDB()
        res.status(200).json({
            success: true,
            message: "All Profile data successfully",
            data: result
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "Profile Not Found",
            error: error
        })
    }
}
const getSingleProfile = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await profileService.getSingleProfileIntoDB(id as string);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Profile Not Found",
                data: {}
            })
        }
        res.status(200).json({
            success: true,
            message: "All Profile data successfully",
            data: result.rows[0]
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "Profile Not Found",
            error: error
        })
    }
}
const updateProfile = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await profileService.updateProfileIntoDB(req.body, id as string);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Profile Not Found",
                data: {}
            })
        }
        res.status(200).json({
            success: true,
            message: " Profile update successfully",
            data: result.rows[0]
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "Profile Not Found",
            error: error
        })
    }
}
const deleteProfile = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const result = await profileService.deleteProfileIntoDB(id as string);
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Profile Not Found",
                data: {}
            })
        }
        res.status(200).json({
            success: true,
            message: " Profile deleted successfully",
            data: result.rows[0]
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "Profile Not Found",
            error: error
        })
    }
}


export const profileController = {
    createProfile,
    getAllProfile,
    getSingleProfile,
    updateProfile,
    deleteProfile
}