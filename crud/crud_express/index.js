const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Connexion MongoDB
mongoose.connect('mongodb://localhost:27017/crud_test')
    .then(() => console.log("Connecté à MongoDB"))
    .catch(err => console.error("Erreur MongoDB", err));

// Définition du modèle Task
const TaskSchema = new mongoose.Schema({
    titre: String,
    description: String,
    statut: String,
    date_creation: { type: Date, default: Date.now }
});
const Task = mongoose.model('Task', TaskSchema);

// --- Routes CRUD ---
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

app.post('/tasks', async (req, res) => {
    const newTask = new Task(req.body);
    await newTask.save();
    res.json(newTask);
});

app.put('/tasks/:id', async (req, res) => {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTask);
});

app.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Tâche supprimée" });
});

// Lancement du serveur
app.listen(3000, () => console.log("Serveur Express démarré sur http://localhost:3000"));
