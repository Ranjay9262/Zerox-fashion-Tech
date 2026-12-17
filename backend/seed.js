const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./model/User");
const Product = require("./model/Product");
const Order = require("./model/Order");

dotenv.config();

const products = [
    {
        name: "Classic Cotton T-Shirt",
        description: "Soft everyday cotton tee with a regular fit.",
        price: 799,
        category: "Clothing",
        stock: 40,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        rating: 4.4,
        numReviews: 28,
    },
    {
        name: "Wireless Headphones",
        description: "Over-ear Bluetooth headphones with 30 hours of battery life.",
        price: 3499,
        category: "Electronics",
        stock: 18,
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        rating: 4.6,
        numReviews: 64,
    },
    {
        name: "Ceramic Coffee Mug",
        description: "350 ml stoneware mug, microwave and dishwasher safe.",
        price: 449,
        category: "Home",
        stock: 75,
        imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d",
        rating: 4.2,
        numReviews: 19,
    },
    {
        name: "Running Shoes",
        description: "Lightweight trainers with a cushioned sole for daily runs.",
        price: 4299,
        category: "Footwear",
        stock: 22,
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        rating: 4.7,
        numReviews: 41,
    },
    {
        name: "Leather Wallet",
        description: "Slim bifold wallet with six card slots.",
        price: 1299,
        category: "Accessories",
        stock: 35,
        imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93",
        rating: 4.1,
        numReviews: 12,
    },
    {
        name: "Desk Lamp",
        description: "Adjustable LED lamp with three brightness levels.",
        price: 1899,
        category: "Home",
        stock: 14,
        imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
        rating: 4.5,
        numReviews: 23,
    },
];

const seed = async () => {
    await connectDB();

    const password = await bcrypt.hash("password123", 10);

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const users = await User.insertMany([
        {
            name: "ShopNest Admin",
            email: "admin@shopnest.com",
            password,
            role: "admin",
            verified: true,
        },
        {
            name: "Aisha Sharma",
            email: "aisha@example.com",
            password,
            role: "user",
            verified: true,
        },
        {
            name: "Rohan Mehta",
            email: "rohan@example.com",
            password,
            role: "user",
            verified: true,
        },
    ]);

    const createdProducts = await Product.insertMany(products);
    const [admin, aisha, rohan] = users;
    const [tshirt, headphones, mug, shoes] = createdProducts;

    await Order.insertMany([
        {
            user: aisha._id,
            items: [
                { productId: tshirt._id, quantity: 2, price: tshirt.price },
                { productId: mug._id, quantity: 1, price: mug.price },
            ],
            totalAmount: tshirt.price * 2 + mug.price,
            address: {
                name: "Aisha Sharma",
                street: "12 MG Road",
                city: "Bengaluru",
                postalCode: "560001",
                country: "India",
            },
            paymentId: "pay_dummy_aisha_001",
            status: "delivered",
        },
        {
            user: rohan._id,
            items: [
                { productId: headphones._id, quantity: 1, price: headphones.price },
            ],
            totalAmount: headphones.price,
            address: {
                name: "Rohan Mehta",
                street: "88 Linking Road",
                city: "Mumbai",
                postalCode: "400050",
                country: "India",
            },
            paymentId: "pay_dummy_rohan_001",
            status: "shipped",
        },
        {
            user: aisha._id,
            items: [
                { productId: shoes._id, quantity: 1, price: shoes.price },
            ],
            totalAmount: shoes.price,
            address: {
                name: "Aisha Sharma",
                street: "12 MG Road",
                city: "Bengaluru",
                postalCode: "560001",
                country: "India",
            },
            status: "pending",
        },
    ]);

    console.log("Seed complete");
    console.log(`Users: ${users.length} (password for all: password123)`);
    console.log(`  admin: ${admin.email}`);
    console.log(`Products: ${createdProducts.length}`);
    console.log("Orders: 3");

    await mongoose.connection.close();
};

seed().catch(async (error) => {
    console.error("Seed failed:", error.message);
    await mongoose.connection.close();
    process.exit(1);
});
