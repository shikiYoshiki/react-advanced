
async function fetchData() {
    console.log('ユーザーデータの取得を開始します。');

    // fetch()メソッドでhttps://jsonplaceholder.typicode.com/usersにリクエストを送り、
    // ユーザーデータを取得する（await使用）
    try {
        const responce = (await fetch('https://jsonplaceholder.typicode.com/users'));
        // console.log(responce);

        // 取得したユーザーデータをresponse.json()メソッドでJSON形式に変換する（await使用）
        const users = await responce.json();
        // console.log(users);

        console.log('データの取得が完了しました。取得件数：' + users.length);

        console.log('ユーザー一覧：');
        for (const user of users) {
            console.log(user.name);
        }
        console.log('ユーザーデータの取得が終了しました。');

        // 件数と各ユーザー名、終了メッセージを以下のようにコンソールログへ出力する
        // （件数はdata.length、ユーザー名はdata[i].nameで参照可能）

    } catch (error) {
        console.error('エラー発生：', error);
    }

}

// 外部データを取得
console.log('fetchData()関数を実行します。');
fetchData();
console.log('fetchData()関数を実行しました。');

// 100ミリ秒ごとにメッセージを表示
let count = 1;
const interval = setInterval(() => {
    console.log(`別の処理を実行中... ${count++}`);
    if (count > 10) clearInterval(interval);
}, 100);