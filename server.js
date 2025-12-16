import express from "express";
import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";

import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

// Swagger Configuration
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Student Management API",
      description: "This RESTful API allows full CRUD operations for student data using Express.js, Prisma ORM, and PostgreSQL.",
      version: "1.0.0",
      contact: {
        name: "API Support",
        email: "support@example.com"
      }
    },
    servers: [
      {
        url: "http://localhost:3000/api",
        // description: "Local Development Server"
      },
    ],
  },
  apis: ["./routes/studentRoutes.js"],
};


const spec = swaggerJsDoc(options);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// API Routes
app.use("/api", studentRoutes);

// Swagger Docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(spec));

// Server Start
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger Docs → http://localhost:${PORT}/api-docs`);
});
