const fs = require('fs/promises');

async function readFiles() {
    try {
        console.log('async1：読み取り開始');
        const data1 = await fs.readFile('./async/async1.txt', 'utf-8');
        console.log(`async1の内容：${data1}`);

        console.log('async2：読み取り開始');
        const data2 = await fs.readFile('./async/async2.txt', 'utf-8');
        console.log(`async2の内容：${data2}`);

        console.log('async3：読み取り開始');
        const data3 = await fs.readFile('./async/async3.txt', 'utf-8');
        console.log(`async3の内容：${data3}`);
    } catch (err) {
        console.error(`エラー発生：${err}`);
    }
}

readFiles();

console.error('ファイル読み込みを待たずに処理を行います。');