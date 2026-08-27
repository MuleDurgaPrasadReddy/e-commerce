const Order = require('../models/Order');
const Product = require('../models/Product');
const { getIsFallback } = require('../config/db');
const store = require('../config/inMemoryStore');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items specified' });
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.address) {
      return res.status(400).json({ message: 'Shipping address is incomplete' });
    }

    if (getIsFallback()) {
      const newOrder = {
        _id: 'ord_' + Date.now(),
        user: req.user._id,
        items,
        shippingAddress,
        paymentMethod: paymentMethod || 'Credit Card / Demo Payment',
        totalAmount: parseFloat(totalAmount),
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };

      // Reduce product stock in store
      items.forEach((item) => {
        const prodIndex = store.products.findIndex((p) => p._id === item.product);
        if (prodIndex !== -1 && store.products[prodIndex].stock >= item.quantity) {
          store.products[prodIndex].stock -= item.quantity;
        }
      });

      store.orders.unshift(newOrder);
      return res.status(201).json(newOrder);
    } else {
      const order = new Order({
        user: req.user._id,
        items,
        shippingAddress,
        paymentMethod: paymentMethod || 'Credit Card / Demo Payment',
        totalAmount,
        status: 'Pending',
      });

      // Update product stock
      for (const item of items) {
        const product = await Product.findById(item.product);
        if (product && product.stock >= item.quantity) {
          product.stock -= item.quantity;
          await product.save();
        }
      }

      const createdOrder = await order.save();
      res.status(201).json(createdOrder);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    if (getIsFallback()) {
      const userOrders = store.orders.filter((o) => o.user === req.user._id);
      userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(userOrders);
    } else {
      const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
      res.json(orders);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  try {
    if (getIsFallback()) {
      const order = store.orders.find((o) => o._id === req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      if (order.user !== req.user._id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to view this order' });
      }

      const userInfo = store.users.find((u) => u._id === order.user);
      return res.json({
        ...order,
        user: userInfo ? { _id: userInfo._id, name: userInfo.name, email: userInfo.email } : order.user,
      });
    } else {
      const order = await Order.findById(req.params.id).populate('user', 'name email');

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to view this order' });
      }

      res.json(order);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  try {
    if (getIsFallback()) {
      const populatedOrders = store.orders.map((ord) => {
        const userInfo = store.users.find((u) => u._id === ord.user);
        return {
          ...ord,
          user: userInfo ? { _id: userInfo._id, name: userInfo.name, email: userInfo.email } : { name: 'Customer', email: 'user@store.com' },
        };
      });
      populatedOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(populatedOrders);
    } else {
      const orders = await Order.find({})
        .populate('user', 'name email')
        .sort({ createdAt: -1 });
      res.json(orders);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = [
      'Pending',
      'Confirmed',
      'Processing',
      'Shipped',
      'Out for Delivery',
      'Delivered',
      'Cancelled',
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status value' });
    }

    if (getIsFallback()) {
      const orderIndex = store.orders.findIndex((o) => o._id === req.params.id);
      if (orderIndex !== -1) {
        store.orders[orderIndex].status = status;
        return res.json(store.orders[orderIndex]);
      } else {
        return res.status(404).json({ message: 'Order not found' });
      }
    } else {
      const order = await Order.findById(req.params.id);

      if (order) {
        order.status = status;
        const updatedOrder = await order.save();
        res.json(updatedOrder);
      } else {
        res.status(404).json({ message: 'Order not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
};
