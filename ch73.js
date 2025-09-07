const text = "Hello World!";
const b64 = Buffer.from(text).toString("base64");
console.log("Base64:", b64);

const utf8 = Buffer.from(b64, "base64").toString("utf-8");
console.log("UTF-8:", utf8);
