const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())                    // ← add this — allows React to call Express
app.use(express.json())

const todoRoutes = require('./routes/todoRoutes')
app.use('/api/todos', todoRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Todo API is running.' })
})

module.exports = app