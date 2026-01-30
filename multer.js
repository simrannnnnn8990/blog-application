import multer from "multer";
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (_req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});

export const upload = multer({ storage: storage});

