# Geliştirme planı ve gereksinim listesi

Ödev PDF'sinin 1–2. sayfaları genel koşulları, Ek 1'in 5. sayfası öğrenci atamasını, Ek 2'nin 16. sayfası K33 konu kartını ve Ek 3'ün 17–18. sayfaları canlı değişiklik görevlerini açıklar.

## Ödev gereksinimleri

- [x] `G211210585` için K33-b (E–K ile başlayan ırklar) ve ek kural 4 (Silerken onay) atamasını doğrula.
- [x] Expo SDK 58 ile boş JavaScript projesi ve başlangıç ekranı oluştur.
- [x] **Liste.** `useEffect` ve `fetch` ile [Dog CEO ırk listesini](https://dog.ceo/api/breeds/list/all) uygulama çalışırken al. Yanıtın `message` nesnesinde `Object.keys` kullan ve E–K aralığını iki uç dahil süz. API yanıtını proje dosyalarına kopyalama.
- [x] Irk adını ve alt ırk sayısını `FlatList` satırlarında göster. `keyExtractor` için ırk adını kullan.
- [x] `TextInput` ile ırk adına göre anlık, büyük/küçük harfe duyarsız arama yap. Sorgunun başındaki ve sonundaki boşlukları yok say. Eşleşme yoksa “Sonuç bulunamadı” göster ve alan temizlenince tüm E–K ırklarını listele.
- [x] **Navigasyon.** Liste ve Kaydedilenler için React Navigation Bottom Tab kullan. Detay ekranını sekmelerin üstündeki Native Stack üzerinden aç ve seçilen kaydı `route.params` ile al. Liste'ye dönünce arama durumunu koru.
- [x] **Detay.** `https://dog.ceo/api/breed/{ırk}/images/random/3` adresinden üç rastgele fotoğraf iste ve kaydırılabilir galeride göster. Irkın adını, alt ırk sayısını ve alt ırk adlarını göster. Yükleme, hata ve yeniden deneme durumlarını yönet.
- [x] Detay ekranındaki “Kaydet / Kaydedilenlerden çıkar” düğmesini ortak kaydedilenler listesine bağla. Irk adına göre yinelenen kayıtları önle.
- [x] **Kaydedilenler.** Kayıtları `FlatList` ile göster. Satırdan Detay'ı aç, “Çıkar” ile kaydı kaldır ve liste boşken “Henüz kayıt yok” göster.
- [x] Kaydedilen ırkları AsyncStorage ile sakla. Kayıtları uygulama süreci sonlandırılıp yeniden açıldıktan sonra yükle.
- [x] **Ek kural 4.** Detay ve Kaydedilenler'de kayıttan çıkarmadan önce `Alert` ile “Emin misiniz?” sor ve ırk adını göster. “Vazgeç” kaydı korur, “Çıkar” kaydı siler. İki sonucu da uygulamayı yeniden açarak kontrol et.
- [x] `app.json` içinde özgün PatiRehber adı, uygulama simgesi ve Android uyarlanabilir simge katmanlarını tanımla. Yapılandırmayı, SDK uyumunu ve Expo Go açılışını doğrula.
- [x] EAS `preview` ile APK üret, Android emülatörüne kur ve README'ye herkese açık indirme bağlantısını ekle.
- [x] Herkese açık `bsm447-odev-G211210585` deposunda 5 Kasım ile 15 Aralık 2026 arasında en az 10 farklı gerçek günde en az 10 anlamlı commit oluştur.
- [ ] Son teslim commit'ini teslim saatine kadar gönder. `node_modules` depoya girmez.
- [x] README'ye öğrenci numarasını, konu ve varyantı, ek kuralı, kalıcı veri yöntemini, üç ekran görüntüsünü, APK bağlantısını ve üç ekranı gösteren en fazla bir dakikalık kaydın bağlantısını ekle.
- [ ] Projeyi `G211210585_BSM447.zip` olarak paketle. `node_modules` ve `.expo` klasörlerini çıkar. Tek ZIP dosyasını **15 Aralık 2026 saat 23.59'a kadar** OBİS'e yükle.
- [ ] **17 Aralık kontrolü.** Öğrenci numarası 5 ile bittiği için randevu saatini OBİS'ten öğren. Çalışan uygulama, açık VS Code projesi, çalışan Expo sunucusu ve şarj aleti ile hazırlan. Beş dakikalık kontrolde üç ekranı ve yeniden başlatma sonrası kayıtları göster, seçilen bir commit'i kod üzerinden anlat ve kurayla gelen görevi 2,5 dakikada yardımsız yap.

## Uygulama yapısı

`index.js` Expo giriş noktasıdır. `App.js`, gezinme yapısını güvenli alan ve `SavedBreedsProvider` ile sarmalar. `src/navigation/AppNavigator.js` içindeki Native Stack, alt sekmeleri ve Detay ekranını içerir. Liste ve Kaydedilenler, Detay'a ırk nesnesini `route.params.breed` üzerinden iletir. `src/dogApi.js`, liste ve fotoğraf isteklerini doğrular ve E–K filtresini uygular. Detay, alt ırkları gelen ırk nesnesinden okur ve fotoğrafları ayrı bir istekle yükler. Önceki ekranın fotoğraf isteği geç sonuçlanırsa açık olan ekranı güncellemez. Arama durumu Liste ekranında kalır.

`src/context/SavedBreedsContext.js`, `@bsm447/saved-breeds` anahtarındaki JSON listesini uygulama açılırken okur ve doğrular. İlk okuma tamamlanınca değişikliklere izin verir. Her ekleme ve çıkarma son başarılı kaydı temel alır. AsyncStorage yazmaları sırayla tamamlanır ve ekranlar başarılı yazmadan sonra güncellenir. `src/components/SavedBreedsStatus.js`, iki ekranda yükleme ve hata mesajlarını gösterir.

Detay ve Kaydedilenler, çıkarma işlemi için `src/confirmBreedRemoval.js` içindeki ortak `Alert.alert()` yardımcısını çağırır. Yardımcı işlev, seçilen ırkın adını gösterir ve `removeBreed` işlevini yalnızca “Çıkar” onaylandığında çağırır.

Yazma sırasına alınan ırkın kayıt düğmesi “İşleniyor…” gösterir. Aynı ırkın düğmesi işlem tamamlanınca tekrar kullanılabilir. Liste, Dog CEO isteği başarısız olursa “Tekrar dene” ile yeni bir istek başlatır.

## Önerilen çalışma günleri

Tarihler sonraki oturumlar için öneridir. Her commit o gün tamamlanan ve doğrulanan işi içermeli. Bir gün kayarsa kalan tarihleri teslimden önce yeniden planla.

1 Aralık'ta çalışma yapılmadı. Gün 8, 2 Aralık'a alındı.

| Gün | Tarih | Commit kapsamı ve doğrulama |
| --- | --- | --- |
| 1 | 24 Kasım | Expo başlangıç ekranı, kurulum kontrolü ve geliştirme planı. |
| 2 | 25 Kasım | Dog CEO isteği, `Object.keys`, E–K süzgeci ve ırk adı ile alt ırk sayısını gösteren `FlatList`. |
| 3 | 26 Kasım | `TextInput` araması ve liste tasarımı. Expo Go'da harf farkını, kısmi eşleşmeyi, boşlukları, boş sonucu ve listeyi geri getirmeyi doğrula. |
| 4 | 27 Kasım | Expo uyumluluk güncellemesi, Bottom Tab ve Native Stack. Android Expo Go'da Detay parametrelerini, geri dönüşü ve sekmeler arasında Liste durumunu doğrula. |
| 5 | 28 Kasım | Detayda üç rastgele fotoğraf ve alt ırk listesi. Android Expo Go'da Hound, Greyhound ve Husky ile doğrulandı. |
| 6 | 29 Kasım | Ortak kaydedilen ırklar durumu, Detay'da kaydetme ve çıkarma, Kaydedilenler listesi. |
| 7 | 30 Kasım | AsyncStorage ile kalıcı kayıt. Uygulamayı kapatıp aç ve kayıtları kontrol et. |
| 8 | 2 Aralık | Ek kural 4 için iki ekranda da çıkarma onayı. |
| 9 | 3 Aralık | Kayıt sırasında düğme kilidi, tek çıkarma onayı, Liste'de yeniden deneme ve regresyon testleri. |
| 10 | 4 Aralık | PatiRehber adı ve pati simgesi, üç ekranın son düzenlemeleri, Expo 58.1.1 ve Android doğrulaması. |
| 11 | 8–9 Aralık | Ücretsiz EAS `preview` APK'sı, bağımsız Android kurulumu ve başlatıcı simgesi ile açılış ekranı doğrulaması. |
| 12 | 9 Aralık | Kurulu APK'dan üç ekran görüntüsü ve 50,17 saniyelik tanıtım videosu. |
| 13 | Gün 12 sonrası | README bağlantıları ve son teslim ZIP'i. |
| 14–20 | 8–14 Aralık | Canlı kodlama hazırlığı ve Ek 3 görevleriyle prova. |

Provaları geçici bir dalda yap veya prova değişikliklerini teslim sürümüne eklemeden geri al.

## Gün 5 doğrulaması

- Android emülatöründe Expo Go `58.0.6` ile Hound, Greyhound ve Husky için ırka özel `/images/random/3` istekleri ve üç fotoğraf doğrulandı. Hound'da yedi alt ırk, Greyhound'da `indian` ve `italian`, Husky'de boş alt ırk mesajı görüldü.
- Uçak modunda fotoğraf isteği hata mesajı verdi ve ırk bilgisi görünür kaldı. Bağlantı geri geldiğinde “Tekrar dene” üç fotoğrafı yükledi. Tek fotoğraf için HTTP 404 denemesinde diğer iki fotoğraf görüntülendi.
- Geciktirilen Hound yanıtı, Greyhound açıldıktan sonra geldiğinde galeriyi değiştirmedi. Geri dönüşte ve sekme değişiminde arama korundu. E–K listesi, `FlatList` kaydırma, büyük/küçük harf ve boşluklardan bağımsız arama, boş sonuç ve aramayı temizleme doğrulandı.
- `npx expo-doctor` 20/20 kontrolden geçti. `npx expo install --check` bağımlılıkların uyumlu olduğunu doğruladı.

## Gün 6 doğrulaması

- Android emülatöründe Expo Go `58.0.6` ile Husky, Hound ve Greyhound kaydedildi. Yinelenen Husky kayıtları önlendi. Kaydedilenler'den açılan Hound doğru alt ırkları ve üç fotoğrafı gösterdi.
- Detay ve Kaydedilenler üzerinden çıkarma işlemleri iki ekrana da yansıdı. Son kayıt çıkarıldığında “Henüz kayıt yok” göründü. Kaydetme ve çıkarma sırasında yeni fotoğraf isteği oluşmadı.
- E–K filtresi, arama ve geri dönüş doğrulandı. Greyhound için benzetilen fotoğraf isteği hatasından sonra “Tekrar dene” ile üç fotoğraf yüklendi. `npx expo-doctor` 20/20, `npx expo install --check` başarılı.

## Gün 7 doğrulaması

- Android Expo Go `58.0.6` süreci üç kez sonlandırılıp yeniden başlatıldı. İlk açılışta uçak modunda Husky, Hound ve Greyhound geri geldi. Hound'un Detay ekranı yedi alt ırkı ve kayıtlı düğme durumunu gösterdi. İkinci açılışta Hound silinmiş, diğer iki kayıt yerindeydi. Üçüncü açılışta boş liste korundu.
- Hızlı ekleme ve çıkarma işlemleri sırayla yazıldı. Yinelenen kayıt eklenmedi. Benzetilen yazma hatasında ekranda Türkçe uyarı göründü ve son başarılı liste korundu. Sağlayıcı denemeleri eksik kayıt, bozuk JSON, geçersiz satır, geciken başlangıç okuması ve yeniden denenebilen okuma hatasını kapsadı.
- E–K listesi, arama, Detay'a geçiş ve fotoğraf hatasından sonra yeniden deneme doğrulandı. Kaydetme ve çıkarma yeni fotoğraf isteği oluşturmadı. `npx expo-doctor` 20/20, `npx expo install --check` başarılı.

## Gün 8 doğrulaması

- Android Expo Go `58.0.6` süreci dört kez tamamen sonlandırılıp yeniden açıldı. Detay'da “Vazgeç” seçildikten sonra Husky, Hound ve Greyhound korundu. Detay'dan onaylanan Hound ve Kaydedilenler'den onaylanan Husky kaldırıldı. Her iki çıkarma ve son boş liste yeniden açılışta doğrulandı.
- Kaydedilenler ekranında “Vazgeç”, Android geri tuşu ve iletişim kutusunun dışına dokunma, kayıtları korudu ve depolamaya yazmadı. Kaydetme sırasında iletişim kutusu açılmadı.
- Geciktirilen yazma tamamlanana kadar Hound kayıtlı kaldı. Benzetilen yazma hatasında Husky korundu ve “Değişiklik kaydedilemedi. Lütfen tekrar deneyin.” mesajı göründü. Onay işlemi tekrarlandığında kayıt kaldırıldı.
- Canlı Dog CEO yanıtındaki 17 E–K ırkı ve alt ırk sayıları, arama, gezinme, üç fotoğraf ve fotoğraf hatasından sonra yeniden deneme doğrulandı. Onay kutusunu açma, kapatma ve çıkarma işlemleri ek fotoğraf isteği oluşturmadı. `npx expo-doctor` 20/20 kontrolden geçti ve `npx expo install --check` başarılı oldu.

## Gün 9 doğrulaması

Android Expo Go ve bilgisayarda yürütülen regresyon testleri, bulunan sorunlar ve kalan Expo yama sürümü uyarısı [test raporuna](test-raporu.md) kaydedildi.

## Gün 10 doğrulaması

PatiRehber adı ve simge dosyaları çözümlendi. Expo 58.1.1 ile uyumluluk kontrolleri tamamlandı. Sayaçlar, çevrimdışı kayıtlar, çıkarma onayı ve küçük ekran [test raporunda](test-raporu.md#gün-10) doğrulandı. Android başlatıcı simgesi ve açılış ekranı APK kurulumunda kontrol edilecek.

## Gün 11 doğrulaması

APK 8 Aralık'ta üretildi ve 9 Aralık'ta Android emülatörüne kuruldu. Kurulu uygulamanın başlatıcı simgesi ve açılış ekranı doğrulandı. Expo Go ve Metro kapalıyken üç ekran, kayıtların kalıcılığı ve çıkarma onayı sınandı. [Test raporu](test-raporu.md#gün-11) [APK indirme bağlantısı](https://expo.dev/artifacts/eas/MXaYm9LKmvNAwjm-HGnnooUrQWAAq4ctceUtY-Ssdxs.apk)

## Gün 12 doğrulaması

9 Aralık'ta kurulu PatiRehber 1.0.0 APK'sından Liste, Detay ve Kaydedilenler için 1080 × 2400 piksel PNG görüntüleri alındı. 50,17 saniyelik emülatör kaydında arama, Hound'un detayı, kaydetme, uygulama yeniden başlatıldıktan sonra kaydın korunması ve çıkarma işleminin iptal ve onay sonuçları görüldü. GitHub'dan oturum açmadan indirilen video, doğrulanan yerel dosyayla eşleşti. [Ekran görüntüleri](screenshots) [Tanıtım videosu](https://github.com/Mohamedalkerdi/bsm447-odev-G211210585/releases/download/day-12-demo/patirehber-demo.mp4)
