const Product = require('../models/Product');
const { getIsFallback } = require('../config/db');
const store = require('../config/inMemoryStore');

// @desc    Fetch all products with filtering, search & sorting
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, sort } = req.query;

    if (getIsFallback()) {
      let filtered = [...store.products];

      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
      }

      if (category && category !== 'All') {
        filtered = filtered.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase()
        );
      }

      if (minPrice) {
        filtered = filtered.filter((p) => p.price >= parseFloat(minPrice));
      }

      if (maxPrice) {
        filtered = filtered.filter((p) => p.price <= parseFloat(maxPrice));
      }

      if (sort === 'price_asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sort === 'price_desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      return res.json(filtered);
    } else {
      let query = {};

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } },
        ];
      }

      if (category && category !== 'All') {
        query.category = { $regex: `^${category}$`, $options: 'i' };
      }

      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }

      let sortOptions = { createdAt: -1 };
      if (sort === 'price_asc') sortOptions = { price: 1 };
      if (sort === 'price_desc') sortOptions = { price: -1 };
      if (sort === 'rating') sortOptions = { rating: -1 };

      const products = await Product.find(query).sort(sortOptions);
      res.json(products);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    if (getIsFallback()) {
      const product = store.products.find((p) => p._id === req.params.id);
      if (product) {
        return res.json(product);
      } else {
        return res.status(404).json({ message: 'Product not found' });
      }
    } else {
      const product = await Product.findById(req.params.id);
      if (product) {
        res.json(product);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const { name, description, price, image, category, stock } = req.body;

    if (!name || !description || price === undefined || !image || !category || stock === undefined) {
      return res.status(400).json({ message: 'Please provide all product fields' });
    }

    if (getIsFallback()) {
      const newProduct = {
        _id: 'p_' + Date.now(),
        name,
        description,
        price: parseFloat(price),
        image,
        category,
        stock: parseInt(stock, 10),
        rating: 5.0,
        numReviews: 1,
        createdAt: new Date().toISOString(),
      };
      store.products.unshift(newProduct);
      return res.status(201).json(newProduct);
    } else {
      const product = new Product({
        name,
        description,
        price,
        image,
        category,
        stock,
      });

      const createdProduct = await product.save();
      res.status(201).json(createdProduct);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const { name, description, price, image, category, stock } = req.body;

    if (getIsFallback()) {
      const index = store.products.findIndex((p) => p._id === req.params.id);
      if (index !== -1) {
        store.products[index] = {
          ...store.products[index],
          name: name || store.products[index].name,
          description: description || store.products[index].description,
          price: price !== undefined ? parseFloat(price) : store.products[index].price,
          image: image || store.products[index].image,
          category: category || store.products[index].category,
          stock: stock !== undefined ? parseInt(stock, 10) : store.products[index].stock,
        };
        return res.json(store.products[index]);
      } else {
        return res.status(404).json({ message: 'Product not found' });
      }
    } else {
      const product = await Product.findById(req.params.id);

      if (product) {
        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price !== undefined ? price : product.price;
        product.image = image || product.image;
        product.category = category || product.category;
        product.stock = stock !== undefined ? stock : product.stock;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    if (getIsFallback()) {
      const index = store.products.findIndex((p) => p._id === req.params.id);
      if (index !== -1) {
        store.products.splice(index, 1);
        return res.json({ message: 'Product deleted successfully' });
      } else {
        return res.status(404).json({ message: 'Product not found' });
      }
    } else {
      const product = await Product.findById(req.params.id);

      if (product) {
        await product.deleteOne();
        res.json({ message: 'Product deleted successfully' });
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
