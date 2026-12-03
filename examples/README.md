# Examples

**English** · [Türkçe](#turkce)

The files in this folder were taken from the harnesses of real projects and cleaned up. None of
them runs, and the tools do not load this folder automatically. That is on purpose: these are
examples that will not work if you copy them into your project as they are, but that answer the
question "why does this part exist?".

Try the task of your level yourself first, then look at the example. The two lines at the top of
each file carry the real lesson:

- **Born from:** the mistake or repetition that gave birth to this part.
- **What yours needs instead:** what has to be different in yours.

These two lines were written from the reasoning found in the source files.

| Level | Example | What it shows |
|---|---|---|
| 1 | `level-1/rules-file-excerpts.md` | Selected sections of a rules file: interaction rules, traps when writing agents, separate communication rules for people and machines. Also a counterexample of what happens when a rules file bloats. |
| 2 | `level-2/fix-bug/` | A small fix-bug command in five steps. |
| 2 | `level-2/temp-service-mocks/` | A skill written in compressed (Caveman) language. Shows how text read only by an agent can be shortened. |
| 3 | `level-3/agents/code-reviewer.md` | A read-only reviewer that really runs the gates. Unlike the reviewer in the guide, it has Bash. |
| 3 | `level-3/agents/refactor-executor.md` | An executor that applies a list of findings without leaving its scope. |
| 3 | `level-3/agents/test-author.md` | A test author that carries the rule "never change the code to make a test pass". |
| 4 | `level-4/browser-verification/` | When verifying in a browser is justified, and its budget. |
| 4 | `level-4/version-bump/` | A skill, a hook and a script as one unit: checks the version number before a PR is opened. |
| 4 | `level-4/two-gates/` | The difference between an agent hook and a git hook: one stops only the agent, the other also stops the person at the terminal. |
| 4 | `level-4/jira-mcp-fallback/` | A path that falls back to REST when the MCP does not work, without exposing the token. |
| 4 | `level-4/mcp.json.example` | An MCP definition that reads secrets from environment variables instead of the file. |
| 5 | `level-5/fix-bug/` | A shortened version of the end-to-end fix-bug flow from Level 5 of the guide. |
| 5 | `level-5/intake/` | A flow from free text to a spec, a design, stories and parallel waves. |
| 5 | `level-5/conflict-resolve/` | Patterns for resolving conflicts while parallel branches rebase. |

To add a new example, put a file in the matching `level-N/` folder, write the two lines at its top
and add a row to this table (in both languages).

---

<a id="turkce"></a>

## Örnekler (Türkçe)

[English](#examples) · **Türkçe**

Bu klasördeki dosyalar gerçek projelerin harness'larından alınıp temizlendi. Hiçbiri çalışmaz ve
araçlar bu klasörü otomatik olarak yüklemez. Bilerek böyle: Olduğu gibi kopyaladığında senin
projende çalışmayan, ama "bu parça neden var?" sorusuna yanıt veren örnekler.

Önce seviyenin görevini kendin dene, sonra örneğe bak. Her dosyanın başındaki iki satır asıl
dersi taşır:

- **Born from:** Bu parçayı doğuran hata ya da tekrar.
- **What yours needs instead:** Seninkinde neyin farklı olması gerektiği.

Bu iki satır, kaynak dosyalardaki gerekçelerden yola çıkılarak yazıldı.

| Seviye | Örnek | Ne gösterir |
|---|---|---|
| 1 | `level-1/rules-file-excerpts.md` | Kural dosyasından seçilmiş bölümler: etkileşim kuralları, agent yazarken düşülen tuzaklar, insan ve makine için ayrı iletişim kuralı. Ayrıca kural dosyası şiştiğinde ne olduğunun bir karşı örneği. |
| 2 | `level-2/fix-bug/` | Beş adımlı küçük bir fix-bug command'i. |
| 2 | `level-2/temp-service-mocks/` | Sıkıştırılmış (Caveman) dille yazılmış bir skill. Okuru agent olan metnin nasıl kısaltılabileceğini gösterir. |
| 3 | `level-3/agents/code-reviewer.md` | Gate'leri gerçekten çalıştıran, salt okunur bir reviewer. Rehberdeki reviewer'dan farkı: Bash'i var. |
| 3 | `level-3/agents/refactor-executor.md` | Bulgu listesini kapsam dışına çıkmadan uygulayan bir executor. |
| 3 | `level-3/agents/test-author.md` | "Testi geçirmek için kodu değiştirme" kuralını taşıyan bir test yazarı. |
| 4 | `level-4/browser-verification/` | Tarayıcıyla doğrulamanın ne zaman haklı olduğu ve bütçesi. |
| 4 | `level-4/version-bump/` | Skill, hook ve script üçlüsü: PR açılmadan önce sürüm numarasını denetler. |
| 4 | `level-4/two-gates/` | Agent hook'u ile git hook'unun farkı: Biri yalnızca agent'ı, diğeri terminaldeki insanı da durdurur. |
| 4 | `level-4/jira-mcp-fallback/` | MCP çalışmadığında REST'e düşen ve token'ı açığa çıkarmayan bir yol. |
| 4 | `level-4/mcp.json.example` | Sırları dosyaya yazmadan, ortam değişkeninden okuyan MCP tanımı. |
| 5 | `level-5/fix-bug/` | Rehberin Seviye 5'teki uçtan uca fix-bug akışının kısaltılmış hali. |
| 5 | `level-5/intake/` | Serbest metinden spec, tasarım, story ve paralel wave'lere giden akış. |
| 5 | `level-5/conflict-resolve/` | Paralel branch'ler rebase alırken conflict çözme kalıpları. |

Yeni bir örnek eklemek için ilgili `level-N/` klasörüne bir dosya koy, başına iki satırı yaz ve bu
tabloya (iki dilde de) bir satır ekle.
