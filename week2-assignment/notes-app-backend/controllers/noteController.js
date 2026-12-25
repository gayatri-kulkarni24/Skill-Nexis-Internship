
const Note = require("../models/Note");

// CREATE NOTE
const createNote = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof description !== "string" ||
            !description.trim()
        ) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const note = await Note.create({
            title: title.trim(),
            description: description.trim(),
            user: req.user._id
        });

        res.status(201).json({
            message: "Note created successfully",
            note
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create note"
        });
    }
};


// GET ALL NOTES
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            count: notes.length,
            notes
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch notes"
        });
    }
};


// GET SINGLE NOTE
const getNoteById = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({ note });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        res.status(500).json({
            message: "Failed to fetch note"
        });
    }
};


// UPDATE NOTE
const updateNote = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (
            Object.keys(req.body).length === 0 ||
            Object.keys(req.body).some(
                key => !["title", "description"].includes(key)
            )
        ) {
            return res.status(400).json({
                message: "Provide valid fields to update"
            });
        }

        const updates = {};

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    message: "Invalid title"
                });
            }
            updates.title = title.trim();
        }

        if (description !== undefined) {
            if (
                typeof description !== "string" ||
                !description.trim()
            ) {
                return res.status(400).json({
                    message: "Invalid description"
                });
            }
            updates.description = description.trim();
        }

        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully",
            note
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        res.status(500).json({
            message: "Failed to update note"
        });
    }
};


// DELETE NOTE
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        res.status(500).json({
            message: "Failed to delete note"
        });
    }
};

module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote
};
