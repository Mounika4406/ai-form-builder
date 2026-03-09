const Ajv = require("ajv");

const ajv = new Ajv();

function validateSchema(schema) {
  try {
    const validate = ajv.compile({
      type: "object",
      properties: {
        type: { type: "string" },
        properties: { type: "object" }
      },
      required: ["type", "properties"]
    });

    return validate(schema);
  } catch (error) {
    return false;
  }
}

module.exports = validateSchema;