import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { router as participanteRouter } from "./routes/participantes.js"
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(
    cors({
        origin: "*"
    })
);
app.use("/api", participanteRouter)

app.listen(PORT, () => {
    console.log(`app listening at http://localhost:${PORT}`);
});


