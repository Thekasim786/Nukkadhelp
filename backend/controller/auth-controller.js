//in an express.js app, a controller refers to a part of your code that is responsible for handling the application logic. Controllers are typically used to process incoming requests, interact with model(Data sources), and send responses back to clients. They help organize your application by separating concerns and following the MVC design patterns.

const User = require("../models/User");
const bcrypt = require("bcryptjs");

const home = async (req, res) => {
    try {
        res
            .status(200)
            .send("welcome to nukkadHelp by chetna and kalyani")

    } catch (error) {
        console.log(error);

    }

};
// *----------------------------------------------
//*             Registration Logic
//*---------------------------------------------
const register = async (req, res) => {
    try {
        console.log("Incoming request body:", req.body);

        const { username, email, phone, password, UserType } = req.body;

        // Check if email already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // Force isAdmin to always be false
        const newUser = await User.create({
            username,
            email,
            phone,
            password,
            UserType: Boolean(UserType), // ensure true/false
            isAdmin: false,
        });

        res.status(201).json({
            message: "User registered successfully",
            user: newUser,
            token: await newUser.generateToken(),
            userId: newUser._id.toString(),
        });
    } catch (error) {
        console.error("Register error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// *----------------------------------------------
//*             Login Logic
//*---------------------------------------------

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const userExists = await User.findOne({ email });
        if (!userExists) {
            return res.status(400).json({ message: "Invalid Credentials" })
        }

        const user = await bcrypt.compare(password, userExists.password)
        if (user) {
            res.status(200).json({
                msg: "Login Successful",
                token: await userExists.generateToken(),
                userId: userExists._id.toString(),
                UserType: userExists.UserType, // <-- send UserType
                isAdmin: userExists.isAdmin,   // optional, if you need admin checks
            });
        }

        else {
            res.status(401).json({ message: "Invalid email or password" });
        }


    }
    catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

module.exports = { home, register, login };