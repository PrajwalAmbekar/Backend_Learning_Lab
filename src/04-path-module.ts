import path from "node:path";
import crypto from "node:crypto";



const projectRoot = process.cwd();
const userId = crypto.randomUUID();
const uploadPhotoPath = "profile.photo.png";


const uploadFilePath = path.join(
    projectRoot,
    "Users",
    "Uploads",
    userId,
    uploadPhotoPath
)

console.log("The file path of upload photo:  ", uploadFilePath);

console.log("uploadeFilePath root directory: ",path.dirname(uploadFilePath));
console.log("uploadFilePath baseName: ",path.basename(uploadFilePath));
console.log("uploadFilePath extension: ", path.extname(uploadFilePath));


