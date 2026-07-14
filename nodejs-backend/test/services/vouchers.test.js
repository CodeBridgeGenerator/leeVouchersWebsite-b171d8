const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("vouchers service", async () => {
  let thisService;
  let voucherCreated;
  let usersServiceResults;
  let users;

  const categoriesCreated = await app.service("categories").Model.create({"title":"new value","description":"new value","image":"new value","points":23,"brand":"new value","discountAmount":23,"code":"new value","expiresAt":"2026-07-14T15:03:10.467Z","storeName":"new value","tagline":"new value","brandUrl":"new value","usageCount":23,"quantity":23,"status":"new value","categoryId":"parentObjectId","name":"new value","icon":"new value","colour":"new value","slug":"new value"});

  beforeEach(async () => {
    thisService = await app.service("vouchers");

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
    assert.ok(thisService, "Registered the service (vouchers)");
  });

  describe("#create", () => {
    const options = {"title":"new value","description":"new value","image":"new value","points":23,"brand":"new value","discountAmount":23,"code":"new value","expiresAt":"2026-07-14T15:03:10.467Z","storeName":"new value","tagline":"new value","brandUrl":"new value","usageCount":23,"quantity":23,"status":"new value","categoryId":`${categoriesCreated._id}`,"name":"new value","icon":"new value","colour":"new value","slug":"new value"};

    beforeEach(async () => {
      voucherCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new voucher", () => {
      assert.strictEqual(voucherCreated.title, options.title);
assert.strictEqual(voucherCreated.description, options.description);
assert.strictEqual(voucherCreated.image, options.image);
assert.strictEqual(voucherCreated.points, options.points);
assert.strictEqual(voucherCreated.brand, options.brand);
assert.strictEqual(voucherCreated.discountAmount, options.discountAmount);
assert.strictEqual(voucherCreated.code, options.code);
assert.strictEqual(voucherCreated.expiresAt.toISOString(), options.expiresAt);
assert.strictEqual(voucherCreated.storeName, options.storeName);
assert.strictEqual(voucherCreated.tagline, options.tagline);
assert.strictEqual(voucherCreated.brandUrl, options.brandUrl);
assert.strictEqual(voucherCreated.usageCount, options.usageCount);
assert.strictEqual(voucherCreated.quantity, options.quantity);
assert.strictEqual(voucherCreated.status, options.status);
assert.strictEqual(voucherCreated.categoryId.toString(), options.categoryId.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a voucher by ID", async () => {
      const retrieved = await thisService.Model.findById(voucherCreated._id);
      assert.strictEqual(retrieved._id.toString(), voucherCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"title":"updated value","description":"updated value","image":"updated value","points":100,"brand":"updated value","discountAmount":100,"code":"updated value","expiresAt":"2026-07-14T15:03:10.467Z","storeName":"updated value","tagline":"updated value","brandUrl":"updated value","usageCount":100,"quantity":100,"status":"updated value","categoryId":`${categoriesCreated._id}`};

    it("should update an existing voucher ", async () => {
      const voucherUpdated = await thisService.Model.findByIdAndUpdate(
        voucherCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(voucherUpdated.title, options.title);
assert.strictEqual(voucherUpdated.description, options.description);
assert.strictEqual(voucherUpdated.image, options.image);
assert.strictEqual(voucherUpdated.points, options.points);
assert.strictEqual(voucherUpdated.brand, options.brand);
assert.strictEqual(voucherUpdated.discountAmount, options.discountAmount);
assert.strictEqual(voucherUpdated.code, options.code);
assert.strictEqual(voucherUpdated.expiresAt.toISOString(), options.expiresAt);
assert.strictEqual(voucherUpdated.storeName, options.storeName);
assert.strictEqual(voucherUpdated.tagline, options.tagline);
assert.strictEqual(voucherUpdated.brandUrl, options.brandUrl);
assert.strictEqual(voucherUpdated.usageCount, options.usageCount);
assert.strictEqual(voucherUpdated.quantity, options.quantity);
assert.strictEqual(voucherUpdated.status, options.status);
assert.strictEqual(voucherUpdated.categoryId.toString(), options.categoryId.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a voucher", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("categories").Model.findByIdAndDelete(categoriesCreated._id);;

      const voucherDeleted = await thisService.Model.findByIdAndDelete(voucherCreated._id);
      assert.strictEqual(voucherDeleted._id.toString(), voucherCreated._id.toString());
    });
  });
});