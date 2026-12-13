# TASKFLOW — Proje Tanıtım Dokümanı

**Proje Adı:** TaskFlow — Görev ve Proje Yönetim Sistemi REST API  
**Geliştirici:** Yağmur Bayçöl  
**Teknoloji Yığını:** Node.js, Express.js, REST API, Middleware, JSON Veri Yönetimi

---

## 1. Projenin Amacı

**TaskFlow**, bir yazılım geliştirme ekibinin günlük iş akışındaki görevleri, projeleri ve ekip üyelerinin sorumluluklarını merkezi bir yapı üzerinden takip edebilmesi amacıyla geliştirilmiş **RESTful Backend API** projesidir. Proje kapsamında Node.js çalışma ortamı, Express.js sunucu mimarisi, modüler routing yapısı, özel middleware katmanları ve JSON tabanlı kalıcı CRUD operasyonları uygulamalı olarak hayata geçirilmiştir.

---

## 2. Sistem Senaryosu

Bir yazılım şirketi; farklı projelerde görev alan geliştiricilerin üzerinde çalıştığı işleri tek bir sistem üzerinden yönetmek istemektedir. Geliştirilen TaskFlow API sayesinde:

- Yeni görevler başlık, açıklama, öncelik seviyesi ve sorumlu kişi bilgileriyle oluşturulabilir.
- Ekip içerisindeki tüm görevler veya belirli bir görevin detayları görüntülenebilir.
- Görevlerin ilerleme durumu (`pending`, `in-progress`, `completed`) ve önceliği (`low`, `medium`, `high`) güncellenebilir.
- Tamamlanan veya iptal edilen görevler sistemden kaldırılabilir.
- İsteğe bağlı gelişmiş özellikler kapsamında görevler duruma, önceliğe, atanan kişiye ve anahtar kelimeye göre filtrelenebilir; özet rapor servisleriyle takımın iş yükü analiz edilebilir.

---

## 3. Veri Modeli Tasarımı

Sistemdeki her bir görev (`Task`) nesnesi `src/data/tasks.json` üzerinde aşağıdaki veri şemasıyla tutulmaktadır:

| Alan Adı | Veri Tipi | Zorunlu | Açıklama |
| :--- | :--- | :---: | :--- |
| `id` | `Number` | Otomatik | Benzersiz görev kimlik numarası |
| `title` | `String` | Evet | Görevin kısa başlığı |
| `description` | `String` | Evet | Görevin detaylı açıklaması |
| `priority` | `String` | Evet | Öncelik düzeyi: `low`, `medium`, `high` |
| `status` | `String` | Hayır | Görev durumu: `pending` (varsayılan), `in-progress`, `completed` |
| `assignee` | `String` | Evet | Görevin atandığı ekip üyesi |
| `project` | `String` | Hayır | Görevin bağlı olduğu proje adı |
| `createdAt` | `ISO Date` | Otomatik | Oluşturulma zaman damgası |
| `updatedAt` | `ISO Date` | Otomatik | Son güncellenme zaman damgası |

---

## 4. API Mimarisi ve Katmanlar

Proje, bakım kolaylığı ve temiz kod prensipleri doğrultusunda katmanlı klasör yapısıyla organize edilmiştir:

- **`src/server.js`**: Express uygulamasının giriş noktası, global middleware tanımları ve hata yakalayıcılar.
- **`src/routes/`**: `/tasks` ve `/reports` uçlarını modüler `express.Router()` yapısıyla ayıran yönlendirme katmanı.
- **`src/controllers/`**: İş mantığını ve JSON veri okuma/yazma operasyonlarını yürüten kontrolcü katmanı.
- **`src/middleware/logger.js`**: **Temel Logger Middleware** — gelen her HTTP isteğinin metodunu (`GET`, `POST`, `PUT`, `DELETE`), hedef URL'sini, HTTP durum kodunu, yanıt süresini ve ISO zaman damgasını hem konsola hem de `logs/requests.log` dosyasına kaydeder.
- **`src/middleware/validateTask.js`**: **Validation Middleware** — eksik veya hatalı veri gönderildiğinde `400 Bad Request` durum kodu ve açıklayıcı hata mesajları döndürür.

---

## 5. Endpoint Listesi

### Zorunlu Temel CRUD Endpoint'leri

| HTTP Metodu | Endpoint | Açıklama | Başarı Kodu |
| :--- | :--- | :--- | :---: |
| `POST` | `/tasks` | Yeni görev oluşturur | `201 Created` |
| `GET` | `/tasks` | Tüm görevleri listeler | `200 OK` |
| `GET` | `/tasks/:id` | Belirli bir görevin detayını getirir | `200 OK` |
| `PUT` / `PATCH` | `/tasks/:id` | Görev bilgilerini günceller | `200 OK` |
| `DELETE` | `/tasks/:id` | Görevi sistemden siler | `200 OK` |

### Ek Filtreleme, Arama ve Raporlama Endpoint'leri

| HTTP Metodu | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/tasks?status=completed&priority=high` | Durum ve önceliğe göre filtreleme |
| `GET` | `/tasks?page=1&limit=10&sort=createdAt` | Sayfalama ve sıralama |
| `GET` | `/tasks/search?keyword=backend` | Başlık ve açıklamada anahtar kelime araması |
| `GET` | `/tasks/assignee/:assignee` | Çalışan bazlı görev listeleme |
| `GET` | `/reports/completed` | Tamamlanan görev sayısı ve listesi |
| `GET` | `/reports/pending` | Bekleyen görev sayısı ve listesi |
| `GET` | `/reports/summary` | Durum ve öncelik kırılımlı genel sistem özeti |
