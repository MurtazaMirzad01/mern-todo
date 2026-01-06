import Todo from "../models/Todo.js";
import { isValidObjectId } from 'mongoose';


//get all todos
const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        res.status(200).json(todos);
    } catch (error) {
        res.status(500).json({
            message: "internal server error!",
            error: error.message
        });
    }
};

//post create a todo
const createTodo = async (req, res) => {
    try {
        const todo = await Todo.create({
            text: req.body.text,
        });
        res.status(201).json(todo);
    } catch (error) {
        res.status(500).json({
            message: "internal server error!",
            error: error.message
        });
    }
};

//put toggle complete
const toggleComplete = async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid id"
            });
        }
        const todo = await Todo.findById(req.params.id);
        todo.completed = !todo.completed;
        await todo.save();
        res.json(todo);
    } catch (error) {
        res.status(500).json({
            message: "internal server error!",
            error: error.message
        });
    }
};

//delete a todo
const deleteTodo = async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message: "Todo Deleted Successfyly"
        })
    } catch (error) {
        res.status(500).json({
            message: "internal server error!",
            error: error.message
        });
    }
};

export {
    getTodos,
    createTodo,
    toggleComplete,
    deleteTodo
}






