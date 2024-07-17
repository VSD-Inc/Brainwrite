/** @format */

import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Your email address is required"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Your password is required"],
  },
  fullName: {
    type: String,
    required: [true, "Your full name is requred"],
  },
  createdAt: {
    type: Date,
    default: new Date(),
  },
  google: {
    type: Boolean,
    required: true,
  },
  googleId: {
    type: String,
    unique: true,
  },
});

/*For later:

I want to make add something to 

*/

// userSchema.pre("save", async function () {
//   this.password = await bcrypt.hash(this.password, 12);
// });
//This was hashing it twice, may be better to do it here than in the controller
//Leaving as comment either way so that I think to use .pre at some point

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
