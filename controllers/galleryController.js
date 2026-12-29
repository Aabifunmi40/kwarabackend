import cloudinary from "../config/cloudinary.js";
import Gallery from "../models/Gallery.js";

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "church-gallery",
          transformation: [
            { width: 1600, height: 1600, crop: "limit", quality: "auto" },
          ],
        },
        (error, result) => (error ? reject(error) : resolve(result))
      )
      .end(buffer);
  });

export const getGallery = async (req, res) => {
  const PROGRAM = "Upcoming program";
  const { type } = req.query;
  // Program uploads are hidden unless asked for
  const filter =
    type === "all" ? {} : { category: type === "program" ? PROGRAM : { $ne: PROGRAM } };
  const images = await Gallery.find(filter).sort({ createdAt: -1 });
  res.json(images);
};

export const addImage = async (req, res) => {
  const title = req.body?.title?.trim();
  if (!req.file || !title) {
    return res.status(400).json({ message: "Title and image are required" });
  }

  const { category, date } = req.body;
  const result = await uploadToCloudinary(req.file.buffer);
  const image = await Gallery.create({
    title,
    category,
    date: date || undefined,
    imageUrl: result.secure_url,
    publicId: result.public_id,
  });
  res.status(201).json(image);
};

export const deleteImage = async (req, res) => {
  const image = await Gallery.findById(req.params.id);
  if (!image) return res.status(404).json({ message: "Image not found" });

  await cloudinary.uploader.destroy(image.publicId, { invalidate: true });
  await image.deleteOne();
  res.json({ message: "Image deleted" });
};