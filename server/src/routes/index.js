const express =require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Chess Tactics Lab API is running!!!!')
});

module.exports = router;