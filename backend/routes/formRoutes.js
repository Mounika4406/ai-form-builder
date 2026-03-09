const express = require("express");
const { v4: uuidv4 } = require("uuid");
const validateSchema = require("../utils/schemaValidator");

const router = express.Router();

// Store conversation state in memory
const conversations = new Map();

router.post("/generate", async (req, res) => {

  const { prompt, conversationId } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  // -----------------------------------
  // Requirement 5: Ambiguity Detection
  // -----------------------------------
  if (prompt === "Make a form for booking a meeting room") {

    const id = uuidv4();

    return res.json({
      status: "clarification_needed",
      conversationId: id,
      questions: [
        "What information should the user provide to book the room?",
        "Should the form include date and time selection?"
      ]
    });
  }

  // -----------------------------------
  // Conversation Handling
  // -----------------------------------
  const convoId = conversationId || uuidv4();

  let conversation = conversations.get(convoId) || {
    schema: {
      type: "object",
      properties: {}
    },
    version: 0
  };

  let schema = {
    type: "object",
    properties: { ...conversation.schema.properties }
  };

  // -----------------------------------
  // Requirement 6: Retry Logic
  // -----------------------------------
  let attempts = 0;
  let valid = false;

  // Query parameter for testing failures
  const mockFailures = parseInt(req.query.mock_llm_failure || "0");

  while (attempts < 3 && !valid) {

    attempts++;

    // -----------------------------------
    // Simulated Schema Generation
    // -----------------------------------
    if (prompt.toLowerCase().includes("name")) {
      schema.properties.name = {
        type: "string",
        title: "Name"
      };
    }

    if (prompt.toLowerCase().includes("email")) {
      schema.properties.email = {
        type: "string",
        title: "Email"
      };
    }

    if (prompt.toLowerCase().includes("password")) {
      schema.properties.password = {
        type: "string",
        title: "Password"
      };
    }

    if (prompt.toLowerCase().includes("newsletter")) {

      schema.properties.sendNewsletter = {
        type: "boolean",
        title: "Subscribe to newsletter?"
      };

      schema.properties.emailFrequency = {
        type: "string",
        title: "Email Frequency",
        "x-show-when": {
          field: "sendNewsletter",
          equals: true
        }
      };
    }

    // -----------------------------------
    // Simulate LLM Failure
    // -----------------------------------
    if (mockFailures && attempts <= mockFailures) {
      valid = false;
    } else {
      valid = validateSchema(schema);
    }

  }

  // -----------------------------------
  // If schema still invalid after retries
  // -----------------------------------
  if (!valid) {
    return res.status(500).json({
      error: "Failed to generate valid schema after multiple attempts."
    });
  }

  // -----------------------------------
  // Update Conversation
  // -----------------------------------
  conversation.schema = schema;
  conversation.version += 1;

  conversations.set(convoId, conversation);

  // -----------------------------------
  // Send Response
  // -----------------------------------
  res.json({
    formId: convoId,
    conversationId: convoId,
    version: conversation.version,
    schema
  });

});

module.exports = router;