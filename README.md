# Agentic Development Başlangıç Reposu

Bu repo, "Agentic Development Başlangıç Rehberi"ni ve ona eşlik eden başlangıç dosyalarını içerir.
Klonla, seçtiğin gerçek bir işin çalışma klasörü olarak kullan ve harness'ını seviye seviye bunun
içinde kur. Rehber Claude Code, OpenCode ve GitHub Copilot ile kullanılabilir.

Repoda bilerek hazır bir harness yok. Kural dosyasını, command'lerini, skill'lerini ve agent'larını
sen yazacaksın, çünkü rehberin temel fikri bu: Her kural bir hatadan, her command bir tekrardan
çıkar. Repoyla birlikte hazır gelen yalnızca üç şey var:

1. **Sır koruması.** `.env` dosyalarını agent'ın erişiminden koruyan ayarlar ve bir hook. Bu,
   hata yapılarak öğrenilmemesi gereken tek konu olduğu için baştan çalışır durumda.
2. **Koç.** Hangi seviyede olduğunu, sıradaki adımı ve rehberdeki kavramları soracağın tek giriş
   noktası.
3. **Örnekler.** Gerçek projelerden alınmış, temizlenmiş ve bilerek çalışmayan parçalar.

## Başlarken

```bash
git clone https://github.com/kaganbuzcu/agentic-starter.git benim-projem
cd benim-projem
```

Ardından aracını bu klasörde aç ve koça sor:

| Araç | Komut |
|---|---|
| Claude Code | `/coach` |
| OpenCode | `/coach` |
| GitHub Copilot | Sohbette `/coach` |

Argümansız `/coach`, hangi seviyede olduğunu tahmin eder ve sana sorar. `/coach subagent neydi?`
gibi bir soruyla da kullanabilirsin. Koç önce rehbere bakar, yanıt orada yoksa kendi bilgisiyle,
o da yetmezse web'de kısa bir aramayla yanıtlar. Yanıtın sonunda bilginin nereden geldiğini yazar.

Koç senin yerine dosya yazmaz. Neyi nereye yazacağını söyler, yazmak sana kalır.

Seviye notlarını reponun kökündeki `NOTES.md` dosyasında tut. Rehber her seviyede bu notlara
döner.

## Ne nerede?

| Yol | İçerik |
|---|---|
| `guide/rehber.md` | Rehberin kendisi. Koç da yanıtlarını buradan verir. |
| `coach/COACH.md` | Koçun talimatları. Üç araç da aynı dosyayı kullanır. |
| `examples/` | Seviye seviye örnekler ve bir dizin (`examples/README.md`). |
| `.claude/settings.json`, `.claude/hooks/` | Sır koruması (Claude Code). |

## Sır koruması ve araç farkları

- **Claude Code:** Koruma hazır. `.env`, `.env.local` ve benzeri dosyalar hem okuma araçlarından
  hem Bash komutlarından korunur. `.env.example` serbesttir; değişken adlarını oraya yaz.
  Korumanın çalıştığını görmek için: `node .claude/hooks/protect-env.test.mjs` (Node gerekir).
- **OpenCode ve GitHub Copilot:** Bu araçlar için koruma henüz bağlanmadı. Gerçek sırları bu
  klasörde tutma; sahte değerlerle çalış ya da sırları makinenin dışında tut. Bağlantılar
  doğrulandıkça eklenecek.

Gizli veri kuralı her araçta aynıdır: Kişisel ve ücretsiz hesaplara müşteri kodu, müşteri verisi
ya da şirkete ait gizli bilgi girilmez.

## Katkı

Eksik, hatalı ya da eskimiş bir bilgi görürsen bir issue aç ya da düzeltmeyi bir pull request
ile gönder.

Yeni bir örnek eklemek için `examples/README.md` dosyasındaki yönergeyi izle. Bir örneği repoya
koymadan önce içinde müşteri adı, iç adres, ortam adı, kişi adı ya da sır olmadığından emin ol.

## Lisans

Bu repo [MIT lisansı](LICENSE) ile yayımlanır. Rehberi ve dosyaları kopyalayabilir, değiştirebilir
ve kendi ekibinde ya da projende kullanabilirsin; tek koşul, lisans metnini kopyaların içinde
tutmak.
