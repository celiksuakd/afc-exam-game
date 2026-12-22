(function(){
const {L,n,f,t,m,k,B,C,def,tab,F}=A,W='rv',S='AFC26 soru derlemesi, Relative valuation ';
def('ev2e','Köprü','Equity value kaç?','E = EV − NFP. NFP = financial debts − cash.','EV bütün finansörlerin payı. Bankanın net alacağını çıkarınca ortağın payı kalır.','NFP’yi eklemek ya da EV’de durmak.');
def('e2ev','Köprü','EV kaç?','EV = E + NFP. NFP = financial debts − cash.','Equity-side multiple (P/E) sadece ortağın payını verir. Şirketin tamamı için net borcu ekle.','E’de durmak. Soru EV istiyor.');
def('evx','Değer','Hedefin EV’si?','Ortalama multiple × hedefin kendi sayısı.','Piyasa benzer şirketin 1 €’luk EBITDA’sına kaç € veriyorsa, seninkine de onu verir.','Yanlış paydayla çarpmak: EV/EBITDA, EBITDA ile çarpılır.');
def('eqx','Değer','Hedefin equity value’su?','Ortalama P/E × net profit.','P/E ortağın gözünden bakar: 1 € net kâra piyasa kaç € ödüyor?','Sonucu EV sanmak.');

L(W,'rv0','Sıfırdan: multiples nedir?','Konu anlatımı',
'Mahallede satılık bir limonata standı var. Fiyatını bulmanın kolay yolu: yan mahallede satılan benzer standın fiyatına bak. O stand yıllık kârının 5 katına satıldıysa, seninki de kabaca kârının 5 katı eder. <b>Relative valuation</b> bu kadar.',
[['Asset-side','EV/EBITDA, EV/EBIT, EV/Revenues → sonuç EV'],['Equity-side','P/E (= market cap / net profit) → sonuç equity value'],['Köprü','EV = E + NFP; NFP = financial debts − cash'],['Benzer şirket','risk (D/E), growth ve cash flow profili + aynı iş modeli']],[
n('P/E','Hisse 12 €, EPS (earnings per share) 1,5 €. P/E?',8,'','Fiyat / EPS.','12 / 1,5 = {=}','Hisseye verdiğin parayı kâr kaç yılda geri getirir? 8 yılda.','Ters bölmek.'),
n('EV','Market capitalization 800, financial debts 300, cash 100. EV?',1000,'€','E + borç − nakit.','800 + 300 − 100 = {=}','Şirketi tamamen almak için ortağa 800 verir, borcu üstlenir, kasadaki 100’ü geri alırsın.','Cash’i eklemek.'),
n('Uygulama','Benzer şirket: EV 1.000, EBITDA 200. Senin EBITDA’n 60. EV’n?',300,'€','Multiple = 1.000/200 = 5.','1.000 / 200 · 60 = {=}','Aynı “5 katı” kuralı.','EV ile equity value’yu karıştırmak.'),
m('Seçim','Fabrikası ve makineleri değer yaratan köklü bir üretici. Hangi multiple?',['EV/EBITDA','EV/Revenues','P/E'],0,'Değeri kim yaratıyor: varlıklar mı, marka mı?','Varlık yoğun iş → asset-side. EBITDA nakde yakın ve amortisman politikasından etkilenmez. EV/Revenues, kârı henüz negatif olan genç şirketler için son çare.','Her zaman P/E kullanmak.',{key:0}),
m('Seçim','Asırlık lüks marka; değeri itibar. Hangi multiple?',['P/E','EV/EBITDA','EV/Revenues'],0,'Marka ve itibar → ortağın gözü.','Dersin kuralı: değer soyut şeylerden (know-how, marka) geliyorsa equity-side.','Şirket büyük diye asset-side seçmek.',{key:0}),
m('Benzerlik','Hedefin D/E’si 2, büyümesi %5. Hangisi benzer?',['D/E 2,2; büyüme %4,5','D/E 0,4; büyüme %5','D/E 2; büyüme −%8'],0,'Risk, growth ve cash üçü birden tutmalı.','D/E riskin göstergesi. Bir kriter bile çok sapıyorsa şirketi ele.','Tek kritere bakıp seçmek.',{key:0})],{off:'lesson'});

L(W,'rv1','Company F: Company K neden dışarıda?',S+'Ex. 1',
'Altı rakip verilmiş, biri uymuyor. Geri kalanların P/E ortalamasıyla F’nin değerini bul.',null,[
m('Benzerlik','Hangi şirketi çıkarırsın?',['H','K','M','L'],1,'D/E’ye ve cash flow’un yönüne bak.','K’nin D/E’si 4, cash flow’u azalıyor (3.600 → 3.500), diğerlerinde neredeyse ikiye katlanıyor. Risk ve growth tutmuyor.','P/E’si ortalamadan sapıyor diye elemek. Sapma sonuçtur, sebep değil.'),
n('P/E','Kalan beş şirketin ortalama P/E’si?',2.315,'','Fiyat / EPS: 2; 1,375; 4,2; 2,2; 1,8.','(2,8 / 1,4 + 2,75 / 2 + 4,2 / 1 + 3,96 / 1,8 + 1,8 / 1) / 5 = {=}','Her şirket eşit ağırlıkta.','K’yi katmak: 2,16.',{off:2.315}),
n('Net profit','F’nin net profit’i?',1710,'k€','(EBIT − net fin. expenses)·(1 − t).','(3.900 − 1.050) · 0,6 = {=}','P/E net kârla çarpılır.','Faizi atlamak.',{off:1710}),
k('eqx',3958.65,'k€','2,315 · 1.710 = {=}',{off:3958,trap:'EBIT ile çarpmak: 9.028 (A şıkkı). EBT ile çarpmak: 6.598 (D şıkkı).'})],
{extra:tab(['','H','I','J','K','L','M'],[['Price (€)','2,8','2,75','4,2','1,26','3,96','1,8'],['EPS (€)','1,4','2','1','0,9','1,8','1'],['Net cash flow 2018 (k€)',1100,950,1000,3600,1300,1200],['Net cash flow 2019 (k€)',2000,1700,1800,3500,2200,2100],['D/E','2,0','1,9','2,4','4,0','1,8','3,0']])+'<p>Company F: EBIT 3.900 k€, net financial expenses 1.050 k€, tax rate %40, 1.000 bin hisse.</p>'});

L(W,'rv2','PEG: büyümeyi hesaba kat',S+'Ex. 2',
'P/E yüksek diye pahalı demek acele olur; belki hızlı büyüyordur. <b>PEG</b> (price/earnings to growth) P/E’yi kâr büyümesine böler.',
[['F: fiyat; EPS 2018 → 2019','3,5 €; 0,97 → 1,00'],['D: fiyat; EPS 2018 → 2019','3,5 €; 0,30 → 0,35'],['Hisse sayısı','iki yılda da sabit']],[
f('P/E','P/E (F) ve P/E (D)?',[['F',3.5,'',{off:3.5}],['D',10,'',{off:10}]],'Fiyat / EPS 2019.','3,5 / 1 = {0}<br>3,5 / 0,35 = {1}','D ilk bakışta üç kat pahalı.','EPS 2018’i kullanmak.'),
f('Growth','EPS büyümesi yüzde, F ve D?',[['F',3.0928,'%',{off:3,offTol:.04}],['D',16.667,'%',{off:16.7}]],'(yeni − eski)/eski.','(1 − 0,97) / 0,97 = %{0}<br>(0,35 − 0,30) / 0,30 = %{1}','Hisse sayısı sabit olduğu için EPS büyümesi = kâr büyümesi.','Yeni değere bölmek.'),
f('PEG','PEG (F) ve PEG (D)? (F için %3 al)',[['F',1.1667,'',{off:1.17}],['D',.6,'',{off:.59,offTol:.02}]],'P/E / (büyüme × 100).','3,5 / 3 = {0}<br>10 / 16,667 = {1}','Büyümesine göre D daha ucuz.','Büyümeyi 0,03 diye koyup 117 bulmak.'),
m('Sonuç','Doğru cümle?',['PEG (F) < PEG (D)','PEG (D) < PEG (F)','EV (F) < EV (D)','Equity value (D) < equity value (F)'],1,'EV ve D’nin hisse sayısı verilmiş mi?','EV’ler ve D’nin equity value’su bilinmiyor; sadece PEG karşılaştırılabilir.','P/E sıralamasını PEG sıralaması sanmak.')]);

L(W,'rv3','Mondo: marka mı, makine mi?',S+'Ex. 3',
'Navigasyon uygulaması yapan köklü bir IT şirketi. Değeri know-how ve intangible assets yaratıyor. Altı benzer şirket hazır.',
[['Net income / EBITDA','17 / 49 M$'],['P/E’ler','13,3; 14,4; 19,1; 12,1; 13,8; 22,3'],['EBITDA/EV sütunu','7,1; 7,3; 9,9; 5,1; 6,3; 4,4'],['S&P 500 ortalama P/E','15,6'],['DCF sonucu','289 M$']],[
m('Multiple','Hangisi?',['P/E, altı benzer şirket','EV/EBITDA','P/E, S&P 500 ortalaması'],0,'Değer soyut varlıklardan geliyor ve soru equity value istiyor.','Equity-side. S&P 500 ise benzer şirketler değil, bütün piyasa.','S&P 500’ü kullanmak: 265 (B şıkkı).',{}),
n('P/E','Ortalama P/E?',15.833,'','Altısını topla.','(13,3 + 14,4 + 19,1 + 12,1 + 13,8 + 22,3) / 6 = {=}','Hepsinin benzer olduğu metinde yazıyor.','S&P satırını yedinci şirket gibi katmak.',{off:15.83}),
k('eqx',269.17,'M$','15,833 · 17 = {=}',{off:269,trap:'DCF ile aynı çıkmasını beklemek. İki yöntem farklı sonuç verebilir.'})]);

L(W,'rv4','Liam Co: zarar eden elektrikli araç şirketi',S+'Ex. 4',
'Gelirin 2/3’ü araçtan, 1/3’ü enerji sisteminden. Kâr yok. Hangi multiple hâlâ çalışır?',
[['Revenues','23.128 k$'],['Operating costs (D&A hariç)','23.455 k$'],['D&A','8.233 k$'],['Bank debt / cash','10.000 / 1.714 k$'],['Hisse','171.600'],['EV/Revenues, araç','1,10; 0,91; 0,91'],['EV/Revenues, enerji','10,87; 11,31'],['EV/Revenues, tech','3,50; 4,20; 3,20']],[
n('EBITDA','EBITDA?',-327,'k$','Revenues − operating costs.','23.128 − 23.455 = {=}','Negatif EBITDA ile çarpılan multiple anlamsız. Geriye EV/Revenues kalıyor.','Negatif EV bulup kabul etmek (A şıkkı).'),
n('Multiple','Ağırlıklı EV/Revenues?',4.345,'','Araç ortalaması × 2/3 + enerji ortalaması × 1/3.','(1,10 + 0,91 + 0,91) / 3 · 2 / 3 + (10,87 + 11,31) / 2 · 1 / 3 = {=}','İki işin fiyatı farklı; gelir paylarıyla tart. Metinde teknoloji işi yok, tech şirketlerini alma.','Beş şirketin düz ortalamasını almak.',{off:4.35}),
n('EV','EV? (multiple 4,35)',100606.8,'k$','× revenues.','4,35 · 23.128 = {=}','—','EBITDA ile çarpmak.',{off:100606.8,why:'EV/Revenues, gelirle çarpılır.'}),
k('ev2e',92320.8,'k$','100.606,8 − (10.000 − 1.714) = {=}',{off:92320.8}),
n('Hisse','Hisse başına değer?',538,'$','k$ → $, sonra 171.600’e böl.','92.320,8 / 171,6 = {=}','Birimlere dikkat: bin dolar.','EV’yi bölmek: 586. D şıkkındaki 558,22 de yanlış.',{off:538})]);

L(W,'rv5','Teta: küresel içecek markası',S+'Ex. 5','Aynı ürünü her yerde satıyor. Tabloda küresel ve yerel markalar ayrı.',
[['EBITDA / FCFE','3.420 / 1.542 M$'],['Financial debts / cash','3.000 / 1.702 M$'],['Alpha: EV / EBITDA','24.600 / 2.090'],['Beta','21.450 / 1.876'],['Gamma','19.070 / 1.540'],['Yerel: Delta','4.050 / 174'],['Yerel: Epsilon','7.210 / 288']],[
n('Multiple','Ortalama EV/EBITDA?',11.862,'','Sadece küresel markalar.','(24.600 / 2.090 + 21.450 / 1.876 + 19.070 / 1.540) / 3 = {=}','Yerel markaların işi ve boyutu farklı: EV/EBITDA’ları 23–25.','Beşinin ortalaması: 56.100’e götürür (D şıkkı).',{off:11.86}),
k('evx',40561.2,'M$','11,86 · 3.420 = {=}',{off:40561.2}),
k('ev2e',39263.2,'M$','40.561,2 − (3.000 − 1.702) = {=}',{off:39263,trap:'Nakdi unutup 3.000’in hepsini düşmek: 37.561 (A şıkkına yakın).'})]);

L(W,'rv6','STEEL, BLACK’e ne ödemeli?',S+'Ex. 6 ve 7','Aynı soru derlemede iki kez var. Asya pazarında çalışan bir boru üreticisi satın alınacak.',
[['BLACK: EBITDA / net debt','35,9 / 17,3 M€'],['BLUE (global): EV / EBITDA','2.600 / 137,1'],['GREEN (global)','1.561 / 108'],['YELLOW (Asya)','245,8 / 39,2'],['RED (Asya)','194,2 / 28,3'],['ORANGE (Asya)','194,1 / 32,6']],[
m('Benzerlik','Hangileri?',['YELLOW, RED, ORANGE','Beşi de','BLUE ve GREEN'],0,'Pazar ve boyut.','Global iki şirket hem çok büyük hem başka pazarlarda.','“Hepsi boru yapıyor” deyip hepsini almak.'),
n('Multiple','Ortalama EV/EBITDA?',6.362,'','6,27; 6,86; 5,95.','(245,8 / 39,2 + 194,2 / 28,3 + 194,1 / 32,6) / 3 = {=}','10 yıllık yerleşik üretici → EV/EBITDA, EV/Revenues değil.','—',{off:6.36,trap:'EV yerine equity value’yu EBITDA’ya bölmek.'}),
k('evx',228.32,'M€','6,36 · 35,9 = {=}',{off:228.32}),
k('ev2e',211.02,'M€','228,32 − 17,3 = {=}',{off:211.02,trap:'EV’de durmak: 228,34 (C şıkkı). Şirketi alırken borcu da üstlenirsin, bu yüzden hisselere EV’den az ödersin.'})]);

L(W,'rv8','Çanta: Company C’nin market cap’i',S+'Ex. 8',
'Tersine soru: analistin sonucu belli, kullandığı benzer şirketlerden birinin değeri gizli.',
[['A: equity value (analist)','236 M€'],['A: EBITDA / NFP','138 / 40 M€'],['B: ayakkabı, global, kalite; +%5,4; lev. 2,2','EBITDA 141, NFP 45, market cap 250'],['C: çanta, global, kalite; +%6,2; lev. 1,9','EBITDA 145, NFP 37, market cap ?'],['D: çanta, niş; +%1,8; lev. 1,3','EBITDA 40, NFP 26, market cap 20'],['E: çanta, düşük maliyet; +%2,4; lev. 1,2','EBITDA 37, NFP 24, market cap 25'],['A’nın büyümesi / leverage','+%5,8 / 2,1']],[
m('Benzerlik','Analist kimleri kullanmıştır?',['B ve C','C ve D','C, D ve E','Sadece C'],0,'Growth ve leverage’a bak, ürüne değil.','B ayakkabı satıyor ama iş modeli, büyümesi ve riski aynı. Benzerlik ürün değil, para kazanma biçimidir.','“Çanta” yazanları toplamak.'),
f('A','A’nın EV’si ve EV/EBITDA’sı?',[['EV',276,'M€',{off:276}],['EV/EBITDA',2,'',{off:2}]],'236 + 40.','236 + 40 = {0}<br>276 / 138 = {1}','A’nın multiple’ı = B ile C’nin ortalaması.','Equity ile bölmek.'),
f('C','EV/EBITDA (B) ve (C)?',[['B',2.0922,'',{off:2.09}],['C',1.9078,'',{off:1.91}]],'C = 2·2 − B.','(250 + 45) / 141 = {0}<br>2 · 2 − 2,0922 = {1}','Ortalama ve bir üye biliniyorsa diğeri çıkar.','—',{trap:'B’nin NFP’sini eklemeyi unutmak.'}),
n('C','Company C’nin market cap’i?',239.6,'M€','1,9078·145 − 37.','1,9078 · 145 − 37 = {=}','EV’den equity’ye dönerken NFP çıkar.','EV’de durmak: 276,6.',{off:239.6})]);

L(W,'rv9','GOod TO TAste: FCFE’den TV’ye',S+'Ex. 9','Relative valuation bölümünde ama aslında DCF. FCFE’den geriye FCFF’yi bul.',
[['FCFE 2025','4.700 k€'],['Fin. revenues / expenses','800 / 1.200 k€'],['Debt repayment / new debt','8.000 / 5.000 k€'],['Dividends','3.000 k€'],['WACC / Ke','%8 / %10'],['Tax rate','%25'],['g','%5']],[
t('FCFF','Geriye doğru (k€).',[['FCFE',4700],['− Fin. revenues·(1 − t)',C(-600,{off:-600})],['+ Fin. expenses·(1 − t)',B(900,{off:900})],['+ Debt repayment',B(8000)],['− New debt',C(-5000)],['+ Dividends',B(3000)],['<b>FCFF</b>',B(11000,{off:11000})]],'Her işaret tersine döner.','800 · 0,75 = {0}<br>1.200 · 0,75 = {1}<br>4.700 − 600 + 900 + 8.000 − 5.000 + 3.000 = {5}','EBITDA ve CAPEX burada yem; ihtiyacın yok.','Faizleri vergisiz almak: 11.100 → TV 388.500 (B şıkkı).'),
n('TV','TV 2025?',385000,'k€','FCFF·(1 + g)/(WACC − g).','11.000 · 1,05 / (0,08 − 0,05) = {=}','FCFF → WACC.','Ke ile bölmek.',{off:385000})]);

L(W,'rv10','Mufflin: oyunun değeri kullanıcıda',S+'Ex. 10 (= AFC21 1. çağrı)','Ücretsiz mobil oyun, gelir reklam ve uygulama içi satıştan. Muhasebe kârı küçük; değeri asıl ne yaratıyor?',null,[
m('Value driver','Hangi multiple?',['EV / average daily active users','EV / number of downloads','EV / EBITDA','P / book value'],0,'Para ne zaman giriyor: indirince mi, oynayınca mı?','Reklam aktif kullanıcıya gösterilir. İndirip açmayan para getirmez.','Downloads’ı almak.'),
m('Benzerlik','Hangi şirketler?',['A, D ve E','A, C ve E','A, B ve D','Hepsi'],0,'Büyüme, pazar, gelir modeli.','B ücretli indirme, büyümesi %0,3. C Çin’de, küçülüyor. A, D, E Amerika’da reklam + abonelik modeliyle büyüyor.','C’yi “o da oyun” diye almak.'),
n('Multiple','Ortalama EV / günlük kullanıcı?',4.515,'$','200/50; 250/55; 150/30.','(200 / 50 + 250 / 55 + 150 / 30) / 3 = {=}','Bin $ / bin kullanıcı = $ / kullanıcı.','Birimi karıştırmak.',{off:4.52}),
n('EV','Mufflin’in EV’si? (4,52 ile)',226000,'$','50.000 kullanıcı.','4,52 · 50.000 = {=}','—','Sonuca cash eklemek ya da çıkarmak. Soru EV istiyor.',{off:226000,why:'Kullanıcı başına değer × kullanıcı.'})],
{extra:tab(['Şirket','EV (k$)','Günlük kullanıcı (k)','Downloads (k)','İş','D/E','Kâr büyümesi'],[['A',200,50,800,'yemek app, reklam + abonelik, ABD','2,1','+%10'],['B',300,60,1300,'ücretli dating app, ABD','1','+%0,3'],['C',500,120,2000,'reklamlı oyun, Çin','0,8','−%5'],['D',250,55,1200,'online gazete, reklam + abonelik, ABD','1,8','+%8'],['E',150,30,700,'sosyal medya, reklam + abonelik, ABD','2,2','+%6'],['Mufflin','?',50,1000,'reklam + premium oyun, ABD','2','+%10']])});

L(W,'rv11','WEST: el yapımı ayakkabı, otomatik fabrika',S+'Ex. 11 (= AFC21 3. çağrı)','Üç kısa soru: kimler benzer, hangi multiple, EV kaç?',
[['WEST','EBITDA 148; +%5,8; leverage 2,1; global, kalite'],['B','global, kalite; EBITDA 151; NFP 54; market cap 248; +%5,4; 2,2'],['C','global, kalite; EBITDA 155; NFP 45; market cap 240; +%6,2; 1,9'],['D','sadece İtalya; EBITDA 50; NFP 36; market cap 32; +%1,8; 1,3'],['E','global, düşük maliyet; EBITDA 46; NFP 34; market cap 39; +%4,4; 1,2']],[
m('Benzerlik','WEST’e benzeyenler?',['B ve C','B, C ve E','D ve E','Hiçbiri'],0,'Rekabet biçimi + growth + leverage.','D yerel ve küçük, E ucuzluktan kazanıyor.','“Men’s Business Shoes” yazan D ve E’yi seçmek.'),
m('Multiple','En uygun multiple?',['EV/revenues','EV/EBITDA','EV/EBIT','P/E'],1,'Makineleri yoğun kullanan, 90’lardan beri çalışan üretici.','EBITDA nakde yakın ve amortisman politikasından bağımsız; bu yüzden EV/EBIT’e tercih edilir.','Lüks ürün diye P/E seçmek. Burada ATR önemli denmiş.'),
f('EV/EBITDA','B ve C?',[['B',2,'',{off:2}],['C',1.8387,'',{off:1.84}]],'(market cap + NFP)/EBITDA.','(248 + 54) / 151 = {0}<br>(240 + 45) / 155 = {1}','EV’yi kendin kur.','Market cap’i EBITDA’ya bölmek.'),
k('evx',284.16,'M€','1,92 · 148 = {=}',{off:284.16})]);

L(W,'rv12','Earth: iki BU, iki yöntem',S+'Ex. 12 (= AFC21 2. çağrı)','Bağımsız iki <b>business unit</b> (BU). North maliyetle, South itibarla yarışıyor. Her birini kendi yöntemiyle değerle, EV’leri topla.',null,[
m('North','North için benzerler?',['Alpha ve Gamma','Alpha ve Beta','Üçü de'],0,'Boyuta bak.','Beta’nın geliri 4.000, North’unki 20.000. EBITDA’sı da çok küçük.','D/E’si benzer diye Beta’yı almak.'),
n('North','North’un EV’si?',127500,'€','EV/EBITDA ikisinde de aynı.','((100.000 + 6.500) / 7.100 + (125.000 + 8.500) / 8.900) / 2 · 8.500 = {=}','Cost leadership → varlık verimliliği → asset-side. Multiple 15.','NFD’yi eklememek.',{off:127500}),
f('South','P/E (Delta) ve P/E (Epsilon)?',[['Delta',200,'',{off:200}],['Epsilon',220,'',{off:220}]],'Hisse sayısı × <b>piyasa</b> fiyatı / net profit.','40.000 · 7 / 1.400 = {0}<br>44.000 · 6 / 1.200 = {1}','İtibar → equity-side. EBIT’leri negatif olduğu için EV/EBIT zaten kullanılamaz.','Nominal value kullanmak.'),
n('South','South’un EV’si?',258000,'€','E = 210·1.200; sonra NFD ekle.','210 · 1.200 + 6.000 = {=}','P/E equity value verir; North ile toplamak için EV’ye çevir.','252.000’de durmak.',{off:258000}),
n('Earth','Earth’ün EV’si?',385500,'€','İkisini topla.','127.500 + 258.000 = {=}','Bağımsız BU’ların değerleri toplanır.','Equity ile EV’yi toplamak.',{off:385500})],
{extra:tab(['','Revenues','EBITDA','D/E','Avantaj','Market cap','NFD'],[['NORTH',20000,8500,'2,5','cost leadership','?',8000],['Alpha',18000,7100,'2,3','productivity',100000,6500],['Beta',4000,1200,'2,4','plant saturation',30000,800],['Gamma',21000,8900,'2,6','cost leadership',125000,8500]])+tab(['','EBIT','D/E','Net profit','Avantaj','Hisse','Nominal / piyasa (€)','NFD'],[['SOUTH',2000,'3,0',1200,'reputation','–','–',6000],['Delta',-500,'2,8',1400,'image',40000,'0,18 / 7,00',5000],['Epsilon',-1000,'2,9',1200,'brand',44000,'0,23 / 6,00',7000],['Zeta',300,'4',600,'economy of scale',90000,'0,16 / 2,00',6000]])});

L(W,'rv13','Asterion: analist hangi multiple’ı kullandı?',S+'Ex. 13 (= AFC22 1. çağrı)','EV’nin 580,5 M€ bulunduğu belli. Her multiple’ı dene, tutanı bul. Bu soru tipi (CARFRAMES, GEARTECH) çok tekrar ediyor.',
[['Asterion: revenues / EBIT / net earnings','850 / 54 / 40 M€'],['EV tahmini','580,5 M€']],[
f('Dene','EV/EBIT ile EV ve EV/Revenues ile EV?',[['EV/EBIT',580.5,'M€',{off:580.5}],['EV/Revenues',569.8,'M€',{off:569.5}]],'Ortalama × Asterion’un sayısı.','(600 / 60 + 550 / 50 + 450 / 40) / 3 · 54 = {0}<br>(600 / 800 + 550 / 900 + 450 / 700) / 3 · 850 = {1}','Tutan EV/EBIT.','“Yakın çıktı” deyip EV/Revenues’u kabul etmek.'),
n('Dene','P/E ile equity value?',580.55,'M€','Equity / net earnings: 380/29,31; 350/20,3; 400/30.','(380 / 29,31 + 350 / 20,3 + 400 / 30) / 3 · 40 = {=}','Rakam 580,5’e denk geliyor ama bu <b>equity value</b>. EV olması için NFP eklenmeli.','B şıkkına düşmek: iki yöntem aynı şeyi ölçmüyor.',{off:580.4}),
m('13a','Doğru şık?',['E/EBIT kullanıldı','P/E ve EV/EBIT aynı EV’yi verir','EV/Revenues kullanıldı','Hiçbiri'],3,'EV/EBIT şıklarda var mı?','Kullanılan EV/EBIT ve şıklarda yok. E/EBIT pay ile paydayı karıştırıyor.','E/EBIT’i EV/EBIT diye okumak.'),
m('13b','D ve E panele eklenirse?',['Risk profilleri benzer','P/E kullanılamaz','Sadece EV/Revenues kullanılabilir','Hiçbiri'],1,'E’nin net earnings’i −20.','Negatif kârla P/E anlamsız. EBIT’ler pozitif olduğu için EV/EBIT hâlâ çalışır.','Tek negatif sayı görünce EV/Revenues’a kaçmak.')],
{extra:tab(['M€','Fin. debts','Cash','Equity','EV','Revenues','EBIT','Net earnings'],[['A',300,80,380,600,800,60,'29,31'],['B',400,200,350,550,900,50,'20,3'],['C',300,250,400,450,700,40,30],['D (13b)',500,50,300,750,850,70,30],['E (13b)',450,100,200,550,900,60,-20]])});

L(W,'rv14','Alpha ve Beta: multiple’dan satışa',S+'Ex. 14 (= AFC23 1. çağrı)','Yine tersten: EV/EBITDA multiple’ı ve EV’den EBITDA’yı, oradan satışları bul.',
[['Alpha: equity market value / net fin. debt','10.710 / −210 M€'],['Beta','9.625 / −175 M€'],['EBITDA margin','ikisi de %50'],['Alpha, Beta D/E','1,10 / 1,15'],['A: EV / EBITDA; büyüme; D/E','15.000 / 750; +%120; 1,10'],['B','11.000 / 500; +%110; 1,15'],['C','45.000 / 900; +%5; 1,40'],['D','2.000 / −150; −%5; 1,30']],[
m('14a','Doğru cümle?',['P/E, amortisman politikasından etkilenir','EBIT’in pozitif olması multiple seçimini etkilemez','Hangi multiple kullanılırsa kullanılsın EV aynı çıkar','Hiçbiri'],0,'Amortisman net kârın neresinde?','D&A net kârı düşürür, P/E’nin paydası değişir. EBITDA’lı multiple’ın güzelliği bundan etkilenmemesi.','“Hiçbiri”ne kaçmak.'),
n('Multiple','Ortalama EV/EBITDA?',21,'','A ve B.','(15.000 / 750 + 11.000 / 500) / 2 = {=}','C yavaş büyüyor ve riskli, D negatif.','C’yi katmak: 30,7 (B şıkkı).',{off:21}),
f('EV','EV (Alpha) ve EV (Beta)?',[['Alpha',10500,'M€',{off:10500}],['Beta',9450,'M€',{off:9450}]],'NFD negatif: nakit borçtan fazla.','10.710 − 210 = {0}<br>9.625 − 175 = {1}','EV, equity value’dan <b>küçük</b> çıkabilir.','Book value kullanmak (C şıkkı).'),
f('Sales','Satışlar (Alpha, Beta)?',[['Alpha',1000,'M€',{off:1000}],['Beta',900,'M€',{off:900}]],'EV/21/0,5.','10.500 / 21 / 0,5 = {0}<br>9.450 / 21 / 0,5 = {1}','EBITDA = EV / multiple; satış = EBITDA / margin.','EBITDA’da durmak.')]);

L(W,'rv15','Rainbow: dijital eser başına değer',S+'Ex. 15 (= AFC23 2. çağrı)','Pastels fabrikada, NFT yaratıcılıkla para kazanıyor. Toplam equity value biliniyor; NFT’nin multiple’ı gizli.',
[['Equity value Rainbow','2.285.400 €'],['NFT: eser sayısı','200'],['Pastel: EBITDA; borç; cash; equity','200.000; 36.000; 10.000; 18.000 €'],['White: EBITDA; borç; cash; equity; market cap','180.000; 40.000; 6.000; 19.000; 1.500.000'],['Black','210.000; 35.000; 9.000; 16.000; 1.600.000'],['Grey','190.000; 44.000; 10.000; 11.000; 1.400.000']],[
m('Benzerlik','Pastel’e benzemeyen?',['White','Black','Grey'],2,'Borç/equity: Pastel 2.','Grey’in D/E’si 4.','Gelire bakıp hepsini almak: 3.620 (C şıkkı).'),
n('Multiple','Ortalama EV/EBITDA? (iki hane)',8.13,'','EV White 1.534.000, EV Black 1.626.000.','((1.500.000 + 40.000 − 6.000) / 180.000 + (1.600.000 + 35.000 − 9.000) / 210.000) / 2 = {=}','Seri üretim → EV/EBITDA.','NFP işaretini ters almak: 3.472 (A şıkkı).',{off:8.13}),
n('Pastel','Pastel’in equity value’su?',1600000,'€','8,13·200.000 − 26.000.','8,13 · 200.000 − 36.000 + 10.000 = {=}','EV → equity: NFP düş.','EV’de durmak.',{off:1600000}),
n('NFT','Eser başına ortalama multiple?',3427,'€','(Toplam − Pastel)/200.','(2.285.400 − 1.600.000) / 200 = {=}','Bağımsız BU’ların equity value’ları toplanır.','—',{off:3427,trap:'Pastel’in equity value’su yerine EV’sini çıkarmak: 3.297.'})]);

L(W,'rv16','CARFRAMES: tesadüfen doğru P/E',S+'Ex. 16 (= AFC23 3. çağrı)','EV 520,24 M€. İki farklı multiple aynı sayıyı veriyor, ama sadece biri doğru gerekçeye sahip.',
[['CARFRAMES: revenues / EBIT / net profit','830 / 56 / 27 M€'],['NFD','70,42 M€']],[
n('EV/EBIT','EV/EBIT ile EV?',520.2,'M€','725/80; 600/65; 450/47.','(725 / 80 + 600 / 65 + 450 / 47) / 3 · 56 = {=}','Tuttu.','Çözümde payda “48” yazıyor, tabloda 47. 9,57 değeri 47 ile çıkıyor; yazım hatası.',{off:520.24}),
n('P/E','P/E ile EV?',520.28,'M€','(507/45 + 400/30 + 330/13)/3·27 + NFD.','(507 / 45 + 400 / 30 + 330 / 13) / 3 · 27 + 70,42 = {=}','Bu da tuttu! Ama parça üreten, varlıkla değer yaratan bir şirkete P/E uygun değil. Resmi cevap: EV/EBIT.','“İkisi de tutuyor” diye P/E’yi işaretlemek (C şıkkı).',{off:520.24}),
n('16b','TRUCK (675/68) ve WHEELS (733/78) eklenirse equity value?',458.2,'M€','Beş EV/EBIT ortalaması × 56 − NFD.','(725 / 80 + 600 / 65 + 450 / 47 + 675 / 68 + 733 / 78) / 5 · 56 − 70,42 = {=}','TRUCK’ın net kârı negatif: P/E artık imkânsız, EV/EBIT çalışır.','EV’de durmak: 528,6.',{off:458.22})],
{extra:tab(['M€','Fin. liab.','Cash','Equity','EV','Revenues','EBIT','Net profit'],[['ACC0',400,106,507,725,900,80,45],['MULE',500,250,400,600,850,65,30],['CABLES',300,240,330,450,800,47,13],['TRUCK (16b)',700,45,270,675,765,68,'−2,9'],['WHEELS (16b)',600,110,266,733,990,78,32]])});

L(W,'rv17','HePo: EV’den EBIT’e, sonra P/E',S+'Ex. 17','İlk bölüm tersten EBIT, ikinci bölüm EV’den market cap’e inip P/E.',null,[
m('Benzerlik','HePo (revenues 250, +%4,2, D/E 1,45) kimlere benzer?',['A, C, E, F','A, B, C, E, F','A, C, D, E, F','Hepsi'],0,'B’nin D/E’si, D’nin büyümesi?','B: D/E 2,5 ve +%16. D: −%1,2 büyüme.','D’yi katmak: 70,13 (A şıkkı). B’yi katmak: 65,02 (B şıkkı).'),
n('Multiple','Ortalama EV/EBITDA?',5.55,'','407/74; 312/60; 560/100; 708/120.','(407 / 74 + 312 / 60 + 560 / 100 + 708 / 120) / 4 = {=}','EBIT’ler verilmemiş, köklü şirket → EV/EBITDA.','EV/Revenues seçmek.',{off:5.55}),
n('17a','HePo’nun EBIT’i?',67.8,'M€','EBITDA = 466,2/5,55. EBIT = EBITDA − D&A.','466,2 / 5,55 − 16,2 = {=}','EV’yi multiple’a bölünce EBITDA çıkar.','EBITDA’da durmak: 84.',{off:67.8}),
t('17b','Altı şirketin equity value’su (M€).',[['Financial liabilities',135,B(150),130,170.5,B(168),216],['− Cash',-10,-12,-15,-22,-20,-18],['NFP',B(125,{off:125}),138,B(115,{off:115}),148.5,148,B(198,{off:198})],['EV',407,364,312,504,560,708],['<b>Equity value</b>',B(282,{off:282}),B(226,{off:226}),B(197,{off:197}),B(355.5,{off:355.5}),B(412,{off:412}),B(510,{off:510})]],'Fin. liab. = D/E × book equity.','2,5 · 60 = {0}<br>1,4 · 120 = {1}<br>407 − 125 = {5}','D/E’deki D finansal borç; non-financial liabilities yem.','D’yi total liabilities sanıp non-fin. liabilities’i düşmek: 12,69 (A şıkkı).',{head:['','A','B','C','D','E','F']}),
n('17b','Ortalama P/E?',10.18,'','Equity value / net profit, altı şirket.','(282 / 32 + 226 / 18 + 197 / 25 + 355,5 / 45 + 412 / 35 + 510 / 42) / 6 = {=}','Soru altısını da benzer kabul et diyor.','NFP’yi EV’ye eklemek: 19,65 (C şıkkı).',{off:10.18})],
{extra:tab(['M€','A','B','C','D','E','F'],[['Revenues',200,190,210,250,240,290],['EBITDA',74,55,60,105,100,120],['D/E','1,5','2,5','1,3','1,55','1,4','1,6'],['Net profit',32,18,25,45,35,42],['Growth','%5','%16','%4','−%1,2','%6','%3,5'],['EV',407,364,312,504,560,708],['Equity book value',90,60,100,110,120,135],['Cash',10,12,15,22,20,18]])+'<p>HePo: EV 466,20; D&A 16,2 M€.</p>'});

L(W,'rv18','Alpha: Beta P/E ile, Gamma EV/EBITDA ile',S+'Ex. 18 (= 2025 1. tur)','Earth sorusunun yeni hali. Yöntemler verilmiş, benzerleri ve köprüleri sen kur.',null,[
f('Beta','P/E (B) ve P/E (C)?',[['B',6.25,'',{off:6.25}],['C',8.73,'',{off:8.73}]],'Hisse × piyasa fiyatı / net profit.','30.000 · 10 / 48.000 = {0}<br>45.000 · 9,7 / 50.000 = {1}','A’nın D/E’si 0,8 ve kârı düşük: dışarıda.','Nominal value ile çarpmak: 66.412 (A şıkkı).'),
n('Beta','EV (Beta)?',459400,'€','7,49·60.000 + NFD.','7,49 · 60.000 + 10.000 = {=}','P/E → equity → EV.','NFD’yi çıkarmak: 492.070’e götürür (C şıkkı).',{off:459400}),
f('Gamma','EV/EBITDA (D) ve (F)?',[['D',7.1429,'',{off:7.14}],['F',7,'',{off:7}]],'EBITDA = EBIT + D&A.','(40.000 · 1,25 + 15.000) / (8.000 + 1.100) = {0}<br>(13.000 · 4 + 18.000) / (8.800 + 1.200) = {1}','E’nin D/E’si 1,6 ve boyutu küçük: dışarıda.','EBIT’e bölmek.'),
n('Gamma','EV (Gamma)? (7,07 ile)',63630,'€','EBITDA = 8.000 + 1.000.','7,07 · 9.000 = {=}','—','EBIT ile çarpmak: 56.560.',{off:63630,why:'Multiple’ın paydası neyse onunla çarp.'}),
n('Alpha','EV (Alpha)?',523030,'€','Topla.','459.400 + 63.630 = {=}','Bağımsız BU’lar.','Birini equity value olarak bırakmak.',{off:523030})],
{extra:tab(['','EBIT','D/E','Net profit','Avantaj','Hisse','Nominal / piyasa','NFD'],[['Beta',100000,'2,0',60000,'reputation','–','–',10000],['A',10000,'0,8',30000,'productivity',50000,'0,17 / 8,50',5000],['B',-80000,'1,7',48000,'image',30000,'0,21 / 10,00',9000],['C',-90000,'1,8',50000,'reputation',45000,'0,19 / 9,70',9500]])+tab(['','Revenues','EBIT','D/E','Avantaj','NFD','D&A','Hisse','Nominal / piyasa'],[['Gamma',15000,8000,'2,5','cost leadership',20000,1000,'–','–'],['D',13000,8000,'2,3','plant saturation',15000,1100,40000,'0,75 / 1,25'],['E',10000,5500,'1,6','brand',12000,500,25000,'0,80 / 1,60'],['F',17000,8800,'2,2','economy of scale',18000,1200,13000,'2,90 / 4,00']])});

L(W,'rv19','Isınma: P/E’den hisse fiyatı',S+'Ex. 19 (= 2025 1. tur)','Bir dakikalık soru.',[['Net income','25 M€'],['EBITDA','50 M€'],['Fin. debts / cash','40 / 10 M€'],['Hisse','10 milyon'],['P/E / EV/EBITDA','15 / 8']],[
n('Fiyat','P/E’ye göre hisse fiyatı?',37.5,'€','Net income × P/E / hisse.','25 · 15 / 10 = {=}','P/E doğrudan equity value verir.','EV/EBITDA yolu: 37,00 (A şıkkı). NFP’yi eklemek: 40,50 (C şıkkı).',{off:37.5}),
n('Karşılaştır','EV/EBITDA’ya göre hisse fiyatı?',37,'€','(EV − NFP)/hisse.','(50 · 8 − 40 + 10) / 10 = {=}','İki yöntem yakın ama aynı değil. Hangisi sorulduysa onu yaz.','NFP’yi düşmemek: 40.',{off:37})]);

L(W,'rv20','VOLTRIDE: aynı şirket, iki EV',S+'Ex. 20','Uygun fiyatlı şehir e-bike’ı, Avrupa pazarı. Önce EV/EBITDA, sonra P/E.',
[['Revenues / EBIT margin / D&A','80 M€ / %65 / 8 M€'],['Büyüme; D/E','+%19; 1,6'],['Net profit / ROE / cash','18 M€ / %9,5 / 52 M€'],['VELOCITY','+%25; 185 M€; D/E 2,5; premium'],['E-MOTION','+%24; 82 M€; D/E 3,2; global'],['E-BIKERS','+%20; 75 M€; D/E 1,3; EBITDA 58; NP 19; EV 420; market cap 290'],['TRAILRUSH','+%22; 210 M€; D/E 1,9; spor'],['URBANMOTION','+%18; 79 M€; D/E 1,7; EBITDA 61; NP 16; EV 395; market cap 275']],[
m('Benzerlik','Kimler?',['E-BIKERS ve URBANMOTION','VELOCITY ve E-MOTION','E-BIKERS, URBANMOTION ve TRAILRUSH'],0,'Boyut, büyüme, D/E, segment.','Avrupa’da, uygun fiyatlı, 75–79 M€ gelirli iki şirket.','Fazla şirket iyidir sanmak.'),
n('20a','EV (EV/EBITDA ile)?',411.6,'M€','EBITDA = 80·0,65 + 8. Multiple’lar 7,24 ve 6,48.','(7,24 + 6,48) / 2 · 60 = {=}','EBIT margin verilmiş; EBITDA için D&A’yı ekle.','EBIT (52) ile çarpmak.',{off:411.6}),
f('20b','Equity value (P/E, 16,23) ve financial debt?',[['Equity value',292.14,'M€',{off:292.14}],['Debt',303.16,'M€',{off:303.15}]],'Book equity = 18/0,095. Debt = 1,6 × book equity.','16,23 · 18 = {0}<br>1,6 · 18 / 0,095 = {1}','D/E ve ROE <b>defter</b> equity’si ile çalışır, piyasa değeriyle değil.','Borcu 1,6·292 yapmak.'),
n('20b','EV (P/E ile)?',543.3,'M€','E + D − cash.','292,14 + 303,16 − 52 = {=}','411,6 ile arada büyük fark var: yöntem seçimi önemli.','Nakdi eklemek: 647 (A şıkkı). Nakdi unutmak: 595 (B şıkkı).',{off:543.3})]);

L(W,'rv21','Surefresh: ROA’dan EBITDA',S+'Ex. 21','EBITDA verilmemiş. ROA × total assets EBIT’i verir, D&A’yı ekleyince EBITDA.',null,[
m('Benzerlik','Surefresh’e benzeyenler?',['Dirty away ve Easy&Clean','Dirty away, Easy&Clean ve Clean&Shine','Hepsi'],0,'Strategy, growth, D/E.','Make it clean farklılaşma stratejisinde; Clean&Shine’ın D/E’si 1,4.','Cost Leadership yazanların hepsini almak.'),
t('EBITDA','EBITDA’lar ve EV’ler (k€).',[['EBIT (ROA·TA)',B(80,{off:80}),B(72,{off:72}),B(70.5,{off:70.5})],['+ D&A',45,50,60],['EBITDA',B(125,{off:125}),B(122,{off:122}),B(130.5,{off:130.5})],['EV (E + NFP)','?',B(445,{off:445}),B(410,{off:410})]],'ROA = EBIT/total assets.','1.000 · 0,08 = {0}<br>1.200 · 0,06 = {1}<br>1.500 · 0,047 = {2}<br>80 + 45 = {3}<br>310 + 135 = {6}<br>290 + 120 = {7}','Üretim hatlarıyla değer yaratıyor → EV/EBITDA.','ROA’yı net income sanmak.',{head:['','Surefresh','Dirty away','Easy&Clean']}),
n('21a','EV (Surefresh)? (ortalama multiple 3,40)',425,'k€','(3,65 + 3,14)/2 ≈ 3,4.','3,4 · 125 = {=}','—','E/EBIT karışımı: 337 (B şıkkı). P/E: 394 (C şıkkı).',{off:425,why:'Asset-side multiple doğrudan EV verir.'}),
m('21b','Fabrika satılınca total assets −%15, D&A −%7. Doğru olan?',['Sonuç değişmez','Panel yenilenmeli, çünkü boyut ana kriter','Relative valuation artık uygulanamaz','Hiçbiri'],3,'EBITDA iki değişkene de bağlı.','EBIT ve D&A değişir, EV değişir. Panel risk, growth ve cash ile seçilir. Negatif NFP yöntemi engellemez.','“Boyut değişti” diye paneli değiştirmek.')],
{extra:tab(['k€','Strategy','Equity value','Total assets','Net income','NFP','D&A','ROA','Growth','D/E'],[['Surefresh','Cost L.','–',1000,9,145,45,'%8','%6,7','3'],['Dirty away','Cost L.',310,1200,10,135,50,'%6','%7','2,9'],['Easy&Clean','Cost L.',290,1500,12,120,60,'%4,7','%6,9','2,7'],['Make it clean','Differ.',135,900,8,81,30,'%5,5','%2','2,1'],['Clean&Shine','Cost L.',165,800,12,100,25,'%5,1','%4','1,4']])});

L(W,'rv22','GEARTECH: bu kez cevap P/E',S+'Ex. 22 (= AFC25 1. çağrı)','CARFRAMES’in ikizi. EV 459 M€ bulunmuş; analist neyi kullanmış?',
[['GEARTECH: revenues / EBIT / net profit / NFP','900 / 86 / 28 / 100 M€'],['TORQ: market cap / EV / rev / EBIT / NP','500 / 648 / 1.000 / 80 / 40'],['AXION','460 / 600 / 920 / 72 / 36'],['PIVOT','420 / 520 / 880 / 64 / 32'],['DRIVE (22b)','420 / 820 / 950 / −8 / 30'],['SYSTEM (22b)','500 / 900 / 1.050 / 84 / 38']],[
f('Dene','EV/EBIT ile ve EV/Revenues (0,63) ile EV?',[['EV/EBIT',704,'M€',{off:704}],['EV/Revenues',567,'M€',{off:567}]],'Ortalama 8,19 ve 0,63.','(648 / 80 + 600 / 72 + 520 / 64) / 3 · 86 = {0}<br>0,63 · 900 = {1}','İkisi de 459’dan uzak.','Hesaplamadan “üretici → EV/EBIT” demek.'),
n('22a','P/E ile EV?',458.5,'M€','12,5; 12,78; 13,13. Sonra NFP ekle.','(500 / 40 + 460 / 36 + 420 / 32) / 3 · 28 + 100 = {=}','Analist P/E kullanmış.','NFP’yi eklemeden 358,5’te durup şıkkı elemek.',{off:458.49}),
n('22b','DRIVE ve SYSTEM eklenirse P/E ile equity value?',367,'M€','Beş P/E: + 14 ve 13,16.','(500 / 40 + 460 / 36 + 420 / 32 + 420 / 30 + 500 / 38) / 5 · 28 = {=}','DRIVE’ın EBIT’i negatif → EV/EBIT düşer, P/E çalışır.','648’i equity sanmak: o EV/Revenues ile bulunan EV (A şıkkı).',{off:367.08})]);

L(W,'rv23','ASSETS: NFP’nin işareti ters',S+'Ex. 23 (= AFC25 2. çağrı)','Dikkat: bu soruda <b>NFP = cash − financial debts</b>. Negatif sayı borç demek.',
[['ASSETS','cost L.; EBITDA 81; D/E 2,7; NFP −36; +%20'],['A1','differentiation; EBITDA 80; 3,1; −40; +%22; market cap 190'],['B2','cost L.; EBITDA 98; 4,5; −42; +%28; 203'],['C3','differentiation; EBITDA 70; 5,2; −30; +%22; 225'],['D4','cost L.; EBITDA 84; 2,8; −36; +%24; 426'],['E5','cost L.; EBITDA 82; 2,6; −32; +%22; 419']],[
f('EV/EBITDA','D4 ve E5?',[['D4',5.5,'',{off:5.5}],['E5',5.5,'',{off:5.5}]],'EV = market cap − NFP (bu tanımda).','(426 + 36) / 84 = {0}<br>(419 + 32) / 82 = {1}','Aynı strateji, benzer risk ve büyüme; multiple’ları da eşit çıktı.','NFP’yi alıştığın gibi eklemek: 415 (B şıkkı).'),
n('23a','Equity value (ASSETS)?',409.5,'k€','EV = 5,5·81. Net borç 36’yı düş.','5,5 · 81 − 36 = {=}','İşaret değişse de mantık aynı: borç ortağın payını azaltır.','B2’yi panele katmak: 328 (A şıkkı).',{off:409.5}),
m('23b','Herkes hızlandırılmış amortismana geçti (D&A iki kat). EV/EBITDA?',['Artar, EBITDA artar','Azalır, EBITDA azalır','Değişmez','Artar, EBIT azalır'],2,'EBITDA’nın D’si ve A’sı ne?','EBITDA amortismandan önce hesaplanır; politika onu değiştirmez. EV de sabit varsayılmış.','EBIT’in azalmasını EBITDA’ya taşımak.')]);

L(W,'rv24','MEDUSA: asırlık lüks çanta',S+'Ex. 24 (= AFC25 3. çağrı)','El işi, marka değeri yüksek, 1920’den beri. Verilerde sadece market cap var.',
[['MEDUSA','+%4; net profit 100; NFP 122; D/E 1,8; revenues 480'],['B','tarihi zanaat markası; +%4,5; NP 80; 2,2; market cap 520; rev. 450'],['C','yeni moda şirketi; +%6,2; NP 42; 2,5; 126; rev. 280'],['D','Fransız işçiliği, köklü; +%3,8; NP 120; 2,0; 600; rev. 550'],['E','ucuz temel çanta; +%4,4; NP 100; 1,3; 390; rev. 530']],[
m('24a','Benzerler?',['B, C ve D','D ve E','B ve D','Hiçbiri'],2,'Köklü + lüks + benzer risk.','C yeni ve küçük, E düşük maliyetçi.','Kadın çantası satan C’yi almak: 605 (A şıkkı).'),
m('24b','Hangi multiple kullanılabilir?',['EV/Revenues','EV/EBITDA','P/E','Hiçbiri'],2,'Benzerlerin NFP’si verilmiş mi?','NFP olmadan EV hesaplanamaz. Ayrıca marka değeri yüksek şirkete equity-side uygun.','Alışkanlıkla EV/EBITDA demek.'),
k('eqx',575,'M€','(520 / 80 + 600 / 120) / 2 · 100 = {=}',{off:575}),
k('e2ev',697,'M€','575 + 122 = {=}',{off:697,trap:'575’te durmak (C şıkkı).'})]);

L(W,'rv25','Teori: relative valuation',S+'theory Ex. 1–4','Ex. 2 ve 3 birebir aynı soru; burada bir kez var.',null,[
m('Start-up','18 aylık ilaç start-up’ı: gelir yok, bankadan borçla laboratuvar kurmuş. Hangi multiple?',['EV/Sales','EV/EBITDA','P/E','Hiçbiri'],3,'Sales sıfır, EBITDA negatif, kâr negatif.','Çarpılacak pozitif hiçbir sayı yok. EV/Sales start-up’lar içindir ama <b>satış olması</b> gerekir.','“Start-up → EV/Sales” ezberi.'),
m('Yanlış olan','Relative valuation hakkında <b>yanlış</b> olan?',['DCF’den çok daha az varsayım ister','Müşteriye anlatması DCF’den kolaydır','Muhasebe verisine dayandığı için geçmiş değeri hesaplar','Asset-side ve equity-side farklı equity value verebilir'],2,'Fiyat hangi günün fiyatı?','Paydadaki muhasebe verisi geçmişe ait olsa da pay (piyasa fiyatı) geleceğe dair beklentileri taşır. Bulunan değer bugünküdür.','Muhasebe = geçmiş diye doğru saymak.'),
m('Çömlekçi','Çok yüksek hacimde, makineyle çömlek üreten, ATR’si önemli şirket?',['Asset-side; equity-side gelir odaklı şirketlere uyar','Equity-side; asset-side değer yaratımını yakalamaz','Asset-side; equity-side değer yaratımını yakalamaz','Equity-side; asset-side gelir odaklı şirketlere uyar'],2,'Hem seçim hem gerekçe doğru olmalı.','Değeri ekipmanın verimliliği yaratıyor. İlk şıkkın seçimi doğru, gerekçesi yanlış.','Yarısı doğru şıkkı seçmek.')]);
})();
