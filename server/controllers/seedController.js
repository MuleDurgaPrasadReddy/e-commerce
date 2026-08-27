const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { getIsFallback } = require('../config/db');
const store = require('../config/inMemoryStore');

const sampleProducts = [
  {
    name: 'ApexPro Noise-Canceling Wireless Headphones',
    description: 'Premium over-ear acoustic headphones with active noise cancellation, 40-hour battery life, and spatial audio technology.',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    stock: 35,
    rating: 4.9,
    numReviews: 84,
  },
  {
    name: 'UltraSlim OLED Smartwatch Series 7',
    description: 'Sleek health & fitness smartwatch featuring heart-rate monitor, SpO2 sensor, built-in GPS, and 5 ATM water resistance.',
    price: 199.50,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    stock: 20,
    rating: 4.7,
    numReviews: 62,
  },
  {
    name: 'Minimalist Artisan Leather Backpack',
    description: 'Handcrafted full-grain leather backpack designed for 16-inch laptops, modern travel, and daily city commutes.',
    price: 135.00,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    category: 'Fashion',
    stock: 14,
    rating: 4.8,
    numReviews: 41,
  },
  {
    name: 'Mechanical RGB Ergonomic Keyboard',
    description: 'Tactile mechanical switch keyboard with customizable per-key RGB backlighting, aluminum frame, and detachable wrist rest.',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    stock: 28,
    rating: 4.6,
    numReviews: 38,
  },
  {
    name: 'Nordic Ceramic Drip Coffee Set',
    description: 'Elegant matte ceramic coffee dripper with heat-resistant borosilicate glass carafe and precision stainless filter.',
    price: 49.00,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    category: 'Home & Kitchen',
    stock: 50,
    rating: 4.9,
    numReviews: 95,
  },
  {
    name: 'Acoustic Studio Reference Speakers',
    description: 'High-fidelity Bluetooth desktop monitors with silk dome tweeters and deep bass resonance porting.',
    price: 299.00,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    stock: 8,
    rating: 4.9,
    numReviews: 29,
  },
  {
    name: 'Urban Tech Water-Resistant Shell Jacket',
    description: 'Lightweight breathable windbreaker with taped seams, storm hood, and multi-pocket utility layout.',
    price: 89.95,
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80',
    category: 'Fashion',
    stock: 19,
    rating: 4.5,
    numReviews: 53,
  },
  {
    name: 'Aroma Diffuser & Ambient Desk Lamp',
    description: 'Ultrasonic essential oil diffuser with ambient warm LED lighting, quiet motor, and auto-shutoff safety timer.',
    price: 38.50,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    category: 'Home & Kitchen',
    stock: 42,
    rating: 4.8,
    numReviews: 71,
  },
];

const seedData = async (req, res) => {
  try {
    if (getIsFallback()) {
      await store.initDefaultData();
      return res.json({ message: 'Memory Store Data seeded successfully!' });
    } else {
      await User.deleteMany();
      await Product.deleteMany();
      await Order.deleteMany();

      const adminUser = await User.create({
        name: 'Admin Manager',
        email: 'admin@store.com',
        password: 'admin123',
        role: 'admin',
      });

      const customerUser = await User.create({
        name: 'John Doe',
        email: 'user@store.com',
        password: 'user123',
        role: 'user',
      });

      const createdProducts = await Product.insertMany(sampleProducts);

      // Create a sample order
      await Order.create({
        user: customerUser._id,
        items: [
          {
            product: createdProducts[0]._id,
            name: createdProducts[0].name,
            price: createdProducts[0].price,
            quantity: 1,
            image: createdProducts[0].image,
          },
        ],
        shippingAddress: {
          fullName: 'John Doe',
          address: '742 Evergreen Terrace',
          city: 'Springfield',
          postalCode: '97477',
          country: 'USA',
        },
        paymentMethod: 'Credit Card',
        totalAmount: createdProducts[0].price,
        status: 'Shipped',
      });

      res.status(201).json({
        message: 'Database seeded successfully with Users, Products, and Orders!',
        admin: 'admin@store.com / admin123',
        customer: 'user@store.com / user123',
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { seedData };
