import express from "express";
import {getTodos, createTodo, toggleComplete, deleteTodo} from "../controllers/todos.controllers.js";

const router = express.Router();

router.route('/getTodos').get(getTodos);
router.route('/createTodo').post(createTodo);
router.route('/toggleComplete/:id').put(toggleComplete);
router.route('/deleteTodo/:id').delete(deleteTodo);

export default router;
