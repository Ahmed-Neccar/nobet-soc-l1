# Nöbet · İşlev kontrolü

## 7.0 · SOC inceleme ekranları

Geçici Chrome profillerinde dört test grubu ve çevrimdışı 503 kontrolü geçti. SOC testinde 18 tür, 6.0 uyumluluğu, dört ekran, iki tema, dar pencere, kaynak filtresi, ortak not ve kanıt, alan adı ve cihaz üzerinden geçişler sınandı. Fiziksel telefon ve gerçek kurum verileri kullanılmadı.


## 6.0 · SOC simülatörü

Chrome geçici profillerinde SOC PASS, FIVE PASS 26 + 1, DESK PASS 936 + 3 ve DONE 803 + 3 reload geçti. tests/soc.js 100 üretim girdisi, iki tema, filtreler, kararlar, çift gönderim, arşiv, kayıt doğrulama, JSON aktarımı ve yarım kalan turu kontrol eder. OFFLINE PASS dört önbellek girdisi ve iki 503 geri dönüşünü doğruladı. Fiziksel telefon ve harici bağlantılar denenmedi.


## 5.0 · 21 Aralık 2026

Chrome geçici profillerinde python test.py ile FIVE PASS 26 + 1, DESK PASS 936 + 3 ve DONE 803 + 3 reload geçti. Yeni kontroller iki temada dar pencere, kayıt sağlığı, derse dönüş, haftalık rapor, hedefli sınav, kısmi vardiya geri yükleme, uygulamalı mülakat, üç düzey, filtreleme, eksik giriş, puan, bozuk kanıt, önizleme iptali ve yeniden açılışı kapsar. PWA ve ana kaynak eşleşti.

python offline.py dört önbellek girdisini ve 503 sırasında kök ile index.html için güncel kodun dönüşünü doğruladı. Fiziksel telefon, harici bağlantılar, gerçek kişisel kayıtlar ve fiziksel yazdırma denenmedi. Aşağıdaki sonuçlar önceki sürümlere aittir.


## Günlük analist ekranları ve vardiya

Son sürüm ayrı Chrome profillerinde, örnek kayıtlar ve yapay veriler kullanılarak test edildi. Gerçek çalışma kayıtlarına erişilmedi.

| Kontrol | Sonuç |
|---|---|
| 60 günlük vaka | Her gün dört ayrıntı, filtreler, sonuç bulunmaması, boş gönderim, rehberli yanlış deneme, notu koruyan tekrar ve analist modunda doğru çözüm geçti. |
| Sorgu alanları | Beş derste geçersiz giriş uyarısı, örnek sorguya dönüş ve sonuç sayısı geçti. Gruplama örneği kontrol edildi. |
| Vardiya | Otomatik ve elle alarm gelişi, öncelik sırasıyla altı bileti sonuçlandırma, karne, rapor, devir, arşiv ve yeni vardiya geçti. |
| Veri | Eski biçimli kayıt, yükseltme kopyası, not, gün, kart, profil, favori, hatalı yedeği reddetme, JSON geri yükleme, vardiyaya dönüş ve yeniden açılış geçti. |
| Dar ekran | 320 CSS pikselinde iki temada 60 ders, kuyruk ve altı bilet olmak üzere 134 görünümde sayfa yatay taşmadı. Geniş tablolar kendi içinde kaydırılabilir. Hızlı filtrelerin sonuç verdiği doğrulandı. |
| Önceki özellikler | 805 stüdyo kontrolü, 3.443 olay kontrolü, 355 ek kontrol, 15 yeniden açma ve çakışma kontrolü, 48 temel kontrol geçti. |
| Çevrimdışı erişim | Yerel HTTP denemesinde dört dosya önbellekte bulundu. Sunucunun 503 yanıtı verdiği iki adreste güncel simülasyon kodu önbellekten alındı. |

Yeni masa ve vardiya testinde 936 kontrol ve yeniden açılışta 3 ek kontrol geçti. Otomatik testler beklenen seçenek ve kanıtlarla uygulamanın tutarlılığını sınar. Üretici ürünleriyle tam eşdeğerlik veya bağımsız uzman incelemesi anlamına gelmez. Fiziksel telefonda kurulum, fiziksel çıktı ve dış bağlantıların güncel erişimi bu turda denenmedi. İndirme ve yazdırma çağrıları test ortamında yakalandı. Önceki sürümlerin test notları aşağıdadır.


## Yeni sürümün testleri

Ayrı Chrome profilinde 802 kontrol ve yeniden açılışta 3 ek kontrol geçti.

- Eski biçimli örnek kayıttan gün, hafta, tarih, kart ve proje verileri taşındı. Yükseltme öncesi kopya, JSON geri yükleme, geçersiz soru numarası ve yarım kalan oturumlar sınandı.
- Sekiz alarmın tümünde filtreler, kanıt seçimi, eksik yanıt engeli, doğru kararlar, puanlama ve yeniden açma denendi. İşletim sistemi ve tarih filtreleri de kontrol edildi.
- 600 soruda seçenek sayısı, farklı seçenekler ve doğru yanıtın bulunması programla kontrol edildi. 12 hafta ve üç ayın soru aralıkları sınandı. 25, 50 ve 100 soruluk oturumlarda değerlendirme, gezinme ve zaman aşımı denendi. Soruların tamamı bağımsız bir uzman tarafından incelenmedi.
- Mülakat bankasındaki tüm sorularda yanıt ve öz değerlendirme kaydedildi. Koç görünümü, hazırlık göstergeleri, genel arama, günlük ve haftalık notlara geçiş, favoriler, profil, tema, hedef ve tam ekran desteklenmediğinde geniş görünüm kontrol edildi.
- Sekiz projede dört biçim için 32 önizleme, indirme çağrısı ve yazdırma içeriği kontrol edildi. Not ekleme tekrarlandığında aynı metnin ikinci kez eklenmediği doğrulandı.
- 320 piksel genişlikte iki temada ana ekranlar yatay taşma üretmedi. Yerel deneme sunucusunda dört dosyanın önbelleğe alındığı ve sunucu 503 yanıtı verdiğinde hem kök adresin hem index.html dosyasının önbellekten döndüğü doğrulandı. Fiziksel telefon kurulumu ve işletim sisteminin yazdırma penceresi sınanmadı.
- Önceki işlevlerin 3.312 olay kontrolü, 355 ek kontrolü, 15 yeniden açma ve çakışma kontrolü ve 48 temel kontrolü geçti. Günlük kaynak, ücret, dil ve video tanımları eski sürümle karşılaştırıldı. Harici siteler yeniden ziyaret edilmedi.


Testler ayrı bir Chrome profilinde yapay verilerle yapıldı. Gerçek çalışma kayıtlarına erişilmedi. Aşağıdaki kontroller düzeltilen sürümde geçti.

| Özellik | Doğrulanan davranış |
|---|---|
| Akıllı tekrar | İlk kayıt, tamamlamayı geri alma, 1/3/7/14/30 günlük takvim, düşük puan sonrası ertesi güne dönüş |
| Sınav | 60 günlük sınav, 300 soruda farklı seçenekler, eksik yanıt kontrolü, cevap sırasının korunması, yanlış defteri |
| SOC simülasyonu | 12 vakada doğru ve hatalı kararlar, notlar, yeniden deneme sırasında önceki puanın korunması |
| Yetkinlik | 10 alanın gösterimi, vaka ve sınav puanları, haftalık özet ve yazdırılabilir 12 rapor |
| Çalışma modu | 60 ve 90 dakikalık akışlar, duraklatma, mola, gün değişimi, not yazarken süre aşımı |
| İngilizce | 300 kartın gösterimi, örnek cümle, zor ve öğrenildi işaretleri |
| Kariyer | 8 proje taslağı, README indirme bağlantıları, 8 mülakat yanıtı, başvuru ekleme ve silme onayı, CV kutuları |
| Gelişim | XP, seri, kazanılmış seri rozeti, takvim geçişi ve hedef ekranı |

## Kayıt ve görünüm

- Eski biçimden geçiş, JSON geri yükleme ve bozuk kayıtların reddi kontrol edildi. Yeniden açılışta günlük ve haftalık notlar, vaka, kart, sınav, proje taslağı, sayaç ve başvuru kayıtları denetlendi.
- Aynı kayıt başka bir sekmede değiştirilmiş gibi davranılarak eski kopyadan yazma ve sıfırlama denendi. Yeni kayıt korundu.
- 375 piksel genişlikte ana görünümler ve kariyer sekmeleri yatay taşma olmadan açıldı. Dört filtre birleşimi 60 günde kontrol edildi.
- Ders içerikleri, video ve kaynak listeleri önceki sürümle karşılaştırıldı. Harici sitelerin güncel erişimi bu testte yeniden ölçülmedi.
- Sayaç testlerinde zaman ileri alındı. İndirme bağlantıları ve yazdırma içeriği denetlendi. Fiziksel yazıcı kullanılmadı.
