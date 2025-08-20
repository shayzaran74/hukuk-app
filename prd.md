# Ürün Gereksinimleri Dokümanı (PRD)

## 1. Genel Bakış  
**Proje Adı:** Murat Hayzaran Hukuk Bürosu Mobil Uygulama  
**Amaç:** Hukuk bürosunun iş süreçlerini mobil cihazlardan yönetilebilir hâle getirecek, müvekkil ve büro içi işlemleri tek bir çatı altında toplayacak bir React Native uygulaması geliştirmek.

## 2. Hedef Kitle ve Kullanıcı Rolleri  
1. **Avukat**  
2. **Asistan/Kâtip**  
3. **Muhasebe**  
4. **Yönetici**  
5. **Müvekkil** (özel portal)  

Her rol için yetkilendirme, ekran görünümü ve erişim düzeyleri ayrı ayrı tanımlanacaktır.

## 3. Ana Modüller ve İşlevsel Gereksinimler  
### 3.1 Kullanıcı Girişi  
- E-posta/şifre ile kimlik doğrulama  
- “Beni Hatırla” seçeneği  
- Şifre sıfırlama  

### 3.2 Müvekkil Yönetimi  
- Yeni müvekkil kaydı (gerçek kişi / tüzel kişi)  
- Vekaletname bilgileri ve yetkiler  
- Dijit numarası otomatik artış (ör. 19/1, 19/2…)  
- PDF olarak vekaletname oluşturma, mail/WhatsApp ile gönderme  

### 3.3 Dava Yönetimi  
- Dava kaydı, arama ve listeleme  
- Taraf rolleri, karşı taraf ve ilgili avukat atama  
- Dava konusu, tarih ve büro numarası otomatik  
- Mahkeme türü, dosya numarası, ücret ve masraf takibi  
- Fiziksel dosya ekleme, duruşma notları, tebligat, keşif ve ajandaya entegrasyon  

### 3.4 İcra Takipleri  
- İcra kaydı ve aşama takibi  
- Takip türleri, alacak kalemi girişi  
- Tebligat ve aşama bazlı görev atama  
- Masraf/avans yönetimi, teminat takibi  

### 3.5 Danışmanlık ve Görev/İş Takip  
- Danışmanlık kayıt ve arama  
- Görev atama, hatırlatma, pano-modülü  
- Not/evrak ekleme, onay süreci ve performans izleme  

### 3.6 Muhasebe & Ana Kasa  
- Ücret, masraf, avans ve banka hesapları yönetimi  
- Avukat gelir paylaşım raporları  
- Kasa raporları (müvekkil/dosya/personel/ofis bazlı)  

### 3.7 Raporlama & Hesaplamalar  
- Müvekkil/dosya/avukat bazlı raporlar  
- Mahkeme, tebligat, aşamalar ve performans istatistikleri  
- Faiz, tazminat, infaz süresi, çalışma süreleri hesaplama  

### 3.8 Ek Özellikler  
- Forum ve bilgi havuzu modülleri  
- Ayarlar: kullanıcı tanımlama, yetkilendirme  
- Arşivleme ve yardım ekranı  
- UYAP entegrasyonu ve e-imza desteği  
- Outlook/IBM Notes mail entegrasyonu  

## 4. Teknik Mimari ve Teknoloji Önerileri  
### 4.1 Mobil Uygulama  
- Framework: **React Native**  
  - Platformlar: iOS ve Android ortak kod tabanı  
  - Durum yönetimi: Redux veya Context API  
  - Navigasyon: React Navigation  
  - Yerel bildirimler ve hatırlatma: React Native Push Notification  

### 4.2 Backend ve Veri Depolama  
- Sunucu: Node.js + Express.js  
- Veritabanı: **MongoDB**  
  - Doküman odaklı yapı sayesinde dinamik şemalar  
  - GridFS ile doküman yönetimi  
  - Replica set ve sharding  

### 4.3 API ve Gerçek Zamanlı İletişim  
- RESTful API tasarımı  
- WebSocket/Socket.IO ile gerçek zamanlı bildirimler  

### 4.4 Dosya ve Doküman Yönetimi  
- Yükleme: AWS S3 veya eşdeğer  
- PDF oluşturma: pdf-lib veya Puppeteer  
- Mail/WhatsApp: Nodemailer, Twilio API  

### 4.5 Güvenlik ve Yetkilendirme  
- JWT tabanlı kimlik doğrulama  
- Rol tabanlı erişim kontrolü (RBAC)  
- TLS/SSL ve MongoDB şifreleme  

### 4.6 DevOps ve Süreç  
- CI/CD: GitHub Actions veya GitLab CI  
- Container: Docker, Kubernetes  
- İzleme ve loglama: ELK Stack veya Grafana + Prometheus  

## 5. Zaman Çizelgesi ve Aşamalar  
1. Kavramsal Tasarım ve Teknoloji Seçimi  
2. Temel Auth & Kullanıcı Yönetimi  
3. Müvekkil ve Dava Modülü  
4. İcra, Danışmanlık ve Görev Takip  
5. Muhasebe, Raporlama & Hesaplamalar  
6. Entegrasyonlar (UYAP, Mail, WhatsApp)  
7. Test, Güvenlik ve Performans  
8. Yayın ve Eğitim  

## 6. Ek Öneriler  
1. **UX/UI İyileştirme:** Mobile-first, tek tıkla kritik aksiyonlar, otomatik tamamlama
2. **Çevrimdışı Senkronizasyon:** Offline cache, arka plan senkronizasyon 
3. **Analitik & İzleme:** Sentry, Firebase, Mixpanel 
4. **Test Otomasyonu:** Jest, Detox, Mocha/Chai 
5. **Güvenlik:** Secure Storage, biyometri, KVKK/GDPR uyumluluğu 
6. **Mimari Ölçeklenebilirlik:** Mikroservis, GraphQL katmanı 
7. **Eğitim & Destek:** In-app rehberler, SSS, webinar 
8. **Sürekli İyileştirme:** Sprint teslimat, NPS ölçümü
