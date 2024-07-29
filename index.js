const express = require("express");
const cors = require("cors");
require("dotenv").config();

const port = process.env.PORT || 5001;

const recaptchaRoute = require("./src/routes/reCaptcha");

const app = express();

app.use(
  cors({
    origin: [
      "https://23-engineering-cal-web.dev.3si.vn/",
      "http://localhost:8848",
      "https://23-aus-ecl.stg.3si.vn",
    ],
    credentials: true,
    methods: ["GET", "POST", "DELETE", "PATCH", "OPTIONS"],
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send({
    message: "Server is running",
  });
});

app.use("/captcha", recaptchaRoute);

app.listen(port, () => {
  console.log(`Server is running on port:${port}`);
});
