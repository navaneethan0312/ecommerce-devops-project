const Cart = require("../models/Cart");

const addToCart = async (req, res) => {
  try {

    const { productId, quantity } = req.body;

    const cart = await Cart.create({
      UserId: req.user.id,
      ProductId: productId,
      quantity,
    });

    res.status(201).json({
      success: true,
      message: "Added to cart",
      cart,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  addToCart,
};
