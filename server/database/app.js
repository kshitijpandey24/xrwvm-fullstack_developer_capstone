const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const cors = require("cors");

const app = express();
const port = 3030;

app.use(cors());
app.use(express.json());
app.use(require("body-parser").urlencoded({ extended: false }));

const reviewsData = JSON.parse(fs.readFileSync("reviews.json", "utf8"));
const dealershipsData = JSON.parse(fs.readFileSync("dealerships.json", "utf8"));

mongoose.connect("mongodb://mongo_db:27017/", { dbName: "dealershipsDB" });

const Reviews = require("./review");
const Dealerships = require("./dealership");

async function loadData() {
  await Reviews.deleteMany({});
  await Reviews.insertMany(reviewsData.reviews);
  await Dealerships.deleteMany({});
  await Dealerships.insertMany(dealershipsData.dealerships);
}

loadData().catch((error) => console.error(error));

app.get("/", (req, res) => {
  res.send("Welcome to the Mongoose API");
});

app.get("/fetchReviews", async (req, res) => {
  try {
    const documents = await Reviews.find();
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Error fetching documents" });
  }
});

app.get("/fetchReviews/dealer/:id", async (req, res) => {
  try {
    const documents = await Reviews.find({ dealership: req.params.id });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Error fetching documents" });
  }
});

app.get("/fetchDealers", async (req, res) => {
  try {
    const documents = await Dealerships.find();
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Error fetching documents" });
  }
});

app.get("/fetchDealers/:state", async (req, res) => {
  try {
    const documents = await Dealerships.find({ state: req.params.state });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Error fetching documents" });
  }
});

app.get("/fetchDealer/:id", async (req, res) => {
  try {
    const document = await Dealerships.findOne({ id: req.params.id });
    if (!document) {
      return res.status(404).json({ error: "Dealer not found" });
    }
    res.json(document);
  } catch (error) {
    res.status(500).json({ error: "Error fetching document" });
  }
});

app.post("/insert_review", async (req, res) => {
  try {
    const documents = await Reviews.find().sort({ id: -1 });
    const newId = documents.length ? documents[0].id + 1 : 1;

    const review = new Reviews({
      id: newId,
      name: req.body.name,
      dealership: req.body.dealership,
      review: req.body.review,
      purchase: req.body.purchase,
      purchase_date: req.body.purchase_date,
      car_make: req.body.car_make,
      car_model: req.body.car_model,
      car_year: req.body.car_year
    });

    const savedReview = await review.save();
    res.json(savedReview);
  } catch (error) {
    res.status(500).json({ error: "Error inserting review" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});