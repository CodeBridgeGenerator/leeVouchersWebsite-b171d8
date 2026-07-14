const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("cartItems service", async () => {
  let thisService;
  let cartItemCreated;
  let usersServiceResults;
  let users;

  const usersCreated = await app.service("users").Model.create({"user":"parentObjectId","email":"new value","username":"new value","fullName":"new value","password":"new value","isActive":true,"points":23,"role":"new value","profilePicture":"new value","googleId":23,"resetToken":"new value","resetTokenExpires":"2026-07-14T15:03:10.503Z"});
const categoriesCreated = await app.service("categories").Model.create({"user":`${usersCreated._id}`,"email":"new value","username":"new value","fullName":"new value","password":"new value","isActive":true,"points":23,"role":"new value","profilePicture":"new value","googleId":23,"resetToken":"new value","resetTokenExpires":"2026-07-14T15:03:10.503Z","voucher":"parentObjectId","title":"new value","description":"new value","image":"new value","brand":"new value","discountAmount":23,"code":"new value","expiresAt":"2026-07-14T15:03:10.503Z","storeName":"new value","tagline":"new value","brandUrl":"new value","usageCount":23,"quantity":23,"status":"new value","categoryId":"parentObjectId","name":"new value","icon":"new value","colour":"new value","slug":"new value"});
const vouchersCreated = await app.service("vouchers").Model.create({"user":`${usersCreated._id}`,"email":"new value","username":"new value","fullName":"new value","password":"new value","isActive":true,"points":23,"role":"new value","profilePicture":"new value","googleId":23,"resetToken":"new value","resetTokenExpires":"2026-07-14T15:03:10.503Z","voucher":"parentObjectId","title":"new value","description":"new value","image":"new value","brand":"new value","discountAmount":23,"code":"new value","expiresAt":"2026-07-14T15:03:10.503Z","storeName":"new value","tagline":"new value","brandUrl":"new value","usageCount":23,"quantity":23,"status":"new value","categoryId":`${categoriesCreated._id}`,"name":"new value","icon":"new value","colour":"new value","slug":"new value"});

  beforeEach(async () => {
    thisService = await app.service("cartItems");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (cartItems)");
  });

  describe("#create", () => {
    const options = {"user":`${usersCreated._id}`,"email":"new value","username":"new value","fullName":"new value","password":"new value","isActive":true,"points":23,"role":"new value","profilePicture":"new value","googleId":23,"resetToken":"new value","resetTokenExpires":"2026-07-14T15:03:10.503Z","voucher":`${vouchersCreated._id}`,"title":"new value","description":"new value","image":"new value","brand":"new value","discountAmount":23,"code":"new value","expiresAt":"2026-07-14T15:03:10.503Z","storeName":"new value","tagline":"new value","brandUrl":"new value","usageCount":23,"quantity":23,"status":"new value","categoryId":`${categoriesCreated._id}`,"name":"new value","icon":"new value","colour":"new value","slug":"new value"};

    beforeEach(async () => {
      cartItemCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new cartItem", () => {
      assert.strictEqual(cartItemCreated.user.toString(), options.user.toString());
assert.strictEqual(cartItemCreated.voucher.toString(), options.voucher.toString());
assert.strictEqual(cartItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a cartItem by ID", async () => {
      const retrieved = await thisService.Model.findById(cartItemCreated._id);
      assert.strictEqual(retrieved._id.toString(), cartItemCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"user":`${usersCreated._id}`,"voucher":`${vouchersCreated._id}`,"quantity":100};

    it("should update an existing cartItem ", async () => {
      const cartItemUpdated = await thisService.Model.findByIdAndUpdate(
        cartItemCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(cartItemUpdated.user.toString(), options.user.toString());
assert.strictEqual(cartItemUpdated.voucher.toString(), options.voucher.toString());
assert.strictEqual(cartItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", async () => {
    it("should delete a cartItem", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("users").Model.findByIdAndDelete(usersCreated._id);
await app.service("categories").Model.findByIdAndDelete(categoriesCreated._id);
await app.service("vouchers").Model.findByIdAndDelete(vouchersCreated._id);;

      const cartItemDeleted = await thisService.Model.findByIdAndDelete(cartItemCreated._id);
      assert.strictEqual(cartItemDeleted._id.toString(), cartItemCreated._id.toString());
    });
  });
});