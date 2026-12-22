(function(){
const {L,n,f,t,m,k,B,C,def,tab,F}=A,W='wacc',S='AFC26 soru derlemesi, WACC ';
def('unlev','Beta','Kaldıraçsız beta (βU)?','βU = βL / [1 + (1 − t)·D/E].','βL iş riski + borç riskidir. Borcun payını sökünce sadece işin riski kalır; o, şirketler arasında karşılaştırılabilir.','(1 − t)’yi unutmak ya da şirketin değil kendi hedefinin D/E’sini kullanmak.');
def('relev','Beta','Hedef şirketin βL’si?','βL = βU·[1 + (1 − t)·D/E], hedefin kendi D/E ve t’si ile.','Sektörün iş riskini alıp bizim borç seviyemizi üstüne koyuyoruz.','Sektör ortalamasının D/E’si ile yeniden kaldıraçlamak.');
def('capm','Ke','Ke yüzde kaç?','Ke = rf + βL·(rm − rf).','Risksiz getiri + piyasa risk primi × hissenin piyasaya duyarlılığı.','β’yı (rm − rf) yerine rm ile çarpmak.');
def('wacc2','WACC','WACC yüzde kaç?','WACC = Ke·E/(D+E) + Kd·(1 − t)·D/(D+E).','Ağırlıklar kimin ne kadar para koyduğunu gösterir. Borç vergi avantajlı olduğu için (1 − t) ile çarpılır.','Tax shield’ı unutmak ya da D’ye faizsiz borçları katmak.');
def('ke_w','Ke','WACC’den geriye: Ke yüzde kaç?','Ke = [WACC − Kd·(1 − t)·D/(D+E)] / [E/(D+E)].','Tek bilinmeyen Ke kalınca formülü ters çevir.','Ağırlığa bölmeyi unutmak.');

L(W,'w0','Sıfırdan: sermayenin maliyeti','Konu anlatımı',
'Standı büyütmek için 100 € gerekiyor: 60 €’su ortaktan, 40 €’su bankadan. İkisi de bedava değil. Banka %5 faiz ister; ortak riski üstlendiği için daha fazlasını. WACC ikisinin ortalaması.',
[['rf','risksiz faiz: para bölgesindeki en güvenli 10 yıllık devlet tahvili'],['rm','şirketin çalıştığı pazarın borsa getirisi'],['β','piyasa %1 oynayınca hisse % kaç oynar'],['CDS','credit default spread: şirketin batma riski için eklenen faiz; Kd = rf + CDS']],[
k('capm',11,'%','0,02 + 1,5 · (0,08 − 0,02) = %{=}',{q:'rf %2, rm %8, βL 1,5. Ke yüzde kaç?',off:undefined}),
n('Kd','Kd %5, vergi %40. Borcun şirkete gerçek maliyeti yüzde kaç?',3,'%','Faiz gider yazılır, vergiyi azaltır.','0,05 · (1 − 0,40) = %{=}','100 € faiz ödersen vergin 40 € azalır. Buna <b>tax shield</b> denir.','Ke’yi de (1 − t) ile çarpmak. Temettü vergiden düşülmez.'),
k('wacc2',7.8,'%','0,11 · 0,6 + 0,05 · 0,6 · 0,4 = %{=}',{q:'E %60, D %40. WACC yüzde kaç?'}),
f('Beta','Benzer şirketin βL’si 1,2; D/E’si 1; vergisi %40. Bizim D/E’miz 0,667. βU ve bizim βL?',[['βU',.75,''],['Bizim βL',1.05,'']],'Önce 1 + 0,6·1’e böl; sonra 1 + 0,6·0,667 ile çarp.','1,2 / (1 + 0,6 · 1) = {0}<br>0,75 · (1 + 0,6 · 0,667) = {1}','Halka açık değilsen hissenin fiyatı yok, betanı ölçemezsin. Benzerinden ödünç alırsın.','Benzerin βL’sini olduğu gibi almak.'),
m('Pazar seçimi','İtalyan şirketi, satışlarının hepsi ABD’de (dolar). rf ve rm?',['ABD tahvili ve S&P 500','İtalyan tahvili ve FTSE MIB','Alman tahvili ve EUROSTOXX 50'],0,'Merkez mi önemli, satış mı?','Dersin kuralı: şirketin <b>çalıştığı ve sattığı</b> pazar. Euro bölgesinde rf hep en düşük getirili tahvildir, genelde Alman.','Genel merkezin ülkesini seçmek.',{key:0})],{off:'lesson'});

L(W,'w1','Ses yayıncısı: ilk WACC',S+'Ex. 1','Euro bölgesinde çalışan Company D’nin Ke’si hazır; tax rate, equity ve Kd’yi sen bulacaksın.',
[['EBIT / net income','30.000 / 15.000 €'],['Interest expenses','7.000 €'],['Debt','150.000 €'],['Reserves','60.000 €'],['Hisse','100.000 adet; nominal 0,9 €; piyasa 1,1 €'],['Ke','%5,1'],['Bono faizleri','kullanılmıyor']],[
n('Tax rate','Tax rate?',34.7826,'%','EBT = 23.000, taxes = 8.000.','(23.000 − 15.000) / 23.000 = %{=}','Net income’dan geri çıktık.','EBIT’e bölmek.',{off:34.78}),
n('Equity','Equity (defter)?',165000,'€','Nominal sermaye + reserves + net income.','100.000 · 0,9 + 60.000 + 15.000 = {=}','Derste ağırlıklar defter değerinden, sermaye nominalden.','1,1 €’luk piyasa fiyatını kullanmak.',{off:165000}),
n('Kd','Kd?',4.6667,'%','Interest / debt.','7.000 / 150.000 = %{=}','Ortalama borç maliyeti.','Alman tahvilini Kd sanmak.',{off:4.66}),
k('wacc2',4.1208,'%','0,051 · 165 / 315 + 0,046667 · 0,652174 · 150 / 315 = %{=}',{off:4.11})]);

L(W,'w2','CAPM’i tersten: βL',S+'Ex. 2','Company A için iki vergi senaryosu. “Market premium” zaten (rm − rf).',
[['EBT','24.000 k€'],['Taxes','6.000 (case 1) ya da 13.000 (case 2) k€'],['D/E','0,5'],['Kd / WACC','%5,2 / %7,0'],['Market premium / rf','%6 / %0,5']],[
f('Ağırlık','E/(D+E) ve D/(D+E) yüzde?',[['E',66.667,'%',{off:67}],['D',33.333,'%',{off:33,offTol:.02}]],'D/E 0,5 → E 1, D 0,5.','1 / 1,5 = %{0}<br>0,5 / 1,5 = %{1}','Tutar gerekmez, oran yeter.','D/E’yi doğrudan borç ağırlığı (%50) sanmak.'),
f('Ke','Ke, case 1 ve case 2?',[['Case 1',8.55,'%',{off:8.55}],['Case 2',9.3083,'%']],'Tax rate %25 ve %54,17.','(0,07 − 0,052 · 0,75 / 3) / (2 / 3) = %{0}<br>(0,07 − 0,052 · (1 − 13 / 24) / 3) / (2 / 3) = %{1}','Vergi yükselince borç ucuzlar; WACC aynı kalıyorsa Ke daha yüksek olmalı.','Ağırlığa bölmemek.'),
f('βL','βL, case 1 ve case 2?',[['Case 1',1.3417,'',{off:1.34}],['Case 2',1.4681,'',{off:1.46,offTol:.01}]],'(Ke − rf) / market premium.','(0,0855 − 0,005) / 0,06 = {0}<br>(0,093083 − 0,005) / 0,06 = {1}','Case 2’de resmi cevap 1,46; yuvarlama farkı.','Market premium’dan bir daha rf çıkarmak.')]);

L(W,'w3','Company C ve Company AFC: βU avı',S+'Ex. 3 ve 15a (= AFC25 3. çağrı)',
'Aynı soru iki kez çıktı, ikincisi 2026 sınavında. Yol: Kd → WACC’den vergi → CAPM’den βL → βU.',null,[
f('Company C','Kd ve (1 − t)?',[['Kd',6.3,'%',{off:6.3}],['1 − t',79.365,'%',{off:80,offTol:.01}]],'2.205/35.000. Sonra WACC’den.','2.205 / 35.000 = %{0}<br>(0,065 − 0,6 · 0,075) / (0,063 · 0,4) = %{1}','Vergi kalkanı WACC’nin içinde saklı. Resmi çözüm %80’e yuvarlıyor.','Kd·D ağırlığını unutmak.'),
f('Company C','βL ve βU, Opc A (EUROSTOXX 5,50) — yuvarla: 1 − t = 0,80?',[['βL',1.3704,'',{off:1.37}],['βU',.8937,'',{off:.89}]],'rf Alman 0,10. D/E = 0,4/0,6.','(0,075 − 0,001) / (0,055 − 0,001) = {0}<br>1,3704 / (1 + 0,8 · 0,6667) = {1}','Euro bölgesi → EUROSTOXX, DAX değil.','DAX’ı seçmek. Tek ülkenin endeksi.'),
n('Company C','βU, Opc B (EUROSTOXX 6,25)?',.7847,'','Aynı hesap, paydada 6,15.','(0,075 − 0,001) / (0,0625 − 0,001) / (1 + 0,8 · 0,6667) = {=}','Piyasa primi artınca aynı Ke için daha düşük beta yeter.','Paydada 6,25 bırakmak.',{off:.78,offTol:.01}),
f('Company AFC','Kd ve (1 − t)?',[['Kd',3.6458,'%',{off:3.65}],['1 − t',71.924,'%',{off:71.84}]],'2.625/72.000. E %55, D %45.','2.625 / 72.000 = %{0}<br>(0,0613 − 0,55 · 0,09) / (0,45 · 0,036458) = %{1}','Aynı kalıp.','Kasayı (3.000) borçtan düşmek. WACC’de D brüt finansal borç.'),
f('Company AFC','βL ve βU?',[['βL',1.4483,'',{off:1.45}],['βU',.9118,'',{off:.91}]],'rf %0,60 (Alman), rm %6,40.','(0,09 − 0,006) / (0,064 − 0,006) = {0}<br>1,4483 / (1 + 0,71924 · 72 / 88) = {1}','ABD bonosu daha düşük (0,50) ama para bölgesi farklı.','Fransız bonosu: 0,97 (B şıkkı). (1 − t)’yi atlamak: 0,80 (C şıkkı).')],
{extra:tab(['Veri','Company C','Company AFC'],[['WACC / Ke','%6,50 / %7,5','%6,13 / %9,00'],['E ağırlığı','%60','88.000 € (borç 72.000 €)'],['Debt / fin. expenses','35.000 / 2.205 €','72.000 / 2.625 €'],['Bonolar (%)','Alman 0,10; Fransız 0,50; ABD 1,10','Alman 0,60; Fransız 1,00; ABD 0,50'],['Endeksler (%)','Opc A: DAX 6,30; EUROSTOXX 5,50. Opc B: DAX 5,50; EUROSTOXX 6,25','DAX 7,20; EUROSTOXX 6,40; Dow Jones 5,10']])});

L(W,'w4','Üretici: WACC’den tax rate',S+'Ex. 4','Bütün liabilities banka borcu. Vergi oranını WACC formülünden çek.',
[['WACC / Ke','%6,5 / %7,3'],['ATR / ICR','0,33 / 8'],['Revenues','28.000 €'],['COGS / SG&A','8.800 / 10.800 €'],['D&A','2.200 €'],['Bank debt','21.000 €']],[
f('Faiz','EBIT, interest expenses, Kd?',[['EBIT',8400,'€',{off:8400}],['Interest',1050,'€',{off:1050}],['Kd',5,'%',{off:5}]],'D&A COGS ve SG&A’nın içinde. ICR = EBIT/interest.','28.000 − 8.800 − 10.800 = {0}<br>8.400 / 8 = {1}<br>1.050 / 21.000 = %{2}','ICR faizi verir.','D&A’yı bir daha düşmek.'),
f('Yapı','Total assets ve equity?',[['Total assets',84848.48,'€',{off:84848.5}],['Equity',63848.48,'€',{off:63848.5}]],'28.000/0,33.','28.000 / 0,33 = {0}<br>84.848,48 − 21.000 = {1}','E ağırlığı %75,25.','ATR ile çarpmak.'),
n('Tax rate','Tax rate?',18.7,'%','(1 − t) = (WACC − Ke·wE)/(Kd·wD).','1 − (0,065 − 0,073 · 0,7525) / (0,05 · 0,2475) = %{=}','Yaklaşık %19.','1 − t’yi cevap yazmak: %81.',{off:19,offTol:.02,tol:.02})]);

L(W,'w5','Kozmetik: Ke için doğru komşular',S+'Ex. 5','Company A halka açık değil; premium kozmetiği Euro bölgesinde satıyor. Hangi şirketler benzer?',
[['Equity / bank debts','300 / 600 M€'],['Diğer liabilities','200 M€'],['Tax rate','%35'],['rf','%0,78'],['Endeks','FTSE MIB 12; Euro Stoxx 10; S&P 14 (%)'],['B','genetik ilaç, Uzak Doğu, βU 0,93'],['C','kozmetik, Euro bölgesi, βU 0,51'],['D','kozmetik, Euro bölgesi, βU 0,49']],[
m('Benzerlik','Hangileri karşılaştırılabilir?',['C ve D','B, C ve D','Sadece C'],0,'Ürün ve pazar.','B farklı ürünü farklı pazarda satıyor: iş riski farklı.','Üçünün ortalamasını almak.'),
k('relev',1.15,'','0,5 · (1 + 0,65 · 600 / 300) = {=}',{off:1.15,trap:'D’ye 800’ün hepsini koymak. Sadece 600 faizli.'}),
k('capm',11.383,'%','0,0078 + 1,15 · (0,10 − 0,0078) = %{=}',{off:11.34,why:'Euro Stoxx: satışlar Euro bölgesinde. Resmi çözüm %11,34 yazıyor, şık “yaklaşık %11,4”.'})]);

L(W,'w6','Cilt losyonu: Fransa’da satan İtalyan',S+'Ex. 6','Alpha Roma’da üretiyor, bütün ürünü Fransa’da satıyor. Önerilen iki “benzer” şirket yara bandı ve oyuncak yapıyor.',
[['Assets / equity','4.000 / 2.000 k€'],['Non-financial liabilities','1.700 k€'],['Tax rate','%50'],['10 yıllık bonolar','İtalya 2,45; Fransa 1,16; Almanya 0,78 (%)'],['Endeks','FTSE MIB 20; CAC 40 26; DAX 28 (%)'],['İlaç sektörü','βL 1,08; D/E 0,148; vergi %48'],['Gamma (bandaj)','D/E = 500/300'],['Delta (oyuncak)','D/E = 480/240']],[
n('Kaldıraç','Alpha’nın D/E’si?',.15,'','D = 4.000 − 2.000 − 1.700.','(4.000 − 2.000 − 1.700) / 2.000 = {=}','Faizsiz 1.700’ü ayıkladık.','D = 2.000 almak.',{off:.15}),
m('Beta kaynağı','βU’yu nereden alırsın?',['İlaç sektörü ortalaması','Gamma ve Delta ortalaması','Alpha’nın hisse regresyonu'],0,'Ürün, büyüklük, D/E benziyor mu?','Bandaj ve oyuncak farklı iş; D/E’leri de 2 civarında. Sektörün D/E’si 0,148, neredeyse aynı. Halka açık olmadığı için regresyon da yok.','“Aynı kanaldan satıyor” diye benzer saymak.'),
f('Beta','βU ve βL?',[['βU',1.0028,'',{off:1}],['βL',1.078,'',{off:1.075}]],'Sektörün verisiyle sök, Alpha’nınkiyle tak.','1,08 / (1 + 0,52 · 0,148) = {0}<br>1,0028 · (1 + 0,5 · 0,15) = {1}','İki D/E neredeyse aynı olduğu için beta az değişiyor.','İki adımda da aynı vergi oranını kullanmak.'),
k('capm',27.967,'%','0,0078 + 1,078 · (0,26 − 0,0078) = %{=}',{off:27.89,why:'rf: Euro bölgesinin en güvenlisi, Alman 10 yıllık. rm: ürünler Fransa’da satılıyor, CAC 40. Resmi: %27,89 (β 1,075).',trap:'2 yıllık bonoyu almak (0,48) ya da üretim İtalya’da diye FTSE MIB seçmek.'})]);

L(W,'w7','Company B: ABD piyasasının getirisi',S+'Ex. 7','Bu kez bilinmeyen rm. WACC → Ke, benzerler → βL, sonra CAPM’i rm için çöz.',
[['Equity / bank debts / payables','270 / 500 / 200 M$'],['EBIT / fin. costs / EBT / net income','100 / 25 / 75 / 45 M$'],['WACC / rf','%7 / %2'],['Comparable X','borç 437,5; equity 250; βL 1,20; vergi %35'],['Comparable Y','borç 700; equity 400; βL 1,10; vergi %32']],[
f('Oranlar','Kd ve tax rate?',[['Kd',5,'%',{off:5}],['Tax rate',40,'%',{off:40}]],'25/500; (75 − 45)/75.','25 / 500 = %{0}<br>30 / 75 = %{1}','Payables faizsiz, Kd’ye girmez.','25/700 yapmak.'),
k('ke_w',14.4074,'%','(0,07 − 0,05 · 0,6 · 500 / 770) / (270 / 770) = %{=}',{off:14.4}),
f('Beta','βU (X), βU (Y) ve Company B’nin βL’si?',[['βU X',.5614,'',{off:.56}],['βU Y',.5023,'',{off:.5}],['βL B',1.1228,'',{off:1.12}]],'İkisinin de D/E’si 1,75. B’ninki 500/270.','1,2 / (1 + 0,65 · 1,75) = {0}<br>1,1 / (1 + 0,68 · 1,75) = {1}<br>(0,5614 + 0,5023) / 2 · (1 + 0,6 · 500 / 270) = {2}','Sök, ortala, tak.','βL’lerin ortalamasını almak.'),
n('rm','rm yüzde kaç?',13.05,'%','rm = rf + (Ke − rf)/βL.','0,02 + (0,144074 − 0,02) / 1,1228 = %{=}','≈ %13.','(Ke − rf)/βL’de durmak: 11,05 o risk primi, rm değil.',{off:13})]);

L(W,'w8','Alpha 2027: TV’den WACC, FCFE’den borç',S+'Ex. 8 (= AFC23 2. çağrı)',
'Dört yıllık tablo. a) Büyümesiz TV 18.000 k€ ise WACC? b) FCFE 2025 = 2.895 k€ ise 2025 sonu finansal borç?',null,[
f('2027','ΔNOWC ve net CAPEX 2027?',[['ΔNOWC',-300,'k€',{off:-300}],['Net CAPEX',400,'k€',{off:400}]],'(950 − 1.000) + (550 − 700) − (500 − 400). CAPEX = ΔPPE + D&A.','(950 − 1.000) + (550 − 700) − (500 − 400) = {0}<br>1.000 − 1.100 + 500 = {1}','PPE 100 azalmış ama 500 amortisman var: 400 yatırılmış.','CAPEX’i ΔPPE (−100) almak: %14,72 (D şıkkı).'),
f('2027','FCFF 2027 ve WACC?',[['FCFF',2150,'k€',{off:2150}],['WACC',11.9444,'%',{off:11.94}]],'3.500·0,5 + 500 + 300 − 400. WACC = FCFF/TV.','3.500 · 0,5 + 500 + 300 − 400 = {0}<br>2.150 / 18.000 = %{1}','Büyümesiz perpetuity: TV = FCFF/WACC.','Payables’ı ters işaretle almak: %10,83 (B şıkkı).'),
t('2025','2025 FCFF (k€).',[['EBIT',3200],['− Taxes on EBIT',C(-1600)],['+ D&A',600],['− ΔNOWC',B(0,{off:0,abs:.5})],['− Net CAPEX',C(-300,{off:-300})],['<b>FCFF</b>',B(1900,{off:1900})]],'ΔNOWC = 100 − 100 − 0.','3.200 · 0,5 = {0}<br>700 − 1.000 + 600 = {2}<br>3.200 − 1.600 + 600 − 0 − 300 = {3}','Aynı şema.','ΔPPE’yi CAPEX sanmak: borç 1.800 (B şıkkı).'),
f('2025','Dividends 2025 ve finansal borç, 2025 sonu?',[['Dividends',105,'k€',{off:105}],['Borç',2400,'k€',{off:2400}]],'Payout 2025 × net profit <b>2024</b>. 2.895 = 1.900 + Δborç − 105.','0,07 · 3.000 · 0,5 = {0}<br>1.300 + 2.895 − 1.900 + 105 = {1}','2025’te net faiz sıfır.','2025 kârını kullanmak: 2.407 (D şıkkı). Δborçta (1.100) durmak (A şıkkı).')],
{extra:tab(['k€','2024','2025','2026','2027'],[['EBIT',3000,3200,3100,3500],['Receivables',800,900,1000,950],['Payables',300,300,400,500],['Inventories',700,600,700,550],['D&A',500,600,400,500],['PPE',1000,700,1100,1000],['Net fin. expenses (vergi sonrası)',0,0,100,-150],['Payout','%9','%7','%9','%8']])+'<p>Tax rate %50. Finansal borç 2024 sonu: 1.300 k€. (Derlemede Ex. 9 numarası yok, numaralama 8’den 10’a atlıyor.)</p>'});

L(W,'w10','Hannover: gizli risk-free rate',S+'Ex. 10 (= AFC23 3. çağrı)',
'Merkez Almanya’da, satışların %80’inden fazlası İtalya’da. Dört benzer adaydan biri sahte.',null,[
k('ke_w',17.0857,'%','(0,0767 − 0,04 · 0,65 · 0,65) / 0,35 = %{=}',{off:17.09,hint:'E ağırlığı 350/1.000, D ağırlığı 650/1.000.'}),
m('Benzerlik','Hangi şirketi elersin?',['Company 1','Company 2','Company 3','Company 4'],3,'D/E’leri hesapla: 2; 1,75; 2; ?','Company 4’ün D/E’si 4. Hannover 1,86. Finansal riski çok farklı.','Betası farklı diye değil, kaldıracı farklı diye elenir.'),
f('Beta','Üç şirketin ortalama βU’su ve Hannover’in βL’si?',[['βU',.531,'',{off:.53}],['βL',1.172,'',{off:1.17}]],'1,2/(1+0,65·2); 1,15/(1+0,68·1,75); 1,25/(1+0,65·2).','(1,2 / 2,3 + 1,15 / 2,19 + 1,25 / 2,3) / 3 = {0}<br>0,531 · (1 + 0,65 · 650 / 350) = {1}','Sök, ortala, tak.','Company 4’ü de katmak (A şıkkı).'),
n('rf','rf yüzde kaç? (βL = 1,17 al)',1.33,'%','Ke = rf + β·(rm − rf) → rf = (Ke − β·rm)/(1 − β).','(0,1709 − 1,17 · 0,148) / (1 − 1,17) = %{=}','rm: satışlar İtalya’da, FTSE MIB. Yuvarlamaya çok duyarlı: payda 0,17 kadar küçük.','DAX’ı kullanmak: %3,34 (B şıkkı).',{off:1.33,abs:.12,alt:[1.5]})],
{extra:tab(['Şirket','Fin. debt','Equity','βL','Vergi'],[['Company 1',640,320,'1,2','%35'],['Company 2',700,400,'1,15','%32'],['Company 3',800,400,'1,25','%35'],['Company 4',600,150,'0,75','%32']])+'<p>Hannover: equity 350, fin. debt 650 M€, Kd %4, vergi %35, WACC %7,67. FTSE MIB 14,8; S&P500 18,2; DAX 15,1 (%).</p>'});

L(W,'w11','ITALY: iki yıllık tablolardan terminal value',S+'Ex. 11 (= AFC23 3. çağrı)',
'Bilanço ve gelir tablosu tahminlerinden iki yılın FCFE’sini kur, sonra equity value 60,24 M€’yu tutturan TV’yi bul. Temettü ve sermaye artırımı yok.',null,[
n('Tax rate','Tax rate?',40,'%','27,2/68.','27,2 / 68 = %{=}','2026’da da 24,4/61 = %40.','Tabloda bir hata var: net profit 95,2 yazıyor (68 + 27,2). Doğrusu 68 − 27,2 = 40,8. Soruyu etkilemiyor.',{off:40}),
t('Şema','FCFF ve FCFE (M€).',[['EBIT',86,76],['+ D&A',18,24],['− Taxes on EBIT',C(-34.4,{off:-34.4}),C(-30.4,{off:-30.4})],['Δinventories',-42,30],['Δreceivables',5,25],['Δpayables',1,15],['− Net CAPEX',C(-33,{off:-33}),C(-34,{off:-34})],['<b>FCFF</b>',B(.6,{off:.6,abs:.05}),B(105.6,{off:105.6})],['− Fin. costs·(1 − t)',C(-10.8,{off:-10.8}),C(-9,{off:-9})],['+ ΔDebt',26,-65],['<b>FCFE</b>',B(15.8,{off:15.8}),B(31.6,{off:31.6})]],'Net CAPEX = Δtangible + D&A: 15 + 18 ve 10 + 24.','86 · 0,4 = {0}<br>285 − 270 + 18 = {2}<br>295 − 285 + 24 = {3}<br>86 + 18 − 34,4 − 42 + 5 + 1 − 33 = {4}<br>76 + 24 − 30,4 + 30 + 25 + 15 − 34 = {5}<br>0,6 − 10,8 + 26 = {8}<br>105,6 − 9 − 65 = {9}','2025’te stok şişmiş (nakit yok), 2026’da erimiş (nakit çok).','EBT üzerinden vergi almak: 10,43 (C şıkkı).',{head:['','2025','2026']}),
n('TV','TV 2026 (indirgenmemiş)?',24.4,'M€','60,24 = 15,8/1,104 + (31,6 + TV)/1,104².','(60,24 − 15,8 / 1,104) · 1,104² − 31,6 = {=}','Equity value → oran Ke (%10,4), WACC değil.','WACC (%8,2) ile indirgemek.',{off:24.4})],
{extra:tab(['M€','2024','2025','2026'],[['Inventories',48,90,60],['Receivables',85,80,55],['Tangible assets',270,285,295],['Financial debts',199,225,160],['Payables',24,25,40],['EBIT','–',86,76],['D&A','–',18,24],['Financial costs','–',18,15],['EBT / taxes','–','68 / 27,2','61 / 24,4']])+'<p>Ke %10,4; WACC %8,2; equity value 60,24 M€.</p>'});

L(W,'w12','Bellofico: market return ve FCFE',S+'Ex. 12 (= Tutoring 2026)',
'İtalyan ton balıkçısı. Finansal giderler <b>vergi sonrası</b> verilmiş; önce brütleştir.',
[['WACC / Kd','%6,75 / %6'],['Fin. expenses (net of taxes)','7,2 k€'],['Tax rate','%40'],['Equity','120 k€'],['Baldazzi','D/E 1,5; βL 1,425; %40'],['Lilangel','D/E 1,8; βL 1,664; %40'],['Manuto','D/E 1,7; βL 1,414; %40'],['Bono','İtalya 2,5; Almanya 1,5; Çin 1,8 (%)'],['TV (EV), g','720 k€, %5'],['New debts / repaid','75 / 25 k€'],['Fin. revenues','4 k€'],['ΔCAPEX','17 k€']],[
n('D','Financial debt?',200,'k€','Brüt faiz = 7,2/0,6. D = brüt/Kd.','7,2 / 0,6 / 0,06 = {=}','Kd brüt faiz oranıdır.','7,2’yi doğrudan bölmek: D 120, rm %7,1 (A şıkkı).',{off:200}),
k('ke_w',12,'%','(0,0675 − 0,06 · 0,6 · 200 / 320) / (120 / 320) = %{=}',{off:12,trap:'Tax shield’ı unutmak: rm %5,83 (C şıkkı).'}),
f('Beta','Üç βU’nun ortalaması ve Bellofico’nun βL’si?',[['βU ort.',.75,'',{off:.75}],['βL',1.5,'',{off:1.5}]],'1,425/1,9; 1,664/2,08; 1,414/2,02.','(1,425 / 1,9 + 1,664 / 2,08 + 1,414 / 2,02) / 3 = {0}<br>0,75 · (1 + 0,6 · 200 / 120) = {1}','Üçü de D/E’si yakın, eleme yok.','—',{trap:'Paydada (1 − t)’yi atlamak.'}),
n('rm','rm yüzde kaç?',8.5,'%','rf = Almanya 1,5.','0,015 + (0,12 − 0,015) / 1,5 = %{=}','CAPM tersten.','İtalyan bonosunu almak.',{off:8.5}),
f('FCFE','FCFF 2026 ve FCFE 2026?',[['FCFF',12,'k€',{off:12}],['FCFE',57.2,'k€',{off:57.2}]],'FCFF = TV·(WACC − g)/(1 + g).','720 · (0,0675 − 0,05) / 1,05 = {0}<br>12 − 7,2 + 4 · 0,6 + 75 − 25 = {1}','CAPEX zaten FCFF’nin içinde, tekrar düşülmez.','ΔCAPEX’i (17) bir daha düşmek.')]);

L(W,'w13','Beta Ltd: Pekin’de üret, ABD’de sat',S+'Ex. 13','Lüks araç üreticisi. Merkez ABD, fabrika Pekin, satış ABD. BBB notu: CDS %1,50.',
[['Total assets / equity','10 / 3 M€'],['Non-financial liabilities','2,5 M€'],['Tax rate','%40'],['Bono','Çin 2,70; ABD 1,50; Almanya 1,20 (%)'],['Endeks','CSI 300 12; S&P 500 15; DAX 9 (%)'],['Sektör','βL 0,95; D/E 0,90; vergi %35']],[
n('D/E','D/E?',1.5,'','D = 10 − 3 − 2,5.','(10 − 3 − 2,5) / 3 = {=}','Faizsiz borçları ayıkla.','7/3 almak.',{off:1.5}),
f('Beta','βU (sektör) ve βL (Beta)?',[['βU',.5994,'',{off:.6}],['βL',1.1389,'',{off:1.14}]],'1 + 0,65·0,9 ve 1 + 0,6·1,5.','0,95 / 1,585 = {0}<br>0,5994 · 1,9 = {1}','Sök ve tak.','Sektörün vergisini iki adımda da kullanmak.'),
f('Maliyet','Ke ve Kd?',[['Ke',16.875,'%',{off:16.89}],['Kd',3,'%',{off:3}]],'Satış pazarı ABD: %1,5 ve %15. Kd = rf + CDS.','0,015 + 1,1389 · 0,135 = %{0}<br>0,015 + 0,015 = %{1}','Fabrikanın yeri önemli değil.','Çin verisi: %6,83 (A şıkkı). Alman verisi: %5,10 (B şıkkı).'),
k('wacc2',7.83,'%','0,16875 · 0,4 + 0,03 · 0,6 · 0,6 = %{=}',{off:7.84})]);

L(W,'w14','Silverline: WACC ve büyümesiz TV',S+'Ex. 14 (= AFC25 2. çağrı)',
'Merkez Birleşik Krallık, tablolar sterlin, gelirin çoğu kıta Avrupası’nda. İkinci bölümde 2027 ve 2028 vergi oranları farklı.',
[['Debt; D/E','4.200 k£; 1,80'],['Tax rate 2025 / CDS','%26 / %3,41'],['Endeks','FTSE 100 9,80; EURO STOXX 50 11,70; FTSE MIB 8,40 (%)'],['10 yıllık bonolar','UK 3,60; Almanya 2,10; İtalya 4,00 (%)'],['βU sektör','0,68'],['2027: EBIT; net fin. expenses (vergi sonrası); t','1.500; 218; %26'],['2028: EBIT / interest / net income','1.180 / 150 / 824 k£'],['2028: yatırım / satış','410 / 100 k£'],['2028: ΔNWC / D&A / Δborç','95 / 220 / +160 k£'],['Payout 2028','%10'],['Ke (2028’den sonra)','%15'],['FCFE 2029','2028’in %5 fazlası, sonra sabit']],[
f('WACC','βL, Ke, Kd?',[['βL',1.5858,'',{off:1.59}],['Ke',16.48,'%',{off:16.48}],['Kd',7.01,'%',{off:7.01}]],'Resmi çözüm: rm = EURO STOXX 50, rf = UK 10 yıllık.','0,68 · (1 + 0,74 · 1,8) = {0}<br>0,036 + 1,59 · (0,117 − 0,036) = %{1}<br>0,036 + 0,0341 = %{2}','rm satışın olduğu pazardan (Avrupa), rf merkezin ve para biriminin (£) ülkesinden.','<b>Dikkat:</b> Derlemedeki diğer sorularda rf satış pazarından seçiliyor (Alman bonosu). Bu soruda resmi cevap UK bonosunu kullanıyor, sebebi tabloların sterlin olması. Şıklara bakıp karar ver.'),
k('wacc2',9.2196,'%','0,1648 / 2,8 + 0,0701 · 0,74 · 1,8 / 2,8 = %{=}',{off:9.22,trap:'FTSE 100’ü almak: %8,14 (A şıkkı).'}),
f('2028','Net profit 2027, dividends 2028, tax rate 2028?',[['Net profit 2027',892,'k£',{off:892}],['Dividends 2028',89.2,'k£',{off:89.2}],['Tax rate 2028',20,'%',{off:20}]],'NOPAT − net faiz. Payout geçen yılın kârına. EBT 2028 = 1.030.','1.500 · 0,74 − 218 = {0}<br>0,10 · 892 = {1}<br>1 − 824 / 1.030 = %{2}','Vergi oranı değişmiş; 2028’inkini kendin çıkar.','%26’yı 2028’de de kullanmak.'),
f('2028','FCFF ve FCFE 2028?',[['FCFF',759,'k£',{off:759}],['FCFE',709.8,'k£',{off:709.8}]],'1.180·0,8 + 220 − 310 − 95.','1.180 · 0,8 + 220 − 310 − 95 = {0}<br>759 − 150 · 0,8 + 160 − 89,2 = {1}','Net CAPEX = 410 − 100.','Varlık satışını unutmak: 4.065 civarı (A şıkkı). Faizi vergisiz almak: 4.532 civarı (C şıkkı).'),
n('TV','Terminal value (2029’dan itibaren sabit)?',4968.6,'k£','FCFE 2029 / Ke.','709,8 · 1,05 / 0,15 = {=}','%5 artış <b>bir kez</b>. Sonrası sabit, yani g = 0.','g = %5’i paydada kullanmak (D şıkkı).',{off:4968.6})]);

L(W,'w15','DeltaTech: temiz FCFF hesabı',S+'Ex. 15b (= AFC25 3. çağrı)','Kısa ve eksiksiz bir FCFF sorusu. Isınma turu olarak birebir.',
[['EBIT / profit before taxes / net profit','72 / 60 / 39 k€'],['D&A','18 k€'],['Varlık alışı / satışı','15 / 3 k€'],['Receivables 2026 → 2027','47 → 58 k€'],['Inventories','27 → 32 k€'],['Payables','38 → 44 k€']],[
n('Tax rate','Tax rate?',35,'%','(60 − 39)/60.','21 / 60 = %{=}','EBT üzerinden.','21/72 yapmak.',{off:35}),
t('FCFF','2027 FCFF (k€).',[['EBIT',72],['− Taxes on EBIT',C(-25.2)],['+ D&A',18],['− ΔNOWC',B(-10,{off:-10})],['− Net CAPEX',C(-12,{off:-12})],['<b>FCFF</b>',B(42.8,{off:42.8})]],'ΔNOWC = 11 + 5 − 6.','72 · 0,35 = {0}<br>47 + 27 − 38 − 58 − 32 + 44 = {1}<br>15 − 3 = {2}<br>72 − 25,2 + 18 − 10 − 12 = {3}','NOWC 10 arttı, nakit 10 azaldı.','Gelir tablosundaki vergiyi (21) kullanmak: 47 (B şıkkı). ΔNOWC’yi eklemek: 62,8 (A şıkkı).')]);

L(W,'w16','Teori: WACC ve beta',S+'theory Ex. 1–3','Üç kısa soru.',null,[
m('WACC','WACC hakkında <b>yanlış</b> olan?',['Leasing politikası WACC’yi etkiler','Hesapta credit default spread kullanılır','Tax shield yüzünden WACC genelde borcun maliyetinden düşüktür','Şirket getirilerinin oynaklığını dikkate alır'],2,'WACC, ucuz borç ile pahalı equity’nin ortalaması. Ortalama en küçükten küçük olabilir mi?','WACC, borcun vergi sonrası maliyeti ile Ke arasında kalır. Ke daha yüksek olduğu için ortalama genelde Kd’den büyüktür.','Tax shield’ı görünce doğru sanmak. Oynaklık β ile, CDS Kd ile girer.'),
m('Kaldıraç','Şirket yeni banka kredileriyle borcunu çok artırıyor, equity aynı. Ke?',['Değişmez, EBIT artışı faizi dengeler','Artar, çünkü bankalar CDS’i yükseltir','Azalır, çünkü yatırımlar EV’yi artırır','Artar, çünkü levered beta artar'],3,'Ke formülünde D/E nerede?','βL = βU·[1 + (1 − t)·D/E]. D/E artınca βL, dolayısıyla Ke artar.','CDS artışı Kd’yi etkiler, Ke’yi değil.'),
m('Beta','Borçlu benzer şirketlerin βU’su βL’lerine göre?',['Daha düşük','Daha yüksek','Aynı','Kaldıraca göre değişir'],0,'1 + (1 − t)·D/E her zaman 1’den büyük.','Kaldıraç riski ekler; sökünce beta küçülür.','“Duruma göre” şıkkına kaçmak.')]);
})();
