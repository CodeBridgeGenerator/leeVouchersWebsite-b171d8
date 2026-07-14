const users = require("./users/users.service.js");
const vouchers = require("./vouchers/vouchers.service.js");
const categories = require("./categories/categories.service.js");
const cartItems = require("./cartItems/cartItems.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(users);
  app.configure(vouchers);
  app.configure(categories);
  app.configure(cartItems);
    // ~cb-add-configure-service-name~
};
