import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  message: { type: String, required: true },
  reportId: { type: mongoose.Schema.Types.ObjectId, ref: 'Report' },
  referenceNumber: { type: String },
  data: { type: Object },
  read: { type: Boolean, default: false },
  type: { type: String, default: 'report' },
}, { timestamps: true });

export default mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
