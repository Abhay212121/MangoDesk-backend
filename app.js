const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const dataRouter = require('./routes/dataRouter')
dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => res.json({ msg: 'Welcome!' }))
app.use('/api/v1', dataRouter)


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server started over PORT:${PORT}`))