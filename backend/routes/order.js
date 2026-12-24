const express = require("express");
const Cart = require("../models/Cart");
const Products = require("../models/Products");
const Order = require("../models/Order");
const Auth = require("../middleware/Auth");
const Farmer = require("../middleware/Farmer");
const { default: mongoose } = require("mongoose");

const orderRouter = express.Router();

orderRouter.post("/place", Auth, async (req, res) => {
    try {
        const userId = req.user;

        const cart = await Cart.findOne({ user: userId });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty"
            });
        }

        const orderItems = [];
        let totalPrice = 0;

        for (const item of cart.items) {
            const product = await Products.findById(item.product);

            if (!product || !product.availability) {
                return res.status(400).json({
                    message: "A product in your cart is unavailable"
                });
            }

            const subtotal = product.price * item.quantity;

            orderItems.push({
                product: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                subtotal
            });

            totalPrice += subtotal;
        }

        const order = await Order.create({
            user: userId,
            items: orderItems,
            totalPrice,
            deliveryAddress: req.body.deliveryAddress,
            paymentMethod: "COD"
        });

        // Clear cart after successful order
        cart.items = [];
        await cart.save();

        return res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: error.message
        });
    }
});

orderRouter.get("/all", Auth, async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user
        }).sort({ createdAt: -1 });

        // console.log("Orders:", orders);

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

orderRouter.get("/farmer/all", Auth, Farmer, async (req, res) => {
    try {
        const farmerId = new mongoose.Types.ObjectId(req.user);

        const orders = await Order.aggregate([
            {
                $unwind: "$items"
            },
            {
                $lookup: {
                    from: "products",
                    localField: "items.product",
                    foreignField: "_id",
                    as: "productData"
                }
            },
            {
                $unwind: "$productData"
            },
            {
                $match: {
                    "productData.user": farmerId
                }
            },
            {
                $group: {
                    _id: "$_id",

                    user: { $first: "$user" },

                    items: {
                        $push: {
                            product: "$productData",
                            quantity: "$items.quantity",
                            subtotal: "$items.subtotal"
                        }
                    },

                    farmerTotal: {
                        $sum: {
                            $multiply: [
                                "$items.price",
                                "$items.quantity"
                            ]
                        }
                    },

                    orderStatus: { $first: "$orderStatus" },
                    paymentMethod: { $first: "$paymentMethod" },
                    paymentStatus: { $first: "$paymentStatus" },
                    deliveryAddress: { $first: "$deliveryAddress" },
                    createdAt: { $first: "$createdAt" }
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "user",
                    foreignField: "_id",
                    as: "customer"
                }
            },
            {
                $unwind: "$customer"
            },
            {
                $project: {
                    user: 0,
                    "customer.password": 0,
                    "customer.__v": 0
                }
            },
            {
                $sort: {
                    createdAt: -1
                }
            }
        ]);

        return res.status(200).json({
            message: "Farmer orders fetched successfully",
            totalOrders: orders.length,
            orders
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: error.message
        });
    }
});

orderRouter.get("/:id", Auth, async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Please enter ID"
            });
        }

        const order = await Order.findOne({
            _id: id,
            user: req.user
        }).populate("items.product");

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        return res.status(200).json({
            message: "Order found successfully",
            order
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: error.message
        });
    }
});

module.exports = orderRouter;