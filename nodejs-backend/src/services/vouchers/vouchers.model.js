
    module.exports = function (app) {
        const modelName = "vouchers";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            title: { type:  String , comment: "title, p, false, true, true, true, true, true, true, , , , ," },
description: { type:  String , comment: "description, p, false, true, true, true, true, true, true, , , , ," },
image: { type:  String , maxLength: 150, index: true, trim: true, comment: "image, p, false, true, true, true, true, true, true, , , , ," },
points: { type: Number, max: 10000000, comment: "points, p_number, false, true, true, true, true, true, true, , , , ," },
brand: { type:  String , comment: "brand, p, false, true, true, true, true, true, true, , , , ," },
discountAmount: { type: Number, max: 10000000, comment: "discountAmount, p_number, false, true, true, true, true, true, true, , , , ," },
code: { type:  String , comment: "code, p, false, true, true, true, true, true, true, , , , ," },
expiresAt: { type: Date, comment: "expiresAt, calendar_12, false, true, true, true, true, true, true, , , , ," },
storeName: { type:  String , comment: "storeName, p, false, true, true, true, true, true, true, , , , ," },
tagline: { type:  String , comment: "tagline, p, false, true, true, true, true, true, true, , , , ," },
brandUrl: { type:  String , comment: "brandURL, p, false, true, true, true, true, true, true, , , , ," },
usageCount: { type: Number, max: 10000000, comment: "usageCount, p_number, false, true, true, true, true, true, true, , , , ," },
quantity: { type: Number, max: 10000000, comment: "quantity, p_number, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "status, p, false, true, true, true, true, true, true, , , , ," },
categoryId: { type: Schema.Types.ObjectId, ref: "categories", comment: "category_id, dropdown, false, true, true, true, true, true, true, categories, categories, one-to-one, name," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };