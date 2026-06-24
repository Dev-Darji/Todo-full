const mongoose = require('mongoose')

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,   // can't create a todo without a title
      trim: true        // removes accidental spaces — "  Buy milk  " → "Buy milk"
    },
    description: {
      type: String,
      trim: true        // optional — no required here
    },
    completed: {
      type: Boolean,
      default: false    // every new todo starts as not completed
    }
  },
  {
    timestamps: true    // auto adds createdAt and updatedAt — you'll use these in React
  }
)

module.exports = mongoose.model('Todo', todoSchema)
// 'Todo' → MongoDB will create a collection called 'todos' automatically