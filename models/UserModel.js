const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
  fname: {
    type: String,
    required: true,
    minLength: 3,
    index: true // Add index for faster search/sort
  },
  lname: {
    type: String,
    required: true,
    index: true
  },
  email: {
    type: String,
    required: true,
    index: true,
    unique: true
  },
  department: {
    type: String,
    required: true,
    index: true
  },
});

// UserSchema.pre("save", function (next) {
//   this.updatedAt = Date.now();
//   next();
// });

const User = mongoose.model("User", UserSchema);

module.exports = User;