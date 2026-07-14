const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("categories service", async () => {
  let thisService;
  let categoryCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("categories");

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
    assert.ok(thisService, "Registered the service (categories)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value","icon":"new value","colour":"new value","status":"new value","slug":"new value"};

    beforeEach(async () => {
      categoryCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new category", () => {
      assert.strictEqual(categoryCreated.name, options.name);
assert.strictEqual(categoryCreated.description, options.description);
assert.strictEqual(categoryCreated.icon, options.icon);
assert.strictEqual(categoryCreated.colour, options.colour);
assert.strictEqual(categoryCreated.status, options.status);
assert.strictEqual(categoryCreated.slug, options.slug);
    });
  });

  describe("#get", () => {
    it("should retrieve a category by ID", async () => {
      const retrieved = await thisService.Model.findById(categoryCreated._id);
      assert.strictEqual(retrieved._id.toString(), categoryCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","description":"updated value","icon":"updated value","colour":"updated value","status":"updated value","slug":"updated value"};

    it("should update an existing category ", async () => {
      const categoryUpdated = await thisService.Model.findByIdAndUpdate(
        categoryCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(categoryUpdated.name, options.name);
assert.strictEqual(categoryUpdated.description, options.description);
assert.strictEqual(categoryUpdated.icon, options.icon);
assert.strictEqual(categoryUpdated.colour, options.colour);
assert.strictEqual(categoryUpdated.status, options.status);
assert.strictEqual(categoryUpdated.slug, options.slug);
    });
  });

  describe("#delete", async () => {
    it("should delete a category", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const categoryDeleted = await thisService.Model.findByIdAndDelete(categoryCreated._id);
      assert.strictEqual(categoryDeleted._id.toString(), categoryCreated._id.toString());
    });
  });
});