import express from "express"
import loginCustomersController from "../controller/loginCustomerController.js"

const router = express.Router();

router.route("/").post(loginCustomersController.login);

export default router;