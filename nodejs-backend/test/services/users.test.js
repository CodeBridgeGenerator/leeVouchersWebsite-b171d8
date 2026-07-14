const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("users service", async () => {
  let thisService;
  let userCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("users");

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
    assert.ok(thisService, "Registered the service (users)");
  });

  describe("#create", () => {
    const options = {"email":"new value","username":"new value","fullName":"new value","password":"new value","isActive":true,"points":23,"role":"new value","profilePicture":"new value","googleId":23,"resetToken":"new value","resetTokenExpires":"2026-07-14T15:03:10.451Z"};

    beforeEach(async () => {
      userCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new user", () => {
      assert.strictEqual(userCreated.email, options.email);
assert.strictEqual(userCreated.username, options.username);
assert.strictEqual(userCreated.fullName, options.fullName);
assert.strictEqual(userCreated.password, options.password);
assert.strictEqual(userCreated.isActive, options.isActive);
assert.strictEqual(userCreated.isActive, options.isActive);
assert.strictEqual(userCreated.points, options.points);
assert.strictEqual(userCreated.role, options.role);
assert.strictEqual(userCreated.profilePicture, options.profilePicture);
assert.strictEqual(userCreated.googleId, options.googleId);
assert.strictEqual(userCreated.resetToken, options.resetToken);
assert.strictEqual(userCreated.resetTokenExpires.toISOString(), options.resetTokenExpires);
    });
  });

  describe("#get", () => {
    it("should retrieve a user by ID", async () => {
      const retrieved = await thisService.Model.findById(userCreated._id);
      assert.strictEqual(retrieved._id.toString(), userCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"email":"updated value","username":"updated value","fullName":"updated value","password":"updated value","isActive":false,"points":100,"role":"updated value","profilePicture":"updated value","googleId":100,"resetToken":"updated value","resetTokenExpires":"2026-07-14T15:03:10.451Z"};

    it("should update an existing user ", async () => {
      const userUpdated = await thisService.Model.findByIdAndUpdate(
        userCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(userUpdated.email, options.email);
assert.strictEqual(userUpdated.username, options.username);
assert.strictEqual(userUpdated.fullName, options.fullName);
assert.strictEqual(userUpdated.password, options.password);
assert.strictEqual(userUpdated.isActive, options.isActive);
assert.strictEqual(userUpdated.isActive, options.isActive);
assert.strictEqual(userUpdated.points, options.points);
assert.strictEqual(userUpdated.role, options.role);
assert.strictEqual(userUpdated.profilePicture, options.profilePicture);
assert.strictEqual(userUpdated.googleId, options.googleId);
assert.strictEqual(userUpdated.resetToken, options.resetToken);
assert.strictEqual(userUpdated.resetTokenExpires.toISOString(), options.resetTokenExpires);
    });
  });

  describe("#delete", async () => {
    it("should delete a user", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const userDeleted = await thisService.Model.findByIdAndDelete(userCreated._id);
      assert.strictEqual(userDeleted._id.toString(), userCreated._id.toString());
    });
  });
});