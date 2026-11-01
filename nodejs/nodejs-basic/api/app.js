const express = require('express');

const app = express();

const users = [
    { id: 1, name: '侍太郎', age: 28 },
    { id: 2, name: '侍花子', age: 32 },
    { id: 3, name: '侍一郎', age: 24 },
];

app.get('/users', (req, res) => {
    res.json(users);
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'ユーザーが見つかりませんでした。' })
    }
});

app.listen(3000, () => {
    console.log('http://localhost:3000 でWebサーバーが起動しました。');
});

