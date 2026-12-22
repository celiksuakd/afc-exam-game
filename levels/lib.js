/* Level helpers + abbreviation glossary. In `calc`, {=} is the step's own answer and {0},{1}… its fields. */
(function(){
'use strict';
const F=LM.fmt,A=window.A={F};
const put=(c,s)=>c&&c.replace(/\{(=|\d+)(?::(\d))?\}/g,(m,k,d)=>{const f=k==='='?s:(s.fields||s.table.rows.flat().filter(v=>v&&typeof v==='object'))[+k];return F(f.cost?Math.abs(f.a):f.a,d!=null?+d:f.d)});
const fin=s=>{s.calc=put(s.calc,s);return s};
A.n=(sec,q,a,unit,hint,calc,why,trap,x)=>fin({sec,q,a,unit,hint,calc,why,trap,...x});
A.f=(sec,q,fs,hint,calc,why,trap,x)=>fin({sec,q,fields:fs.map(([label,a,unit,y])=>({label,a,unit,...y})),hint,calc,why,trap,...x});
A.t=(sec,q,rows,hint,calc,why,trap,x={})=>fin({sec,q,table:{rows,head:x.head},cap:'Maliyet satırlarını artı ya da eksi yazabilirsin. Toplamlarda işaret önemli.',hint,calc,why,trap,...x});
A.B=(a,x)=>({a,...x});            /* blank cell */
A.C=(a,x)=>({a,cost:true,...x});  /* blank cost cell: sign does not matter */
A.m=(sec,q,mcq,a,hint,why,trap,x)=>({sec,q,mcq,a,hint,why,trap,key:1,...x});
A.w=(q,ans)=>({sec:'Yaz',q,write:ans});
A.i=(sec,info)=>({sec,info});
A.tab=(head,rows)=>'<table class="kv grid"><thead><tr>'+head.map(h=>`<th>${h}</th>`).join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>`<td>${typeof c==='number'?F(c):c}</td>`).join('')+'</tr>').join('')+'</tbody></table>';
A.L=(world,id,title,src,story,data,steps,o={})=>LM.level({id,world,title,src,official:o.off===undefined?true:o.off,story:'<p>'+story+'</p>'+(o.ass?'<p><b>Varsayım:</b> '+o.ass+'</p>':''),data,extra:o.extra,outro:o.outro,steps:steps.flat().filter(Boolean)});
/* K: recurring steps. k(key, answer, unit, calc, overrides) */
const K=A.K={};
A.def=(key,sec,q,hint,why,trap)=>{K[key]={sec,q,hint,why,trap}};
A.k=(key,a,unit,calc,x)=>{if(!K[key])throw Error('K '+key);return fin({...K[key],a,unit,calc,...x})};

LM.gloss={
IS:'Income Statement, gelir tablosu',BS:'Balance Sheet, bilanço',CFS:'Cash Flow Statement, nakit akış tablosu',
EBITDA:'Earnings Before Interest, Taxes, Depreciation and Amortization: amortismandan önceki faaliyet kârı',
EBIT:'Earnings Before Interest and Taxes: faaliyet kârı',EBT:'Earnings Before Taxes: vergi öncesi kâr',
'D&A':'Depreciation and Amortization: amortisman, nakit çıkışı olmayan gider',COGS:'Cost of Goods Sold: satılan malın üretim maliyeti',
SGA:'Selling, General and Administrative expenses: satış ve yönetim giderleri','SG&A':'Selling, General and Administrative expenses: satış ve yönetim giderleri',
ROE:'Return On Equity = net profit / equity',ROI:'Return On Investment = EBIT / (equity + financial liabilities)',ROA:'Return On Assets = EBIT / total assets',
ROS:'Return On Sales = EBIT / revenues, yani EBIT margin',ROCE:'Return On Capital Employed = EBIT / (equity + non-current financial liabilities)',
NPM:'Net Profit Margin = net profit / revenues',ATR:'Asset Turnover Ratio = revenues / total assets',ITR:'Inventory Turnover Ratio = revenues / inventories',
DSO:'Days Sales Outstanding: müşteriden tahsilat süresi = receivables / revenues × 365',DPO:'Days Payables Outstanding: tedarikçiye ödeme süresi = payables / purchases × 365',
ICR:'Interest Coverage Ratio = EBIT / interest expenses',NWC:'Net Working Capital: net işletme sermayesi',NOWC:'Net Operating Working Capital = receivables + inventories − payables',
NFP:'Net Financial Position = financial liabilities − cash: net finansal borç',CFFO:'Cash Flow From Operating activities: faaliyetten gelen nakit',
CFFI:'Cash Flow From Investing activities: yatırım nakit akışı',CFFF:'Cash Flow From Financing activities: finansman nakit akışı',
CAPEX:'Capital Expenditure: duran varlık yatırımı için ödenen nakit',TPL:'Third Party Liabilities: üçüncü taraflara borçlar, yani toplam yükümlülük',
POR:'Pay-Out Ratio = bu yıl ödenen dividends / geçen yılın net profit’i',PPE:'Property, Plant and Equipment: maddi duran varlıklar',WIP:'Work In Progress: yarı mamul',
RI:'Residual Income = EBIT − k × invested capital: sermaye maliyetinden sonra kalan kâr',EVA:'Economic Value Added: sermaye maliyetinden sonra yaratılan değer',
FCFF:'Free Cash Flow to Firm: hem borç verenlere hem ortaklara kalan nakit',FCFE:'Free Cash Flow to Equity: sadece ortaklara kalan nakit',
DCF:'Discounted Cash Flow: gelecekteki nakdi bugüne indirgeme yöntemi',EV:'Enterprise Value: şirketin borç + özkaynak toplam değeri',TV:'Terminal Value: açık tahmin döneminden sonraki bütün yılların değeri',
WACC:'Weighted Average Cost of Capital: ağırlıklı ortalama sermaye maliyeti',CAPM:'Capital Asset Pricing Model: Ke = rf + βL × (rm − rf)',
Ke:'cost of equity: ortakların istediği getiri',Kd:'cost of debt: borcun faiz oranı',NOPAT:'Net Operating Profit After Taxes = EBIT × (1 − t)',MRP:'Market Risk Premium = rm − rf',
'P/E':'Price/Earnings = hisse fiyatı / hisse başı kâr','P/BV':'Price/Book Value = piyasa değeri / defter özkaynağı',PEG:'P/E ÷ büyüme oranı',EPS:'Earnings Per Share: hisse başına net profit',
TP:'Transfer Price: aynı şirketin iki birimi arasındaki satış fiyatı',BU:'Business Unit: hem gelirinden hem maliyetinden sorumlu birim',CM:'Contribution Margin = fiyat − değişken maliyet',
KPI:'Key Performance Indicator: ana performans göstergesi',BSC:'Balanced Scorecard: finansal ve finansal olmayan göstergeleri birleştiren tablo',ESG:'Environmental, Social, Governance: sürdürülebilirlik boyutları',
CSRD:'Corporate Sustainability Reporting Directive: AB’nin sürdürülebilirlik raporlama yönergesi',ESRS:'European Sustainability Reporting Standards',GRI:'Global Reporting Initiative',
NCI:'Non-Controlling Interests: ana şirkete ait olmayan pay',FV:'Fair Value: bugünkü piyasa değeri',VIU:'Value In Use: kullanmaya devam edince getireceği nakdin bugünkü değeri',BV:'Book Value: defter değeri',
IFRS:'International Financial Reporting Standards',IAS:'International Accounting Standards',FTE:'Full-Time Equivalent: tam zamanlı çalışan sayısı',
FIFO:'First In, First Out: ilk giren ilk çıkar',LIFO:'Last In, First Out: son giren ilk çıkar',JIT:'Just In Time: stoksuz üretim',FG:'Finished Goods: bitmiş ürün',RM:'Raw Materials: hammadde',
VAT:'Value Added Tax: KDV',VCU:'Variable Cost per Unit: birim değişken maliyet','R&D':'Research and Development: Ar-Ge',NCF:'Net Cash Flow: dönemin toplam nakit değişimi',CFO:'Chief Financial Officer',CEO:'Chief Executive Officer',
SGR:'Sustainable Growth Rate = ROE × (1 − payout ratio): yeni sermaye almadan mümkün büyüme',NFD:'Net Financial Debt = financial liabilities − cash (NFP ile aynı)',
OVH:'Overhead: ürüne doğrudan bağlanamayan üretim giderleri','G&A':'General and Administrative expenses: genel yönetim giderleri',CDS:'Credit Default Swap spread: şirketin batma riski için rf’nin üstüne eklenen faiz',
TA:'Total Assets: toplam varlıklar',NCA:'Non-Current Assets: duran varlıklar',CL:'Current Liabilities: bir yıl içinde ödenecek borçlar',NP:'Net Profit: net kâr',COGM:'Cost of Goods Manufactured: dönemde üretilen malın maliyeti',
DTA:'Deferred Tax Assets: ertelenmiş vergi alacağı',DTL:'Deferred Tax Liabilities: ertelenmiş vergi borcu',TFR:'Trattamento di Fine Rapporto: İtalya’da kıdem tazminatı karşılığı',
SDG:'Sustainable Development Goals: BM sürdürülebilir kalkınma hedefleri',TSR:'Total Shareholder Return: hisse getirisi + temettü',NFT:'Non-Fungible Token: benzersiz dijital eser',HR:'Human Resources: insan kaynakları',
QM:'Quality Manager: kalite müdürü',PM:'Production Manager: üretim müdürü',GAAP:'Generally Accepted Accounting Principles: ABD muhasebe ilkeleri',VC:'Variable Cost: değişken maliyet'
};
})();
