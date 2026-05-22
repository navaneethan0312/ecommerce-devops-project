const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Order = require("../models/Order");

const placeOrder = async (req, res) => {
  try {

    const cartItems = await Cart.findAll({
      where: {
        UserId: req.user.id,
      },
      include: Product,
    });

    if (cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    let totalAmount = 0;

    cartItems.forEach((item) => {
      totalAmount +=
        item.quantity * item.Product.price;
    });

    const order = await Order.create({
      UserId: req.user.id,
      totalAmount,
    });

    await Cart.destroy({
      where: {
        UserId: req.user.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const orderHistory = async (req, res) => {
  try {

    const orders = await Order.findAll({
      where: {
        UserId: req.user.id,
      },
    });

    res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  placeOrder,
  orderHistory,
};
