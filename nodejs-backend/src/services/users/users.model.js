
    module.exports = function (app) {
        const modelName = "users";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            email: { type:  String , comment: "email, p, false, true, true, true, true, true, true, , , , ," },
username: { type:  String , comment: "username, p, false, true, true, true, true, true, true, , , , ," },
fullName: { type:  String , comment: "fullName, p, false, true, true, true, true, true, true, , , , ," },
password: { type:  String , comment: "password, p, false, true, true, true, true, true, true, , , , ," },
isActive: { type: Boolean, required: false, default: true, comment: "is_active, p_boolean, false, true, true, true, true, true, true, , , , ," },
points: { type: Number, max: 10000000, default: 5000, comment: "points, p_number, false, true, true, true, true, true, true, , , , ," },
role: { type:  String , comment: "role, p, false, true, true, true, true, true, true, , , , ," },
profilePicture: { type:  [Schema.Types.ObjectId], ref: "document_storages" , default: null, comment: "profile_picture, file_upload, false, true, true, true, true, true, true, , , , ," },
googleId: { type: Number, max: 10000000, comment: "googleID, p_number, false, true, true, true, true, true, true, , , , ," },
resetToken: { type:  String , default: null, comment: "resetToken, p, false, true, true, true, true, true, true, , , , ," },
resetTokenExpires: { type: Date, comment: "resetTokenExpires, calendar_12, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };