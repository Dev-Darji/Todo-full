const Todo = require('../models/Todo')

// GET /api/todos — fetch all todos
const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find()
    res.json(todos)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/todos/:id — fetch one todo
const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id)

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.json(todo)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// POST /api/todos — create a todo
const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body
    // req.body is the JSON that React (or Postman) sends
    // { "title": "Buy milk", "description": "From the store" }

    const todo = await Todo.create({ title, description })
    res.status(201).json(todo)
    // 201 = "Created" — more specific than 200 for creation
  } catch (err) {
    res.status(400).json({ message: err.message })
    // 400 = bad request — likely missing required field
  }
}

// PUT /api/todos/:id — update a todo
const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,              // whatever fields React sends, update them
      { new: true }          // return updated doc, not the old one
    )

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.json(todo)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

// DELETE /api/todos/:id — delete a todo
const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id)

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.json({ message: 'Todo deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = { getTodos, getTodoById, createTodo, updateTodo, deleteTodo }