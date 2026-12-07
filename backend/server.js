
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// MongoDB Atlas connection
const mongoUrl = process.env.MONGODB_URI;
if (!mongoUrl) {
    throw new Error("MONGODB_URI is missing from environment variables");
}
const client = new MongoClient(mongoUrl);
const dbName = "student_management";

let db;

async function connectDB() {
    try {
        await client.connect();

        console.log("MongoDB Atlas connected successfully!");

        db = client.db(dbName);

        console.log(`Database selected: ${dbName}`);

    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
}

// Home route
app.get("/", (req, res) => {
    res.send("Student Management Backend is running!");
});

// Get all students
app.get("/api/students", async (req, res) => {
    try {
        const students = await db
            .collection("students")
            .find()
            .toArray();

        res.json(students);

    } catch (error) {
        console.log("Error fetching students:", error);

        res.status(500).json({
            message: "Failed to fetch students"
        });
    }
});

// Add student
app.post("/api/students", async (req, res) => {
    try {
        const student = req.body;

        const result = await db
            .collection("students")
            .insertOne(student);

        res.status(201).json({
            message: "Student added successfully",
            studentId: result.insertedId
        });

    } catch (error) {
        console.log("Error adding student:", error);

        res.status(500).json({
            message: "Failed to add student"
        });
    }
});

// Update student
app.put("/api/students/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const updatedStudent = req.body;

        const result = await db
            .collection("students")
            .updateOne(
                { _id: new ObjectId(id) },
                {
                    $set: {
                        name: updatedStudent.name,
                        email: updatedStudent.email,
                        age: updatedStudent.age,
                        course: updatedStudent.course,
                        phone: updatedStudent.phone,
                    },
                }
            );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Student not found",
            });
        }

        res.json({
            message: "Student updated successfully",
        });

    } catch (error) {
        console.log("Error updating student:", error);

        res.status(500).json({
            message: "Failed to update student",
        });
    }
});

// Delete student
app.delete("/api/students/:id", async (req, res) => {
    try {
        const id = req.params.id;

        console.log("Delete request received");
        console.log("Student ID:", id);

        const result = await db
            .collection("students")
            .deleteOne({
                _id: new ObjectId(id)
            });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully",
            deletedCount: result.deletedCount
        });

    } catch (error) {
        console.log("Error deleting student:", error);

        res.status(500).json({
            message: "Failed to delete student"
        });
    }
});

// Start server after database connection
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
