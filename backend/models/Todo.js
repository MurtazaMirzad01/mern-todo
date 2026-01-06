import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema (
    {
        text: {
            type: String,
            required: true
        },
        completed: {
            type: Boolean,
            default: false
        },
    },
    {
        timestamps: true
    }
);

export default mongoose.model("Todo", todoSchema);