const mysql = require('mysql2/promise');

const dbConfig = {
    host: 'localhost',
    port: 13306,
    user: 'root',
    password: 'rootpass',
    database: 'nodejs_db_kadai'
}

const pool = mysql.createPool(dbConfig);

async function closePool() {
    try {
        await pool.end();
        console.log('データベース接続プールを破棄しました。');
    } catch (err) {
        console.error(err);
    }
}

async function executeQuery(sql, params = []) {
    try {
        const [rows] = await pool.execute(sql, params);
        return rows;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

module.exports = {
    closePool,
    executeQuery
};