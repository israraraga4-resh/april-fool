const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.static('public'));

const animals = [
    { name: "Pig 🐷", image: "/images/pig.jpg" },
    { name: "Monkey 🐵", image: "/images/monkey.png" },
    { name: "Donkey 🫏", image: "/images/donkey.png" }
];

app.post('/prank', (req, res) => {
    const { name, color } = req.body;

    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];

    res.json({
        message: `😂 April Fool ${name}! You are officially a ${randomAnimal.name}!`,
        image: randomAnimal.image,
        color: color
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
