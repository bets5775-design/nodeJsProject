import { User } from "../models/User.js"
import { Movie } from "../models/Movie.js"

const getUsers =  async (req, res) => {
    try {
        const users = await User.find()   
        res.status(200).send(users)
    } catch (error) {
        res.status(400).send(error.message || error)
    }
}

const getUserById =  async (req, res) => {
    try {
        const {id} = req.params
        const user = await User.findOne({_id: id})
        if (!user) {
            res.status(400).send("User not found")
        }   
        res.status(200).send(user)
    } catch (error) {
        res.status(400).send(error.message || error)
    }
}


const udpateUser =  async (req, res) => {
    try {
        const {id} = req.params
        await User.findByIdAndUpdate(id, req.body)
        res.status(200).send(`The user with id: ${id} udpated`)
    } catch (error) {
        res.status(500).send(`Error updating user`)       
    }
}

const deleteUser =  async (req, res) => {
    try {
        //שיטה ראשונה למחיקת כל הסרטים שיצר משתמש מסויים
        //await Movie.deleteMany({ createdBy: req.params.id})
        await User.findByIdAndDelete(req.params.id)
        res.status(200).send(`The user with id: ${req.params.id} deleted`)
    } catch (error) {
        res.status(400).send(error.message || error)
    } 
 }

export {
    getUsers,
    getUserById,
    udpateUser,
    deleteUser
}