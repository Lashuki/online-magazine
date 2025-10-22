import { registrationWelcome } from "../mail/index.js";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


/////  get   /////
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: "error finding users" })
    }
}


//////    post   ///////

export const createUser = async (req, res) => {
    const { name, email, password } = req.body;
    const file = req.file;
    const imageUrl = "/images" + file.filename
    try {
        if (!name || !email || !password) {
            return res.status(400).json({ message: "password and email are required" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);


        const newUser = new User({ name, email, password: hashedPassword, image: imageUrl });
        await newUser.save();

        await registrationWelcome(email, name);

        return res.status(201).json({ message: "user registration successfully" })
    } catch (error) {
        return res.status(500).json({ message: "error creating user" })
    }
}


export const loginUser = async (req,res) => {
    try {
        const {email, password} = req.body;

        const user = await User.findOne({email}).select("+password").lean();
        if(!user) {
            return res.status(404).json({message: "user not found"})
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);


        if(!isPasswordValid) {
            return res.status(401).json({message: "invalid password"})
        }

        const payload = {id: user._id, email: user.email};
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: "1h"
        })


        return res.status(200).json({message: "login successfully", user, token})
    } catch (error) {
        
    }
}




/////  update   //////

export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { email } = req.body;

        const user = await User.findOneAndUpdate(
            { id },
            { email },
            { new: true }
        );
        if (!user) {
            return res.status(404).json({ message: "user not found" })
        }
        return res.status(200).json({ message: "user updated successfully", user });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "error updatin user", error: error.message })
    }
}


