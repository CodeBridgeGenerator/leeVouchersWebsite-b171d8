
    module.exports = function (app) {
        const modelName = "categories";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            name: { type:  String , comment: "name, p, false, true, true, true, true, true, true, , , , ," },
description: { type:  String , comment: "description, p, false, true, true, true, true, true, true, , , , ," },
icon: { type:  String , comment: "icon, p, false, true, true, true, true, true, true, , , , ," },
colour: { type:  String , comment: "colour, p, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "status, p, false, true, true, true, true, true, true, , , , ," },
slug: { type:  String , comment: "slug, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };