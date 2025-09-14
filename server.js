const express = require("express");
const db = require("./db/connection.js");
const Planet = require("./models/planet.js");
const methodOverride = require("method-override");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/planets", async (req, res) => {
  const planetsData = await Planet.find();
  res.render("planet/index.ejs", {
    planet: planetsData,
  });
});

app.get("/planets/new", (req, res) => {
  res.render("planets/new.ejs");
});

app.get("/planets/:id", async (req, res) => {
  const planetData = await Planet.findById(req.params.id);
  res.render("planets/show.ejs", { planet: planetData });
});

app.post("/planets", async (req, res) => {
  if (req.body.isPlanetHospitable === "on") {
    req.body.isPlanetHospitable = true;
  } else {
    req.body.isPlanetHospitable = false;
  }

  await Planet.create(req.body);
  res.redirect("/planets");
});

app.delete("/planets/:planetId", async (req, res) => {
  await Planet.findByIdAndDelete(req.params.planetId);
  res.redirect("/planets");
});

app.get("/planets/:planetId/edit", async (req, res) => {
  const foundPlanet = await Planet.findById(req.params.planetId);
  res.render("planets/edit.ejs", {
    planet: foundPlanet,
  });
});

app.put("/planets/:planetId", async (req, res) => {
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }

  await Planet.findByIdAndUpdate(req.params.planetId, req.body);
  res.redirect(`/planets/${req.params.planetId}`);
});

db.on("connected", () => {
  console.clear();
  console.log(`Connected to MongoDB.`);

  app.listen(3000, () => {
    console.log("Listening on port 3000");
  });
});