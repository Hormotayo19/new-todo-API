require('dotenv').config();

const express = require('express');

const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors('*'));

app.get("/", (req,res) =>{
    res.send("Todo API is live");
});

app
let todos = [

    { id: 1, task: 'finish week 4 slides', completed: false},
    { id: 2, task: 'Deploy API(today!)', completed: true},

];

app.get('/todos', (req, res ) => res.status(200).json(todos));

app.post('/todos', (req,res) =>{
    const {task} = req.body;
    if(!task) return res.status(400).json({error: 'Task required'});
    const newTodo = { id: todos.length + 1, task, completed: false} ;
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.get('/todos/:id', (req,res)=> {
    const id = parseInt(req,URLSearchParams.id);
    const todo = todos.find((t) => t.id === id);
    if(!todo) return res.status(404).json({error : 'Not found '});
    res.status(200).json(todo);
});

app.patch('/todos/:id', (req, res) =>{
    const id = pasreInt(req.params.id);
    const todo = todos.find((t) = t.id === id);
    if(!todo) return res.status(404).json({error: 'Not found'});
    Object.assign(todo, req.body);
});

app.delete('/todos/:id', (req, res) => {
    const id = paseInt(req.params.id);
    const lenBefore = todos.length;
    todos = todos.filter((t) => t.id !== id);
    id (todos.length === lenBefore)
    return res.status(404).json({error : 'Not found'});
    res.status(204).send();
});

const PORT = process.env.PORT  || 5000;

app.listen(PORT, ()=>{
    console.log(`API is live on ${PORT}`);
}); 