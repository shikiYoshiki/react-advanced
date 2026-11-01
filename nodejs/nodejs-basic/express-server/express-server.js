const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.status(200).set('Content-Type', 'text/html; charset=utf-8');
    res.send('<h1>ホームページへようこそ！<h1>');
})

app.get('/about', (req, res) => {
    res.status(200).set('Content-Type', 'text/html; charset=utf-8');
    res.send('<h1>このサイトについて</h1>');
})

app.use((req, res) => {
    res.status(404).set('Content-Type', 'text/html; charset=utf-8');
    res.send('<h1>ページが見つかりませんでした。</h1>');
})

app.listen(3000, () => {
    console.log('http://localhost:3000 でWebサーバーが起動しました。')
})