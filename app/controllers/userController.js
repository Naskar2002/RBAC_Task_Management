const User = require("../models/userModel");
const cloudinary = require("../config/cloudinary");
const fs = require("fs/promises");

const bcrypt = require("bcryptjs");

class Usercontroller {
  async findUser(req, res) {
    try {
      const id = req.params.id;
      const users = await User.find({ isDeleted: false });
      return res.status(200).json({
        total: users.length,
        success: true,
        message: "User Found Successfully",
        data: users,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `User Not Found Successfully ${error.message}`,
      });
    }
  }

  async updateUser(req, res) {
    try {
      const id = req.params.id;
      const { name, email, password, phone } = req.body;
      const updateuser = {};
      if (name) updateUser.name = name;
      if (email) updateUser.email = email;
      if (password) {
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        updateUser.password = hashPassword;
      }
      if (phone) updateUser.phone = phone;

      if (req.file) {
        const existUser = await User.findById(id);

        if (!existUser) {
          return res.status(404).json({
            success: false,
            message: "User Not found by This id ",
          });
        }
        if (existUser.image) {
          const oldImage = existUser.image.split("/").pop().split(".")[0];
          await cloudinary.uploader.destroy(`user-image/${oldImage}`);
        }
        const newImgUpload = await cloudinary.uploader.upload(req.file.path, {
          folder: "user-image",
        });
        await fs.unlink(req.file.path);
        updateUser.image = newImgUpload.secure_url;
      }

      const finalUpdated = await User.findByIdAndUpdate(id, updateuser, {
        new: true,
      });

      return res.status(200).json({
        success: true,
        message: "Update Successfully",
        data: finalUpdated,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Update couldn't Successfully :${error.message}`,
      });
    }
  }

  async deleteUser(req, res) {
    try {
      const id = req.params.id;
      const existingUser = await User.findById(id);
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          message: "User Not found by This id ",
        });
      }
      if (existingUser.image) {
        const oldImage = existingUser.image.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(`user-image/${oldImage}`);
      }
      await User.findByIdAndUpdate(
        id,
        { $set: { isDeleted: true } },
        { new: true },
      );

      return res.status(200).json({
        success: true,
        message: "User Deleted Successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `User Coludn't Deleted Successfully ${error.message}`,
      });
    }
  }

  async toogleActivate(req, res) {
    try {
      const id = req.params.id;
      const user = await User.findById(id);
      if (!user) {
        return res.status(403).json({
          success: false,
          message: "User Cannot find",
        });
      }

      const newStatus = user.status === "active" ? "inactive" : "active";

      user.status = newStatus;

      await user.save();

      return res.status(200).json({
        success: true,
        message: `User status ${newStatus} `,
        data: {
          name: user.name,
          status: user.status,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `${error.message}`,
      });
    }
  }
}

module.exports = new Usercontroller();
