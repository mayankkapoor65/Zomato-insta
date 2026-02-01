// creata a server 

import express from "express";
import cookieParser from "cookie-parser";
import router from "./routes/auth.route.js";
import routes from "./routes/food.routes.js";


const app = express();

// These middlewares allow the server to read JSON data and cookies from incoming requests.
// Without them, req.body (JSON) and req.cookies will be undefined.
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',router);
app.use("/api/food",routes);



export default app;