const express = require("express");
const Auth = require("../middleware/Auth");
const User = require("../models/User");
const Products = require("../models/Products");
const Order = require("../models/Order");
const Admin = require("../middleware/Admin");
const { cloudinary_js_config } = require("../config/cloudinary");

const adminRouter = express.Router();

adminRouter.get("/dashboard", Auth, Admin, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({
            role: "user"
        });

        const totalFarmers = await User.countDocuments({
            role: "farmer"
        });

        const totalProducts = await Products.countDocuments();

        const totalOrders = await Order.countDocuments();

        return res.status(200).json({
            message: "Dashboard data fetched successfully",
            totalUsers,
            totalFarmers,
            totalProducts,
            totalOrders
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: error.message
        });
    }
});

adminRouter.get("/users", Auth, Admin, async (req, res) => {
    try {
        const users = await User.find({ role: "user" })
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Users fetched successfully",
            totalUsers: users.length,
            users
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

adminRouter.get("/farmers", Auth, Admin, async (req, res) => {
    try {
        const farmers = await User.find({ role: "farmer" })
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Farmers fetched successfully",
            totalFarmers: farmers.length,
            farmers
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

adminRouter.get("/products", Auth, Admin, async (req, res) => {
    try {
        const products = await Products.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Products fetched successfully",
            totalProducts: products.length,
            products
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

adminRouter.delete("/products/:id", Auth, Admin, async (req, res) => {
    try {
        const product = await Products.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        for (const image of product.images) {
            if (image.imageId) {
                await cloudinary_js_config.uploader.destroy(image.imageId);
            }
        }

        await Products.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

adminRouter.get("/orders", Auth, Admin, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product", "name images")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Orders fetched successfully",
            totalOrders: orders.length,
            orders
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

adminRouter.put("/orders/:id", Auth, Admin, async (req, res) => {
    try {
        const { orderStatus } = req.body;

        const allowedStatus = [
            "Placed",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled"
        ];

        if (!allowedStatus.includes(orderStatus)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { $set: { orderStatus } },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        return res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});

module.exports = adminRouter;