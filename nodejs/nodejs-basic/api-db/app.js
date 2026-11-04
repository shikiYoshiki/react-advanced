const express = require('express');
const app = express();
const PORT = 3000;

const { executeQuery, closePool } = require('./db');

app.use(express.json());

function handleServerError(res, error, message = 'サーバーエラー') {
    console.error(error);
    res.status(500).json({ error: message });
}


app.post('/users', async (req, res) => {
    const { name, age } = req.body;
    try {
        const result = await executeQuery(
            'INSERT INTO users (name, age) VALUES (?, ?);',
            [name, age]
        );
        res.status(201).json({ id: result.insertId, name, age });
    } catch (error) {
        handleServerError(res, error, 'ユーザー追加に失敗しました。');
    }
});

app.get('/users', async (req, res) => {
    try {
        const rows = await executeQuery('select * from users;');

        res.status(200).json(rows);
    } catch (error) {
        handleServerError(res, error);
    }
});

app.get('/users/:id', async (req, res) => {
    try {
        const rows = await executeQuery('select * from users where id = ?;', [req.params.id]);

        rows.length === 0
            ? res.status(404).json({ error: 'ユーザーが見つかりません' })
            : res.status(200).json(rows[0])

    } catch (error) {
        handleServerError(res, error);
    }
});

app.put('/users/:id', async (req, res) => {
    const { name, age } = req.body;
    try {
        const result = await executeQuery(
            'update users set name = ?, age = ? where id = ?;',
            [name, age, req.params.id]
        );
        result.affectedRows === 0
            ? res.status(404).json({ error: '更新対象のユーザーが見つかりません' })
            : res.status(200).json({ id: req.params.id, name, age })

    } catch (error) {
        handleServerError(res, error, 'ユーザー更新に失敗しました');
    }
});

app.delete('/users/:id', async (req, res) => {
    try {
        const result = await executeQuery(
            'delete from users where id = ?;',
            [req.params.id]
        );
        result.affectedRows === 0
            ? res.status(404).json({ error: '削除対象のユーザーが見つかりません' })
            : res.status(200).json({ message: 'ユーザーを削除しました' })

    } catch (error) {
        handleServerError(res, error, 'ユーザー削除に失敗しました');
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