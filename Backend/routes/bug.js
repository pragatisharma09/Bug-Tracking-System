const express = require("express");
const router = express.Router();
const Bug = require("../models/Bug");

// Create Bug
router.post("/", async (req, res) => {
    try {
        const bug = new Bug(req.body);
        await bug.save();

        res.json({
            message: "Bug reported successfully",
            bug
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Bugs
router.get("/", async (req, res) => {
    try {
        const bugs = await Bug.find();
        res.json(bugs);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

router.put("/:id", async (req, res) => {
    try {
        const bug = await Bug.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Bug updated successfully",
            bug
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});