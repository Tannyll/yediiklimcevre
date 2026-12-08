# Yedi İklim Çevre Danışmanlık — Geliştirme ve Yayın TODO Listesi

## Canlıya Açılmadan Önce (Pre-Launch)
- [ ] **Arama motorlarına açma:** Site içeriği son halini aldığında:
  - `src/app/robots.ts` içinde `disallow: "/"` satırını `allow: "/"` ve `disallow: ["/vega", "/api"]` olarak güncelle.
  - `src/app/layout.tsx` içindeki `robots: { index: false, follow: false }` bloğunu kaldır.
- [x] **Vercel Blob kurulumu:** Canlıda `/vega/projeler`, `/vega/vitrin` ve `/vega/belgeler` ekranlarından doğrudan fotoğraf/PDF yükleme ve mevcut görsellerin Blob CDN’e taşınması tamamlandı.
- [ ] **Gerçek saha fotoğrafları:** Mevcut stok fotoğrafları firmanın kendi saha ve proje fotoğraflarıyla `/vega/vitrin` ve `/vega/projeler` üzerinden değiştir.

## İleride Eklenebilecek İyileştirmeler (Backlog)
- [ ] **İletişim talebi e-posta bildirimi:** `/iletisim` formundan yeni talep geldiğinde Turso kaydına ek olarak `info@yediiklimcevre.com` adresine otomatik e-posta bildirimi (Resend veya kurumsal SMTP).
- [ ] **Mevzuat & Yayınlar kapak görseli:** `articles` tablosuna isteğe bağlı `cover_image` sütunu ve `ArticleEditorForm` içine `ImageUploader` eklenmesi.
- [ ] **Proje ve Mevzuat sıralama kontrolü:** `/vega/projeler` ve `/vega/mevzuat` listelerine `sort_order` yukarı/aşağı taşıma butonları.
- [ ] **Çoklu editör / kullanıcı yönetimi:** Tek admin yerine birden fazla firma çalışanı gerekirse `admin_users` tablosu + rol bazlı yetki + şifre sıfırlama akışı.
- [x] **Belge PDF eki:** Yetki belgeleri (`/vega/belgeler`) için isteğe bağlı PDF/görsel sertifika dosyası yükleme ve ziyaretçi önizleme desteği.
- [ ] **Hizmetler ve Hakkımızda görsellerinin panelden yönetimi:** İhtiyaç duyulursa `site_settings` üzerinden sabit bölüm görsellerini değiştirebilme.
