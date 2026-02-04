import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/appeal', (req, res) => {
    console.log('Received Appeal Data:', JSON.stringify(req.body, null, 2));
    res.status(200).json({ message: 'Appeal received successfully' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
