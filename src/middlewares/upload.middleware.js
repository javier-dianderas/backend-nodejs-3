import multer from "multer";
import { createError } from "../utils/apiResponse.js";
import { ERROR_CODES } from "../utils/errorDictionary.js";
import { config } from "../config/index.js";
import fs from "node:fs";
import path from "node:path";
import { DOCUMENT_TYPES } from "../utils/constants.js";

const allowedMimeTypes = {
    'application/pdf': ['.pdf'],
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/png': ['.png'],
    'image/webp': ['.webp']
};

const getDestinationFolder = (req) => {
    const documentType = req.body?.type;
    let folder = config.uploadsDir;
    if(documentType === DOCUMENT_TYPES.DRIVER_LICENSE) {
        folder = path.join(config.uploadsDir, "licenses");
    }
    if(documentType === DOCUMENT_TYPES.DELIVERY_PROOF) {
        folder = path.join(config.uploadsDir, "proofs");
    }
    if(documentType === DOCUMENT_TYPES.USER_DOCUMENT) {
        folder = path.join(config.uploadsDir, "documents");
    }
    return folder;
}

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        const folder = getDestinationFolder(req);
        fs.mkdir(folder, { recursive: true }, (error) => {
            if(error) {
                return callback(error);
            }
            callback(null, folder);
        })
    },
    filename: (req, file, callback) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
        callback(null, fileName);
    }
});

const fileFilter = (req, file, callback) => {
    const allowedExtensions = allowedMimeTypes[file.mimetype];
    const extension = path.extname(file.originalname).toLowerCase();

    if(!allowedExtensions || !allowedExtensions.includes(extension)) {
        return callback(createError(ERROR_CODES.INVALID_FILE_TYPE));
    }
    callback(null, true);
}

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    }
});

export default upload;