
const Case = require('./models/Case');
const Client = require('./models/Client');
const Consultancy = require('./models/Consultancy');
const Execution = require('./models/Execution');
const FinancialTransaction = require('./models/FinancialTransaction');
const Hearing = require('./models/Hearing');
const Notification = require('./models/Notification');
const Document = require('./models/Document');
const CalendarEvent = require('./models/CalendarEvent');
const AuditLog = require('./models/AuditLog');
const Setting = require('./models/Setting');
const BankAccount = require('./models/BankAccount');
const Task = require('./models/Task');

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // CORS kütüphanesini içe aktar

require('dotenv').config();
const User = require('./models/User');
// Diğer model içe aktarımları...

const app = express();
const PORT = process.env.PORT || 5000;

// CORS ayarlarını ekleyin
app.use(cors()); // Tüm kaynaklardan gelen isteklere izin verir

// JSON gövdesini işlemek için middleware
app.use(express.json());

// MongoDB bağlantısı
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB bağlantısı başarılı'))
    .catch(err => console.error('MongoDB bağlantısı hatası:', err));

// Temel bir rota
app.get('/', (req, res) => {
    res.send('Hukuk Uygulaması API');
});

// Kullanıcı kayıt işlemi
app.post('/api/users', async (req, res) => {
    const { email, password, firstName, lastName } = req.body;
    try {
        const user = new User({ email, password, firstName, lastName });
        await user.save();
        res.status(201).send(user);
    } catch (error) {
        res.status(400).send(error);
    }
});

// Giriş işlemi
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || user.password !== password) { // Şifre kontrolü
            return res.status(401).send({ message: 'Geçersiz e-posta veya şifre.' });
        }
        res.status(200).send(user); // Başarılı girişte kullanıcı bilgilerini döndür
    } catch (error) {
        res.status(500).send({ message: 'Sunucu hatası.' });
    }
});

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor`);
});
