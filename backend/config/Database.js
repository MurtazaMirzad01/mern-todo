import mongoose from "mongoose";

const connectDB = async () => {
        const connectionIntance = await mongoose
            .connect(process.env.MONGO_URI)
            .then(() => console.log("MONGODB CONNECTED!"))
            .catch((err) => {
                console.error(err);
                process.exit(1);
            });
    
}

export default connectDB;