import express from 'express'
import { users } from './fake_data.js'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(express.json())


app.get('/test', (req, res) => {
    res.json({
        headers : req.headers
    })
})

app.post('/user', (req, res) => {
   const { name, email } = req.body

   res.status(200).json({
    messgae : 'created successfully'
   })
})

export { app }


import { router } from './Routes/express.routes.js'

app.use('/api', router)