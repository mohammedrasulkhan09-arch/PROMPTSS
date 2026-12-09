
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary in-memory data for initial testing
const incidents = [
    {
        id: 1,
        title: "Flood emergency",
        location: "Hyderabad, Telangana",
        severity: "High",
        status: "Active",
        peopleAffected: 250
    },
    {
        id: 2,
        title: "Cyclone warning",
        location: "Visakhapatnam, Andhra Pradesh",
        severity: "Critical",
        status: "Monitoring",
        peopleAffected: 500
    }
];

// Home route
app.get("/", (req, res) => {
    res.json({
        system: "RESQ-SWARM PRO",
        message: "Emergency Response Swarm API is running",
        status: "Online"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "Healthy",
        server: "RESQ-SWARM Backend"
    });
});

// Get all incidents
app.get("/api/incidents", (req, res) => {
    res.json({
        total: incidents.length,
        incidents
    });
});

// Create a new incident
app.post("/api/incidents", (req, res) => {
    const { title, location, severity, peopleAffected } = req.body;

    if (!title || !location || !severity) {
        return res.status(400).json({
            error: "Title, location and severity are required"
        });
    }

    const newIncident = {
        id: Date.now(),
        title,
        location,
        severity,
        status: "Active",
        peopleAffected: Number(peopleAffected) || 0
    };

    incidents.push(newIncident);

    res.status(201).json({
        message: "Incident reported successfully",
        incident: newIncident
    });
});

// Start server
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log(" RESQ-SWARM PRO");
    console.log("--------------------------------");
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("Emergency Response API is ready");
});
