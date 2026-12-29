import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true, trim: true },
    eventDate: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('Announcement', announcementSchema);