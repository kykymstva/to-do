import express from 'express'
import mongoose from 'mongoose'
import authRouter from './authRouter.js'
import cors from 'cors'

const PORT = process.env.PORT || 5000

const app = express()

app.use(cors())
app.use(express.json())
app.use('/auth', authRouter)

const start = async () => {
    try {
        await mongoose.connect('mongodb://root:root@ac-sdg8h1u-shard-00-00.rikb4qd.mongodb.net:27017,ac-sdg8h1u-shard-00-01.rikb4qd.mongodb.net:27017,ac-sdg8h1u-shard-00-02.rikb4qd.mongodb.net:27017/?ssl=true&replicaSet=atlas-ygaheu-shard-0&authSource=admin&appName=Cluster0')

        app.listen(PORT, () =>
            console.log(`server start on ${PORT}`)
        )

    } catch (e) {
        console.log('Server error', e.message)
        process.exit(1)
    }
}

start()