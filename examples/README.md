# Örnekler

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
tabloya bir satır ekle.
