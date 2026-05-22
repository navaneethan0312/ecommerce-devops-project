const Cart = require("../models/Cart");

const addToCart = async (req, res) => {
  try {

    const { productId, quantity } = req.body;

    const existingCart = await Cart.findOne({
      where: {
        UserId: req.user.id,
        ProductId: productId,
      },
    });

    if (existingCart) {

      existingCart.quantity += quantity;

      await existingCart.save();

      return res.status(200).json({
        success: true,
        message: "Cart updated",
        cart: existingCart,
      });
    }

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

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  addToCart,
};
