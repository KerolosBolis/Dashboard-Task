import Announcement from '../models/announcementModel.js';

// Create
export const createAnnouncement = async (req, res) => {
  try {
    const { title, message, expiresAt } = req.body;

    const announcement = await Announcement.create({
      title,
      message,
      expiresAt,
      createdBy: req.user.id
    });

    res.status(201).json({ message: 'Announcement created', announcement });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Read all
export const getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().populate('createdBy', 'name email');
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Read single
export const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id).populate('createdBy', 'name email');
    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update
export const updateAnnouncement = async (req, res) => {
  try {
    const { title, message, expiresAt } = req.body;

    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      { title, message, expiresAt },
      { new: true }
    );

    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });

    res.json({ message: 'Announcement updated', announcement });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete
export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    if (!announcement) return res.status(404).json({ message: 'Announcement not found' });

    res.json({ message: 'Announcement deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
