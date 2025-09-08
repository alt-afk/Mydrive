import express from "express";
const index_routes = express.Router();

index_routes.get("/home", (req, res) => {
  res.render("home");
});

index_routes.post("/upload-file", (req, res) => {});

export default index_routes;
