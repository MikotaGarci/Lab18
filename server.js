const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware для статических файлов
app.use(express.static(path.join(__dirname, 'public')));

// Роуты
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/game', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/stats', (req, res) => {
    // Здесь можно добавить логику для сохранения статистики в базу данных
    res.json({ message: 'Stats endpoint' });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});