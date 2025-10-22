import { Schema, model } from "mongoose";
import { v4 as uuidv4 } from "uuid"

const {String, Number} = Schema.Types;

const userSchema = new Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },

    image: {
        type: String
    },


    id: {
        type: String,
        default: uuidv4,
        required: true,
        unique: true
    }
})

const User = model("User", userSchema);
export default User;