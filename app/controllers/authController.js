const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cloudinary = require("../config/cloudinary");
const fs = require("fs/promises");

class Authcontroller {
  async register(req, res) {
    try {
      const { name, email, password, phone } = req.body;
      if (!name || !email || !password || !phone) {
        if (req.file) {
          await fs.unlink(req.file.path);
        }
        return res.status(403).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existUser = await User.findOne({ email: email });
      if (existUser) {
        return res.status(403).json({
          success: false,
          message: "Email already exist",
        });
      }
      const salt = await bcrypt.genSalt(10);
      const hashPassword = await bcrypt.hash(password, salt);

      const userData = new User({
        name,
        email,
        password: hashPassword,
        phone,
      });
      if (req.file) {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: "user-image",
        });
        await fs.unlink(req.file.path);
        userData.image = result.secure_url;
      }
      await userData.save();
      return res.status(200).json({
        success: true,
        message: "User Created Successfully",
        Student: userData,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(401).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existingUser = await User.findOne({ email: email });
      if (!existingUser) {
        return res.status(401).json({
          success: false,
          message: "User doesn't exist",
        });
      }
      const isMatched = await bcrypt.compare(password, existingUser.password);
      if (!isMatched) {
        return res.status(401).json({
          success: false,
          message: "Invalid Password",
        });
      }
      const token = jwt.sign(
        {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "1d" },
      );
      if (token) {
        res.cookie("token", token);

        return res.status(200).json({
          success: true,
          message: "User logged in successfully",
          data: {
            id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            phone: existingUser.phone,
          },
          token: token,
        });
      } else {
        return res.status(400).json({
          success: false,
          message: "Invalid credentials",
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: true,
        message: error.message,
      });
    }
  }
  
  async logout(req, res) {
    try {
      res.clearCookie("token");
      return res.status(200).json({
        success: true,
        message: "User Successfully logout",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async dashboard(req, res) {
    try {
      return res.status(200).json({
        success: true,
        message: "welcome User dashboard",
        data: req.user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new Authcontroller();
