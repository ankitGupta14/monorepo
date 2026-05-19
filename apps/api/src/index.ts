import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the API!' });
}); 

app.listen(PORT, () => {
  console.log(`API server is running on port http://localhost:${PORT}`);
});