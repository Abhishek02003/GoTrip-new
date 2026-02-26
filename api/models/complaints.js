import mongoose from 'mongoose';
const { Schema } = mongoose;

const complaintSchema = new Schema({
  name: String, 
  email: String,
  subject: String,
  message: String,
});
export const Complaint = mongoose.model('Complaint', complaintSchema);
