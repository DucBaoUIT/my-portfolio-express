const path = require("path");

require("dotenv").config();

const compression = require("compression");
const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");

const { site } = require("./site");

const app = express();

// If you're deploying behind a proxy (most platforms do), this helps with
// secure cookies / correct client IPs.
if (process.env.TRUST_PROXY === "1") {
  app.set("trust proxy", 1);
}

app.disable("x-powered-by");
app.use(helmet());
app.use(compression());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "..", "public"), { maxAge: "7d" }));

app.get("/healthz", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.status(200).render("index", {
    site,
    year: new Date().getFullYear(),
  });
});

app.use((req, res) => {
  res.status(404).render("not-found", { site });
});

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "0.0.0.0";

app.listen(port, host, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://${host}:${port}`);
});
