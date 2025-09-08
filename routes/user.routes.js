import e from "express";
import express from "express";
import bcrypt from "bcrypt";
import { body, validationResult } from "express-validator";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

const user_routes = express.Router();

//routes for user

// This route will render the register page
user_routes.get("/register", (req, res) => {
  res.render("register");
});

user_routes.post(
  "/register",
  body("email").trim().isEmail().isLength({ min: 13 }),
  body("password").trim().isLength({ min: 5 }),
  body("username").trim().isLength({ min: 5 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ errors: errors.array(), message: "Invalid data" });
    }

    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      email,
      username,
      password: hashedPassword,
    });
    res.json(newUser);
  }
);

user_routes.get("/login", (req, res) => {
  res.render("login");
});

user_routes.post(
  "/login",
  body("email").trim().isEmail().isLength({ min: 13 }),
  body("password").trim().isLength({ min: 5 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ errors: errors.array(), message: "Invalid data" });
    }

    const { email, password } = req.body;

    const user = await userModel.findOne({
      email: email,
    });

    if (!user) {
      return res.status(400).json({
        message: "email or password incorrect",
      });
    }
 
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "email or password incorrect",
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        username: user.username,
      },
      process.env.JWT_SECRET
    );

    // res.json({token});
    res.cookie('token', token);
    res.render('home');
  }
);

export default user_routes;
