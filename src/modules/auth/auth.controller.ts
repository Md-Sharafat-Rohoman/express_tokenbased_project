import type { Request, Response } from "express";
import { authService } from "./auth.service";

const registerUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.registerUserIntoDB(req.body);
        res.status(200).json({
            success: true,
            message: "User register successfully",
            data: result
        })
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            success: false,
            message: "User register Not Found",
            error: error
        })
    }
}

const loginUser = async (req: Request, res: Response) => {
    try {
        const result = await authService.loginUserIntoDB(req.body);
        const { refreshToken } = result;
        res.cookie("refreshToken", refreshToken, {
            secure: false, //in production true
            httpOnly: true,
            sameSite: "lax"
        })
        res.status(200).json({
            success: true,
            message: "User login successfully",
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
const cookieParser = async(req:Request,res:Response) =>{
    console.log(req.cookies);
    try {
        const result = await authService.generateRefreshToken(req.cookies.refreshToken)
        res.status(200).json({
            success: true,
            message: "User login successfully",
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

export const authController = {
    registerUser,
    loginUser,
    cookieParser
}