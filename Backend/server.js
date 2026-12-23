
// const express = require("express");
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const cors = require("cors");

// require("dotenv").config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // MongoDB Connection
// mongoose.connect(process.env.MONGO_URL)
//     .then(() => console.log("MongoDB connected successfully"))
//     .catch((err) => console.log("MongoDB connection error:", err));

// // User Schema
// const UserSchema = new mongoose.Schema({
//     username: {
//         type: String,
//         required: true
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     password: {
//         type: String,
//         required: true
//     }
// });

// const User = mongoose.model("User", UserSchema);

// // Register API
// app.post("/api/register", async (req, res) => {
//     try {
//         const { name, email, password } = req.body;

//         // Check fields
//         if (!name || !email || !password) {
//             return res.status(400).json({
//                 success: false,
//                 message: "All fields are required"
//             });
//         }

//         // Check existing user
//         const existingUser = await User.findOne({ email });

//         if (existingUser) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Email already registered"
//             });
//         }

//         // Hash password
//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Save user in MongoDB
//         const userInfo = await User.create({
//             username: name,
//             email: email,
//             password: hashedPassword
//         });

//         // Generate JWT Token
//         const token = jwt.sign(
//             {
//                 id: userInfo._id,
//                 email: userInfo.email
//             },
//             process.env.JWT_SECRET,
//             {
//                 expiresIn: "1h"
//             }
//         );

//         // Send response
//         res.status(201).json({
//             success: true,
//             message: "User registered successfully",
//             token: token,
//             user: {
//                 id: userInfo._id,
//                 username: userInfo.username,
//                 email: userInfo.email
//             }
//         });

//     } catch (error) {
//         console.log("Registration error:", error);

//         res.status(500).json({
//             success: false,
//             message: "Internal Server Error",
//             error: error.message
//         });
//     }
// });

// // Start Server
// app.listen(process.env.PORT || 5000, () => {
//     console.log(`Server is running on port ${process.env.PORT || 5000}`);
// });

//--- IGNORE ------------------------------------------------------------

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.log("MongoDB connection error:", err));


const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model("User", UserSchema);


// ================= REGISTER API =================

app.post("/api/register", async (req, res) => {
    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {   
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        
        const existingUser = await User.findOne({ email }); // Check existing user

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }
       
        const hashedPassword = await bcrypt.hash(password, 10); // Hash password
        
        const userInfo = await User.create({  // Create user
            username: name,
            email: email,
            password: hashedPassword
        });

        
        const token = jwt.sign(  // Generate JWT Token
            {
                id: userInfo._id,
                email: userInfo.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            token: token,
            user: {
                id: userInfo._id,
                username: userInfo.username,
                email: userInfo.email
            }
        });

    } catch (error) {

        console.log("Registration error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
});


// ================= LOGIN API =================

app.post("/api/login", async (req, res) => {
    try {

        // Get email and password
        const { email, password } = req.body;

        // Check fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user
        const userInfo = await User.findOne({ email });

        if (!userInfo) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            userInfo.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            {
                id: userInfo._id,
                email: userInfo.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        // Success Response
        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: userInfo._id,
                username: userInfo.username,
                email: userInfo.email
            }
        });

    } catch (error) {

        console.log("Login error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
});


// ================= START SERVER =================

app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running on port ${process.env.PORT || 5000}`);
});
