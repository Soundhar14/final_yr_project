const multer = require('multer');
const path = require('path');

// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // folder
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + '-' + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname));
  }
});

// file filter (optional)
const fileFilter = (req, file, cb) => {
  // allow all files (or restrict)
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter
});

module.exports = upload;