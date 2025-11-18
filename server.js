// Import Fastify
import Fastify from "fastify";

// Create Fastify instance with logging enabled
const fastify = Fastify({
    logger: true,
});

/**
 * -----------------------------------------------------
 * GET ROUTE: /api
 * -----------------------------------------------------
 * A simple example route to verify that the server works.
 * Returns a demo JSON response with status code 401.
 */
fastify.get("/api", async (request, reply) => {
  return reply
    .code(401)
    .send({
      how: "HO",
      myName: "Mahima Sanketh",
      message: "Hello World",
      time: "1000",
      price: "100$",
      isTrue: true,
      age: 10
    });
});

/**
 * -----------------------------------------------------
 * POST ROUTE: /api/user
 * -----------------------------------------------------
 * Expects JSON body with:
 * { email, name, age }
 *
 * Performs basic validation:
 *  - Age must be 16+
 *  - Email must be provided
 */
fastify.post("/api/user", async (request, reply) => {
    const data = request.body;
    const { email, name, age } = data;

    // Age validation
    if (age < 16) {
        return reply.code(200).send({
            error: "User must be at least 16 years old",
            success: false
        });
    }

    // Email required validation
    if (!email) {
        return reply.code(404).send({
            error: "Email is required",
            success: false
        });
    }

    // Valid response
    return reply.code(200).send({
        email_address: email,
        user_name: name,
        user_age: age
    });
});

/**
 * -----------------------------------------------------
 * Start the Fastify server
 * -----------------------------------------------------
 * Listens on port 8000 and allows external connections
 * by setting host to "0.0.0.0"
 */
const start = async () => {
    try {
        await fastify.listen({ port: 8000, host: "0.0.0.0" });
        fastify.log.info("🚀 Server running on http://localhost:8000");
    } catch (error) {
        fastify.log.error(error);
        process.exit(1);
    }
};

start();
