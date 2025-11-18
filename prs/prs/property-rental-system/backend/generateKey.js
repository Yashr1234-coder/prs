const crypto = require("crypto");

// Generate a 32-byte random secret key (Hex format)
const secretKey = crypto.randomBytes(32).toString("hex");

console.log("Generated JWT Secret Key:", secretKey);
