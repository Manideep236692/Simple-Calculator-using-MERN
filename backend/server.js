
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});

/**
 * GET /api/gcd
 * Query params: a, b
 * Example: /api/gcd?a=48&b=18
 */
app.get('/api/gcd', (req, res) => {
  let a = parseInt(req.query.a);
  let b = parseInt(req.query.b);
  if (isNaN(a) || isNaN(b) || a < 0 || b < 0) {
    return res.status(400).json({ error: 'Invalid numbers provided.' });
  }
  // Euclidean algorithm
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    let temp = y;
    y = x % y;
    x = temp;
  }
  res.json({
    result: x,
    expression: `gcd(${a}, ${b}) = ${x}`
  });
});

/**
 * GET /api/calci
 * Query params: n1, n2, op (add, sub, mul, div)
 * Example: /api/calci?n1=5&n2=3&op=add
 */
app.get('/api/calci', (req, res) => {
  const x = parseFloat(req.query.n1);
  const y = parseFloat(req.query.n2);
  let op = req.query.op;
  let result = 0;

  // Input validation
  if (isNaN(x) || isNaN(y)) {
    return res.status(400).json({ error: 'Invalid numbers provided.' });
  }
  if (!['add', 'sub', 'mul', 'div'].includes(op)) {
    return res.status(400).json({ error: 'Invalid operation.' });
  }
  if (op === 'div' && y === 0) {
    return res.status(400).json({ error: 'Division by zero is not allowed.' });
  }

  switch (op) {
    case 'add':
      result = x + y;
      op = '+';
      break;
    case 'sub':
      result = x - y;
      op = '-';
      break;
    case 'mul':
      result = x * y;
      op = '*';
      break;
    case 'div':
      result = x / y;
      op = '/';
      break;
  }
  console.log(`Result: ${x} ${op} ${y} = ${result}`);
  res.json({
    result,
    expression: `${x} ${op} ${y}`
  });
});

/**
 * GET /api/factorial
 * Query param: n
 * Example: /api/factorial?n=5
 */
app.get('/api/factorial', (req, res) => {
  const x = parseInt(req.query.n);
  if (isNaN(x) || x < 0) {
    return res.status(400).json({ error: 'Invalid number for factorial.' });
  }
  let result = 1;
  for (let i = 2; i <= x; i++) {
    result *= i;
  }
  console.log(`Result: ${x}! = ${result}`);
  res.json({
    result,
    expression: `${x}!`
  });
});