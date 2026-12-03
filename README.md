# Agentic Development Starter

**English** · [Türkçe](#turkce)

This repository holds the "Agentic Development Starter Guide" and the starter files that come with
it. Clone it, use it as the working folder for a real task you picked, and build your harness
inside it level by level. The guide works with Claude Code, OpenCode and GitHub Copilot.

The repository deliberately ships without a ready-made harness. You will write the rules file, the
commands, the skills and the agents yourself, because that is the core idea of the guide: every rule
comes from a mistake, every command from a repetition. Only three things come ready with the
repository:

1. **Secret protection.** Settings and a hook that keep `.env` files out of the agent's reach. It
   works from the start, because this is the one topic that must not be learned by making the
   mistake.
2. **The coach.** The single entry point where you ask which level you are on, what comes next and
   what a concept in the guide means.
3. **Examples.** Parts taken from real projects, cleaned up, and deliberately not runnable.

## Getting started

```bash
git clone https://github.com/kaganbuzcu/agentic-starter.git my-project
cd my-project
```

Then open your tool in this folder and ask the coach:

| Tool | Command |
|---|---|
| Claude Code | `/coach` |
| OpenCode | `/coach` |
| GitHub Copilot | `/coach` in chat |

`/coach` with no argument guesses which level you are on and asks you to confirm. You can also use
it with a question, such as `/coach what was a subagent?`. The coach looks in the guide first; if
the answer is not there, it answers from its own knowledge, and if that is not enough, from a short
web search. At the end of each answer it says where the information came from. It answers in the
language you write in.

The coach does not write files for you. It tells you what to write and where; the writing is yours.

Keep your level notes in a `NOTES.md` file at the root of the repository. The guide comes back to
these notes at every level.

## What is where?

| Path | Contents |
|---|---|
| `guide/guide.md` | The guide in English. The Turkish version is `guide/guide-tr.md`. |
| `coach/COACH.md` | The coach's instructions. All three tools use the same file. |
| `examples/` | Examples level by level, with an index (`examples/README.md`). |
| `.claude/settings.json`, `.claude/hooks/` | Secret protection (Claude Code). |

## Secret protection and tool differences

- **Claude Code:** Protection is ready. `.env`, `.env.local` and similar files are protected from
  both the read tools and Bash commands. `.env.example` stays open; put the variable names there.
  To see the protection work: `node .claude/hooks/protect-env.test.mjs` (requires Node).
- **OpenCode and GitHub Copilot:** Protection is not wired up for these tools yet. Do not keep real
  secrets in this folder; work with fake values or keep secrets off the machine. The wiring will be
  added as it is verified.

The confidential data rule is the same in every tool: never put customer code, customer data or
confidential company information into personal or free accounts.

## Contributing

If you see missing, wrong or outdated information, open an issue or send the fix as a pull request.

To add a new example, follow the instructions in `examples/README.md`. Before you put an example in
the repository, make sure it contains no customer names, internal addresses, environment names,
people's names or secrets.

## License

This repository is published under the [MIT license](LICENSE). You may copy and change the guide and
the files and use them in your own team or project; the only condition is to keep the license text
in your copies.

---

<a id="turkce"></a>

## Türkçe

[English](#agentic-development-starter) · **Türkçe**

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

### Başlarken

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

### Ne nerede?

| Yol | İçerik |
|---|---|
| `guide/guide-tr.md` | Rehberin Türkçe sürümü. İngilizce sürümü `guide/guide.md`. Koç, senin yazdığın dildeki sürümden yanıt verir. |
| `coach/COACH.md` | Koçun talimatları. Üç araç da aynı dosyayı kullanır. |
| `examples/` | Seviye seviye örnekler ve bir dizin (`examples/README.md`). |
| `.claude/settings.json`, `.claude/hooks/` | Sır koruması (Claude Code). |

### Sır koruması ve araç farkları

- **Claude Code:** Koruma hazır. `.env`, `.env.local` ve benzeri dosyalar hem okuma araçlarından
  hem Bash komutlarından korunur. `.env.example` serbesttir; değişken adlarını oraya yaz.
  Korumanın çalıştığını görmek için: `node .claude/hooks/protect-env.test.mjs` (Node gerekir).
- **OpenCode ve GitHub Copilot:** Bu araçlar için koruma henüz bağlanmadı. Gerçek sırları bu
  klasörde tutma; sahte değerlerle çalış ya da sırları makinenin dışında tut. Bağlantılar
  doğrulandıkça eklenecek.

Gizli veri kuralı her araçta aynıdır: Kişisel ve ücretsiz hesaplara müşteri kodu, müşteri verisi
ya da şirkete ait gizli bilgi girilmez.

### Katkı

Eksik, hatalı ya da eskimiş bir bilgi görürsen bir issue aç ya da düzeltmeyi bir pull request
ile gönder.

Yeni bir örnek eklemek için `examples/README.md` dosyasındaki yönergeyi izle. Bir örneği repoya
koymadan önce içinde müşteri adı, iç adres, ortam adı, kişi adı ya da sır olmadığından emin ol.

### Lisans

Bu repo [MIT lisansı](LICENSE) ile yayımlanır. Rehberi ve dosyaları kopyalayabilir, değiştirebilir
ve kendi ekibinde ya da projende kullanabilirsin; tek koşul, lisans metnini kopyaların içinde
tutmak.
