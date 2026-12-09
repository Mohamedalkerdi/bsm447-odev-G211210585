# PatiRehber · BSM447

Sakarya Üniversitesi, Mobil Uygulama Geliştirme dönem ödevi.

| | |
| --- | --- |
| Öğrenci numarası | `G211210585` |
| Konu ve varyant | K33-b · E–K ile başlayan köpek ırkları |
| Ek kural | 4 · Silerken onay |
| Kalıcı veri yöntemi | AsyncStorage `2.2.0` |
| Teslim | 15 Aralık 2026, 23.59 · OBİS |

Liste, uygulama açıldığında Dog CEO API'sinden E–K ile başlayan köpek ırklarını alır. Her satırda ırk adı ve alt ırk sayısı görünür. Arama yazdıkça listeyi süzer, büyük/küçük harfi ve sorgunun başındaki veya sonundaki boşlukları yok sayar. Arama alanı temizlendiğinde tüm E–K ırkları yeniden görünür.

Liste ve Kaydedilenler alt sekmelerde yer alır. Her iki ekranda da bir ırka dokununca Detay açılır. Liste'ye dönüldüğünde arama korunur.

Gün 5'te Detay ekranı, seçilen ırkın adını, alt ırk sayısını ve “Alt Irklar” başlığı altında alt ırk adlarını gösterir. Alt ırk yoksa “Bu ırkın alt ırkı bulunmamaktadır.” mesajı görünür. Kaydırılabilir galeri, Dog CEO'nun ırka özel `images/random/3` uç noktasından üç rastgele fotoğraf alır. İstek başarısız olursa ırk bilgileri ekranda kalır ve “Tekrar dene” düğmesiyle istek yenilenebilir. Tek bir fotoğraf yüklenemezse diğer fotoğraflar görünmeye devam eder.

Gün 6'da Detay'dan bir ırk kaydedilebilir veya kayıttan çıkarılabilir. Kaydedilenler ekranı her kaydın adını ve alt ırk sayısını gösterir. Bir kayıt “Çıkar” düğmesiyle silinebilir. Liste boşken “Henüz kayıt yok” görünür.

Gün 7'de ırk adı, alt ırklar ve alt ırk sayısı `@bsm447/saved-breeds` anahtarıyla cihazda saklanır. Uygulama yeniden açıldığında Kaydedilenler ve kayıtlı ırk bilgileri çevrimdışı da kullanılabilir. Fotoğraflar Dog CEO üzerinden yüklenir.

Kaydetme ve çıkarma düğmeleri kayıtlar yüklendikten sonra görünür. Yazma tamamlanınca ekranlar güncellenir. Bir depolama hatasında ekranda Türkçe bir hata mesajı görünür.

Android emülatöründe uygulama süreci üç kez tamamen sonlandırılıp yeniden açıldı. Kayıtların çevrimdışı açılması, bir kaydın silinmesi ve boş listenin korunması doğrulandı.

Gün 8'de ek kural 4 için Detay ve Kaydedilenler ekranlarına çıkarma onayı eklendi. “Emin misiniz?” iletişim kutusunda ırk adı görünür. “Vazgeç” veya kutuyu kapatmak kaydı korur. “Çıkar” onaylandığında kayıt, AsyncStorage yazması başarılı olunca listeden kaldırılır. İki ekrandaki iptal ve onay sonuçları Android Expo Go süreci tamamen sonlandırılıp yeniden açılarak doğrulandı.

Gün 9'da kayıt işlemi sürerken ilgili düğme “İşleniyor…” gösterir ve yeni dokunuşları kabul etmez. Çıkarma onayı bir kez açılır. Liste, bağlantı hatasından sonra “Tekrar dene” ile yeniden yüklenebilir. Yürütülen kontroller ve Expo sürüm uyarısı [regresyon raporunda](docs/test-raporu.md) yer alır.

Gün 10'da uygulama PatiRehber adını ve özgün pati simgesini aldı. Liste aramaya göre görünen ırk sayısını, Kaydedilenler kayıtlı ırk sayısını gösterir. Detay'da ırk özeti, kaydetme düğmesi, alt ırklar ve fotoğraflar ayrı bölümlerde yer alır.

Uygulama gereksinimleri ve geliştirme takvimi [geliştirme planında](docs/gelistirme-plani.md) yer alır.

## Çalıştırma

```sh
npm ci
npx expo start --go
```

Android emülatörü için Expo terminalinde `a` tuşuna basın. Projede `expo@58.1.1` kullanılır ve Android emülatöründe Expo Go `58.0.6` ile doğrulanmıştır. Telefonla çalışırken SDK 58 uyumlu Expo Go kullanın ve telefon ile bilgisayarı aynı ağa bağlayın. Ortak ağ yoksa `npx expo start --go --tunnel` kullanın. Fiziksel iPhone için Expo CLI ve Expo Go'da aynı Expo hesabıyla oturum açın.

Kurulumu ve bağımlılıkları denetlemek için `npx expo-doctor` ve `npx expo install --check` çalıştırın.

## Android APK

PatiRehber'in Android paket kimliği `com.mohamedalkerdi.patirehber`. EAS `preview` profili, Android'e doğrudan kurulabilen bir APK üretir.

[PatiRehber 1.0.0 APK'sını indir](https://expo.dev/artifacts/eas/MXaYm9LKmvNAwjm-HGnnooUrQWAAq4ctceUtY-Ssdxs.apk) · 73,3 MiB

APK'yı Android cihaza veya emülatöre kurup PatiRehber simgesinden açın. Uygulama Expo Go ve Metro olmadan açılır. Irk listesi ve fotoğraflar Dog CEO üzerinden yüklenir. APK, 9 Aralık 2026'da Android API 36 emülatöründe doğrulandı. [Gün 11 test raporu](docs/test-raporu.md#gün-11)

```sh
npx --yes eas-cli@latest build --platform android --profile preview
```

## Ekran görüntüleri ve demo

| Liste | Detay | Kaydedilenler |
| --- | --- | --- |
| <img src="docs/screenshots/liste.png" width="240" alt="Liste ekranı, arama alanı ve alt ırk sayıları"> | <img src="docs/screenshots/detay.png" width="240" alt="Hound detay ekranı, alt ırklar ve köpek fotoğrafları"> | <img src="docs/screenshots/kaydedilenler.png" width="240" alt="Kaydedilenler ekranında Hound, Husky ve Greyhound"> |

Tanıtımda arama, ırk detayı, kaydetme, yeniden açılışta korunan kayıt ve çıkarma onayının iki seçeneği görülür. [Tanıtım videosunu indir (MP4, 50 saniye)](https://github.com/Mohamedalkerdi/bsm447-odev-G211210585/releases/download/day-12-demo/patirehber-demo.mp4)
