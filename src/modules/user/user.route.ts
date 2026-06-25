import { Router } from "express";
import auth from "../../middleware/auth";
import { USER_ROUTE } from "../../types";
import { userController } from "./user.controller";

const router = Router();




router.post('/', userController.createUser);
router.get('/', auth(USER_ROUTE.admin, USER_ROUTE.agent, USER_ROUTE.user), userController.getAllUsers);
router.get('/:id', userController.getSingleUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);




export const userRouter = router;