const fs = require('fs');

console.log('ファイルの読み込みを開始します。');
fs.readFile('hello.js', 'utf-8', (err, data) => {
    if (err) {
        console.error('読み込みエラー：', err);
        return;
    }

    console.log(data);
});

console.log('ファイルの読み込みを待たずに処理を行います。');
