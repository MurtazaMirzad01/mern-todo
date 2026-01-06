import dotenv from "dotenv";
import connectDB from "./config/Database.js";
import app from "./app.js"

dotenv.config({
    path: './.env'
});

const startServer = async () => {
    try {

        //mongoDB connection
        await connectDB();

        app.on("error", (error)=>{
            console.log("error", error);
            throw error;
        });

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server is running on ${PORT}`);
        });

    }catch(error){
        console.log("connection faild", error);
    }
}
startServer(); 