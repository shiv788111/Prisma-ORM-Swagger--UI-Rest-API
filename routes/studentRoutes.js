import { Router } from "express";
import {
  createUser,
  deleteData,
  fetchData,
  singleDataGet,
  updateData,
} from "../controller/studentController.js";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     student:
 *       type: object
 *       required:
 *         - fullName
 *         - email_id
 *         - password
 *         - location
 *       properties:
 *         user_id:
 *           type: integer
 *           description: Auto-generated ID of the student
 *         fullName:
 *           type: string
 *           description: Full name of the student
 *         email_id:
 *           type: string
 *           description: Email address of the student
 *         password:
 *           type: string
 *           description: Password of the student
 *         location:
 *           type: string
 *           description: Location or city of the student
 *         created_at:
 *           type: string
 *           format: date-time
 *           description: Date and time when the student was created
 *
 *       example:
 *         user_id: 101
 *         fullname: "Shiv Kumar"
 *         email_id: "shiv@example.com"
 *         password: "123456"
 *         location: "Ayodhya"
 *         created_at: "2025-11-28T10:30:00Z"
 */

// make api for swagger

// create user

/**
 * @swagger
 * /createUser:
 *   post:
 *     summary: Create a new student
 *     tags: [Student]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/student'
 *     responses:
 *       200:
 *         description: Student created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/student'
 */

router.post("/createUser", createUser);

/**
 * @swagger
 * /get:
 *   get:
 *     summary: Get all students
 *     tags: [Student]
 *     responses:
 *       200:
 *         description: Data fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/student'
 */

router.get("/get", fetchData);

/**
 * @swagger
 * /get/{user_id}:
 *   get:
 *     summary: Get student by ID
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The ID of the student
 *     responses:
 *       200:
 *         description: Student fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/student'
 *       404:
 *         description: Student not found
 */

router.get("/get/:user_id", singleDataGet);

/**
 * @swagger
 * /update/{user_id}:
 *   put:
 *     summary: Update student by ID
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the student
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/student'
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal server error
 */

router.put("/update/:user_id", updateData);

/**
 * @swagger
 * /delete/{user_id}:
 *   delete:
 *     summary: Delete a student by ID
 *     tags: [Student]
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the student to delete
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 *
 */

router.delete("/delete/:user_id", deleteData);

export default router;
