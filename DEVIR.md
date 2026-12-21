# Nöbet SOC L1 · Proje devri

## GitHub Pages

https://ahmed-neccar.github.io/nobet-soc-l1/ adresi gh-pages dalının kökünden sunulur. main otomatik yayımlanmaz. Testlerden sonra git fetch origin gh-pages çalıştır. PowerShell ile $tree = git rev-parse HEAD:PWA ve $release = git commit-tree $tree -p FETCH_HEAD -m "PWA güncellemesi" komutlarını sırayla çalıştır. Ardından git push origin "${release}:refs/heads/gh-pages" ile yayımla. Canlı dosyaları ve önbellek sürümünü doğrula.

## 7.0 · SOC inceleme ekranları

routes7 ve view7 dört ayrı sayfa oluşturur. records7, detail7 ve pivot7 ortak kanıtları ve ilişkili kayıtları gösterir. data.soc6.edition alanı olmayan kayıtlar eski bank6 sırasını korur. edition 7 bank6 ve bank7 kullanır. Mevcut şablonları yeniden sıralama. PWA önbelleği 7.0. python test.py --sync ve python offline.py çalıştır.


## 6.0 · SOC simülatörü

room6 ekranı, bank6 şablonları, incidents6 üreticisi ve score6 değerlendirmesi ana HTML içindedir. data.soc6 isteğe bağlıdır. Geçmiş turlar metin olarak saklanır. Açık turun kanıt numaraları seed ve şablon sırasına bağlıdır. Bunları değiştirirken eski eşlemeyi koru. PWA önbelleği 6.0. python test.py --sync dört grubu çalıştırır. python offline.py ile 503 geri dönüşünü denetle.


## 5.0 · 21 Aralık 2026

Ana kaynak SOC-L1.html içinde hub5, weak5, custom5, week5, safety5, finalPage5 ve valid5 eklendi. data.final5 isteğe bağlıdır. Eski anahtar ve mevcut bölümler korunur. Son ders ve dışa aktarma tarihi tarayıcıya özel .day ve .export anahtarlarındadır. Geri yüklemede bu tercihler taşınmaz. Bitirme vardiyası arşivi desk.history kullanır. Yeni mülakat en sona eklendi, eski indeksler değişmedi. Özgün eğitim içeriğini ve bağlantıları koru. Herkese açık depo Ahmed-Neccar/nobet-soc-l1.

Güncel doğrulama için python test.py --sync ve python offline.py çalıştır. Yeni test tests/five.js. Önbellek 5.0. Eski test sayıları tarihsel bilgidir. Özel JSON, Chrome profilleri ve kullanıcı kayıtlarını depoya koyma.


## Yeni sohbete gönderilecek mesaj

Bu ZIP içindeki mevcut Türkçe Nöbet SOC L1 projesini kaldığı yerden sürdür. Önce DEVIR.md, README.md ve Test-raporu.md dosyalarını, ardından SOC-L1.html kaynak kodunu incele. Mevcut uygulamayı temel al. 60 günlük müfredatı, görevleri, ilerlemeyi, notları, videoları, kaynakları ve diğer işlevleri koru. Kişisel JSON yedeğimi istemeden yapay kayıtlarla çalış. Yeni isteğimi aşağıda belirteceğim. Değişiklik yaparsan tek dosyalı sürümü ve PWA sürümünü birlikte güncelle. İlgili testleri çalıştır, hataları düzelt ve gerçekten test ettiğin kapsamı bildir. Güncel uygulamayı, kaynakları, testleri ve devir belgesini bir ZIP olarak teslim et. Yeni bir istek belirtmediysem önce projeyi kısaca tanıt ve bekle.

Yeni isteğim — [Buraya yapmak istediğim değişikliği yazacağım.]

## Proje haritası

- Ana kaynak SOC-L1.html içinde CSS, JavaScript ve ders verileri birlikte bulunuyor. Dosya çift tıklanarak açılır. Derleme veya npm gerekmiyor. Önceki çalışma klasörleri gerekli değil.
- Özgün müfredat metni source içinde, 12 haftalık uyarlama plan içinde. tasks bu plandan üretilir. lessons, prices, turkishURLs, videos ve videoInfo kaynak listelerini ve etiketleri içerir. Kaynak ve video kontrol dosyaları geçmiş denetimleri gösterir.
- Giriş noktaları go, render ve task. Günlük notlar data.days, haftalık veriler data.weeks içinde. data.plus tekrar, kart, sınav, kariyer ve çalışma araçlarını, data.studio laboratuvar, denemeler, mülakat ve profil kayıtlarını tutar.
- data.desk yeni günlük simülasyonları ve vardiyaları saklar. scenarios4 her gün için dört yapay kayıt içerir. Başında yıldız olan iki kayıt beklenen kanıtlardır. expected4 ve options4 seçenekleri, score4 puanı belirler. views4, ribbon4, station4 ve rows4 ekranları oluşturur. queue4 altı vakayı bağımsız vardiya biletlerine bağlar. Günler kodda sıfırdan başlar. Gün sırasını değiştirirsen kayıt eşlemelerini de incele.
- Bu uygulama yerel eğitim simülasyonudur. Gerçek kurum logları veya belediye stajına ait kişisel veri kullanılmaz. Sorgu editörü sınırlı kalıpları işler. Harici videolar ve eğitim siteleri bağlantı gerektirir.

## Kayıtları koruma

Kullanıcının ilerlemesi bu pakette yok. Aynı tarayıcı profilinde localStorage içindeki nobet.soc.v1 anahtarında bulunur. Dosya yolu veya site adresi değişince farklı depolama alanı görülebilir. Kullanıcı güncellemeden önce JSON yedeğini kendi cihazına indirmeli. Geri yükleme mevcut kaydın üzerine yazar. Kullanıcıdan gerçek notlarını veya yedeğini isteme. Hata örneği gerektiğinde yapay veri kullan.

Anahtarı, eski kayıt uyumluluğunu ve sekme çakışması denetimini koru. valid, validPlus, validStudio, valid4, initPlus, startPlus, save, replaceData ve restore işlevlerini incele. Yeni alanları eski kayıtlarda isteğe bağlı kabul et ve güvenli varsayılanlarla başlat. Eski kayıtları sessizce sıfırlama. İşe hazır olma göstergeleri eğitim amaçlıdır. İş veya sertifika garantisi verme.

## Geliştirme ve test

Python 3.10 veya üstü ve Chrome ya da Chromium ile paket kökünde python test.py çalıştır. Gerekirse CHROME ortam değişkenine tarayıcının tam yolunu ata. Betik geçici profillerle çalışır. tests altındaki JS parçalarını canlı sayfaya yapıştırma. Beklenen mevcut sonuçlar DESK PASS 936 + 3 ve DONE 803 + 3 reload. Bunlar önceki iki otomatik test grubudur. Test-raporu.md önceki sürümlerdeki ek kontrolleri de belgeler.

Ana HTML değiştikten sonra python test.py --sync komutu PWA/index.html dosyasını ana HTML ve manifest etiketlerinden yeniden üretir ve iki testi çalıştırır. PWA'ya özel değişiklikler varsa önce eşitleme kodunu gözden geçir. Yeni PWA sürümünde PWA/sw.js önbellek sürümünü güncelle. Ayrıca dar ekranda iki temayı, JSON aktarımını, yeni özelliği ve çevrimdışı davranışı doğrula. Test çalıştıramadığın ortamda bunu açıkça belirt.

Sonraki geliştirici için bu belgeyi ve test raporunu güncelle. Paketlerken tarayıcı profilleri, gerçek öğrenci verileri ve kişisel yedekleri dahil etme.
