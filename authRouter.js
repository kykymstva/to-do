import { Router } from "express";
import authController from "./authController.js";
import {check} from "express-validator";
import authMiddleware from "./middlewaree/authMiddleware.js";
import roleMiddleware from "./middlewaree/roleMiddleware.js";
import controller from "./authController.js";

const router = Router();

router.post('/registration', [
    check('username', 'Username cannot be empty').notEmpty(),
    check('password', 'Password must be at least 8 characters').isLength({min: 8, max: 30})
], controller.registration);

router.post('/login', controller.login);

router.get('/users', roleMiddleware(['ADMIN']), controller.getUsers);
router.get('/tasks', authMiddleware, controller.getTasks);
router.post('/tasks', authMiddleware, controller.addTask);
router.delete('/tasks/:taskId', authMiddleware, controller.deleteTask);

export default router;