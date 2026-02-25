import mongoose from 'mongoose';
const { Schema } = mongoose;

const signupSchema = new Schema({
  fullname: String, 
  email: String,
  password: String,
});
export const SignupData = mongoose.model('SignupData', signupSchema);   