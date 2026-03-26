import mongoose  from "mongoose"
import { User } from "./User.js"

const MovieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required field"]
    },

    director: {
        type: String,
        required: [true, "Title is required field"]
    },

    releaseYear: {
        type: Number,
        min: 1888
    },

    genre: String,

    rating: {
        type: Number,
        min: 1,
        max: 10
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true // צריך את זה בשביל שאילתות mongodb
    }
}, {timestamps: true})

export const Movie = mongoose.model('Movie', MovieSchema)