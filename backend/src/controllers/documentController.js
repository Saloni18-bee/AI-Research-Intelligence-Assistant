import Document from "../models/Document.js";
import { parsePDF } from "../services/parserService.js";
import { chunkText } from "../services/chunkService.js";

export const uploadDocument = async (
    req,
    res
) => {

    const file = req.file;

    const text = await parsePDF(
        file.path
    );

    const chunks = chunkText(text);

    const document =
        await Document.create({
            fileName:
                file.originalname,
            filePath: file.path,
            totalChunks:
                chunks.length
        });

    res.status(201).json({
        success: true,
        document
    });
};