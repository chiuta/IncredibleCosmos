# The Incredible Cosmos

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.5 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tamamen çevrimdışı

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında, her bulmaca için prosedürel bir 3B evrenle birlikte 108 kozmik yerçekimi bulmacası.

**Canlı uygulama:** https://chiuta.github.io/IncredibleCosmos/

**2.0.0 sürümündeki yenilik:** *Seviye düzenleyici* — menüdeki “✎ Level editor” düğmesi: hedefi, kuyruklu yıldızı (hız vermek için sürükleyin) ve sabit cisimleri yerleştirin, oyuncunun alacağı nesneleri seçin; **otomatik doğrulama** oyunla aynı fiziği kullanarak deterministik biçimde bir çözüm arar (ardından seviye “Verified” rozeti alır). Bir seviyeyi **kısa bir kod**, bir **bağlantı** veya çevrimdışı üretilmiş bir **QR kodu** olarak paylaşın; alıcı seviyeyi oynayabilir ve gömülü çözümü yerel olarak yeniden denetleyebilir. Özel seviyeler kazanılmış yıldızları asla değiştirmez; “My levels” içine kaydedilebilirler (yalnızca bu cihazda). Zamana karşı mod ve hayalet bu sürümün parçası değildir.

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Yerçekimine dayalı bir bulmaca oyunu: gezegenleri, yıldızları ve diğer nesneleri, yerçekimleri bir kuyruklu yıldızı hedefe yönlendirecek şekilde yerleştirirsiniz. Uygulama, 12 temalı kategoride üç zorluk düzeyiyle (Easy, Medium, Hard) ve birden üçe kadar yıldızlık bir derecelendirmeyle 108 bulmaca içerir. Arayüz Romencedir; görüntülenen başlık “The Incredible Cosmos · 108 Puzzle-uri Cosmice” şeklindedir.

## Oyun nasıl işler

Kuyruklu yıldızı asla siz yönlendirmezsiniz. Ok boyunca yola çıkar ve gerisini yerçekimi yapar — göreviniz, kozmosun küçük bir köşesini, çekiminin yolu hedefe doğru bükeceği şekilde düzenlemektir. **▶ PLAY** düğmesine basın, izleyin, geri alın, yeniden düzenleyin, tekrar deneyin. Ne kadar az nesneye ihtiyaç duyarsanız, o kadar çok yıldız kazanırsınız.

| Nesne | Simülasyonda ne yapar |
|---|---|
| 🪐 Gezegen | Orta düzey yerçekimi (kütle 80, menzil ≈ 75 px). |
| 🌙 Uydu | Zayıf yerçekimi (kütle 20, menzil ≈ 45 px): ince ayarlar için. |
| ⭐ Yıldız | Güçlü yerçekimi (kütle 400, menzil ≈ 130 px). |
| 🕳️ Kara delik | En güçlü yerçekimi (kütle 1200, menzil ≈ 170 px) — ve çok yaklaşırsa kuyruklu yıldızı yutar. |
| 🌀 Girdap | Orta düzey yerçekimi (kütle 150); ayrıca ≈ 85 px içinde kuyruklu yıldızı bir dönüşle yana doğru iter. |
| ⚡ Hızlandırıcı | Yerçekimi yok; içinden geçerken kuyruklu yıldızı hızlandırır. |
| 💥 Bomba | Tek kullanımlık: temas edince patlar ve kuyruklu yıldızı kendinden uzağa fırlatır. |
| 🛡️ Kalkan | Kuyruklu yıldızı ayna gibi yansıtır. |
| 🌀 Solucan deliği A / B | Bir çift: birine giren kuyruklu yıldız, yönünü koruyarak diğerinden çıkar. |

Bir kara delik kuyruklu yıldızı yutarsa ya da kuyruklu yıldız oyun alanından çıkarsa deneme başarısız olur. Her bulmaca her nesneyi sunmaz. *Değerler oyun kodundan alınmıştır (sürüm 2.0.1); bunlar ayar sabitleridir, gerçek astrofiziksel birimler değildir.* Dürüst not: 108 bulmaca aynı mekaniğin varyasyonlarıdır. Depo, her arayüz dili için bir ekran görüntüsü içerir (`screenshot.<lang>.png`).

## Özellikler

- 12 kategoride (Edebi, Felsefi, Eleştirel, Okurlar, Gelecek YZ, NHI, Multi-D, Extra-U, Yıldızsal, Hyper-C, Meta-C, İç) gruplanmış 108 bulmaca; kategoriye göre filtreleme (“All”) ve bir **Search puzzle** alanı: adlarda, alt başlıklarda, hedeflerde, kategorilerde, zorlukta ve mevcut nesnelerde (ör. “wormhole”, “teleports”, “easy”) arama yapar, aksanları yok sayar ve tüm sözcüklerin eşleşmesini gerektirir; sonuç sayısını gösterir.
- Yerleştirilecek nesneler: Gezegen, Uydu, Yıldız, Kara delik, Hızlandırıcı, Bomba, Kalkan, Girdap, Solucan deliği A ve Solucan deliği B (bkz. “Oyun nasıl işler”).
- Bulmacaya göre değişen bir hedef, örneğin “Guide the comet to the target”, “Teleport the comet through the wormhole” veya “As few objects as possible”.
- **▶ PLAY** düğmeleri, 0.5×/1×/2×/4× hızları, **↩** (geri al) ve **↻** (sıfırla) ile simülasyon; kuyruklu yıldızın yörüngesi noktalı bir çizgi olarak görünür.
- Yıldız derecelendirmesi: ne kadar az nesne kullanılırsa o kadar çok yıldız; her bulmaca için en iyi sonuç kaydedilir.
- Her bulmacanın **3D Universe** düğmesi, fareyle veya parmakla döndürülen, fare tekerleğiyle yakınlaştırılan prosedürel bir 3B görünüm (Three.js) açar.
- **Klavye:** oyun ekranında `Tab`, oklar (Shift = büyük adım) bir imleci hareket ettirir, `Enter`/`Space` seçili nesneyi yerleştirir, `1`–`8` nesneyi seçer, `P` = Play, `U` = geri al, `R` = sıfırla; sonuçlar ve eylemler ekran okuyuculara duyurulur (`aria-live` bölgesi).
- Galeri: “▶ Continue: next unsolved” ve “Clear progress” (onayla); yıldızlar bulmacayı çözer çözmez kaydedilir.
- alexio.tf adresine giden bir “📖 The Book” bağlantısı ve destek bağlantıları (Buy Me a Coffee).

## Kullanım kılavuzu

1. Bulmaca listesinden bir kategori seçin veya “Search puzzle” alanına yazın, ardından bir karta tıklayın.
2. Kuyruklu yıldız okun yönünde yola çıkar. Alttaki araç çubuğundan bir nesne seçin.
3. Yerleştirmek istediğiniz yere ekranda tıklayın; yerleştirilmiş bir nesneyi taşımak için sürükleyebilirsiniz.
4. **▶ PLAY** düğmesine basın. Yerçekimi kuyruklu yıldızı saptırır; hedefe (🎯) ulaşırsa kazandınız. Iskalarsanız **↻ Retry** veya **↻** (sıfırla) düğmesine basın.
5. Yerleştirilen son nesneyi geri almak için **↩**, simülasyonu hızlandırmak için hız düğmelerini kullanın.
6. Bulmacanın sonunda kapatın ve bir başkasını seçin; ilerleme (yıldızlar) otomatik olarak kaydedilir.
7. 3B görünüm için kartta **3D Universe** düğmesine basın; döndürmek için sürükleyin, yakınlaştırmak için kaydırın, çıkmak için **✕ Close** düğmesine basın.

## Gizlilik ve ağ

- **Yerel depolama (localStorage):** tek bir anahtar, `incrediblecosmos.progress`; her bulmacada kazanılan yıldızları içerir. Cihazdan asla çıkmaz.
- **Ağ:** React 18 ve Three.js r128 dosyaya dahildir (CDN yok). Uygulama üçüncü taraf sunuculara istek yapmaz ve analitik içermez. alexio.tf ve Buy Me a Coffee bağlantıları yalnızca tıklandığında açılır. Sayfanın CSP ilkesi betiklere yalnızca SHA-256 karmasıyla izin verir (betikler için `'unsafe-inline'` yok) ve bağlantıları `connect-src 'self'` ile kısıtlar (kod denetlendikten sonra ikinci tur denetiminde sıkılaştırıldı: dışarıya istek yok); harici bağlantılar sade çapalardır.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını (yaklaşık 1,1 MB) indirin ve bir tarayıcıda açın; internetsiz çalışır. 3B görünüm için WebGL gerekir.

## Lisans

MIT — LICENSE dosyasına bakın.

## Denetim

Denetim: 2026-10-10 — kodda doğrulandı: `fetch`/`XMLHttpRequest` yalnızca Three.js r128'in kullanılmayan yükleyicilerinde geçer; uygulamanın kodu hiçbir harici kaynağı çağırmaz. Kontrast düzeltmeleri ve “All” düğmesindeki bir biçimlendirme hatası.

## README-kod tutarlılık testi (2.1.0)

`tests/readme-valori.test.mjs`, tarayıcı olmadan ve 8 README'nin tamamında, “Oyun nasıl işler” tablosundaki kütle ve menzillerin (gezegen 80/75, uydu 20/45, yıldız 400/130, kara delik 1200/170, girdap 150/85) `index.html` içindeki sabitlerle eşleştiğini denetler. Oyunun kendisi değişmemiştir.

**Değişmeyenler ve nedeni:** ekran görüntüleri (`screenshot.<lang>.png`) yeniden üretilmedi: bu oturumda kararlı bir WebGL tarayıcısı yok; mevcutlar kalıyor.

## Geçmiş / Değişiklik günlüğü

### 2.1.0 — 2026-10-27
- Oyun mekaniği tablosu için README-kod tutarlılık testi.


### 1.2.7 — 2026-10-23

- Düzeltme: hasarlı bir kayıtlı ilerleme girdisi (`incrediblecosmos.progress` içinde `null`, negatif veya çok büyük yıldız sayısı) başlangıçta tüm ekranı çökertiyordu; ilerleme artık doğrulanıyor (bulmaca başına 0–3 yıldız). `app.json` artık `incrediblecosmos.progress` anahtarını listeliyor. Yeni bir gerileme testi.

### 1.2.6 — 2026-10-23

- Depolama: anahtarlar artık uygulama önekini taşıyor (`incrediblecosmos.progress`, `incrediblecosmos.lang`, `incrediblecosmos.tut`); mevcut veriler başlangıçta eski anahtarlardan (`cosmos108`, `cosmos108:lang`, `cosmos108:tut`) otomatik olarak taşınır ve eski `.fff.json` yedekleri hâlâ içe aktarılır (fff-kit 1.2.0).
- İletişim kutuları: yerel `alert`/`confirm`/`prompt` kutuları, aynı davranışa sahip erişilebilir, çevrilmiş `FFF.dialog` kutularıyla (klavye, odak tuzağı, Escape) değiştirildi (fff-kit 1.2.0).

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu. Uygulamada dokunma hedefleri/metin düzeltildi.

### 1.2.3 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama hırsızlığı (clickjacking) karşıtı koruma.

### 1.2.2 — 2026-10-22
- İlerleme sıfırlanırken tarayıcının engelleyici onayı, çevrilmiş bir modal iletişim kutusuyla değiştirildi (8 dil).
- Mobil: tüm arayüz metni en az 12 px (önceden 6–11 px idi) ve kategori filtresi çipleri daha büyük dokunma hedefleri oldu.

### 1.2.1 — 2026-10-22
- Bulmaca alt başlıkları (yıldız türleri, kategoriler, kısa tanımlayıcılar) artık 8 dilin tümüne çevrildi; önceden her yerde Romence gösteriliyordu.

### 1.1.0 — 2026-10-14
- Yedek kopya ve veri etiketleme (fff-kit).

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösteriliyor (galeri altbilgisi).

### 11 Ekim 2026 (7. tur)
- Düzeltildi: “Search puzzle” yalnızca adlarda arıyordu (ör. “wormhole” 0 sonuç veriyordu); artık alt başlık, hedef, kategori, zorluk ve nesnelerde de arıyor, aksanları yok sayıyor, sonuç sayısı duyuruluyor ve sonuç yoksa bir ileti gösteriliyor. JSX betiğinin CSP karması yeniden hesaplandı.

### 11 Ekim 2026 (6. tur)
- Eklendi: klavyeyle oyun (oklarla imleç, kısayol tuşları), `aria-live` duyuruları, galeride “Continue” ve “Clear progress”; ilerleme yalnızca bulmacadan çıkarken değil, kazanıldığında kaydedilir.
- Güvenlik: `'unsafe-inline'` yerine karmaya göre `script-src` içeren CSP (5 betik).
- Değişmedi: 108 bulmaca aynı mekaniğin varyasyonları olarak kalıyor (yazarın içerik kararı).

### 11 Ekim 2026
- Düzeltildi: 3B arka plan artık taneli kareler göstermiyor; parçacıklar (yıldızlar, bulutsular) artık yerel olarak üretilen yumuşak, dairesel bir sprite kullanıyor.
- Düzeltildi: “How to play” paneli yalnızca ilk açılışta otomatik görünür (localStorage anahtarı `cosmos108:tut`), 8 saniye sonra veya Escape ile kendiliğinden kapanır ve “?” düğmesinden erişilebilir kalır.
- Düzeltildi: işaret noktalı (landmark) yapı (`<main>`, destek için `<aside>`); 1280 ve 360 px'te 0 axe-core ihlali.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Özet

The Incredible Cosmos, 12 temalı kategoride 108 bulmacası olan, tek dosyalık bir yerçekimi bulmaca oyunudur: yerçekimi bir kuyruklu yıldızı hedefine yönlendirsin diye gezegenleri, yıldızları, kara delikleri, hızlandırıcıları, girdapları ve solucan deliklerini yerleştirin ve üç yıldıza kadar kazanın. Her bulmaca ayrıca prosedürel bir 3B evren görünümü sunar. React ve Three.js pakete dahildir; ilerleme localStorage'da tutulur (anahtar cosmos108) ve hiçbir üçüncü taraf sunucuyla iletişim kurulmaz. Arayüz Romencedir. MIT lisansı.
