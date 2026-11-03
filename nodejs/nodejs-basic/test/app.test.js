const request = require('supertest');

const { app, canLogin } = require('./app');

describe('【単体テスト】canLogin()関数', () => {
    test('思考回数が4回の場合、trueを返すこと', () => {
        expect(canLogin(4)).toBe(true);
    });
    test('試行回数が5回の場合、falseを返すこと', () => {
        expect(canLogin(5)).toBe(false);
    })
});

describe('【結合テスト】POST /loginルート', () => {
    test('試行回数が4回のリクエストに対して、ステータスコード200と成功メッセージを返すこと', async () => {
        const response = await request(app)
            .post('/login')
            .send({ attempts: 4 })
            .expect('Content-Type', /json/)
            .expect(200);
        expect(response.body).toEqual({ message: 'ログイン成功！' });
    });

    test('試行回数が5回のリクエストに対して、ステータスコード403とロックメッセージを返すこと', async () => {
        const response = await request(app)
            .post('/login')
            .send({ attempts: 5 })
            .expect('Content-Type', /json/)
            .expect(403);
        expect(response.body).toEqual({ message: '試行回数超過のため、アカウントはロックされています。' });
    });
})