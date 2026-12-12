const express = require("express");
const Cart = require("../models/Cart");
const Products = require("../models/Products");
const Order = require("../models/Order");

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

module.exports = orderRouter;