const serverless = require("serverless-http");

process.env.NETLIFY = "true";

const app = require("../../server/app");

exports.handler = serverless(app);
