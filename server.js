const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 15 * 1024 * 1024,
    files: 2
  },
  fileFilter: (req, file, cb) => {
    const allowed = [
      "audio/mpeg",
      "audio/wav",
      "audio/x-wav",
      "audio/mp4",
      "audio/ogg",
      "audio/webm"
    ];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("فرمت فایل صوتی پشتیبانی نمی‌شود."));
    }
  }
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/healthz", (req, res) => {
  res.json({ status: "ok", app: "Nova AI" });
});

app.post(
  "/api/convert",
  upload.fields([
    { name: "sourceAudio", maxCount: 1 },
    { name: "referenceAudio", maxCount: 1 }
  ]),
  (req, res) => {
    const source = req.files?.sourceAudio?.[0];
    const reference = req.files?.referenceAudio?.[0];

    if (!source || !reference) {
      return res.status(400).json({
        message: "هر دو فایل صوتی را انتخاب کنید."
      });
    }

    if (req.body.permission !== "yes") {
      return res.status(400).json({
        message: "اجازه استفاده از صدای مرجع ضروری است."
      });
    }

    return res.status(503).json({
      message:
        "فایل‌ها دریافت شدند؛ موتور تبدیل صدا هنوز به Nova AI متصل نشده است."
    });
  }
);

app.use((err, req, res, next) => {
  res.status(400).json({
    message: err.message || "خطایی رخ داده است."
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Nova AI running on port ${PORT}`);
});
