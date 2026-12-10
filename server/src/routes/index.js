const express =require('express');
const router = express.Router();
const {getPuzzles} = require('../controllers/puzzleControllers')

router.get('/', (req, res) => {
    res.send('Chess Tactics Lab API is running!!!!')
});

router.get('/puzzles', getPuzzles)

module.exports = router;