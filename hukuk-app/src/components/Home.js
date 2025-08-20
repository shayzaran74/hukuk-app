// src/components/Home.js
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Yönlendirme için
import './Home.css'; // Stil dosyası eklemek için

const Home = () => {
    const navigate = useNavigate(); // Yönlendirme için

    const handleLogout = () => {
        // Çıkış işlemleri burada yapılabilir (örneğin, token silme)
        navigate('/login'); // Giriş sayfasına yönlendirme
    };

    return (
        <div className="home-container">
            <header className="header">
                <h1>Murat Hayzaran Hukuk Bürosuna Hoşgeldiniz</h1>
                <button onClick={handleLogout} className="logout-button">Çıkış Yap</button>
            </header>
            <div className="content">
                <aside className="sidebar">
                    <h2>Başlıklar</h2>
                    <ul>
                        <li>1. Genel Bakış</li>
                        <li>2. Hedef Kitle ve Kullanıcı Rolleri</li>
                        <li>3. Ana Modüller ve İşlevsel Gereksinimler</li>
                        <li>4. Geliştirilmiş Teknik Mimari</li>
                        <li>5. Güncellenmiş Proje Roadmap</li>
                        <li>6. Risk Yönetimi ve Mitigasyon</li>
                        <li>7. Başarı Metrikleri (KPI)</li>
                        <li>8. Sürdürülebilirlik ve Gelecek Vizyonu</li>
                        <li>9. Sonuç ve Öneriler</li>
                    </ul>
                </aside>
                <main className="main-content">
                    <p>Burada uygulamanızın ana içeriği yer alacak.</p>
                </main>
            </div>
        </div>
    );
};

export default Home;