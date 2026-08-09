import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middleware/auth.js";
import { cloudinary, isCloudinaryConfigured } from "../config/cloudinary.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!/^image\//.test(file.mimetype)) {
      return cb(new Error("Only image files are allowed."));
    }
    cb(null, true);
  },
});

router.use(requireAuth);

router.post("/upload", upload.single("file"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    if (!isCloudinaryConfigured()) {
      return res.status(503).json({
        error: "Cloudinary is not configured. Set CLOUDINARY_* env vars.",
      });
    }

    const folder = req.body?.folder || "datum";
    const publicId = `datum/${folder}/${Date.now()}`;

    const result = await cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        resource_type: "image",
        folder,
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      },
      (error, uploadResult) => {
        if (error) return next(error);
        res.json({
          url: uploadResult.secure_url,
          publicId: uploadResult.public_id,
          width: uploadResult.width,
          height: uploadResult.height,
        });
      }
    );

    result.end(req.file.buffer);
  } catch (err) {
    next(err);
  }
});

export default router;
