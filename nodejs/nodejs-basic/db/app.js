const mysql = require('mysql2/promise');

async function getUsers() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: 'localhost',
            port: 13306,
            user: 'root',
            password: 'rootpass',
            database: 'nodejs_db'
        });

        console.log('MySQLデータベースに接続しました。');

        const [rows] = await connection.execute('SELECT * FROM users;');

        console.log('usersテーブルのデータ：', rows);

    } catch (error) {
        console.error('データベース操作エラー', error);
    } finally {
        if (connection) {
            await connection.end();
            console.log('データベース接続を解除しました。');
        }
    }
}

getUsers();