import { Schema, model } from "mongoose";
import { v4 as uuidv4 } from "uuid"

const { String } = Schema.Types;

const articleSchema = new Schema({
    article: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        required: true
    },
    id: {
        type: String,
        default: uuidv4,
        required: true,
        unique: true
    }
})

const Article = model("Article", articleSchema);
export default Article;