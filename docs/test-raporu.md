# Regresyon ve doğrulama raporu

## Gün 9

3 Aralık 2026 · K33-b, E–K köpek ırkları · Ek kural 4

### Android emülatöründe yürütülen testler

Expo Go 58.0.6, Android API 36. Başarısız istek ve gecikme senaryolarında kullanılan geçici test kodu uygulama kaynaklarına eklenmedi.

| Alan | Gözlenen sonuç |
| --- | --- |
| Liste | Canlı Dog CEO yanıtıyla karşılaştırılan 17 E–K ırkının adı, alt ırk sayısı ve satır anahtarı eşleşti. Küçük, büyük ve karışık harfli kısmi sorgular, çevresinde boşluk olan sorgu, boş sonuç ve aramayı temizleme başarılı oldu. Arama yeni API isteği oluşturmadı. Uçak modunda önbellek atlanarak ağ hatası ve yeniden deneme sırasında yükleme görüldü. Bağlantı geri geldiğinde “Tekrar dene” listeyi getirdi. |
| Detay | Liste ve Kaydedilenler doğru ırkı Detay'a iletti. Hound'un yedi ve Greyhound'un iki alt ırkı ile Husky'nin boş alt ırk mesajı doğrulandı. Üç fotoğraf alındı. Geciktirilen Hound isteği Greyhound'a geçildikten sonra bırakıldığında galeri Greyhound'da kaldı. Benzetilen fotoğraf API hatasından sonra yeniden deneme çalıştı. Testte bir görsel geçersiz adrese yönlendirildiğinde diğer iki görsel kaldı. Kayıt ve çıkarma ek fotoğraf isteği oluşturmadı. |
| Kaydedilenler | Uygulama süreci sonlandırılıp uçak modunda yeniden açıldığında Husky, Hound ve Greyhound geri geldi. Hound'un alt ırkları çevrimdışı okunabildi. Onaylanan çıkarmalar Detay'a yansıdı. Hound ve Husky çıkarıldıktan sonra bir sonraki açılışta yalnızca Greyhound geri geldi. Son kayıt çıkarılınca “Henüz kayıt yok” göründü ve boş liste son yeniden açılışta korundu. |
| AsyncStorage yazmaları | Husky'ye hızlıca tekrar basıldığında tek yazma başladı. Geciktirilen yazma sırasında Hound sıraya girdi. Bekleyen düğmeler “İşleniyor…” gösterdi. Kayıtlar yazma başarıyla tamamlandıktan sonra değişti. Çıkarma beklerken iki ekrandaki ilgili düğme kilitliydi. Benzetilen yazma hatasında Husky korundu, Türkçe hata mesajı gösterildi ve düğme yeniden kullanılabildi. |
| Ek kural 4 | Detay ve Kaydedilenler'de hızlı dokunuşlar tek yerel onay kutusu açtı. “Vazgeç”, Android geri tuşu ve kutu dışına dokunma kayıtları korudu. Yalnızca “Çıkar” seçildiğinde depolamaya yazıldı. Onaylanan çıkarmalar süreç sonlandırılıp yeniden açılınca korundu. |
| Küçük ekran | 360 × 640 dp ile başlıklar, sekmeler, Liste'nin son satırına ve Detay'ın üçüncü fotoğrafına kaydırma doğrulandı. |

### Bilgisayarda yürütülen testler

- Gerçek React sağlayıcısı, taklit AsyncStorage ile sınandı. Geciken ilk okuma, eksik anahtar, bozuk JSON, yanlış veri biçimi, geçersiz veya yinelenen kayıtlar ve okuma hatasından sonra yeniden deneme doğrulandı. İlk okuma sırasında yazma olmadı. Sıradaki işlem önceki yazma başarısız olduğunda son başarılı kayıtları temel aldı.
- Örnek API yanıtlarıyla E ve K sınırlarının dahil edildiği, HTTP 503'ün ve geçersiz liste veya fotoğraf yanıtlarının reddedildiği doğrulandı.
- On JavaScript kaynak dosyası ayrıştırıldı. Kullanılmayan içe aktarma, `console` çağrısı veya `debugger` ifadesi bulunmadı.

### Kod incelemesi ve düzeltmeler

- Yazma sürerken yeni dokunuşlar alınabiliyordu. Ortak durum, ırk bazında ilk dokunuşta işlemi kilitler. Diğer ırklar sıraya girebilir. Başarılı veya başarısız sonuç kilidi kaldırır.
- Çıkarma onayı art arda açılabiliyordu. Onay yardımcısı, açık kutu kapanana kadar yeni kutu açmaz.
- Liste'nin ağ hatasından sonra yeniden deneme düğmesi yoktu. “Tekrar dene” eklendi. API doğrulaması boş ve yinelenen alt ırkları ve çevresinde boşluk bulunan ırk adlarını da reddeder.
- Güvenli alan kullanımı, liste ve alt ırk anahtarları, Türkçe hata ve boş durum metinleri ile çalışma anında alınan API verisi incelendi. Tamamlanan Android senaryolarında yinelenen anahtar uyarısı veya işlenmemiş uygulama hatası görülmedi.

### Expo kontrolleri ve kalan sınırlar

- `npx expo-doctor` 19/20 kontrolden geçti. `npx expo install --check` yalnızca Expo 58.1.0 yerine ~58.1.1 yamasını önerdi ve sıfırdan farklı çıkış kodu döndürdü. Android testleri mevcut Expo sürümüyle tamamlandığı için 58.1.0 korundu. [Expo CLI sürüm kontrolü](https://docs.expo.dev/more/expo-cli/#version-validation)
- Hata ayıklayıcı bağlıyken emülatör boyutu değiştirilince Expo Go çalışma zamanı hatası verdi. Boyut uygulamayı açmadan önce ayarlandığında küçük ekran senaryosu başarılı oldu. Fiziksel Android ve iOS cihazları bu oturumun kapsamı dışındaydı.

## Gün 10

4 Aralık 2026 · PatiRehber · Android API 36 ve Expo Go 58.0.6

### Android emülatöründe yürütülen testler

- **Liste.** Canlı Dog CEO yanıtındaki 17 E–K ırkı, adlar ve alt ırk sayıları eşleşti. Küçük ve büyük harfli kısmi arama, boşluklar, eşleşmeyen sorgu ve temizleme ile sayaç sırasıyla 17, 1, 0 ve tekrar 17 gösterdi. Arama ek API isteği oluşturmadı.
- **Detay.** Liste ve Kaydedilenler doğru ırkı Detay'a iletti. Hound'un yedi alt ırkı ve Husky'nin boş alt ırk mesajı görüldü. Üç fotoğraf, benzetilen galeri hatası ve yeniden deneme doğrulandı. Kaydetme, diyalog işlemleri ve çıkarma ek fotoğraf isteği oluşturmadı.
- **Kaydedilenler ve AsyncStorage.** Hound ve Husky kaydedildi. Hızlı dokunuşlar yinelenen kayıt oluşturmadı. Geciktirilen yazmada “İşleniyor…” göründü ve liste başarılı yazmadan sonra değişti. Benzetilen çıkarma hatasında kayıt yerinde kaldı, Türkçe hata metni gösterildi ve yeniden deneme başarılı oldu. Çevrimdışı yeniden açılışta kayıtlar ve Hound'un alt ırkları erişilebilirdi.
- **Ek kural 4.** İki ekranda da tek yerel onay kutusu açıldı. “Vazgeç”, Android geri tuşu ve kutu dışına dokunma kayıtları korudu. Onaylanan Hound ve Husky çıkarmaları tam süreç yeniden başlatmalarından sonra korundu. Sayaç 2'den 1'e, ardından 0'a indi ve “Henüz kayıt yok” yeniden açılışta göründü.
- **Küçük ekran.** Hata ayıklayıcı bağlı değilken çalışan uygulama 360 × 640 dp boyutuna geçirildi. Başlıklar, sekmeler, Liste satırları, Detay'da üçüncü fotoğrafa kaydırma ve Kaydedilenler boş durumu kontrol edildi. Son regresyon oturumlarında React uyarısı veya işlenmemiş uygulama hatası görülmedi.

### Yapılandırma ve bağımlılık kontrolleri

- `npx expo config --type prebuild --json` PatiRehber adını, uygulama simgesini, Android uyarlanabilir simge katmanlarını ve açılış ekranı eklentisini çözdü. Beş PNG dosyasının tümü okunabiliyordu. Ana simge ve üç Android katmanı 1024 × 1024, favicon 48 × 48 piksel. Pati işareti Android maske güvenli alanında kaldı. Bağımsız APK'nin başlatıcı simgesi ve açılış ekranı, APK kurulunca ayrıca doğrulanacak. [Android uyarlanabilir simgeler](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive) [Expo simge ve açılış ekranı](https://docs.expo.dev/develop/user-interface/splash-screen-and-app-icon/)
- Expo 58.1.0'dan 58.1.1'e yükseltildi. Açılış ekranı için SDK uyumlu `expo-splash-screen` 58.0.15 eklendi. `npx expo-doctor` 20/20 kontrolden geçti ve `npx expo install --check` bağımlılıkları uyumlu buldu.
- Araç zincirinde `cross-spawn` uyumlu 7.1.2 sürümüne güncellenince npm denetimindeki kritik bulgu kalktı. Kalan üç orta düzey bulgu için npm, Expo 52.0.49'a geçiş önerdi. Proje SDK 58'de kaldı.

## Gün 11

8–9 Aralık 2026 · PatiRehber Android APK

### Yapılandırma ön kontrolü

- Expo yapılandırmasında PatiRehber adı, SDK 58 ve `com.mohamedalkerdi.patirehber` paket kimliği çözüldü. EAS `preview` profili Android için iç dağıtım APK'sı üretecek şekilde ayarlandı.
- `npx expo-doctor` 20/20 kontrolden geçti. `npx expo install --check` bağımlılık uyumunu doğruladı. `npx expo export --platform android` Android JavaScript paketini başarıyla üretti.

### APK üretimi ve indirme

- APK, 8 Aralık'ta `muho6` hesabının ücretsiz EAS planında `preview` profiliyle `98c2cb16b490593735ea7fbbea3344d067687715` commit'inden üretildi. Android sürümü `1.0.0`, sürüm kodu `1`. [EAS derlemesi](https://expo.dev/accounts/muho6/projects/bsm447-odev-g211210585/builds/50e8bdba-9be8-4b00-af03-ad6380b51345)
- İlk indirmeler zaman aşımına uğradı. 9 Aralık'ta iki tam kopyanın SHA-256 değerleri eşleşti ve Android imza denetimi başarılı oldu. Oturum açmadan yapılan son bağlantı kontrolünde APK'nın ilk 65.536 baytı tam kopyayla eşleşti. Dosya 76.892.127 bayt. SHA-256 `0a0574422626fee473fa36362e9bb7fde03748abca49ac72a9004bed35c83a20`. [APK indirme bağlantısı](https://expo.dev/artifacts/eas/MXaYm9LKmvNAwjm-HGnnooUrQWAAq4ctceUtY-Ssdxs.apk)

### Bağımsız Android kurulum testi · 9 Aralık

- İmzalı APK, Android API 36 emülatörüne `adb install` ile kuruldu. APK içinde JavaScript paketi bulundu. Uygulama Expo Go kapalıyken, Metro dinlemezken ve ADB ters bağlantısı olmadan başlatıcıdan açıldı.
- Kurulu başlatıcıda PatiRehber pati simgesi kırpılmadan göründü. Soğuk açılış kaydında koyu yeşil zemin ve krem pati işareti görüldü.
- Liste'deki 17 E–K ırkı ve alt ırk sayıları canlı Dog CEO yanıtıyla eşleşti. Kısmi ve büyük/küçük harfe duyarsız arama, boşluklar, sonuç bulunamaması ve aramayı temizleme doğrulandı. Detay'da Hound'un yedi alt ırkı ve üç fotoğrafı kontrol edildi.
- Hound kaydedildi. “Vazgeç” seçimi hem Detay'da hem Kaydedilenler'de kaydı korudu. Tam süreç yeniden başlatmasından sonra kayıt görünüyordu. Kaydedilenler'de “Çıkar” onaylandıktan sonra ikinci tam yeniden başlatmada boş durum korundu. Detay'daki “Çıkar” seçimiyle Husky kaldırıldı ve Kaydedilenler aynı durumu gösterdi.
- İlk otomatik testte diyalog kapanırken gönderilen geri tuşu Detay ekranından çıkmadı. Başlıktaki geri düğmesiyle devam edildi ve çıkarma senaryoları tamamlandı.
