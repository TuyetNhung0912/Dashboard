// Middleware for json-server 0.17 — giả lập các tình huống thật để intern luyện xử lý.
//
// 1. Auth:   mọi request API (trừ POST /api/v1/auth/login) cần header  Authorization: Bearer intern-token
//            -> thiếu/sai token trả 401.
// 2. Login:  POST /api/v1/auth/login  body {"email":"intern@example.com","password":"123456"}
//            -> 200 {"accessToken":"intern-token","user":{...}}  |  sai -> 401
// 3. Chaos:  thêm query ?_chaos=1 -> 30% request trả 500 (luyện retry / error state).
// 4. Read-only cho bảng thống kê: POST/PUT/PATCH/DELETE vào summary, revenueDaily, ... trả 405.
//
// Tắt auth khi mới học: chạy  npm run start:noauth

const { bodyParser } = require('json-server');

const TOKEN = 'intern-token';
// bodyParser là mảng [json, urlencoded] -> chạy tuần tự trước khi đọc req.body
const parseBody = (req, res, cb) => bodyParser[0](req, res, () => bodyParser[1](req, res, cb));
const READ_ONLY = ['summary', 'revenueDaily', 'categoryRevenue', 'productStats', 'channelRevenue', 'me'];

function login(req, res) {
  const { email, password } = req.body || {};
  if (email === 'intern@example.com' && password === '123456') {
    return res.status(200).json({
      accessToken: TOKEN,
      tokenType: 'Bearer',
      expiresIn: 3600,
      user: { id: 1, name: 'Intern Demo', email, role: 'analyst' },
    });
  }
  return res.status(401).json({ error: 'INVALID_CREDENTIALS', message: 'Email hoặc mật khẩu không đúng' });
}

module.exports = (req, res, next) => {
  // CORS preflight đã được json-server xử lý; bỏ qua OPTIONS
  if (req.method === 'OPTIONS') return next();

  // routes.json rewrite chạy TRƯỚC middleware -> req.path đã mất prefix /api/v1
  const path = req.path;
  const isApi = path !== '/' && !/\.(html|js|css|ico|png|svg)$/.test(path);

  if (req.method === 'POST' && path === '/auth/login') {
    return parseBody(req, res, () => login(req, res));
  }

  if (isApi && process.env.NO_AUTH !== '1') {
    const auth = req.headers.authorization || '';
    if (auth !== `Bearer ${TOKEN}`) {
      return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Thiếu hoặc sai access token' });
    }
  }

  if (req.query._chaos !== undefined) {
    delete req.query._chaos;
    if (Math.random() < 0.3) {
      return res.status(500).json({ error: 'INTERNAL_ERROR', message: 'Random failure (chaos mode)' });
    }
  }

  const resource = path.split('/')[1];
  if (READ_ONLY.includes(resource) && req.method !== 'GET') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED', message: `${resource} là dữ liệu báo cáo, chỉ GET` });
  }

  next();
};
