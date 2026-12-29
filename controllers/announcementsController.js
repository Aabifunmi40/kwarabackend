import Announcement from '../models/Announcement.js';

export const getAnnouncements = async (req, res) => {
  res.json(await Announcement.find().sort({ createdAt: -1 }));
};

export const createAnnouncement = async (req, res) => {
  const { title, body, eventDate } = req.body ?? {};
  if (!title || !body) {
    return res.status(400).json({ message: 'Title and body are required' });
  }
  res.status(201).json(await Announcement.create({ title, body, eventDate }));
};

export const updateAnnouncement = async (req, res) => {
  const { title, body, eventDate } = req.body ?? {};
  const item = await Announcement.findByIdAndUpdate(
    req.params.id,
    { title, body, eventDate },
    { new: true, runValidators: true }
  );
  if (!item) return res.status(404).json({ message: 'Announcement not found' });
  res.json(item);
};

export const deleteAnnouncement = async (req, res) => {
  const item = await Announcement.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Announcement not found' });
  res.json({ message: 'Deleted' });
};