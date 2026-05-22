const User = require("./User");
const Product = require("./Product");
const Cart = require("./Cart");
const Order = require("./Order");

User.belongsToMany(Product, {
  through: Cart,
});

Product.belongsToMany(User, {
  through: Cart,
});

Cart.belongsTo(User);
Cart.belongsTo(Product);

User.hasMany(Order);

Order.belongsTo(User);

module.exports = {
  User,
  Product,
  Cart,
  Order,
};
