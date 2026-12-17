# Python For Döngüsü Test Uygulaması

Python `for` döngüsü temel konularını ölçen, şıkları her denemede rastgele karıştıran ve ayrıntılı sonuç analizi sunan 20 soruluk etkileşimli test uygulaması.

## Özellikler

- **20 Temel Python Sorusu**: `range()`, sayaç/toplama, liste ve metin üzerinde gezinme, koşullu döngüler ve geriye sayım konularını kapsar.
- **Soru Kuralları**:
  - Tüm sorular başlangıç seviyesinde ve sadedir.
  - Hiçbir soruda `break` komutu yer almaz.
  - Tüm `print(...)` ifadelerinin içinde yalnızca ekrana yazdırılacak tek bir değişken bulunur (`print(i)`, `print(toplam)` vb.).
- **Rastgele Şıklar**: Her yeni test başlangıcında A, B, C, D şıkları Fisher-Yates algoritmasıyla karıştırılır; isteğe bağlı olarak soru sırası da karıştırılabilir.
- **Çalışma Modları**:
  - **Sınav Modu**: Tüm sorular tamamlandıktan sonra sonuç raporu açılır.
  - **Alıştırma Modu**: Seçim yapıldığı anda doğru/yanlış durumu ve adım adım çözüm gösterilir.
- **Sonuç ve Geçmiş Arayüzü**: Toplam puan, yüzde başarı, konu dağılımı, soru bazlı çözüm incelemesi (Tümü / Doğru / Yanlış / Boş filtreleri), Markdown özet kopyalama ve tarayıcı içi deneme geçmişi.

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi için:

```bash
npm run build
```



