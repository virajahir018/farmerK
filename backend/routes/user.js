const express = require("express");
const bcrypt = require("bcrypt");
const rateLimit = require("express-rate-limit")

const User = require("../models/User");
const crypto = require("crypto");
const Transporter = require("../utils/sendMail");
const Auth = require("../middleware/Auth");

const userRouters = express.Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10,                  // ek IP se 15 min me max 10 attempts
    standardHeaders: true, // RateLimit-Remaining: 95
    legacyHeaders: false,  // RateLimit-Reset: 600
    message: {
        message: "Too many login attempts, please try again after 15 minutes"
    }
});

userRouters.post("/verify-user", async (req, res) => {
    try {
        const { email } = req.body;

        if (!email || typeof email !== "string") {
            return res.status(400).json({
                message: "Valid email is required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (user) {
            return res.status(409).json({
                message: "User already registered"
            });
        }

        // Generate 6 digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Send OTP email
        await Transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: normalizedEmail,
            subject: "Email Verification OTP",
            text: `Your OTP is ${otp}. This OTP is valid for 5 minutes.`
        });

        // Store OTP in session after email is sent
        req.session.otp = otp;
        req.session.email = normalizedEmail;
        req.session.otpExpiry = Date.now() + 5 * 60 * 1000;

        req.session.save((err) => {
            if (err) {
                return res.status(500).json({
                    message: "Session save failed"
                });
            }

            return res.status(200).json({
                message: "OTP sent successfully"
            });
        });

    } catch (error) {
        console.error("Verify user error:", error);

        return res.status(500).json({
            message: "Unable to send OTP"
        });
    }
});

userRouters.post("/verify-otp", async (req, res) => {
    try {
        const { otp } = req.body;

        if (!/^\d{6}$/.test(otp)) {
            return res.status(400).json({
                message: "OTP must be 6 digits"
            });
        }

        if (otp !== req.session.otp) {
            return res.status(400).json({
                message: "OTP does not match"
            });
        }
        res.json({
            message: "Success",
        })
    } catch (error) {
        res.json({
            message: error.message
        })
    }
})

userRouters.post("/register", async (req, res) => {
    try {
        const { name, password } = req.body;

        const email = req.session.email;

        if (!name || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        if (!email) {
            return res.status(400).json({
                message: "Please verify your email first"
            });
        }

        const isUser = await User.findOne({ email });

        if (isUser) {
            return res.status(409).json({
                message: "User already registered"
            });
        }

        const hash = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hash,
        });

        delete req.session.email;
        delete req.session.otp;

        return res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

userRouters.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({ message: "Invalid input" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const compare = await bcrypt.compare(
            password,
            user.password
        );

        if (!compare) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        req.session.regenerate((err) => {

            if (err) {
                console.error("Session regenerate error:", err);

                return res.status(500).json({
                    message: "Unable to create session"
                });
            }

            req.session.userId = user._id.toString();
            req.session.userRole = user.role;

            req.session.save((err) => {

                if (err) {
                    console.error("Session save error:", err);

                    return res.status(500).json({
                        message: "Session save failed"
                    });
                }

                return res.status(200).json({
                    message: "Login successfully"
                });

            });

        });

    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({
            message: "Unable to login"
        });
    }
});

userRouters.post("/update", Auth, async (req, res) => {
    try {
        const { data } = req.body;

        console.log(data)

        if (!data || typeof data !== "object") {
            return res.status(400).json({
                message: "Invalid data"
            });
        }

        const {
            contact,
            location,
            information,
            preferences,
            produce,
            role
        } = data;

        // Contact validation
        if (!contact || !location) {
            return res.status(400).json({
                message: "Contact and location are required"
            });
        }

        // Location validation
        const { city, state, district, pinCode } = location;

        if (!city || !state || !district || !pinCode) {
            return res.status(400).json({
                message: "All location fields are required"
            });
        }

        // Array validation
        if (
            !Array.isArray(preferences) ||
            !Array.isArray(produce)
        ) {
            return res.status(400).json({
                message: "Preferences and produce must be arrays"
            });
        }

        // Clean arrays
        const preferencesArray = preferences
            .map(item => String(item).trim())
            .filter(Boolean);

        const produceArray = produce
            .map(item => String(item).trim())
            .filter(Boolean);

        // Update data
        const userData = {
            contact: contact.trim(),
            role: role.trim(),

            location: {
                city: city.trim(),
                district: district.trim(),
                state: state.trim(),
                pinCode: pinCode.trim()
            },

            information: information?.trim() || "",

            preferences: preferencesArray,

            produce: produceArray
        };

        // req.user must contain authenticated user's ID
        const user = await User.findByIdAndUpdate(
            req.user,
            { $set: userData },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User updated successfully",
            user
        });

    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            message: "Unable to update profile"
        });
    }
});

userRouters.get("/profile", Auth, async (req, res) => {

    const user = await User.findOne({ _id: req.user })
        .select("-password")

    res.json({
        message: "User profile",
        user
    })

})

userRouters.post("/logout", Auth, (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            message: "Logout successfully",
        });
    });
});

module.exports = userRouters;