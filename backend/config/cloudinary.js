import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Configure Cloudinary if credentials exist
const isCloudinaryConfigured = 
  process.env.CLOUDINARY_CLOUD_NAME && 
  process.env.CLOUDINARY_API_KEY && 
  process.env.CLOUDINARY_API_SECRET;

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
} else {
  console.log('Cloudinary credentials not detected. Falling back to local disk storage for image uploads.');
}

// Ensure local uploads directory exists
const localUploadsDir = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(localUploadsDir)) {
  fs.mkdirSync(localUploadsDir, { recursive: true });
}

// Multer Local Storage Configuration
const localStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, localUploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter (Only allow images)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only JPEG, JPG, PNG, and WEBP image formats are supported!'));
  }
};

// Initial Multer instance (saves to local disk initially)
// This is perfect because we can easily stream it to Cloudinary later if configured, or just leave it locally.
const multerUpload = multer({
  storage: localStorage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Helper function to handle image upload
// For controllers: we can call this helper to get the final image URL.
export const uploadImage = async (file) => {
  if (!file) return null;
  
  if (isCloudinaryConfigured) {
    try {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: 'location_sharck',
      });
      // Try to clean up local temp file after uploading to Cloudinary
      try {
        fs.unlinkSync(file.path);
      } catch (err) {
        // Silent catch
      }
      return result.secure_url;
    } catch (error) {
      console.error('Error uploading to Cloudinary, falling back to local file URL:', error.message);
      // Fallback: return the local URL relative to server root
      return `/uploads/${path.basename(file.path)}`;
    }
  } else {
    // If not using Cloudinary, return the local URL relative to server root
    return `/uploads/${path.basename(file.path)}`;
  }
};

export default multerUpload;
