const express = require('express');
const app = express();
const PORT = 8022;

function authBearer(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];
  if (token !== 'my-secret-token') { // nanti bisa diganti sesuai kebutuhan
    return res.status(403).json({ message: 'Forbidden: Invalid token' });
  }

  next();
}

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/api/about', (req, res) => {
    const team = [
        { id: 1, name: 'Rageng', job: 'Senior Programmer' },
        { id: 2, name: 'Rapstrak', job: 'Technical Report' },
        { id: 3, name: 'Robert', job: 'Front-end Programmer' },
        { id: 4, name: 'Ghofur', job: 'Back-end Programmer' },
        { id: 5, name: 'Juann', job: 'Marketing' }  
    ];

    res.json(team);
});

app.get('/api/payment', (req, res) => {
    res.json([
    { id: 101, user: 'Andi', amount: 150000, status: 'Success', method: 'Bank Transfer' },
    { id: 102, user: 'Budi', amount: 250000, status: 'Pending', method: 'Credit Card' },
    { id: 103, user: 'Cici', amount: 50000, status: 'Failed', method: 'E-Wallet' }
  ]);
});


app.listen(PORT, () => {
    console.log(`server berjalan di http://localhost:${PORT}`);
});