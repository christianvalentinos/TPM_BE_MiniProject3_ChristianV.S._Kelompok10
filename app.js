const express = require("express");
const cors = require("cors");
const routes = require("./src/routes");
const { notFound, errorHandler } = require("./src/middlewares/errorHandler");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.static(path.join(__dirname, "frontend")));
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;