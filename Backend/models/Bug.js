const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    severity: {
        type: String,
        enum: ["Low", "Medium", "High", "Critical"],
        default: "Low"
    },

    status: {
        type: String,
        enum: ["Open", "In Progress", "Resolved"],
        default: "Open"
    },

    reportedBy: {
        type: String
    },

    assignedTo: {
        type: String
    }

}, { timestamps: true });

module.exports = mongoose.model("Bug", bugSchema);