import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    minlength: [5, "username must be atleast 5 characters long"],
  },

  email: {
    type: String,
    require: true,
    unuque: true,
    trim: true,
    lowercase: true,
    minlength: [13, "Email must be atleat 13 charracters long"],
  },

  password: {
    type: String, 
    required: true,
    trim: true,
    minlength: [5, "Password should be atleat 5 characters long"]
  }
});

const userModel = mongoose.model('user', userSchema);
export default userModel;