const express = require('express');
const app = express();
const PORT = 3000;

const { executeQuery, closePool } = require('./db');

app.use(express.json());

function handleServerError(res, error, message = 'サーバーエラー') {
    console.error(error);
    res.status(500).json({ error: message });
}


app.post('/todos', async (req, res) => {
    const { title, priority, status } = req.body;
    try {
        const result = await executeQuery(
            'INSERT INTO todos (title, priority) VALUES (?, ?);',
            [title, priority]
        );
        res.status(201).json({ id: result.insertId, title, priority });
    } catch (error) {
        handleServerError(res, error, 'todo追加に失敗しました。');
    }
});

app.get('/todos', async (req, res) => {
    try {
        const rows = await executeQuery('select * from todos;');

        res.status(200).json(rows);
    } catch (error) {
        handleServerError(res, error);
    }
});

app.get('/todos/:id', async (req, res) => {
    try {
        const rows = await executeQuery('select * from todos where id = ?;', [req.params.id]);

        rows.length === 0
            ? res.status(404).json({ error: 'todoが見つかりません' })
            : res.status(200).json(rows[0])

    } catch (error) {
        handleServerError(res, error);
    }
});

app.put('/todos/:id', async (req, res) => {
    const { title, priority, status } = req.body;
    try {
        const result = await executeQuery(
            'update todos set title = ?, priority = ?, status = ? where id = ?;',
            [title, priority, status, req.params.id]
        );
        result.affectedRows === 0
            ? res.status(404).json({ error: '更新対象のtodoが見つかりません' })
            : res.status(200).json({ id: req.params.id, title, priority, status })

    } catch (error) {
        handleServerError(res, error, 'todo更新に失敗しました');
    }
});

app.delete('/todos/:id', async (req, res) => {
    try {
        const result = await executeQuery(
            'delete from todos where id = ?;',
            [req.params.id]
        );
        result.affectedRows === 0
            ? res.status(404).json({ error: '削除対象のtodoが見つかりません' })
            : res.status(200).json({ message: 'todoを削除しました' })

    } catch (error) {
        handleServerError(res, error, 'todo削除に失敗しました');
    }
});

['SIGINT', 'SIGTERM', 'SIGHUP'].forEach(signal => {
    process.on(signal, async () => {
        console.log(`\n${signal}を受信。アプリケーションの終了処理中...`);
        await closePool();
        process.exit();
    });
});

app.listen(PORT, () => {
    console.log(`${PORT}番ポートでWebサーバーが起動しました。`);
});