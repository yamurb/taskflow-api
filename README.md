# TaskFlow — Görev ve Proje Yönetim Sistemi API

Node.js ve Express.js kullanılarak geliştirilmiş, REST API mimarisine sahip **Görev ve Proje Yönetim Sistemi** backend projesidir.

> **Proje Tanıtım Dokümanı:** Detaylı sistem senaryosu, veri modeli ve mimari tasarım için [PROJE_TANITIM_DOKUMANI.md](./PROJE_TANITIM_DOKUMANI.md) dosyasına göz atabilirsiniz.

---

## Özellikler

- **Tam CRUD Desteği:** Görev ekleme (`POST`), listeleme (`GET`), detay görüntüleme (`GET /:id`), güncelleme (`PUT` / `PATCH`) ve silme (`DELETE`).
- **Temel Logger Middleware:** Tüm API isteklerini HTTP metodu, endpoint, durum kodu, süre ve zaman damgasıyla konsola ve `logs/requests.log` dosyasına yazar.
- **Validation Middleware:** Eksik veya geçersiz veri gönderimlerinde `400 Bad Request` ile açıklayıcı hata mesajları döndürür.
- **Gelişmiş Özellikler:** Durum/öncelik filtreleme, anahtar kelime arama, kullanıcı bazlı listeleme, sayfalama, sıralama ve özet raporlama servisleri.

---

## Proje Klasör Yapısı

```text
taskflow-api/
├── src/
│   ├── controllers/
│   │   ├── taskController.js      # Görev CRUD ve filtreleme iş mantığı
│   │   └── reportController.js    # İstatistik ve özet rapor servisleri
│   ├── data/
│   │   └── tasks.json             # Kalıcı JSON görev veri kaynağı
│   ├── middleware/
│   │   ├── logger.js              # İstek kayıt (Logger) middleware'i
│   │   └── validateTask.js        # Veri doğrulama middleware'i
│   ├── routes/
│   │   ├── taskRoutes.js          # /tasks yönlendirmeleri
│   │   └── reportRoutes.js        # /reports yönlendirmeleri
│   └── server.js                  # Express sunucu başlangıç dosyası
├── screenshots/                   # Postman CRUD test ekran görüntüleri
├── TaskFlow.postman_collection.json
├── PROJE_TANITIM_DOKUMANI.md
├── package.json
└── README.md
```

---

## Kurulum ve Çalıştırma Adımları

### 1. Gereksinimler
- **Node.js** (v18 veya üzeri)
- **npm**

### 2. Projeyi İndirin
```bash
git clone https://github.com/yamurb/taskflow-api.git
cd taskflow-api
```

### 3. Bağımlılıkları Kurun
```bash
npm install
```

### 4. Sunucuyu Başlatın
```bash
npm start
```
Geliştirme modunda otomatik yeniden başlatma ile çalıştırmak için:
```bash
npm run dev
```
Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışmaya başlayacaktır.

---

## API Kullanım Örnekleri

### 1. Yeni Görev Ekleme — `POST /tasks`
**Request Body:**
```json
{
  "title": "Sprint Raporlama Servisinin Yazilmasi",
  "description": "Haftalik tamamlanan ve bekleyen gorev istatistiklerini donen ucun gelistirilmesi.",
  "priority": "high",
  "status": "in-progress",
  "assignee": "Yagmur",
  "project": "TaskFlow Backend"
}
```

### 2. Tüm Görevleri Listeleme — `GET /tasks`
- Filtreleme: `GET /tasks?status=completed&priority=high`
- Arama: `GET /tasks/search?keyword=backend`
- Kişi Bazlı: `GET /tasks/assignee/Yagmur`
- Sayfalama: `GET /tasks?page=1&limit=10`

### 3. Görev Detayı — `GET /tasks/1`

### 4. Görev Güncelleme — `PUT /tasks/6`
```json
{
  "title": "Sprint Raporlama Servisinin Yazilmasi (Tamamlandi)",
  "status": "completed",
  "priority": "high"
}
```

### 5. Görev Silme — `DELETE /tasks/6`

---

## Postman Test Ekran Görüntüleri

> Repo içerisindeki `TaskFlow.postman_collection.json` dosyasını Postman'e içe aktararak tüm testleri tek tıkla çalıştırabilirsiniz.

### 1. Görev Ekleme (`POST /tasks`)
![POST /tasks](./screenshots/01-post-create-task.png)

### 2. Görev Listeleme (`GET /tasks`)
![GET /tasks](./screenshots/02-get-all-tasks.png)

### 3. Görev Detayı (`GET /tasks/1`)
![GET /tasks/1](./screenshots/03-get-task-detail.png)

### 4. Görev Güncelleme (`PUT /tasks/6`)
![PUT /tasks/6](./screenshots/04-put-update-task.png)

### 5. Görev Silme (`DELETE /tasks/6`)
![DELETE /tasks/6](./screenshots/05-delete-task.png)
