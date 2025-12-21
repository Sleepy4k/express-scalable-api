import express from "express";
import path from "path";
import errorMiddleware from "./middleware/error.middleware.js";
import logMiddleware from "./middleware/log.middleware.js";
import apiRouter from "./routes/api.js";

const app = express();
const PORT = process.env.NODE_PORT || 3000;

const __dirname = path.resolve();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("port", PORT);

app.use(logMiddleware);

app.use("/", apiRouter);

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
