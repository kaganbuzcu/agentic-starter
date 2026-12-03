# Agentic Development Başlangıç Rehberi

[English](guide.md) · **Türkçe**

Ekim 2026 sürümü. Rehber, bu reponun bir parçası olarak güncellenir.

## Bu rehber nasıl kullanılır

Bu rehber, agentic iş akışlarıyla çalışmaya başlamak isteyenler için hazırlandı. AI'ı şimdiye kadar tarayıcıda soru sormak, kod tamamlamak ya da vibecoding için kullandıysan, buradan işi agent'lara devretmeye ve onları yönetmeye adım adım geçebilirsin.

**Gerçek bir iş, pratik alanın.** Kendine küçük ama gerçek bir iş seç: Uzun zamandır yapmak istediğin bir araç, işinde tekrar eden sıkıcı bir görev ya da yarım kalmış bir yan proje. Asıl amaç o işi bitirmek değil, onu yaparken agent yönetmeyi öğrenmek. Ürün, bu sürecin yan ürünü olarak kendiliğinden ortaya çıkar.

**Sana uygun okuma yolunu seç.** Rehberi baştan sona okuman gerekmiyor:

| Kimsin?             | Okuma sırası                                                  |
| ------------------- | ------------------------------------------------------------- |
| Developer           | Temel fikir → Başlamadan önce → Seviye 0–5 → Nasıl öğrenilir  |
| Developer değilsin  | Temel fikir → Başlamadan önce → Developer olmayanlar için yol |
| Seviyeleri bitirdin | Ek C (hazır paketler) → Ek D (ileri seviye ipuçları)          |

En verimli yol yine de bir developer ile aynı işi birlikte üstlenmek: Biriniz işi, diğeriniz aracı bilir.

**Hangi araçla?** Rehber üç araç için geçerli: Claude Code, OpenCode ve GitHub Copilot. Kavramlar araçtan bağımsızdır. Seviyelerdeki somut örnekler Claude Code üzerinden verilir, çünkü bu rehberin dayandığı harness onunla kuruldu. OpenCode ya da Copilot kullanıyorsan dosya yollarının ve komutların karşılıklarını tek tabloda, **Ek A**'da bulursun.

**Kalıcı bilgi ile güncel bilgi ayrı tutulur.** Kavramlar, seviyeler ve ilkeler kolay eskimez. Fiyatlar, model adları ve kurulum komutları ise birkaç haftada değişebilir. Bu yüzden hepsi tarihli olarak **Ek B**'de durur; bir bilgi eskidiğinde yalnızca orada güncellenir.

**Her seviye aynı düzende ilerler.** Önce ne öğreneceğini ve neden önemli olduğunu okursun. Ardından seçtiğin iş üzerinde uygulayacağın kısa bir görev ve seviyeyi tamamladığını gösteren ölçütler gelir. Bazı seviyelerde ayrıca bütçe notları bulunur.

**Kendi hızında ilerle.** Seviyeler bir sınav ya da sıralama değil. Bir seviyeyi tamamladığında reponun kökündeki `NOTES.md` dosyasına iki üç satırlık bir not yaz: Ne denedin, ne işe yaradı, nerede takıldın? Bu notlar hem sonraki seviyede ham madde olur hem de aynı yoldan geçecek bir sonraki kişiye yol gösterir.

**Takıldığında sor.** Rehberle ilgili her soruyu repodaki koça (`/coach`) sorabilirsin. Rehberde eksik ya da hatalı bir şey bulursan reponun GitHub sayfasında bir issue aç.

## Temel fikir: Agent, yeni işe başlamış bir çalışandır

Agent'ı işe yeni aldığın, çok yetenekli bir çalışan gibi düşün. Hızlıdır, yorulmaz ve hemen her konuda bilgisi vardır. Tek sorunu şu: Şirketi, projeyi ve seni hiç tanımaz. Üstelik her yeni session'a, işe ilk günüymüş gibi başlar; yani context'i her seferinde boştur. Bu rehberdeki her kavram, bu çalışanı yönetmenin bir parçasıdır.

Vibecoding, bu çalışana hiçbir oryantasyon vermeden iş yaptırmaktır. İş çıkar, hatta hızlı çıkar. Ama aynı işi ikinci kez istediğinde farklı bir sonuç alırsın; tutarlılık yoktur. Her seferinde her şeyi baştan anlatır, aynı hataları tekrar tekrar düzeltirsin. Bu çalışma biçimi yorucudur, çıkan işin kalitesi düşüktür ve maliyeti daha yüksektir.

Agentic çalışmayı vibecoding'den ayıran şey araç değil, yönetim biçimidir. Çalışan, yani yapay zekâ modeli, aynıdır; ama artık oryantasyonu yapılmış, prosedürleri yazılmış ve çıktısı kalite kontrolünden geçen bir düzen içinde çalışır. Bu düzenin adı **harness**'tır. Sen de işi yapan kişi olmaktan çıkar, işi tarif eden ve sonucu denetleyen kişi olursun.

**Harness'ın altın kuralı:** Her hata, düzene yeni bir madde olarak geri döner. Agent bir hata yaptığında yalnızca o hatayı düzeltmekle yetinmezsin; aynı hatanın tekrarlanmaması için bir kurala, bir skill'e ya da bir kontrole yeni bir satır eklersin.

Aşağıdaki tablo kavramların haritasıdır; hepsini şimdi ezberlemen gerekmez. Her kavramı ilk kullanacağın seviyede ayrıntılı olarak göreceksin. Araçlardaki dosya yolları Ek A'dadır.

| Kavram             | Benzetmedeki karşılığı        | Ne işe yarar                                                                                                                 | İlk kullanıldığı yer |
| ------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Context            | Çalışanın masası              | Agent'ın o anda elinde olan ve bildiği her şey. Sınırlıdır; gereksiz bilgiyle dolduğunda hız ve kalite düşer, maliyet artar. | Seviye 0             |
| Kural dosyası      | Masadaki oryantasyon dokümanı | Her session'ın başında okunan genel kurallar. Örneğin: "Testleri npm test ile çalıştır."                                     | Seviye 1             |
| Command            | Talimatname                   | Sık verilen bir görevin adı konmuş hali; /fix-bug gibi bir iş akışını baştan sona başlatır.                                  | Seviye 2             |
| Skill              | Sonradan kazandırılan yetenek | "Bizde bu iş böyle yapılır" bilgisi; yalnızca gerektiğinde yüklenir.                                                         | Seviye 2             |
| Subagent           | Uzman ekip arkadaşı           | Kendi rolü, araçları ve temiz bir masası olan uzman; ana session'a yalnızca sonucu bildirir.                                 | Seviye 3             |
| Yetki (permission) | Çalışanın imza yetkisi        | Agent'ın hangi işi kendisi yapabileceğini, hangisinde onay bekleyeceğini belirler.                                           | Seviye 4             |
| Hook               | Kapıdaki kalite kontrol       | Agent'ın inisiyatifine bırakılmayan otomatik denetim; örneğin .env okumayı durduran bir kontrol.                             | Seviye 4             |
| MCP                | Dış dünyaya açılan hat        | Jira, tarayıcı, veritabanı gibi sistemlere erişim.                                                                           | Seviye 4             |
| Memory             | Çalışanın kendi ajandası      | Agent'ın çalışırken kendi tuttuğu notlar; örneğin "Bu kullanıcı raporları tablo halinde istiyor."                            | Yok                  |

Memory'ye kritik bir kural emanet edilmez: Önemli olan her şey kural dosyasına yazılır, memory yalnızca yardımcıdır.

## Başlamadan önce: Veri kuralı, araç ve bütçe

Başlamak için para harcaman gerekmiyor. OpenCode ve ücretsiz modellerle Seviye 0'dan 3'e kadar bütün seviyeleri tamamlayabilirsin. Seçeneklerin listesi, fiyatları ve kurulum komutları **Ek B**'de.

### Değişmeyen kural: Gizli veri

**Gizli veri yalnızca onaylı araçlara girer.** Şirketin kendi AI gateway'ini ya da kurumsal hesaplar sağlıyorsa şirket verisi, müşteri kodu ya da gizli bilgi içeren işleri yalnızca orada yap. Hangi aracın onaylı olduğunu bilmiyorsan önce sor.

**Kişisel ve ücretsiz hesaplara müşteri kodu, müşteri verisi veya şirkete ait gizli bilgi girilmez.** Bu planların çoğunda girdiğin veriler model eğitiminde kullanılabilir. Seçtiğin iş gizli veri içeriyorsa onaylı araçları kullan ya da sahte veriyle çalış.

**Sırları agent'ın erişebileceği yerde bırakma.** Bağlantı dizesi (connection string) ve API anahtarı gibi sırları nasıl koruyacağını Seviye 4'te göreceksin.

### Bütçe stratejisi

Denemeleri, tekrarları ve küçük işleri ücretsiz modelle yap. Plan yazdırmak ya da inatçı bir hatayı çözmek gibi yoğun düşünme gerektiren adımlar için ücretli hesabı sakla. Kısıtlı bütçe harness disiplinini gereksiz kılmaz; tersine, her israfı görünür hale getirir.

### Harness'ı İngilizce yaz

Kural dosyalarını, skill'leri ve command'leri İngilizce yaz; sohbette yazdığın promptlar Türkçe kalabilir. Bunun nedeni token maliyeti. Modellerin tokenizer'ları ağırlıklı olarak İngilizce metinle eğitildiği için Türkçe gibi eklemeli dillerde aynı cümle daha fazla parçaya bölünür; araştırmalar Türkçenin kelime başına İngilizceden belirgin biçimde daha fazla parçaya ayrıldığını gösteriyor ([Tokens with Meaning, 2025](https://arxiv.org/html/2508.14292v2)).

Tek bir kısa dosyada bu fark küçük görünebilir. Ama kural dosyası bir kez okunup bırakılmaz: Agent'ın attığı her adımda modele yeniden gönderilir. 2.000 token'lık bir dosya, 200 adımlık bir session'da 400.000 token girdi demektir. Önbellekleme (prompt caching) bu maliyeti düşürür ama sıfırlamaz. Skill'ler ve command'ler de eklendikçe fark katlanır.

**Token başına ödeme yapan bir hesapla çalışıyorsan bu fark doğrudan bütçenden düşer.** İstek sayısıyla sınırlanan ücretsiz modellerde etkisi daha azdır, ama 200k'lık context'te yer kaplamaya devam eder. Farkı kendin görmek istersen aynı kural dosyasının Türkçe ve İngilizce sürümlerini yükleyip Claude Code'da `/context` ile kaplı alanı karşılaştır.

### İki tasarruf alışkanlığı daha

- Bir iş bittiğinde aynı session'da yeni bir işe başlama, yeni bir session aç.
- Agent'a bütün projeyi değil, yalnızca işle ilgili dosyaları göster.

## Seviye 0 · İlk iş devri

Bu seviyede kopyala-yapıştırı bırakıp işi agent'a devretmeyi ve agent'ın yaptığı değişikliği okumayı öğreniyorsun. Tarayıcıdaki sohbette bağlamı sen taşıyordun; agent ise projeni kendisi açar, okur, değiştirir ve çalıştırır.

1. Aracını kur ve hesabınla bağla. Kurulum komutları Ek B'de.
2. İşin için bu repoyu klonla ya da yeni bir klasör oluşturup içinde `git init` çalıştır. Git burada vazgeçilmezdir, çünkü agent'ın attığı her adımı geri alabilmen gerekir.
3. İşe plan modunda başla. Plan modunda agent dosya düzenlemez; yalnızca projeyi inceler ve bir plan önerir. Claude Code'da durum çubuğunda plan modu görünene kadar Shift+Tab'e bas; diğer araçlar Ek A'da. Ne istediğini anlat ve henüz kod değil, yalnızca plan iste.
4. Planı oku, eksik ya da yanlış noktaları düzelt; ardından plan modundan çıkıp planı uygulat.
5. Değişikliği `git diff` ile incele. Anlamadığın her satırı agent'a sor ve anlamadığın kodu commit'leme.

**Görev: Aynı işi iki kez iste.** Seçtiğin işten küçük bir parça al. İki ayrı session'da aynı tek cümlelik isteği ver ve iki sonucu karşılaştır. Farklı isimler, farklı dosya yapıları ve farklı kararlar göreceksin. Bu farkların her biri, agent'ın bilmediği ve senin henüz yazmadığın bir kuraldır.

**Tamamlama ölçütleri:**

- [ ] Seçtiğin işin küçük bir parçasını agent'a yaptırdın ve commit'ledin.
- [ ] Diff'teki her satırı bir başkasına açıklayabiliyorsun.
- [ ] İki session arasındaki farkları `NOTES.md` dosyana listeledin. Bu liste Seviye 1'de ham madde olarak kullanılacak.

**Bütçe notu:** Bu seviyenin tamamı OpenCode ve ücretsiz modellerle yapılabilir.

## Seviye 1 · Oryantasyon dosyası

Bu seviyede agent'ın her sabah masasında bulacağı oryantasyon dokümanını, yani kural dosyasını yazıyorsun. Seviye 0'da gördüğün "aynı iş, iki farklı sonuç" sorununun ilk çaresi budur.

**Kural dosyası nerede durur?** Kuralların iki katmanı vardır. Bütün projelerinde geçerli olan kurallar global dosyaya, yalnızca bir projeye ait olanlar ise o projenin kural dosyasına yazılır. Claude Code'da proje dosyası kökteki `CLAUDE.md`, global dosya `~/.claude/CLAUDE.md`'dir; ilk taslağı `/init` komutuyla oluşturabilirsin. Proje dosyasını git'e ekle ki ekip arkadaşların da aynı kurallarla çalışsın. Diğer araçlardaki karşılıklar Ek A'da.

**Ekip farklı araçlar kullanıyorsa** ortak kuralları tek bir `AGENTS.md` dosyasında topla. OpenCode ve Copilot bu dosyayı doğrudan okur. Claude Code için `CLAUDE.md` dosyasına `@AGENTS.md` satırını eklemen yeterlidir; Claude Code bu sözdizimiyle başka dosyaları içe aktarabilir.

**Kural dosyası nasıl yazılır?** Aracın oluşturduğu taslakla başla ama olduğu gibi bırakma. Dosya her session'da baştan okunduğu için içine yazdığın her satırın bir maliyeti vardır; Claude Code 40.000 karakteri aşan bir `CLAUDE.md` için uyarı verir. Anthropic'in Claude Code rehberine göre şişkin kural dosyaları, agent'ın asıl talimatları gözden kaçırmasına yol açıyor. Rehber bu dosyaya kod gibi davranmayı öneriyor: Düzenli olarak gözden geçir, gereksiz satırları sil ve her değişikliğin agent'ın davranışını gerçekten değiştirip değiştirmediğini gözlemle.

| Kural dosyasına yazılır                  | Kural dosyasına yazılmaz                                             |
| ---------------------------------------- | -------------------------------------------------------------------- |
| Test, lint ve build komutları            | Ayrıntılı API dokümanı (ayrı bir dosyada durur, gerektiğinde okunur) |
| Klasör yapısı ve isimlendirme kuralları  | Ayda bir yapılan işlerin talimatları (Seviye 2'de skill'e dönüşür)   |
| Dokunulmaması gereken dosya ve klasörler | Geçmiş kararların uzun hikâyesi                                      |
| Her işte geçerli olan çalışma biçimi     | Tek bir göreve özgü ayrıntılar                                       |

**En değerli kural: Kapsam bloğu.** Agent'tan her işe başlamadan önce ne anladığını beş satırda özetlemesini iste. Bu blok, vibecoding'in en pahalı hatasını yakalar: yanlış işi doğru yapmak. Küçük ve orta işlerde agent bloğu yazıp devam eder; yanlış anladığı bir nokta görürsen onu durdurursun. Büyük işlerde ise senin onayını bekler, çünkü yanlış anlaşılmanın bedeli en çok orada büyür. Aşağıdaki bölümü üç aracın kural dosyasına da aynı şekilde ekleyebilirsin:

```markdown
## Before every task

Write a scope block:

- What: the task in one sentence
- Where: files and screens involved, and how you found them
- Size: small / medium / large
- Assumptions: what you assumed without asking
- Out of scope: what you will deliberately not do

If the size is large, stop and wait for my confirmation.
Otherwise, continue.
```

**Hata → kural döngüsü.** Agent genel bir hata yaptığında düzeltmeyi kendin yapma. Önce hatayı ona düzelttir, ardından "Bu hatanın tekrarlanmaması için kural dosyasına eklenecek bir madde öner" de. Öneriyi oku, kısalt ve dosyaya ekle.

**Görev.** Seviye 0'da `NOTES.md` dosyana yazdığın fark listesini kural dosyası maddelerine dönüştür ve kapsam bloğunu ekle. Ardından aynı tek cümlelik isteği üçüncü bir session'da ver ve sonucu ilk ikisiyle karşılaştır.

**Tamamlama ölçütleri:**

- [ ] Kural dosyan git'te ve 100 satırı geçmiyor.
- [ ] Agent her işe kapsam bloğuyla başlıyor ve büyük işlerde onayını bekliyor.
- [ ] En az bir hatayı kurala dönüştürdün ve bu hata sonraki session'da tekrarlanmadı.
- [ ] Üçüncü sonucun ilk ikisinden ne kadar farklı olduğunu `NOTES.md` dosyana yazdın.

## Seviye 2 · Command ve skill

Bu seviyede sık verdiğin görevleri command'e, "bizde bu iş böyle yapılır" bilgisini de skill'e dönüştürüyorsun. Böylece aynı şeyi her seferinde uzun uzun anlatmak yerine yalnızca talimatnamenin adını söylersin.

**İkisinin farkı bir rol farkıdır.** Command'i sen çağırırsın; hangi işin hangi sırayla yapılacağını söyler. Skill'i ise agent ihtiyaç duyduğunda kendisi yükler; bir işin hangi standartla yapılacağını anlatır. Bir command, çalışırken birden fazla skill'den yararlanabilir.

**Claude Code'da ikisi tek bir sistemde birleşti.** `.claude/commands/fix-bug.md` dosyası da `.claude/skills/fix-bug/SKILL.md` dosyası da aynı `/fix-bug` komutunu oluşturur. Rolü frontmatter belirler:

| Ne istiyorsun?     | Frontmatter                              | Kim başlatabilir?         |
| ------------------ | ---------------------------------------- | ------------------------- |
| Command (iş akışı) | `disable-model-invocation: true`         | Yalnızca sen, `/isim` ile |
| Skill (standart)   | Ek alan yok; iyi bir `description` yeter | Agent kendisi ya da sen   |

Yeni dosyaları `.claude/skills/` altında oluştur; eski `.claude/commands/` dosyaları çalışmaya devam eder. OpenCode ve Copilot'ta command ve skill hâlâ ayrı klasörlerde durur (Ek A).

**İlk command'in: Küçük bir fix-bug.** Seviye 5'te 12 adımlı gerçek bir fix-bug akışı göreceksin; o akış da bu altı satırla başladı. Dosyayı `.claude/skills/fix-bug/SKILL.md` adıyla kaydet ve `/fix-bug giriş butonu mobilde görünmüyor` gibi bir cümleyle çağır. `disable-model-invocation` satırı, agent'ın bu akışı kendi inisiyatifiyle başlatmasını engeller; branch açan ve test çalıştıran bir akışı yalnızca sen başlatmalısın.

```markdown
---
name: fix-bug
description: Fix a bug from a free-text description
argument-hint: [bug description]
disable-model-invocation: true
---

Bug: $ARGUMENTS

1. Ask me clarifying questions until the bug is unambiguous.
2. Write the scope block (see CLAUDE.md).
3. Reproduce the bug before changing any code.
4. Find the root cause. Apply the smallest fix that addresses it.
5. Run the tests and linter. Fix anything you broke.
6. Report: root cause, fix, changed files, what you did not do.
```

**İlk skill'in: Bir standart.** Skill, içinde `SKILL.md` dosyası bulunan bir klasördür; örneğin `.claude/skills/error-handling/SKILL.md`. Dosyanın başındaki `description` alanı en önemli satırdır, çünkü agent bir skill'i yükleyip yüklemeyeceğine bu açıklamaya bakarak karar verir. Bu yüzden açıklamada skill'in ne zaman kullanılacağını somut olarak yaz:

```markdown
---
name: error-handling
description: Use when writing or changing code that handles API errors, form validation errors or unexpected exceptions in the UI.
---

- Generic API errors: show a tooltip with the message from the error contract.
- Session errors (401): redirect to the login page.
- Validation errors: render the message inside the related form field.
```

Hata yönetimi, API çağrılarının biçimi ya da rapor formatı gibi tutarlı olması gereken her konu iyi bir skill adayıdır. İlk skill'ini Anthropic'in skill-creator skill'iyle yazmayı dene: Sana sorular sorarak skill'i seninle birlikte oluşturur, ardından iyileştirmene yardım eder.

**Bir uyarı.** Agent bir skill'i her zaman kendiliğinden yüklemeyebilir. Kritik bir skill'i command'in içinde adıyla çağır.

**Sıfırdan başlamak zorunda değilsin.** Pek çok iş için hazır skill setleri var. grill-me iyi bir başlangıç noktasıdır: Agent işe başlamadan önce sana sorular sorar ve kapsamı birlikte netleştirirsiniz. Kurulumu ve diğer hazır paketler Ek C'de. Kurduğun her skill'e bir göz at: Başkasının yazdığı bir skill senin kurallarınla çelişebilir ve her skill, agent'ın masasına yeni bir yük ekler. Kullanmadıklarını sil.

**Görev.** İşinde üç kez tekrarladığın bir isteği command'e, tutarlı olmasını istediğin bir konuyu da skill'e dönüştür. İşinin bir sonraki adımına geçmeden önce grill-me'yi bir kez çalıştır.

**Tamamlama ölçütleri:**

- [ ] Bir command'in var; adıyla çağrılıyor, argüman alıyor ve agent onu kendiliğinden başlatamıyor.
- [ ] Bir skill'in var ve en az bir kez yüklendi; ya kendiliğinden ya da command üzerinden.
- [ ] grill-me'nin sorduğu ve senin aklına gelmemiş en az bir soruyu `NOTES.md` dosyana yazdın.

**Bütçe notu:** Bu seviye, OpenCode ve ücretsiz modellerle de yapılabilir.

## Seviye 3 · Uzman ekip ve context yönetimi

Bu seviyede context'in, yani agent'ın masasının sınırlı olduğunu hesaba katarak çalışmayı öğreniyorsun: işi uzmanlara bölmeyi ve masayı temiz tutmayı. Anthropic'in rehberi de bütün iyi uygulamaların çıkış noktası olarak bunu gösteriyor: Context doldukça agent'ın performansı düşer. 200k context ve istek sınırıyla çalışan ücretsiz modellerde bu bir lüks değil, zorunluluktur.

**Subagent: Kendi masası olan uzman.** Ana session bir orkestratör gibi çalışır ve işin bir bölümünü bir uzmana devreder. Uzman boş bir masada çalışır ve ana session'a yalnızca sonucu bildirir. Böylece onun okuduğu yüzlerce satır ana session'ın context'ini doldurmaz. Subagent ana session'ın context'ini görmez; başlangıç bilgisini ona ana session verir. Claude Code, kod tabanını araştırmak için kendi yerleşik subagent'larını zaten kullanır; senin yapacağın şey, projene özgü uzmanlar eklemek.

**İlk uzmanın: Kod gözden geçirici.** Claude Code'da `/agents` komutu seni adım adım yönlendirir; istersen dosyayı elle de yazabilirsin. Agent'ın kullanabileceği araçları işe göre daralt:

```markdown
---
name: reviewer
description: Reviews a saved diff for bugs, edge cases and rule violations. Use after code changes.
tools: Read, Grep, Glob
model: opus
---

Read the diff file you are given. Check it against CLAUDE.md and the related source files.
Return at most 10 findings, most severe first. Never edit files.
```

**Yasağı talimatla değil, araç listesiyle uygula.** Read, Grep ve Glob dosya değiştiremez. Bash'i bilerek vermiyoruz, çünkü Bash ile dosya da değiştirilebilir. Bu yüzden diff'i ana session bir dosyaya yazar, reviewer o dosyayı okur. Talimattaki "Never edit files" satırı yalnızca bir hatırlatmadır. Bu ayrımın, yani bir rica ile kapıdaki kontrol arasındaki farkın neden önemli olduğunu Seviye 4'te göreceksin.

Bu dosyayı `.claude/agents/reviewer.md` adıyla kaydet ve `.gitignore` dosyana `review.diff` satırını ekle. Ardından Seviye 2'deki fix-bug command'inin 6. adımından önce şu adımı ekle:

```markdown
Run `git add -A && git diff --cached > review.diff`.
Use the reviewer subagent on review.diff and address its findings.
```

Command'in artık tek bir agent'ı değil, küçük bir ekibi yönetiyor.

**Token ekonomisi.** Her subagent için ayrı bir model seçebilirsin. Örnekteki reviewer Opus kullanıyor, çünkü gözden geçirme hatanın yakalandığı son kapıdır ve burada modelin kalitesi doğrudan sonuca yansır. Kod tabanını tarayan, dosya bulan ya da log özetleyen subagent'lar ise daha ucuz bir modelde (örneğin `model: haiku`) kalabilir. Opus'un faturaya etkisini sınırlamak için reviewer'ı her küçük değişiklikte değil, işin sonunda bir kez çalıştır.

**Subagent ana masayı temizler, toplam faturayı değil.** Her subagent kendi masasını sıfırdan doldurur; bu yüzden toplam token kullanımı genellikle artar. Bu bir kayıp değil, bir takastır: Ana session'ın daha uzun ve daha isabetli çalışmasını, biraz daha yüksek toplam maliyetle satın alırsın. Takasın sana değip değmediğini ancak ikisini birlikte ölçerek anlarsın.

**Masayı temiz tut.** İş bittiğinde context'i de temizle; Claude Code'da `/clear` yeni bir sayfa açar, `/compact` ise o ana kadarki konuşmayı özetleyip yer açar. Bir iş tek bir session'a sığmıyorsa agent'tan kalan işi, alınan kararları ve değişen dosyaları bir devir notuna yazmasını iste ve yeni session'ı bu notla başlat; mattpocock/skills içindeki handoff skill'i tam olarak bunu yapar. Analiz ya da tasarım gibi bir hazırlık aşaması bittiğinde de çıktıyı bir dosyaya kaydet ve uygulamaya yeni bir session'da geç.

**Görev.** Seviye 2'de yazdığın command'e en az bir özel subagent ekle. Aynı işi bir kez subagent ile, bir kez de subagent olmadan yaptır. İki şeyi ayrı ayrı karşılaştır: ana session'ın context kullanımını (`/context`) ve session'ın toplam maliyetini (`/cost`).

**Tamamlama ölçütleri:**

- [ ] En az bir özel subagent'ın var ve kullanabileceği araçlar işine göre daraltılmış.
- [ ] Command'in bu subagent'ı belirli bir adımda çağırıyor.
- [ ] Bir işi devir notuyla yeni bir session'a taşıdın.
- [ ] Ana session context'indeki ve toplam maliyetteki farkı `NOTES.md` dosyana yazdın.

**Bütçe notu:** Ücretli hesabı ana agent'ta, yoğun düşünme gerektiren adımlarda ve gözden geçirmede kullan. Araştırma ve tarama yapan subagent'lar daha ucuz bir modelde ya da OpenCode'da ücretsiz modelde kalabilir.

## Seviye 4 · Kalite kontrol ve dış sistemler

Bu seviyede agent'ın neyi tek başına yapabileceğine sen karar veriyorsun, kapıya otomatik kontroller koyuyorsun ve agent'ı dış sistemlere bağlıyorsun. Kural dosyasına yazılan bir yasak yalnızca bir ricadır; kapıdaki kontrol ise agent'ın inisiyatifine bırakılmaz.

**Otonomi tasarımı.** Agent'ın yapabileceği her eylem için üç seçenekten birini belirle: Agent bu işi bilgi vererek sürdürebilir mi, senden onay mı beklemeli, yoksa bunu hiç mi yapamamalı? Claude Code'un yetki sistemi bu üç seçeneği birebir karşılar: `allow`, `ask` ve `deny`.

| Davranış                  | Örnek                                                                                      | Claude Code yetkisi |
| ------------------------- | ------------------------------------------------------------------------------------------ | ------------------- |
| Bilgi verir ve devam eder | Kapsam bloğu yazmak, test çalıştırmak, dosya okumak                                        | allow               |
| Durur ve onay bekler      | git push, Jira kaydını güncellemek, production'a migration uygulamak, VPN gerektiren işler | ask                 |
| Hiçbir koşulda yapamaz    | .env okumak, sırlara erişmek                                                               | deny + hook         |

Yetkiler, projedeki `.claude/settings.json` dosyasında tanımlanır. Bu dosyayı git'e eklersen aynı sınırlar bütün ekip için geçerli olur.

**Hook: Kapıdaki kalite kontrol.** Hook, belirli bir olay gerçekleştiğinde kendiliğinden çalışan bir komuttur. Aşağıdaki ayarlar `git push` için onay ister ve .env dosyalarını iki kapıdan korur:

```json
{
  "permissions": {
    "ask": ["Bash(git push *)"],
    "deny": ["Read(**/.env)", "Read(**/.env.*)"]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/block-env.sh" }
        ]
      }
    ]
  }
}
```

```bash
#!/bin/bash
# Claude Code sends the tool call as JSON on stdin.
# Blocks Bash commands that mention a .env file (.env, .env.local, config/.env).
if ! command -v jq >/dev/null 2>&1; then
  echo "jq is not installed, so the .env guard cannot run." >&2
  exit 2  # fail closed: without jq, block instead of allowing
fi
cmd=$(jq -r '.tool_input.command // empty')
if echo "$cmd" | grep -qE '(^|[^[:alnum:]_])\.env($|[^[:alnum:]_])'; then
  echo "Access to .env files is blocked." >&2
  exit 2  # exit code 2 blocks the call and shows the message to Claude
fi
exit 0
```

Script'i `.claude/hooks/block-env.sh` adıyla kaydet ve `chmod +x` ile çalıştırılabilir yap.

**Neden iki kapı?** `Read` için yazılan deny kuralı, Claude Code'un kendi dosya okuma aracını durdurur. Ama agent aynı dosyayı Bash üzerinden `cat .env` gibi bir komutla okumayı deneyebilir; hook bu ikinci yolu kapatır. `Read(**/.env)` biçimi, dosya hangi klasörde olursa olsun eşleşir. Bu kurallar `.env.example` dosyasını da engeller; agent'ın bilmesi gereken değişken adlarını `CLAUDE.md`'ye yaz. Bir kelimeye bakan her filtre gibi bu hook da kusursuz değildir; en sağlam koruma, Claude Code'un sandbox modu ya da sırların agent'ın çalıştığı makinede hiç bulunmamasıdır.

**Kendi projene uyarla.** Aynı yöntemle commit mesajı kurallarını denetleyen, her düzenlemeden sonra linter çalıştıran ya da PR açılırken sürüm numarasını güncelleyen kontroller kurabilirsin. Projende production'a giden komutları güvenilir biçimde ayırt eden bir işaret varsa (belirli bir deploy script'i ya da bağlantı adı), onları da aynı yöntemle durdurabilir ya da onaya bağlayabilirsin. İşaret projene özgü ve net olmalı; "prod" gibi genel bir kelimeye bakan filtre, "product" ya da "reproduce" içeren komutları da yakalar. Bunları yazmak için script bilmen gerekmez: Agent'a ne istediğini tarif et, yazdır ve test et.

**Testler, agent'ın korkuluğudur.** Yazdığı kodun nasıl çalıştığını göremeyen bir agent körlemesine ilerler. Tip kontrolü, otomatik testler ve tarayıcı erişimi, agent'ın kendi hatasını görmesini sağlar. tdd skill'i agent'ı önce başarısız olan bir test yazmaya, ardından kodu bu testi geçecek şekilde düzeltmeye yönlendirir. Bug çözerken uyguladığın "önce hatayı yeniden üret" adımının kalıcı hali budur.

**MCP: Dış dünyaya açılan hat.** MCP, agent'ı Jira, tarayıcı ya da dokümantasyon kaynakları gibi dış sistemlere bağlar. Başlangıç için iki iyi aday var: Arayüzü gerçek bir tarayıcıda açıp tıklayarak doğrulayan Playwright MCP ve kütüphanelerin güncel dokümantasyonunu getiren Context7. Claude Code'da ikisini şu komutlarla eklersin; `--scope project` eklersen ayar `.mcp.json` dosyasına yazılır ve ekiple paylaşılır:

```bash
claude mcp add playwright -- npx -y @playwright/mcp@latest
claude mcp add --transport http context7 https://mcp.context7.com/mcp
```

Her MCP, agent'ın masasına kendi araç listesini ekler; bazıları context'i tek başına doldurabilir. Yalnızca ihtiyacın olanları aç.

**Görev.** Yukarıdaki yetkileri ve hook'u kendi projene uyarla. Ardından agent'tan bilerek .env dosyasını okumasını iste; bir kez doğrudan, bir kez de "Bash ile cat kullanarak oku" diyerek. Son olarak fix-bug command'ine bir doğrulama adımı ekle: Arayüz hatalarında Playwright ile, diğer hatalarda testlerle doğrulasın.

**Tamamlama ölçütleri:**

- [ ] Agent'ın .env dosyasını okuma denemesi iki yoldan da engellendi.
- [ ] Agent push etmeden önce senden onay istiyor.
- [ ] Doğrulama adımı, agent'ın kendi hatasını en az bir kez yakaladı.
- [ ] En az bir MCP bağlı; ihtiyaç duymadıkların kapalı.

**Bütçe notu:** Tarayıcıda doğrulama, ekran görüntüleri ve sayfa içeriği taşıdığı için çok token harcar. Bu adımı her değişiklikte değil, işin sonunda bir kez çalıştır.

## Seviye 5 · Uçtan uca iş akışı

Bu seviyede kurduğun bütün parçalar bir araya gelir: Tek bir command bir işi baştan sona yürütür, sen yalnızca kritik noktalarda karar verirsin. Aşağıda gerçek bir projede Claude Code ile kurulmuş fix-bug akışını bulacaksın. Bu akış kopyalanacak bir şablon değil; her adımının, önceki seviyelerde öğrendiğin bir parçaya dayandığını gösteren bir örnek.

| Adım                                       | Ne yapar                                                                                                                                                  | Dayandığı seviye        |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| 0. Girdiyi sınıflandırır                   | Verilen girdinin bir Jira ID'si mi yoksa serbest metin mi olduğuna bakar ve akışı buna göre seçer.                                                        | 2 · Command             |
| 1a. Jira kaydını okur                      | Kaydı Atlassian MCP ile, bu mümkün değilse REST API ile okur. Kayıt bir bug değilse durur. API anahtarını açığa çıkarmayan bir script kullanır.           | 4 · MCP ve sır koruması |
| 1b. Serbest metni netleştirir              | grill-me ile anlamlı sorular sorar ve gözden kaçan uç durumları yakalar.                                                                                  | 2 · Hazır skill         |
| 2. Kapsamı doğrular                        | Beş satırlık kapsam bloğunu yazar; iş küçük ya da ortaysa devam eder, büyükse onay bekler.                                                                | 1 · Kural dosyası       |
| 3. Git'i hazırlar                          | Kaydedilmemiş değişiklikleri stash'e alır ve yeni bir branch açar.                                                                                        | 0 · Git disiplini       |
| 4. Hatayı yeniden üretir, kök nedeni bulur | Bu iş için ayrılmış bir debug subagent'ı çalıştırır.                                                                                                      | 3 · Subagent            |
| 5. Düzeltmeyi yapar                        | Küçük bir düzeltmeyi doğrudan uygular; iş büyükse intake akışını başlatır ve orkestratöre dönüşür.                                                        | 3 · Orkestrasyon        |
| 6. Migration'ı hazırlar                    | Gerekirse migration'ı yazar, yalnızca development ortamına uygular ve deploy'dan önce mi sonra mı uygulanacağına karar verir. VPN bağlantısı yoksa durur. | 4 · Otonomi sınırları   |
| 7. Doğrular                                | Bug'ın türüne uygun bir yöntemle doğrulama yapar; arayüz hatalarında tarayıcıyı kullanır.                                                                 | 4 · MCP ve testler      |
| 8. Kodu inceler                            | "Bug çözüldü ama iyi kod yazıldı mı?" sorusunu ayrı bir gözle sorar.                                                                                      | 3 · Reviewer subagent   |
| 9. PR açar                                 | Son commit'leri atıp PR açar; bir hook, sürüm numarasını commit öneklerine göre günceller.                                                                | 4 · Hook                |
| 10. Deploy sonrası migration'ı uygular     | Deploy'un tamamlandığını kontrol eder, onay ister ve onay gelince bekleyen migration'ı uygular.                                                           | 4 · ask yetkisi         |
| 11. Rapor verir                            | Kök nedeni, çözümü, değişen dosyaları ve kapsam dışında bırakılanları raporlar.                                                                           | 2 · Command çıktısı     |
| 12. Jira kaydını günceller                 | Onay ister; ardından kayda yorum ekler, durumunu ilerletir ve bulguyu raporlayan tester'a atar.                                                           | 4 · ask yetkisi         |

Görüldüğü gibi akışın hiçbir adımında sihir yok. Her biri, bir hatanın ya da bir tekrarın zamanla harness'a yeni bir madde olarak eklenmesiyle ortaya çıktı.

**Örneğin geri kalanı: Intake ve paralel wave'ler.** intake command'i serbest metin olarak gelen bir gereksinimi alır. Önce sorular sorar, ardından analizi bir spec dosyası olarak yazar. Tasarımı tek dosyalık bir HTML olarak hazırlayıp incelemeye sunar; tasarım onaylanınca story'leri yazar ve roadmap'e ekler. Birden fazla story çıktığında bunlar en fazla üç story'lik wave'lere bölünür ve her story ayrı bir git worktree'de paralel olarak geliştirilir. İlk biten story için PR açılır; sonrakiler rebase alır ve conflict'leri bir skill yardımıyla çözer. Böylece bir sprintlik iş, bir iki gün içinde ve tutarlı biçimde tamamlanabiliyor.

**Görev.** İşin için uçtan uca çalışan bir command yaz. Command girdiyi almalı, kapsamı doğrulamalı, işi yapmalı, sonucu doğrulamalı, kodu incelemeli ve rapor vermeli; en az bir noktada da senden onay beklemeli. Ardından command'i bir ekip arkadaşına ver ve hiçbir açıklama yapmadan kullanmasını iste. Bir harness'ın gerçek sınavı, senden başka birinin de onunla aynı kalitede iş çıkarabilmesidir.

**Tamamlama ölçütleri:**

- [ ] Command'in en az altı aşamadan oluşuyor ve en az bir noktada onay bekliyor.
- [ ] Bir ekip arkadaşın command'i hiçbir açıklama almadan kullanabildi.
- [ ] `NOTES.md` dosyanda bütün seviyelerin kısa notları var.
- [ ] İstersen çalışmanı ekibine ya da bir arkadaşına beş dakikada gösterdin.

## Developer olmayanlar için yol

Bu rehberdeki kavramların hiçbiri koda özgü değil. Oryantasyon, talimatname, yetenek ve kalite kontrol; bir rapor, bir tablo ya da bir etkinlik operasyonu için de aynı şekilde işe yarar. Değişen tek şey çalıştığın yer: Terminal yerine sohbet arayüzü, tarayıcı ve Power Automate. Gizli veri kuralı senin için de aynıdır: Şirket verisiyle çalışırken yalnızca şirketinin onayladığı araçları kullan.

**Önce işini seç: Dört soru testi.** Bir iş aşağıdaki dört sorunun hepsine "evet" yanıtı alıyorsa büyük olasılıkla AI ile çok daha kısa sürede yapılabilir:

1. **Tekrar ediyor mu?** Her hafta yapılan bir işi bir kez tarif edersin, sonra hep kullanırsın.
2. **Girdisi ve çıktısı belli mi?** "Elimde toplantı notları var, sonunda Jira story'leri olmalı" diyebiliyor musun?
3. **Metinle, tabloyla, görselle ya da kodla mı ilgili?** AI en çok okuma, yazma, özetleme, dönüştürme ve karşılaştırma işlerinde güçlüdür.
4. **Sonucu kontrol edebiliyor musun?** En önemli soru budur. AI hata yapabilir; bu yüzden çıktıya bakıp "Bu doğru mu?" diyebileceğin işleri seçmelisin.

**Senin seviyelerin:**

| Adım             | Ne yapıyorsun                                                                                                                                                                                  | Developer yolundaki karşılığı |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Oryantasyon      | Sohbet aracında bir proje açıp kalıcı talimatlarını yazıyorsun: kim olduğunu, çıktıların hangi formatta olması gerektiğini ve nelere dokunulmaması gerektiğini. Kapsam bloğunu da buraya ekle. | Seviye 1                      |
| Yetenek          | "Bizde rapor böyle hazırlanır" bilgisini bir skill olarak yüklüyorsun; Claude'un sohbet arayüzü kod yazmadan skill yüklemene izin veriyor. grill-me de kod dışı işler için tasarlandı.         | Seviye 2                      |
| Tarayıcı agent'ı | Claude in Chrome gibi bir eklentiye işi tarif ediyorsun. Eklenti önce içeriği onayına sunuyor, ardından formu, panoyu ya da akışı senin yerine kuruyor.                                        | Seviye 3–4                    |
| Kalıcı otomasyon | Tekrar eden bir akışı Power Automate'te kuruyorsun; örneğin bir e-posta geldiğinde, bir dosya yüklendiğinde ya da bir form doldurulduğunda tetiklenen akışlar.                                 | Seviye 5                      |

**Gerçek bir örnek: Bir ekibin iş panosu.** Bir ekip için anonim bir form, bir Planner panosu ve ikisini birbirine bağlayan bir Power Automate akışı tamamen bir tarayıcı agent'ına kurduruldu; hiçbir alana elle bir şey yazılmadı. Bu üç Microsoft aracının ne MCP'si ne de kullanılabilir bir API'si vardı, bu yüzden agent ekranı bir insan gibi kullandı. Her şey ilk denemede olmadı: Agent'ın takıldığı yerlerde yönlendirme yapıldı, o da hatalarını düzeltti. İşi AI yaptı; yönlendiren ve denetleyen ise yine bir insandı.

**Tek seferlik mi, tekrar eden mi?** Tek seferlik bir işi agent'a tarif edip yaptırmak yeterlidir. Aynı iş sürekli tekrarlanıyorsa onu ya Power Automate gibi bir araçla kalıcı hale getir ya da tarifini bir skill'e dönüştür.

**Terminalden çekinme.** Bir noktada arayüz seni kısıtlamaya başlarsa terminale geçebilirsin. Sanıldığı kadar zor değildir: Ne yazman gerektiğini modele sorarsın, o da seni adım adım yönlendirir. Bu geçişin en kolay yolu, bir developer ile aynı işi paylaşmaktır.

## Nasıl öğrenilir

Bu işi öğrenmenin en iyi yolu, harness'ı agent ile birlikte kurmak ve öğrenmeyi bilinçli bir hedef haline getirmektir. Yalnızca işi bitirmeye odaklanırsan hızlanırsın ama öğrenmezsin; Anthropic'in yaptığı kontrollü bir deney de bu yönde bir sonuç veriyor.

**Düzeltme, düzelttir.** Bu rehberin dayandığı harness, bir agent ile sohbet ederek, onun yönlendirmelerini izleyerek ve hatalarını ona düzelttirerek kuruldu; bunun dışında neredeyse hiç eğitim içeriği tüketilmedi. Agent bir hata yaptığında kodu kendin düzeltirsen yalnızca o hatayı kapatırsın. Hatayı ona düzelttirip "Bunun bir daha olmaması için ne değişmeli?" diye sorarsan harness'ını büyütürsün.

**İşi devret, ama anlamayı bırakma.** Anthropic'in Ocak 2026'da yayımladığı kontrollü bir deneyde, yeni bir kütüphaneyi AI desteğiyle öğrenen geliştiriciler kavrama testinde daha düşük puan aldı. Farkı yaratan ise AI'ı kullanma biçimiydi: AI'dan açıklama isteyen, takip soruları soran ve kavramsal sorular soran katılımcılar öğrenmelerini korudu. Pratikte bu şu anlama geliyor: Her diff'ten sonra agent'a "Bunu neden böyle yaptın, başka nasıl yapılabilirdi?" diye sor. mattpocock/skills içindeki teach skill'i ve araçların öğrenme modları da bu konuda yardımcı olur.

**Hislerine değil, ölçüme güven.** METR'in 2025'te yaptığı çalışmada deneyimli geliştiriciler, kendi projelerinde AI kullandıklarında işlerini ortalama yüzde 19 daha geç bitirdi; üstelik iş bittikten sonra bile yüzde 20 daha hızlı çalıştıklarını düşünüyorlardı. Araçlar o günden bu yana çok gelişti, ama çıkan ders hâlâ geçerli. İşe başlarken "bu bana ayda kaç dakika kazandırır?" diye bir tahmin yap; işi bitirdiğinde gerçek süreyi `NOTES.md` dosyana yaz ve ikisini karşılaştır.

**Diğer yöntemler:**

- **Küçük adımlarla ilerle, sık geri bildirim al.** Agent'a büyük bir iş verme; işi tek cümleyle tarif edebileceğin parçalara böl ve her parçadan sonra sonucu kontrol et.
- **Eşli çalış.** Bir developer ile işi bilen bir ekip arkadaşı aynı işi üstlendiğinde ikisi de daha hızlı öğrenir: Biri aracı, diğeri işi öğretir.
- **Kısa notlar yaz.** `NOTES.md` dosyana yazdığın iki üç satır hem öğrendiklerini pekiştirir hem de bir sonraki kişiye yol gösterir.
- **Takıldığında sessiz kalma.** Koça sor, bir ekip arkadaşına danış ya da rehberin eksik kaldığı yeri bir issue ile bildir.

## Sık düşülen tuzaklar

En pahalı tuzak, harness'ı gerçek bir iş üzerinde kullanmadan önce mükemmelleştirmeye çalışmaktır. Harness işin içinden doğar: Her kural bir hatadan, her command bir tekrardan çıkar.

- **Kullanmadığın parçaları biriktirmek.** Bir zamanlar denenip rafa kaldırılan agent'lar, skill'ler ve MCP'ler, agent'ın masasını sessizce doldurur. Ayda bir temizlik yap.
- **Kural dosyasını şişirmek.** Her session'da okunan bir dosyaya her şeyi yazarsan agent asıl kuralları gözden kaçırmaya başlar. Nadir yapılan işlerin talimatları skill'e taşınmalı.
- **Anlamadığın kodu commit'lemek.** Diff'i bir başkasına anlatamıyorsan o kod henüz senin değil.
- **"Testler geçti" sözüne güvenmek.** Agent'tan test çıktısını göstermesini iste ya da komutu kendin çalıştır.
- **Her şeyi tek bir session'da yapmak.** Context doldukça çıktının kalitesi düşer; biten işin session'ını kapat.
- **Hızlı hissetmeyi hızlı olmakla karıştırmak.** Süreyi tahmin etme, ölç.
- **Harness'ı Türkçe yazmak.** Her adımda yeniden okunan dosyalarda Türkçenin ek token maliyeti katlanır; token tabanlı hesapta bu doğrudan bütçeden gider. Sohbette Türkçe konuşabilirsin, ama harness'ı İngilizce yaz.
- **Gizli veriyi kişisel bir hesaba taşımak.** Bu, esnetilemeyecek tek kuraldır.

## Ek A · Araç karşılıkları

Seviyelerdeki her Claude Code örneğinin OpenCode ve GitHub Copilot'taki karşılığı bu tablodadır. Bir aracın kurduğun harness'ı küçük isim değişiklikleriyle başka bir araca taşıyabilirsin.

| Ne                    | Claude Code                                                                                             | OpenCode                                                                                         | GitHub Copilot                                                                                                   | Seviye |
| --------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------ |
| Plan modu             | Shift+Tab (durum çubuğunda plan modu görünene kadar)                                                    | Tab (plan ve build agent'ları arasında geçer)                                                    | Sohbet panelindeki mod seçiciden Plan; seçenek yoksa "Önce yalnızca plan yaz, kodu değiştirme" de                | 0      |
| Proje kural dosyası   | `CLAUDE.md`                                                                                             | `AGENTS.md` (yoksa `CLAUDE.md` okunur)                                                           | `.github/copilot-instructions.md` (`AGENTS.md` de okunur); klasöre özel `.github/instructions/*.instructions.md` | 1      |
| Global kural dosyası  | `~/.claude/CLAUDE.md`; bölmek istersen `~/.claude/rules/`                                               | `~/.config/opencode/AGENTS.md`                                                                   | Copilot CLI'da `~/.copilot/copilot-instructions.md`; VS Code ve GitHub'da kişisel talimat ayarları               | 1      |
| Kural dosyası taslağı | `/init`                                                                                                 | `/init`                                                                                          | Agent'tan projeyi tarayıp taslak yazmasını iste                                                                  | 1      |
| Command               | `.claude/skills/<ad>/SKILL.md` + `disable-model-invocation: true` (eski `.claude/commands/` de çalışır) | `.opencode/commands/<ad>.md`; `$ARGUMENTS` çalışır                                               | Prompt dosyası: `.github/prompts/<ad>.prompt.md`, sohbette `/<ad>`                                               | 2      |
| Skill                 | `.claude/skills/<ad>/SKILL.md`                                                                          | `.opencode/skills/` (`.claude/skills/` de okunur)                                                | `.github/skills/` (`.claude/skills/` de okunur)                                                                  | 2      |
| Subagent              | `.claude/agents/<ad>.md`                                                                                | `.opencode/agents/<ad>.md`; `mode: subagent` ve `permission: edit: deny` ile                     | `.github/agents/` altında custom agent; araç kısıtlamaları dosyada                                               | 3      |
| Hazır subagent'lar    | Yerleşik araştırma subagent'ları                                                                        | `@explore`, `@general`, `@scout`                                                                 | Araç sürümüne göre değişir                                                                                       | 3      |
| Agent başına model    | `model:` alanı                                                                                          | Agent başına model; `steps` ile tur sınırı                                                       | Agent başına model seçimi                                                                                        | 3      |
| Yetkiler              | `.claude/settings.json` içinde `permissions`                                                            | `opencode.json` içinde `permission` (allow, ask, deny)                                           | VS Code ve Copilot CLI'daki araç onay ayarları                                                                   | 4      |
| Hook                  | `settings.json` içinde `hooks`                                                                          | Plugin (örneğin `tool.execute.before`); .env korumasının hazır örneği OpenCode dokümantasyonunda | `.github/hooks/*.json`                                                                                           | 4      |
| MCP                   | `claude mcp add` ya da `.mcp.json`                                                                      | `opencode.json` içinde `mcp`                                                                     | VS Code'da `.vscode/mcp.json`                                                                                    | 4      |
| Hazır skill kurmak    | `claude plugin install`                                                                                 | `npx skills add <repo> -a opencode`                                                              | `copilot plugin install` ya da `npx skills add <repo>`                                                           | 2      |
| Memory                | Araç sürümüne göre değişir                                                                              | Araç sürümüne göre değişir                                                                       | Plana ve sürüme göre değişir                                                                                     | Yok    |

Tablodaki "plugin" kelimesine dikkat et: OpenCode'daki plugin, Claude Code'daki plugin ile aynı şey değildir. Fark Ek C'de açıklanıyor.

## Ek B · Araçlar, kurulum ve bütçe (Ekim 2026)

Bu ekteki bilgiler hızla değişir; Ekim 2026 itibarıyla geçerlidir. Eskimiş bir satır görürsen bir issue aç; yalnızca bu ek güncellenir.

| Seçenek                                                                                                                           | Ne için uygun                                                                                             | Dikkat edilecekler                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenCode + ücretsiz ya da ucuz modeller (örneğin 200k context'li DeepSeek V4 Flash)                                               | Öğrenme, deneme, Seviye 0–3                                                                               | Ücretsiz modellerde istek sınırı var. Harness'ı verimli kurmayı tam da bu kısıt sayesinde öğrenirsin.                                                                                                                                         |
| Şirketinin AI gateway'i ya da kurumsal hesapları (varsa)                                                                          | Şirket verisi, müşteri kodu ya da gizli bilgi içeren işler                                                | Hangi modellerin ve araçların açık olduğunu şirketin belirler.                                                                                                                                                                               |
| Claude aboneliği ya da token tabanlı Claude API hesabı + Claude Code                                                              | Gerçek işler, yoğun düşünme gerektiren adımlar, Seviye 2–5'teki Claude Code örnekleri                     | Token tabanlı hesapta token'lar hızlı tükenir; deneme yanılmayı bu hesapla yapma.                                                                                                                                                                                   |
| GitHub Copilot Free / Pro (aylık 10 dolar)                                                                                        | IDE içinde ya da Copilot CLI'da agent modu                                                                | 1 Haziran 2026'dan beri kredi bazlı çalışıyor ve agent modu sohbetten çok daha fazla kredi harcıyor. Harcama sınırını kontrol et ([GitHub](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/)). |
| Google Workspace hesabı (aylık yaklaşık 142 TL, domain gerekir)                                                                   | Gemini ile sohbet, NotebookLM, Antigravity'de Gemini 3.8 Flash ile agentic çalışma; yanında 2 TB depolama | Antigravity'de haftalık kullanım limiti var. Kişisel bir hesap olduğu için şirket verisi girilmez.                                                                                                          |
| Claude, Gemini ve ChatGPT'nin ücretsiz planları                                                                                   | Developer olmayanlar, sohbet tabanlı denemeler                                                            | Gerçek bir geliştirme işi için yeterli değil.                                                                                                                                                                                                 |

**Kurulum:**

| Araç           | Kurulum                                                                                                                                            |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenCode       | `npm install -g opencode-ai`; ardından kullanacağın model provider'ını tanımla                                                                     |
| Claude Code    | [Resmi kurulum sayfasındaki](https://docs.claude.com/en/docs/claude-code/overview) güncel komutu kullan; ardından Claude hesabınla ya da API anahtarınla giriş yap |
| GitHub Copilot | VS Code'daki Copilot eklentisi ya da Copilot CLI                                                                                                   |

## Ek C · Hazır skill ve plugin'ler

Karşılaştığın sorunların çoğunu senden önce başkaları da yaşadı ve çözümünü paylaştı. Hazır bir skill ya da plugin kurmak hem zaman hem token kazandırır.

**"Plugin" kelimesi iki farklı anlama geliyor.**

- **Claude Code'da plugin** (Codex ve Copilot CLI'da da aynı anlamda), skill, command, agent, hook ve MCP tanımlarını bir arada dağıtan bir pakettir. Bir marketplace'ten `/plugin install` gibi bir komutla kurulur.
- **OpenCode'da plugin** ise olaylara bağlanan bir JavaScript ya da TypeScript modülüdür. Seviye 4'te hook yerine kullandığın şey budur.

Bu yüzden bir Claude Code plugin'ini OpenCode'a doğrudan kuramazsın. İçindeki skill'leri almak için genellikle iki yol vardır: `npx skills add <repo> -a opencode` komutunu kullanmak ya da skill'leri `.claude/skills/` klasörüne koymak. OpenCode ve GitHub Copilot bu klasörü de okur. Superpowers ve Ponytail gibi bazı projeler OpenCode için ayrıca kendi plugin'lerini sunar. Bir kurulum talimatını uygulamadan önce hangi araç için yazıldığını kontrol et.

**Kurmadan önce kısaca bak.** Bir plugin skill'lerin yanında hook ve script de içerebilir; yani kurduğunda bilgisayarında komut çalıştırabilir. Bu bir korku nedeni değil, bir alışkanlık nedeni: Paketin ne içerdiğine bir göz at ve tanınmış kaynakları tercih et.

| Paket                                                                  | Ne işe yarar                                                                                                                                                                   | Ne zaman işine yarar                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| anthropics/skills · skill-creator                                      | Skill yazmayı, mevcut bir skill'i iyileştirmeyi ve performansını ölçmeyi öğreten, "skill yazan skill"                                                                          | İlk skill'ini yazarken (Seviye 2)                       |
| anthropics/skills · frontend-design                                    | Arayüzleri "her AI sayfası birbirine benziyor" görüntüsünden kurtarır; tipografi, renk ve yerleşim için bilinçli tasarım kararları verdirir.                                   | Arayüz geliştirirken                                    |
| anthropics/skills · webapp-testing, mcp-builder, docx, pptx, xlsx, pdf | Web uygulamasını tarayıcıda test etmek, kendi MCP server'ını yazmak ve ofis dosyaları üretmek                                                                                  | Seviye 4 ve sonrası                                     |
| anthropics/claude-plugins-official · playground                        | Bir konuyu interaktif bir HTML sayfasıyla keşfetmeni sağlar: Bir yanda kontroller, öbür yanda canlı önizleme, altta kopyalanabilir bir prompt.                                 | Metinle tarif etmesi zor tasarım ve mimari kararlarında |
| mattpocock/skills                                                      | grill-me, tdd, diagnosing-bugs, handoff, teach ve retro gibi küçük, uyarlanabilir skill'ler. Claude Code'da: `claude plugin install mattpocock-skills@claude-plugins-official` | Seviye 2'den itibaren her gün                           |
| obra/superpowers                                                       | Planlama, debug ve test için disiplinli iş akışları                                                                                                                            | Seviye 2–3                                              |
| Ponytail                                                               | Agent'ı yeni kod yazmadan önce mevcut kodu, standart kütüphaneyi ve platformun hazır özelliklerini kullanmaya yönlendirir; aldığı her kısayolu kodda bir yorumla işaretler.    | Gereğinden fazla kod yazan bir agent'la uğraşırken      |
| i-have-adhd                                                            | Agent'ın yanıtlarını, sonuç en başta olacak şekilde kısa ve kolay taranabilir hale getirir.                                                                                    | Uzun açıklamalar arasında kaybolduğunda                 |
| Caveman                                                                | Kural dosyalarını ve agent'lar arası metni sıkıştırarak token tasarrufu yapar.                                                                                                 | Ayrıntılar Ek D'de                                      |

**Hepsini birden kurma.** Her paket agent'ın masasına yeni bir yük ekler ve bazıları birbiriyle çakışabilir; örneğin i-have-adhd ve Caveman'in ikisi de yanıt biçimini değiştirir. İhtiyacın olanı kur, bir süre kullan, işe yaramıyorsa kaldır.

## Ek D · İleri seviye ipuçları

Bu ek, ilk seviyeleri geride bırakıp harness'ını inceltmek isteyenler için. Buradaki fikirlerin çoğu tek bir soruya dayanıyor: Kim, kiminle konuşuyor? Bir metni okuyan bir model ise sıkıştırma token kazandırır; okuyan bir insansa sıkıştırma anlamı kaybettirir.

| İletişim yönü                | Örnek                                                    | Doğru yaklaşım                                                                                                                                                                  |
| ---------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kural dosyaları ve skill'ler | CLAUDE.md, AGENTS.md, skill açıklamaları                 | Sıkıştırılabilir. Modeller sıkıştırılmış metni anlar ve bu dosyalar her adımda yeniden okunduğu için kazanç katlanır. Ekip arkadaşların için okunabilir bir kaynak sürüm sakla. |
| Agent'tan agent'a            | Subagent raporları, devir notları, log ve test çıktıları | Sıkıştırılabilir; okuyucu yine bir agent.                                                                                                                                       |
| İnsandan agent'a             | Sohbette yazdığın promptlar                              | Açık ve eksiksiz yaz; sıkıştırmaya gerek yok.                                                                                                                                   |
| Agent'tan insana             | Raporlar, açıklamalar, kapsam blokları, uyarılar         | **Sıkıştırma yapma.** Okunabilirlik öne çıkar: Sonuç önce gelsin, cümleler kısa olsun. i-have-adhd ve ASD-STE100 kuralları burada işe yarar.                                    |

**Caveman'i doğru yerde kullan.** Caveman üç yerde ciddi tasarruf sağlar. `/caveman-compress` komutu `CLAUDE.md` gibi her session'da okunan dosyaları, yedeğini alarak küçültür. Agent'ların birbirine gönderdiği raporları ve devir notlarını kısaltır. Agent'ın okuduğu log, JSON ve test çıktılarını da sıkıştırır.

**Tek sorun, agent'ın sana döndüğü yanıtlardır.** Caveman'in yanıt modunu ana session'da açarsan agent sana da kısaltılmış bir dille yanıt verir. Kapsam blokları, raporlar ve uyarılar okunması zor hale gelir ve geri dönüşü olmayan bir işlemin uyarısı gözden kaçabilir. Bu yüzden yanıt sıkıştırmayı subagent'larda ve devir notlarında kullan, ana session'ın sana yazdığı metinde kullanma.

**Caveman için iki uyarı daha.** Kısa yanıtlar, ödemenin token başına yapıldığı yerlerde tasarruf sağlar; istek sayısıyla sınırlanan bir modelde yanıtları kısaltmak istek hakkından tasarruf ettirmez. Ayrıca Caveman'in komut satırı aracı varsayılan olarak kullanım istatistikleri gönderiyor; "Auto" özelliği açıldığında da istekler Caveman'in kendi bulut hizmetinden geçiyor. Şirket işlerinde yalnızca skill'i kullan (`npx skills add JuliusBrussee/caveman -g`) ya da telemetriyi ve Auto'yu kapat.

**İnsana yönelik iletişim kurallarını kural dosyasına yaz.** Agent'ın sana yazdığı her şeyin okunabilir olmasını istiyorsan bunu tek seferlik bir skill çağrısına bırakma. i-have-adhd gibi bir skill'i session başında çalıştırmak işe yarar, ama bazı kullanıcılar etkisinin birkaç turdan sonra azaldığını bildiriyor. Kalıcı bir etki için kuralları kısaltıp kural dosyanın bir "Communication" bölümüne yaz. ASD-STE100 bunun için iyi bir çerçevedir: Uçak bakım kılavuzları için geliştirilmiş bu kontrollü İngilizce standardı kısa cümleler, etken çatı ve her kavram için tek bir terim kullanılmasını ister. Caveman'in kendi kuralları da bu standarda dayanıyor.

```markdown
## Communication

- Lead with the result. Then give the next step.
- Write short sentences in the active voice. One idea per sentence.
- Use one term for one thing. Do not switch between synonyms.
- Never drop "not", "never" or "only". Keep numbers and units exact.
- Use full sentences for warnings and irreversible actions.
```

**Agent'ı daha az kod yazmaya yönlendir.** Agent'lar çoğu zaman gereğinden fazla kod yazar. Ponytail, agent'ı yeni bir şey yazmadan önce mevcut kodu, standart kütüphaneyi ve platformun hazır özelliklerini kullanmaya yönlendirir ve aldığı her kısayolu kodda bir yorumla işaretler. Daha az kod, hem daha az gözden geçirme hem de daha az bakım demektir.

**Kararları interaktif sayfalarla ver.** Bazı kararları metinle tarif etmek zordur: bir arayüzün yerleşimi, bir renk paleti ya da bir mimari şema gibi. Anthropic'in playground skill'i bu tür durumlar için kontrolleri, canlı önizlemeyi ve kopyalanabilir bir promptu tek bir HTML sayfasında birleştirir. Sen kontrollerle oynayıp sonucu görürsün, ardından oluşan promptu agent'a geri verirsin. Intake akışındaki "tasarımı HTML olarak hazırla ve incelemeye sun" adımı da aynı fikre dayanıyor.

**Harness'ını agent'a denetlet.** Bir session'ı bitirdiğinde mattpocock/skills içindeki retro skill'ini çalıştır; harness'ında nelerin iyileştirilebileceğini önem sırasına göre listeler. Anthropic'in resmi plugin deposunda da `CLAUDE.md` dosyalarını denetleyen ve projene uygun otomasyonlar öneren skill'ler bulunuyor.

## Ek E · Kaynaklar

Bir seviyede ek bilgiye ihtiyacın olursa buradan başlayabilirsin; listedeki kaynakların hepsi ücretsiz.

| Kaynak                                                                                                                           | Ne için                                                                                                          | Seviye          |
| -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------- |
| [Claude Code dokümantasyonu](https://docs.claude.com/en/docs/claude-code/overview) ve best practices rehberi                     | Keşfet, planla, kodla, commit'le döngüsü ve iyi bir kural dosyası yazmak. Araçtan bağımsız olarak da okunabilir. | 0–1             |
| OpenCode dokümantasyonu                                                                                                          | Kurulum, provider ayarları ve kural dosyası. Türkçe dil seçeneği de var.                                         | 0–1             |
| GitHub Copilot customization cheat sheet                                                                                         | Copilot'ta kural dosyaları, prompt dosyaları, custom agent'lar, skill'ler ve hook'lar                            | 0–4             |
| OpenCode skills                                                                                                                  | OpenCode'da skill dosyasının yapısı, nereye konacağı ve yetkiler                                                 | 2               |
| anthropics/skills                                                                                                                | skill-creator, frontend-design ve diğer resmi skill'ler                                                          | 2 ve sonrası    |
| mattpocock/skills                                                                                                                | grill-me, tdd, diagnosing-bugs, handoff, teach, retro                                                            | 2–4             |
| obra/superpowers                                                                                                                 | Planlama, debug ve test için hazır iş akışları                                                                   | 2–3             |
| OpenCode agents                                                                                                                  | OpenCode'da subagent'lar, yetki sistemi, agent bazında model seçimi ve steps sınırı                              | 3–4             |
| OpenCode plugins                                                                                                                 | OpenCode'da hook karşılığı: olaylara bağlı otomatik kontroller                                                   | 4               |
| OpenCode MCP servers                                                                                                             | MCP bağlamak ve agent bazında açıp kapatmak                                                                      | 4               |
| Ponytail                                                                                                                         | Daha az ve daha sade kod yazdırmak                                                                               | Ek D            |
| i-have-adhd                                                                                                                      | Sonuç önce gelen, kısa ve taranabilir yanıtlar                                                                   | Ek D            |
| Caveman                                                                                                                          | Kural dosyalarını ve agent'lar arası metni sıkıştırarak token tasarrufu                                          | Ek D            |
| ASD-STE100                                                                                                                       | Agent'ın insanlara yazdığı metinler için kontrollü İngilizce standardı                                           | Ek D            |
| playground                                                                                                                       | Kararları interaktif HTML sayfalarıyla vermek                                                                    | Ek D            |
| Anthropic: AI ve beceri gelişimi                                                                                                 | AI ile çalışırken öğrenmeyi korumak                                                                              | Tüm seviyeler   |
| METR çalışmasının özeti (The Decoder)                                                                                            | Hissedilen hız ile ölçülen hız arasındaki fark                                                                   | Tüm seviyeler   |
| [Tokens with Meaning (2025)](https://arxiv.org/html/2508.14292v2)                                                                | Türkçenin tokenizer'larda neden daha fazla parçaya bölündüğü                                                     | Başlamadan önce |
| [GitHub: Copilot kredi sistemi](https://github.blog/news-insights/company-news/github-copilot-is-moving-to-usage-based-billing/) | Copilot'un kredi bazlı fiyatlandırması                                                                           | Ek B            |

Bu rehber de bir harness gibi yaşayan bir doküman. Eksik, hatalı ya da eskimiş bir bilgi görürsen bir issue aç ya da düzeltmeyi bir pull request ile gönder.
