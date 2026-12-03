# Gün 9 regresyon raporu

3 Aralık 2026 · K33-b, E–K köpek ırkları · Ek kural 4

## Android emülatöründe yürütülen testler

Expo Go 58.0.6, Android API 36. Başarısız istek ve gecikme senaryolarında kullanılan geçici test kodu uygulama kaynaklarına eklenmedi.

| Alan | Gözlenen sonuç |
| --- | --- |
| Liste | Canlı Dog CEO yanıtıyla karşılaştırılan 17 E–K ırkının adı, alt ırk sayısı ve satır anahtarı eşleşti. Küçük, büyük ve karışık harfli kısmi sorgular, çevresinde boşluk olan sorgu, boş sonuç ve aramayı temizleme başarılı oldu. Arama yeni API isteği oluşturmadı. Uçak modunda önbellek atlanarak ağ hatası ve yeniden deneme sırasında yükleme görüldü. Bağlantı geri geldiğinde “Tekrar dene” listeyi getirdi. |
| Detay | Liste ve Kaydedilenler doğru ırkı Detay'a iletti. Hound'un yedi ve Greyhound'un iki alt ırkı ile Husky'nin boş alt ırk mesajı doğrulandı. Üç fotoğraf alındı. Geciktirilen Hound isteği Greyhound'a geçildikten sonra bırakıldığında galeri Greyhound'da kaldı. Benzetilen fotoğraf API hatasından sonra yeniden deneme çalıştı. Testte bir görsel geçersiz adrese yönlendirildiğinde diğer iki görsel kaldı. Kayıt ve çıkarma ek fotoğraf isteği oluşturmadı. |
| Kaydedilenler | Uygulama süreci sonlandırılıp uçak modunda yeniden açıldığında Husky, Hound ve Greyhound geri geldi. Hound'un alt ırkları çevrimdışı okunabildi. Onaylanan çıkarmalar Detay'a yansıdı. Hound ve Husky çıkarıldıktan sonra bir sonraki açılışta yalnızca Greyhound geri geldi. Son kayıt çıkarılınca “Henüz kayıt yok” göründü ve boş liste son yeniden açılışta korundu. |
| AsyncStorage yazmaları | Husky'ye hızlıca tekrar basıldığında tek yazma başladı. Geciktirilen yazma sırasında Hound sıraya girdi. Bekleyen düğmeler “İşleniyor…” gösterdi. Kayıtlar yazma başarıyla tamamlandıktan sonra değişti. Çıkarma beklerken iki ekrandaki ilgili düğme kilitliydi. Benzetilen yazma hatasında Husky korundu, Türkçe hata mesajı gösterildi ve düğme yeniden kullanılabildi. |
| Ek kural 4 | Detay ve Kaydedilenler'de hızlı dokunuşlar tek yerel onay kutusu açtı. “Vazgeç”, Android geri tuşu ve kutu dışına dokunma kayıtları korudu. Yalnızca “Çıkar” seçildiğinde depolamaya yazıldı. Onaylanan çıkarmalar süreç sonlandırılıp yeniden açılınca korundu. |
| Küçük ekran | 360 × 640 dp ile başlıklar, sekmeler, Liste'nin son satırına ve Detay'ın üçüncü fotoğrafına kaydırma doğrulandı. |

## Bilgisayarda yürütülen testler

- Gerçek React sağlayıcısı, taklit AsyncStorage ile sınandı. Geciken ilk okuma, eksik anahtar, bozuk JSON, yanlış veri biçimi, geçersiz veya yinelenen kayıtlar ve okuma hatasından sonra yeniden deneme doğrulandı. İlk okuma sırasında yazma olmadı. Sıradaki işlem önceki yazma başarısız olduğunda son başarılı kayıtları temel aldı.
- Örnek API yanıtlarıyla E ve K sınırlarının dahil edildiği, HTTP 503'ün ve geçersiz liste veya fotoğraf yanıtlarının reddedildiği doğrulandı.
- On JavaScript kaynak dosyası ayrıştırıldı. Kullanılmayan içe aktarma, `console` çağrısı veya `debugger` ifadesi bulunmadı.

## Kod incelemesi ve düzeltmeler

- Yazma sürerken yeni dokunuşlar alınabiliyordu. Ortak durum, ırk bazında ilk dokunuşta işlemi kilitler. Diğer ırklar sıraya girebilir. Başarılı veya başarısız sonuç kilidi kaldırır.
- Çıkarma onayı art arda açılabiliyordu. Onay yardımcısı, açık kutu kapanana kadar yeni kutu açmaz.
- Liste'nin ağ hatasından sonra yeniden deneme düğmesi yoktu. “Tekrar dene” eklendi. API doğrulaması boş ve yinelenen alt ırkları ve çevresinde boşluk bulunan ırk adlarını da reddeder.
- Güvenli alan kullanımı, liste ve alt ırk anahtarları, Türkçe hata ve boş durum metinleri ile çalışma anında alınan API verisi incelendi. Tamamlanan Android senaryolarında yinelenen anahtar uyarısı veya işlenmemiş uygulama hatası görülmedi.

## Expo kontrolleri ve kalan sınırlar

- `npx expo-doctor` 19/20 kontrolden geçti. `npx expo install --check` yalnızca Expo 58.1.0 yerine ~58.1.1 yamasını önerdi ve sıfırdan farklı çıkış kodu döndürdü. Android testleri mevcut Expo sürümüyle tamamlandığı için 58.1.0 korundu. [Expo CLI sürüm kontrolü](https://docs.expo.dev/more/expo-cli/#version-validation)
- Hata ayıklayıcı bağlıyken emülatör boyutu değiştirilince Expo Go çalışma zamanı hatası verdi. Boyut uygulamayı açmadan önce ayarlandığında küçük ekran senaryosu başarılı oldu. Fiziksel Android ve iOS cihazları bu oturumun kapsamı dışındaydı.
