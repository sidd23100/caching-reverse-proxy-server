import { Router } from "express";
import { getAllUsers } from "../Controller/express.controller.js";

const router = Router()

router.route('/users').get(getAllUsers)

export { router }