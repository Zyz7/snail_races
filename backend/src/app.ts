import "./config/env.config";

import express from "express";
import cors from "cors";
import morgan from 'morgan';


import routes from "./routes";
import webhookRoutes from "./routes/webhook.routes";
import { errorMiddleware } from "./middlewares/error.middleware";


const app = express();
const allowedOrigins = (process.env.CORS_ORIGINS ?? "").split(",");
app.use(cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origin not allowed"));
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"], 
}));
//app.use(morgan('combined'));
app.use(morgan('dev'));
//app.use(cookieParser());
app.use("/api/v1/webhook", webhookRoutes)

app.use(express.json());
app.use("/api/v1", routes);
app.use(errorMiddleware);

export default app;
