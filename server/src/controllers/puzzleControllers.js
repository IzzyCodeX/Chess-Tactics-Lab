const express = require('express');

const getPuzzles = (req, res) => {
    res.json([
        {
            id: 1,
            title: "Knight Fork",
            difficulty: "beginner"
        },
        {
            id: 2,
            title: "Pin",
            difficulty: "intermediate"
        }
    ]);
};

module.exports= {getPuzzles};