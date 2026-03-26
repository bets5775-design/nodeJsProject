import { Movie } from "../models/Movie.js"

export const createMovie = async (req, res) => {
    try {
        const movie = new Movie({
            ...req.body,
             createdBy: req.user.id
        })
        await movie.save()
        res.status(201).send(`Movie created`)
    } catch (error) {
        res.status(500).send("Error creating a new movie")     
    }
}

export const getMovies = async (_, res) => {
    try {
        const movies = await Movie.find().populate("createdBy")
        res.status(200).send(movies)
    } catch (error) {
        res.status(500).send(error.message || error)
    }    
}

export const getMoviesByUser = async (req, res) => {
    try {
        const {userID} = req.params
        const movies = await Movie.find({createdBy: userID})
        res.json({
            status: 200,
            message: `all the movies of the user ${userID}`,
            data: movies
        })
    } catch (error) {
        res.status(500).send(error.message || error)
    }    
}

export const deleteMovieById = async (req, res) => {
    try {
        const {id: userID} = req.user
        const {movieID} = req.params
        const movie = await Movie.findById(movieID)

        if (!movie) {
            return res.status(400).send("Movie not found")
        }
        
        if (String(movie.createdBy) !== userID) {
            return res.status(401).send("Perrmission denied")
        }
        
        await Movie.findByIdAndDelete(movieID)
        return res.status(200).send("Movie is deleted")
        
    } catch (error) {
        res.status(500).send(error.message || error)
    }
}
