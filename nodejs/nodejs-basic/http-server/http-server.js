const http = require('http');

const server = http.createServer((request, response) => {
    const url = request.url;
    const method = request.method;

    console.log('アクセスされたURL：' + url);
    console.log('メソッド：' + method);

    if (url === '/') {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end('<h1>ホームページへようこそ！<h1>');
    } else if (url === '/about') {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end('<h1>このサイトについて</h1>');
    } else {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end('<h1>ページが見つかりませんでした。</h1>');
    }
})

server.listen(3000, () => {
    console.log('http://localhost:3000 でWebサーバーが起動しました。')
})