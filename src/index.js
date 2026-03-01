import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.config.js";

import userRoutes from "./routes/user.routes.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";
import createUserTable from "./data/createUserTable.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//Middleware
app.use(express.json());
app.use(cors());

//Routes
app.use("/api", userRoutes)

//Route to check database connection
app.get("/", async(req, res) => {
    const result = await pool.query("SELECT current_database()");
    res.json(`The Database name is : ${result.rows[0].current_database}`);
});

//Error handling middleware
app.use(errorHandler);

//Create the user table if it doesn't exist before starting the server
createUserTable()

//Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});