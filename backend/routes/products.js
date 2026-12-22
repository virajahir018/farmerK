const express = require("express");
const multer = require("multer");
const { Readable } = require("stream");
const Auth = require("../middleware/Auth");
const cloudinary = require("../config/cloudinary");
const Products = require("../models/Products");
const Farmer = require("../middleware/Farmer");

const productsRouters = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 10
    },
    fileFilter: (req, file, cb) => {

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return cb(
                new Error("Only JPG, PNG and WEBP images are allowed")
            );
        }

        cb(null, true)
    }
});

productsRouters.post("/add", Auth, Farmer, upload.array("images", 10), async (req, res) => {

    const uploadedPublicIds = [];

    try {
        const { name, description, price, category } = req.body;

        // 1. Required fields validation
        if (
            !name?.trim() ||
            !description?.trim() ||
            price === undefined ||
            price === "",
            category === ""
        ) {
            return res.status(400).json({
                message: "Name, description and price are required"
            });
        }

        // 2. Price validation
        const productPrice = Number(price);

        if (!Number.isFinite(productPrice) || productPrice <= 0) {
            return res.status(400).json({
                message: "Price must be a valid positive number"
            });
        }

        // 3. Image validation
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                message: "Please select product images"
            });
        }

        // 4. Upload images to Cloudinary
        const uploadedImages = await Promise.all(
            req.files.map(file =>
                new Promise((resolve, reject) => {

                    const stream = cloudinary.uploader.upload_stream(
                        {
                            folder: "farmer_products",
                            resource_type: "image"
                        },
                        (error, result) => {

                            if (error) {
                                return reject(error);
                            }

                            uploadedPublicIds.push(result.public_id);

                            resolve({
                                image: result.secure_url,
                                imageId: result.public_id
                            });
                        }
                    );

                    Readable.from([file.buffer]).pipe(stream);
                })
            )
        );

        // 5. Save product in MongoDB
        const product = await Products.create({
            user: req.session.userId,
            name: name.trim(),
            description: description.trim(),
            category: category.trim(),
            price: productPrice,
            images: uploadedImages
        });

        // 6. Success response
        return res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {

        console.error("Product upload error:", error);

        // 7. Delete uploaded Cloudinary images if operation fails
        await Promise.allSettled(
            uploadedPublicIds.map(publicId =>
                cloudinary.uploader.destroy(publicId)
            )
        );

        return res.status(500).json({
            message: "Unable to add product",
            error: error.message
        });
    }
}
);

productsRouters.get("/all", async (req, res) => {
    try {

        const { page, name, maxPrice, category } = req.query;


        const Fpage = Math.max(1, parseInt(page, 10) || 1);
        const limit = 8;

        const skip = (Fpage - 1) * limit;

        const search = { availability: true };

        if (name) {
            search.name = {
                $regex: name,
                $options: "i"
            };
        }

        if (category) {
            search.category = {
                $regex: category,
                $options: "i"
            };
        }

        if (maxPrice) {
            search.price = {
                $gte: 0,
                $lte: Number(maxPrice)
            };
        }

        // console.log(search);

        const products = await Products.aggregate([
            { $match: search },
            { $sort: { price: -1, _id: -1 } },
            { $skip: skip },
            { $limit: limit }
        ]);

        // console.log(products)


        const totalProduct = await Products.countDocuments(search);

        const totalPages = Math.ceil(totalProduct / limit);

        res.json({
            totalProduct,
            totalPages,
            products
        })
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: "Unable to fetch products",
        });
    }
});

productsRouters.get("/my-products", Auth, Farmer, async (req, res) => {
    try {
        const myProducts = await Products.find({
            user: req.user
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            totalmyProducts: myProducts.length,
            myProducts
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Unable to fetch farmer products"
        });
    }
});

productsRouters.put("/edit/:id", Auth, Farmer, async (req, res) => {
    try {
        const { name, description, price, category } = req.body;
        const productId = req.params.id;

        const product = await Products.findOne({
            _id: productId,
            user: req.user
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (name !== undefined) product.name = name;
        if (description !== undefined) product.description = description;
        if (price !== undefined) product.price = Number(price);
        if (category !== undefined) product.category = category;

        await product.save();

        return res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            message: "Unable to update product"
        });
    }
});

productsRouters.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Products.findById(id)
            .populate("user", "-password");

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product found successfully",
            product
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});













// productsRouters.get("/all_", async (req, res) => {
//     try {
//         const products = await Products.find({ availability: true })
//             .populate("user", "name")
//             .sort({ createdAt: -1 });

//         return res.status(200).json({
//             message: "Products fetch successful",
//             total: products.length,
//             products
//         });

//     } catch (error) {
//         console.error("Fetch products error:", error);

//         return res.status(500).json({
//             message: "Unable to fetch products"
//         });
//     }
// });

// productsRouters.post("/search", async (req, res) => {
//     try {
//         const { name, price } = req.body;

//         let filter = {};

//         if (name) filter.name = { $regex: name, $options: "i" };
//         if (price) filter.price = price

//         if (filter.name === undefined && filter.price === undefined) {
//             return res.json({
//                 message: "Please enter input"
//             })
//         }

//         const products = await Products.find(filter);

//         if (products.length === 0) {
//             return res.json({
//                 message: "Product not found",
//             })
//         }

//         return res.status(200).json({
//             message: "Product fetch successfully",
//             products
//         })

//     } catch (error) {
//         return res.json({
//             massege: error.message
//         })
//     }
// })

// productsRouters.post("/product-Location", async (req, res) => {

//     try {
//         const { city } = req.body;

//         // console.log("City : ", req.body)

//         const product = await Products.find()
//             .populate({
//                 path: "user",
//                 match: {
//                     "location.city": {
//                         $regex: city,
//                         $options: "i"
//                     }
//                 },
//                 select: "name location"
//             });


//         const filterProduct = product.filter((product) => product.user !== null);

//         if (filterProduct.length === 0) {
//             return res.json({
//                 message: "Product not found"
//             });
//         }

//         return res.json({
//             message: "Product find successfully",
//             filterProduct
//         })
//     } catch (error) {
//         return res.json({
//             message: error.message
//         })
//     }
// })

module.exports = productsRouters;