# Protected Dashboard App

## Türkçe

### Proje Tanımı

Protected Dashboard App, kullanıcı kayıt, giriş ve korumalı panel akışını temel alan bir frontend uygulamasıdır.  
Projede modern form yönetimi, şema tabanlı doğrulama, hazır UI bileşenleri ve basit token tabanlı oturum mantığı birlikte kullanılmıştır.

Uygulama; kullanıcıların kayıt olabildiği, giriş yapabildiği, giriş sonrası korumalı bir dashboard ekranına erişebildiği ve dashboard üzerinde ürün verileriyle temel işlemler yapabildiği bir yapı sunar.

---

### Öne Çıkan Özellikler

- Kullanıcı kayıt olma
- Kullanıcı giriş yapma
- Token tabanlı oturum mantığı
- Korumalı dashboard erişimi
- Ürün listeleme
- Yeni ürün ekleme
- Ürün silme
- Form validasyonu
- Toast bildirimleri
- Dialog tabanlı ürün ekleme akışı

---

### Kullanılan Teknolojiler

- **Next.js 16**
- **React**
- **React Hook Form**
- **Zod**
- **PrimeReact**
- **TanStack Query**
- **App Router**
- **Fake API Routes**

---

### Uygulama Mimarisi

#### Authentication Akışı

- Kullanıcı kayıt formunu doldurur
- Kayıt işlemi fake API route üzerinden kontrol edilir
- Kullanıcı giriş yaptığında fake access token üretilir
- Token `localStorage` içinde saklanır
- Dashboard sayfasında token kontrolü yapılır
- Token yoksa kullanıcı giriş sayfasına yönlendirilir
- Çıkış yapıldığında token silinir ve oturum sonlandırılır

#### Form Yönetimi

- Form yönetimi için `react-hook-form` kullanılmıştır
- Validasyon için `zod` tercih edilmiştir
- Login ve register formları schema tabanlı doğrulanır
- Hata mesajları alan bazlı gösterilir

#### UI Yapısı

- Arayüz bileşenleri `PrimeReact` ile oluşturulmuştur
- Kullanılan başlıca bileşenler:
  - `InputText`
  - `Button`
  - `Dropdown`
  - `Dialog`
  - `Toast`
  - `DataTable`
  - `Column`

---

### Sayfalar

#### `/login`

Kullanıcının email ve parola ile giriş yaptığı sayfadır.  
Başarılı girişte token saklanır ve kullanıcı dashboard sayfasına yönlendirilir.

#### `/register`

Kullanıcının yeni hesap oluşturduğu sayfadır.  
Ad, email, parola ve parola tekrar alanlarını içerir.  
Parola eşleşme kontrolü ve diğer validasyonlar Zod ile yapılır.

#### `/dashboard`

Token kontrolü ile korunan sayfadır.  
Kullanıcı burada ürün listesini görüntüleyebilir, yeni ürün ekleyebilir ve mevcut ürünleri silebilir.

---

### Dashboard Özellikleri

- Varsayılan ürün listesi
- DataTable ile tablo gösterimi
- Dialog üzerinden yeni ürün ekleme
- Dropdown ile kategori seçimi
- Silme işlemi için aksiyon sütunu
- İşlem sonucu toast bildirimleri
- Logout butonu

---

### Proje Yapısı

    app/
      api/
        login/
          route.js
        register/
          route.js
      dashboard/
        page.js
      login/
        page.js
      register/
        page.js
      layout.js
      providers.js

---

### Kurulum

    npm install
    npm run dev

---

### Geliştirme Notları

- Bu projede backend tarafı gerçek bir veritabanına bağlı değildir
- Login ve register işlemleri fake API route mantığı ile simüle edilmiştir
- Token yapısı gerçek üretim senaryosu yerine öğrenme ve akış pratiği amacıyla sadeleştirilmiştir
- Route koruması client-side token kontrolü ile gösterilmiştir

---

### Gelecekte Eklenebilecek Özellikler

- Gerçek backend entegrasyonu
- HttpOnly cookie tabanlı auth yapısı
- Refresh token desteği
- Ürün güncelleme işlemi
- Kalıcı veri saklama
- Rol bazlı yetkilendirme
- Server-side route protection
- Form bileşenleri için yeniden kullanılabilir component yapısı

---

## English

### Project Overview

Protected Dashboard App is a frontend application built around user registration, login, and protected dashboard flow.  
It combines modern form handling, schema-based validation, reusable UI components, and a simple token-based session mechanism in a single project.

The application provides a structure where users can register, log in, access a protected dashboard after authentication, and perform basic product-related operations inside that dashboard.

---

### Key Features

- User registration
- User login
- Token-based session flow
- Protected dashboard access
- Product listing
- Add new product
- Delete product
- Form validation
- Toast notifications
- Dialog-based product creation flow

---

### Tech Stack

- **Next.js 16**
- **React**
- **React Hook Form**
- **Zod**
- **PrimeReact**
- **TanStack Query**
- **App Router**
- **Fake API Routes**

---

### Application Architecture

#### Authentication Flow

- User submits the registration form
- Registration is validated through fake API routes
- On successful login, a fake access token is returned
- The token is stored in `localStorage`
- The dashboard checks token existence before access
- If no token exists, the user is redirected to the login page
- On logout, the token is removed and the session ends

#### Form Management

- `react-hook-form` is used for form state management
- `zod` is used for schema-based validation
- Login and registration forms are validated through schemas
- Validation errors are displayed per field

#### UI Structure

- The interface is built with `PrimeReact`
- Main components used:
  - `InputText`
  - `Button`
  - `Dropdown`
  - `Dialog`
  - `Toast`
  - `DataTable`
  - `Column`

---

### Pages

#### `/login`

The page where users sign in with email and password.  
After a successful login, the token is stored and the user is redirected to the dashboard.

#### `/register`

The page where users create a new account.  
It includes name, email, password, and confirm password fields.  
Password matching and other validations are handled with Zod.

#### `/dashboard`

A token-protected page.  
Users can view the product list, add new products, and delete existing products.

---

### Dashboard Features

- Default product list
- Table rendering with DataTable
- Add product flow through Dialog
- Category selection with Dropdown
- Action column for delete operations
- Toast notifications for user feedback
- Logout button

---

### Project Structure

    app/
      api/
        login/
          route.js
        register/
          route.js
      dashboard/
        page.js
      login/
        page.js
      register/
        page.js
      layout.js
      providers.js

---

### Installation

    npm install
    npm run dev

---

### Development Notes

- This project does not use a real database
- Login and registration flows are simulated with fake API routes
- The token structure is simplified for demonstration and practice purposes
- Route protection is demonstrated with client-side token checks

---

### Possible Future Improvements

- Real backend integration
- HttpOnly cookie-based authentication
- Refresh token support
- Product update functionality
- Persistent data storage
- Role-based authorization
- Server-side route protection
- Reusable form component architecture
