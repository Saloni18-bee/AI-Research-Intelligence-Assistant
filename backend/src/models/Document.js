import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
    fileName: String,
    filePath: String,
    uploadDate: {
        type: Date,
        default: Date.now
    },
    totalChunks: Number
});

export default mongoose.model(
    "Document",
    documentSchema
);