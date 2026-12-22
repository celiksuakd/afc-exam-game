# AFC Exam Quest

Politecnico di Milano *Accounting, Finance & Control* dersi için adım adım çalışma oyunu.
Canlı: https://celiksuakd.github.io/afc-exam-game/

179 seviye, 788 adım. Her seviyede kısa bir hikâye ve veri tablosu var. Ara sonuçları sen yazarsın, site kontrol eder; ardından hesap, "neden böyle" ve sık yapılan hata açılır. Arayüz Türkçe, muhasebe ve finans terimleri İngilizce. İlerleme yalnızca tarayıcıda (`localStorage`, `afcQuest:v1`) saklanır.

## Kapsam

| Dünya | Seviye | İçerik |
|---|---|---|
| 1. Finansal tablolar ve oranlar | 35 | ROE, ROI, DSO, DPO, nakit akışı, impairment |
| 2. DCF | 17 | FCFF, FCFE, terminal value, EV |
| 3. WACC, CAPM, beta | 17 | unlever / relever, Ke, Kd |
| 4. Relative valuation | 27 | comparable seçimi, EV/EBITDA, P/E |
| 5. Transfer pricing | 15 | market, cost, negotiated, dual |
| 6. Corporate costs | 8 | proportional ve fee-based dağıtım |
| 7. Budgeting ve financial planning | 17 | operating budget, cash budget, finansman, master budget vakası |
| 8. Göstergeler, raporlama, ESG | 7 | value driver, KPI, sustainability |
| 9. Konsolidasyon ve reclassification | 12 | goodwill, NCI, equity method, iki şirket vakası |
| 10. Tam sınavlar | 24 | soru derlemesinde olmayan sınavlar ve simülasyonlar |

Derlemedeki soruların hangi sınavda çıktığı her seviyenin "Kaynak" satırında yazar.

## Etiketler

- **Resmi çözüm**: sonuçlar dersin çözümüyle karşılaştırıldı. Resmi çözümdeki tutarsızlıklar ilgili adımda not edildi.
- **Resmi cevabı yok**: ayrıca çözüldü, varsayımlar seviyenin içinde.
- **Konu anlatımı**: her dünyanın "Sıfırdan" seviyesi.

Sorular özetlenerek yeniden yazıldı; ders dosyaları bu repoda yok.

## Geliştirme

Derleme adımı yok. `shared/` motoru, `levels/` veriyi tutar. Bütün cevapları ve ara işlemleri yeniden hesaplayan kontrol:

```
node tools/check.js
```
