import dns from 'node:dns'
dns.setServers(['8.8.8.8', '8.8.4.4'])

import express from 'express' 
import authRoute from "./routes/auth.route.js" 
import usersRoute from "./routes/users.route.js" 
import moviesRoute from "./routes/movies.route.js"
import mongoConnect from './config/db.js'

const app = express()

app.use(express.json())

app.use("/auth", authRoute)
app.use("/users", usersRoute)
app.use("/movies", moviesRoute)


app.use("/", (req, res) => {
    res.send("fallback.. 404 - not found")
})

mongoConnect()
app.listen(3000, () => console.log("server is running..."))