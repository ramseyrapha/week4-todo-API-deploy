require("dotenv").config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); //Parse JSON bodies
app.use(cors('*'));

let todos = [
    { id: 1, task: 'Learn Node.js', completed: false },
    { id: 2, task: 'Build CRUD API', completed: false },
];

app.get('/', (req, res) => {
    res.send('Welcome to the Todo API!');
});

// GET All – Read
app.get('/todos', (req, res) => {
    res.status(200).json(todos); // Send array as JSON
});

// POST New – Create
app.post('/todos', (req, res) => {
    const newTodo = {id: todos.length + 1, ...req.body };  // Auto-ID
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.get('/todo/:id', (req, res) => {
    const {id} = req.params; //Extract the id from the URL
    const todo = todos.find(t => t.id === parseInt(id));   // Array.find()
    if (!todo) return res.status(404).json({message: "Todo item not found"});
    res.status(200).json(todo);
});

// PATCH Update – Partial
app.patch("/todos/:id", (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).json({message: "Todo not found"});
    Object.assign(todo, req.body);  //Merge
    res.status(200).json(todo);
});

//DELETE Remove
app.delete("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter(t => t.id !== id);  // Array.filter() – non-destructive
    if (todos.length == initialLength) return res.status(404).json({error: "Not found"});
    res.status(204).send();  //Silent success
});

app.get('/todos/completed', (req, res) => {
    const completed = todos.filter((t) => t.completed);
    res.json(completed);   //Custom read
});

app.use((err, req, res, next) => {
    res.status(500).json({error: 'Server error!'});
});

app.listen(PORT, () => {console.log(`Server is on PORT: ${PORT}`)});