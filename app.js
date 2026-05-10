const express = require("express");
const cors = require("cors");
require("dotenv").config();
const session = require("express-session");
const cookieParser = require("cookie-parser");
const path=require('path')

const connectDB = require("./app/config/db");
connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use(cookieParser());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "hellonodejs",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
  }),
);

app.use("/uploads", express.static(path.join(__dirname, "/uploads")));

const router = require("./app/routes");
app.use(router);

const port = 5000;
app.listen(port, () => {
  console.log(`server running on : http://localhost:${port}`);
});
