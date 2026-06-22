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

export const profileController = {
    createProfile,
}