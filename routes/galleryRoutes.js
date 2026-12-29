import express from "express";
import { getGallery, addImage, deleteImage } from "../controllers/galleryController.js";
import upload from "../mddleware/upload.js";
import { requireAdmin } from "../mddleware/auth.js";

const router = express.Router();

router.get("/", getGallery);
router.post("/", requireAdmin, upload.single("image"), addImage);
router.delete("/:id", requireAdmin, deleteImage);

router.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message });
});

export default router;