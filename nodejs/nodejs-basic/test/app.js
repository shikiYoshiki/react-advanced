const express = require('express');

const app = express();

app.use(express.json());

function canLogin(attempts) {
    return attempts < 5 ? true : false;
}

app.post('/login', (req, res) => {
    const { attempts } = req.body;

    if (canLogin(attempts)) {
        res.status(200).json({ message: 'ログイン成功！' });
    } else {
        res.status(403).json({ message: '試行回数超過のため、アカウントはロックされています。' });
    }
});

module.exports = { app, canLogin};