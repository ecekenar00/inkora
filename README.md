# Inkora

Inkora, amatör ve profesyonel çizerlerin geleneksel ve dijital eserlerini paylaşabildiği, diğer eserleri keşfedip kendi koleksiyonunu oluşturabildiği çok sayfalı ve mobil uyumlu bir web uygulamasıdır.

## Canlı Site (GitHub Pages)
https://ecekenar00.github.io/inkora/

## Özellikler
- Keşfet ve Filtrele: 16 farklı sanat kategorisinde filtreleme ve başlık/etiket bazlı anlık arama.
- Eser Paylaşımı: Sürükle-bırak veya URL ile görsel yükleme, canlı önizleme, etiket ekleme/silme ve kaydetme izni (allowSave) kontrolü.
- Koleksiyon ve Beğeni: Eserleri beğenme ve yıldızlayarak kişisel koleksiyona ekleme (localStorage ile kalıcı saklama).
- İlham Kartı: js/sozler.json dosyasından fetch ile çekilen rastgele sanatçı sözleri.
- Form Doğrulama: Giriş, kayıt, eser paylaşımı, kategori önerisi ve iletişim formlarında JavaScript tabanlı hata ve başarı bildirimleri.
- Mobil Uyumlu Tasarım: Masaüstü, tablet ve mobil ekranlar için responsive Grid/Flexbox düzeni.

## Kullanılan Teknolojiler
- HTML5: Semantik etiketler (header, nav, main, section, article, footer)
- CSS3: CSS Değişkenleri, Flexbox, Grid, Media Queries
- JavaScript (ES6+): DOM manipülasyonu, fetch API, JSON, localStorage, olay yönetimi

## Ekran Görüntüleri

Masaüstü Görünümü

![Ana Sayfa Masaüstü](images/inkora_ana_sayfa1.png)

Mobil Görünümü

![Ana Sayfa Mobil](images/inkora_mobil1.png)

## Geliştirme Süreci ve Karşılaşılan Zorluklar
- Ne yapmak istedim: Çizerlerin eserlerini göz yormayan bir temada sergileyebileceği, sayfa yenilendiğinde bile paylaşılan eserlerin ve kaydedilen koleksiyonun kaybolmadığı etkileşimli bir platform geliştirmek istedim.
- Karşılaşılan zorluklar: Farklı HTML sayfaları arasında ortak veri (eser listesi, beğeniler, koleksiyon) taşımak ve yerel JSON dosyasından veri çekerken hata yönetimi sağlamak başlangıçta sorun çıkardı.
- Nasıl çözdüm: Verileri localStorage üzerinden senkronize eden ortak bir app.js yapısı kurdum, JSON verisi için fetch ile try/catch hata kontrolü ekledim ve mobil ekranlarda taşmaları önlemek için CSS medya sorgularını (@media) düzenledim.

## Kaynakça ve Katkı Beyanı
- Proje tasarımı ve kodlaması Web Programlama dersi kapsamında yapılmıştır.
- Hata ayıklama, kod düzeni ve dokümantasyon süreçlerinde yapay zekâ desteğinden yararlanılmıştır.
