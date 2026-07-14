
    module.exports = function (app) {
        const modelName = "cart_items";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            user: { type: Schema.Types.ObjectId, ref: "users", comment: "user, dropdown, false, true, true, true, true, true, true, users, users, one-to-one, email," },
voucher: { type: Schema.Types.ObjectId, ref: "vouchers", comment: "voucher, dropdown, false, true, true, true, true, true, true, vouchers, vouchers, one-to-one, title," },
quantity: { type: Number, max: 10000000, comment: "quantity, p_number, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };