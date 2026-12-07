import crypto from "node:crypto";
import { convertProcessSignalToExitCode } from "node:util";

const userId = crypto.randomUUID();
console.log("userId : " , userId);


const passwordReset = crypto.randomBytes(16).toString('hex');
console.log("passwordReset : ", passwordReset);


const message = "Hello node JS";
const hashPassword = crypto.createHash("sha256").update(message).digest("hex");// sha-256 --> Secure Hash Algorithm
console.log("hashed Password : ", hashPassword);

const secret = "my-super-secret";
const signature = crypto.createHmac("sha256",secret).update(message).digest("hex");
console.log("The signature : ", signature);


console.log("Is hashPassword == signature : ", hashPassword == signature);


 const signatureVerify = crypto.createHmac("sha256",secret).update(message).digest("hex");

 console.log("Is signature == signatureVerify : ", signature == signatureVerify);
