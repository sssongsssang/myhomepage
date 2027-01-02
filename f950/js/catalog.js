// Watch Box v77 — catalog.js: 도감 카탈로그 데이터(16 브랜드 · 152 모델) · 브랜드 홈 · 검색 · 보관함 · 도감 상세

    /* ══════════════════════════════════════════════════════════════════
       v37 — 상업용 도감 카탈로그(16 브랜드 · 152 모델) · 브랜드 홈(2안) ·
       쇼케이스 · 보관함 · 검색 · 도감 상세 시트 · 하단바 크기
       ══════════════════════════════════════════════════════════════════ */
    /* v38: 네임밸류(위상) 순 단일 원본 — 홈 배너 · 쇼케이스 브랜드 칩 · 검색 정렬이 전부 이 순서에서 파생된다 */
    const CAT_BRANDS = [{"key": "patek", "fs": 15.5, "ls": ".11em", "wt": 600, "name": "PATEK PHILIPPE", "mono": "PP", "serif": true, "accent": "#cbb68a", "emblem": "diamond", "thumb": "thumbs/nautilus.webp", "since": 1839, "lines": "Nautilus · Aquanaut · Calatrava · Complications", "tag": {"ko": "1839년부터 이어온 오트 오를로제리", "en": "Haute horlogerie since 1839", "ja": "1839年から続くオート・オルロジュリー"}, "cond": false, "it": false}, {"key": "vc", "fs": 12.5, "ls": ".08em", "wt": 500, "name": "VACHERON CONSTANTIN", "mono": "VC", "serif": true, "accent": "#b7a37a", "emblem": "star4", "thumb": "thumbs/overseas.webp", "since": 1755, "lines": "Overseas · Patrimony · Traditionnelle · Historiques", "tag": {"ko": "1755년, 가장 오래된 시계 제작사의 오버시즈", "en": "The oldest manufacture, est. 1755 — Overseas", "ja": "1755年創業、最古のマニュファクチュール — オーヴァーシーズ"}, "cond": false, "it": false}, {"key": "ap", "fs": 14.5, "ls": ".15em", "wt": 600, "name": "AUDEMARS PIGUET", "mono": "AP", "serif": false, "accent": "#8fa3bd", "emblem": "octagon", "thumb": "thumbs/royal.webp", "since": 1875, "lines": "Royal Oak · Royal Oak Offshore · Code 11.59", "tag": {"ko": "오크 케이스의 스틸 스포츠 아이콘", "en": "The steel sports icon with the octagonal bezel", "ja": "八角ベゼルのスチールスポーツの象徴"}, "cond": false, "it": false}, {"key": "rolex", "fs": 16.5, "ls": ".15em", "wt": 700, "name": "ROLEX", "mono": "R", "serif": true, "accent": "#c9a25a", "emblem": "crown", "thumb": "thumbs/sub.webp", "since": 1905, "lines": "Submariner · GMT-Master II · Daytona · Datejust", "tag": {"ko": "다이버·GMT·크로노그래프의 기준", "en": "The benchmark for divers, GMT and chronographs", "ja": "ダイバー・GMT・クロノグラフの基準"}, "cond": false, "it": false}, {"key": "cartier", "fs": 15.5, "ls": ".22em", "wt": 500, "name": "CARTIER", "mono": "C", "serif": true, "accent": "#c7a56a", "emblem": "shield", "thumb": "thumbs/tank.webp", "since": 1847, "lines": "Santos · Tank · Ballon Bleu · Panthère", "tag": {"ko": "산토스·탱크, 사각 케이스의 원형", "en": "Santos and Tank — the original shaped watches", "ja": "サントス・タンク、スクエアケースの原型"}, "cond": false, "it": false}, {"key": "jlc", "fs": 12.5, "ls": ".11em", "wt": 500, "name": "JAEGER-LECOULTRE", "mono": "JL", "serif": false, "accent": "#b9c2cc", "emblem": "reverso", "thumb": "thumbs/reverso.webp", "since": 1833, "lines": "Reverso · Master Ultra Thin · Master Control · Polaris", "tag": {"ko": "리베르소의 기계식 미학", "en": "The mechanical art of the Reverso", "ja": "レベルソの機械式美学"}, "cond": false, "it": false}, {"key": "omega", "fs": 15.5, "ls": ".30em", "wt": 700, "name": "OMEGA", "mono": "Ω", "serif": false, "accent": "#b8c0cc", "emblem": "omega", "thumb": "thumbs/moon.webp", "since": 1848, "lines": "Speedmaster · Seamaster · Constellation · De Ville", "tag": {"ko": "달에 간 스피드마스터, 바다의 씨마스터", "en": "Speedmaster to the Moon, Seamaster in the deep", "ja": "月へ行ったスピードマスター、海のシーマスター"}, "cond": false, "it": false}, {"key": "iwc", "fs": 15.5, "ls": ".32em", "wt": 800, "name": "IWC", "mono": "I", "serif": false, "accent": "#9aa7b5", "emblem": "compass", "thumb": "thumbs/markxx.webp", "since": 1868, "lines": "Portugieser · Pilot’s · Ingenieur · Aquatimer", "tag": {"ko": "포르투기저와 파일럿 워치의 엔지니어링", "en": "Engineering of the Portugieser and Pilot’s watches", "ja": "ポルトギーゼとパイロットウォッチのエンジニアリング"}, "cond": false, "it": false}, {"key": "breitling", "fs": 15.0, "ls": ".20em", "wt": 700, "name": "BREITLING", "mono": "B", "serif": false, "accent": "#c4aa6c", "emblem": "wings", "thumb": "thumbs/navi.webp", "since": 1884, "lines": "Navitimer · Chronomat · Superocean · Avenger", "tag": {"ko": "나비티머와 슈퍼오션, 항공과 바다", "en": "Navitimer and Superocean — air and sea", "ja": "ナビタイマーとスーパーオーシャン、空と海"}, "cond": false, "it": true}, {"key": "gs", "fs": 14.5, "ls": ".20em", "wt": 600, "name": "GRAND SEIKO", "mono": "GS", "serif": true, "accent": "#b6c2d0", "emblem": "sunburst", "thumb": "thumbs/snowflake.webp", "since": 1960, "lines": "Heritage · Evolution 9 · Elegance · Sport", "tag": {"ko": "일본의 정밀, 스프링 드라이브와 하이비트", "en": "Japanese precision — Spring Drive and Hi-Beat", "ja": "日本の精密、スプリングドライブとハイビート"}, "cond": false, "it": false}, {"key": "tudor", "fs": 15.5, "ls": ".24em", "wt": 800, "name": "TUDOR", "mono": "T", "serif": false, "accent": "#b08a6c", "emblem": "hexrose", "thumb": "thumbs/bb58.webp", "since": 1926, "lines": "Black Bay · Pelagos · Ranger · Royal", "tag": {"ko": "블랙 베이와 펠라고스, 견고한 다이버", "en": "Black Bay and Pelagos — robust divers", "ja": "ブラックベイとペラゴス、堅牢なダイバー"}, "cond": false, "it": false}, {"key": "tag", "fs": 15.5, "ls": ".08em", "wt": 800, "name": "TAG HEUER", "mono": "TH", "serif": false, "accent": "#b78f6a", "emblem": "chevron", "thumb": "thumbs/carrera.webp", "since": 1860, "lines": "Carrera · Monaco · Aquaracer · Formula 1", "tag": {"ko": "까레라와 모나코의 레이싱 헤리티지", "en": "Racing heritage of Carrera and Monaco", "ja": "カレラとモナコのレーシング・ヘリテージ"}, "cond": true, "it": false}, {"key": "longines", "fs": 15.0, "ls": ".20em", "wt": 500, "name": "LONGINES", "mono": "L", "serif": true, "accent": "#9db0c4", "emblem": "hourglass", "thumb": "thumbs/zulu.webp", "since": 1832, "lines": "HydroConquest · Conquest · Spirit · Master Collection", "tag": {"ko": "1832년, 스위스 클래식의 정석", "en": "Swiss classic since 1832", "ja": "1832年、スイスクラシックの王道"}, "cond": false, "it": false}, {"key": "seiko", "fs": 15.5, "ls": ".26em", "wt": 700, "name": "SEIKO", "mono": "S", "serif": false, "accent": "#8ea6c0", "emblem": "wave", "thumb": "thumbs/seiko.webp", "since": 1881, "lines": "Prospex · Presage · Seiko 5 · King Seiko", "tag": {"ko": "프로스펙스에서 프레사지까지", "en": "From Prospex to Presage", "ja": "プロスペックスからプレザージュまで"}, "cond": false, "it": false}, {"key": "citizen", "fs": 15.5, "ls": ".22em", "wt": 600, "name": "CITIZEN", "mono": "C", "serif": false, "accent": "#8fa9c4", "emblem": "gps", "thumb": "thumbs/f950.webp", "since": 1918, "lines": "Attesa · Promaster · Eco-Drive", "tag": {"ko": "아테사 GPS 솔라와 프로마스터", "en": "Attesa GPS Solar and Promaster", "ja": "アテッサ GPSソーラーとプロマスター"}, "cond": false, "it": false}, {"key": "gshock", "fs": 17.0, "ls": ".04em", "wt": 900, "name": "G-SHOCK", "mono": "G", "serif": false, "accent": "#a7b1bd", "emblem": "squareG", "thumb": "thumbs/dw5600.webp", "since": 1983, "lines": "DW-5600 · GA-2100 · Master of G · MT-G", "tag": {"ko": "1983년부터 흔들림에 강한 터프 워치", "en": "Tough since 1983 — shock-resistant watches", "ja": "1983年から続くタフな耐衝撃ウォッチ"}, "cond": true, "it": true}];
    const BRAND_RANK = {}; CAT_BRANDS.forEach((b, i) => { BRAND_RANK[b.key] = i; });
    function brandRank(key) { return BRAND_RANK[key] === undefined ? 99 : BRAND_RANK[key]; }
    const CATALOG = [{"id": "sub", "brand": "rolex", "line": "Submariner", "cat": "diver", "name": "Submariner 126610LN", "ref": "126610LN", "cal": "Cal. 3235", "wr": "300m", "case": "41mm", "ko": "서브마리너 126610LN", "ja": "サブマリーナー 126610LN", "live": "sub", "free": false, "thumb": "thumbs/sub.webp", "kw": "rolex submariner date 126610ln 3235 롤렉스 서브마리너 ロレックス サブマリーナー"}, {"id": "rlx-124060", "brand": "rolex", "line": "Submariner", "cat": "diver", "name": "Submariner 124060", "ref": "124060", "cal": "Cal. 3230", "wr": "300m", "case": "41mm"}, {"id": "rlx-126613lb", "brand": "rolex", "line": "Submariner", "cat": "diver", "name": "Submariner Date 126613LB", "ref": "126613LB", "cal": "Cal. 3235", "wr": "300m", "case": "41mm"}, {"id": "rlx-126600", "brand": "rolex", "line": "Sea-Dweller", "cat": "diver", "name": "Sea-Dweller 126600", "ref": "126600", "cal": "Cal. 3235", "wr": "1,220m", "case": "43mm"}, {"id": "rlx-136660", "brand": "rolex", "line": "Deepsea", "cat": "diver", "name": "Deepsea 136660", "ref": "136660", "cal": "Cal. 3235", "wr": "3,900m", "case": "44mm"}, {"id": "rlx-126622", "brand": "rolex", "line": "Yacht-Master", "cat": "sport", "name": "Yacht-Master 40 126622", "ref": "126622", "cal": "Cal. 3235", "wr": "100m", "case": "40mm"}, {"id": "rlx-126710blro", "brand": "rolex", "line": "GMT-Master II", "cat": "gmt", "name": "GMT-Master II 126710BLRO", "ref": "126710BLRO", "cal": "Cal. 3285", "wr": "100m", "case": "40mm", "ko": "롤렉스 GMT-Master II 126710BLRO '펩시'", "ja": "GMTマスターII 126710BLRO「ペプシ」", "live": "pepsi", "free": false, "thumb": "thumbs/pepsi.webp", "kw": "rolex gmt-master ii 126710blro pepsi jubilee 3285 cerachrom red blue 롤렉스 GMT 펩시 ロレックス GMTマスターII ペプシ"}, {"id": "rlx-126710blnr", "brand": "rolex", "line": "GMT-Master II", "cat": "gmt", "name": "GMT-Master II 126710BLNR", "ref": "126710BLNR", "cal": "Cal. 3285", "wr": "100m", "case": "40mm"}, {"id": "rlx-126720vtnr", "brand": "rolex", "line": "GMT-Master II", "cat": "gmt", "name": "GMT-Master II 126720VTNR", "ref": "126720VTNR", "cal": "Cal. 3285", "wr": "100m", "case": "40mm"}, {"id": "rlx-226570", "brand": "rolex", "line": "Explorer II", "cat": "gmt", "name": "Explorer II 226570", "ref": "226570", "cal": "Cal. 3285", "wr": "100m", "case": "42mm"}, {"id": "rlx-126500ln", "brand": "rolex", "line": "Cosmograph Daytona", "cat": "chrono", "name": "Cosmograph Daytona 126500LN", "ref": "126500LN", "cal": "Cal. 4131", "wr": "100m", "case": "40mm"}, {"id": "rlx-116500ln", "brand": "rolex", "line": "Cosmograph Daytona", "cat": "chrono", "name": "Cosmograph Daytona 116500LN", "ref": "116500LN", "cal": "Cal. 4130", "wr": "100m", "case": "40mm"}, {"id": "rlx-126234", "brand": "rolex", "line": "Datejust", "cat": "dress", "name": "Datejust 36 126234", "ref": "126234", "cal": "Cal. 3235", "wr": "100m", "case": "36mm"}, {"id": "rlx-126334", "brand": "rolex", "line": "Datejust", "cat": "dress", "name": "Datejust 41 126334", "ref": "126334", "cal": "Cal. 3235", "wr": "100m", "case": "41mm"}, {"id": "rlx-228238", "brand": "rolex", "line": "Day-Date", "cat": "dress", "name": "Day-Date 40 228238", "ref": "228238", "cal": "Cal. 3255", "wr": "100m", "case": "40mm"}, {"id": "rlx-126000", "brand": "rolex", "line": "Oyster Perpetual", "cat": "dress", "name": "Oyster Perpetual 36 126000", "ref": "126000", "cal": "Cal. 3230", "wr": "100m", "case": "36mm"}, {"id": "rlx-124270", "brand": "rolex", "line": "Explorer", "cat": "sport", "name": "Explorer 124270", "ref": "124270", "cal": "Cal. 3230", "wr": "100m", "case": "36mm"}, {"id": "rlx-326934", "brand": "rolex", "line": "Sky-Dweller", "cat": "gmt", "name": "Sky-Dweller 326934", "ref": "326934", "cal": "Cal. 9001", "wr": "100m", "case": "42mm"}, {"id": "rlx-52508", "brand": "rolex", "line": "1908", "cat": "dress", "name": "1908 52508", "ref": "52508", "cal": "Cal. 7140", "wr": "50m", "case": "39mm"}, {"id": "moon", "brand": "omega", "line": "Speedmaster", "cat": "chrono", "name": "Speedmaster Moonwatch Professional 310.30.42.50.01.001", "ref": "310.30.42.50.01.001", "cal": "Cal. 3861", "wr": "50m", "case": "42mm", "ko": "스피드마스터 문워치 프로페셔널", "ja": "スピードマスター ムーンウォッチ プロフェッショナル", "live": "moon", "free": false, "thumb": "thumbs/moon.webp", "kw": "omega speedmaster moonwatch 3861 hesalite 헤잘라이트 오메가 문워치 オメガ スピードマスター"}, {"id": "omg-33210415101001", "brand": "omega", "line": "Speedmaster", "cat": "chrono", "name": "Speedmaster '57 332.10.41.51.01.001", "ref": "332.10.41.51.01.001", "cal": "Cal. 9906", "wr": "50m", "case": "40.5mm"}, {"id": "omg-32930445101001", "brand": "omega", "line": "Speedmaster", "cat": "chrono", "name": "Speedmaster Racing 329.30.44.51.01.001", "ref": "329.30.44.51.01.001", "cal": "Cal. 9900", "wr": "50m", "case": "44.25mm"}, {"id": "omg-21030422001001", "brand": "omega", "line": "Seamaster Diver 300M", "cat": "diver", "name": "Seamaster Diver 300M 210.30.42.20.01.001", "ref": "210.30.42.20.01.001", "cal": "Cal. 8800", "wr": "300m", "case": "42mm", "ko": "오메가 씨마스터 다이버 300M 210.30.42.20.01.001", "ja": "オメガ シーマスター ダイバー300M 210.30.42.20.01.001", "live": "smp300", "free": false, "thumb": "thumbs/smp300.webp", "kw": "omega seamaster diver 300m 210.30.42.20.01.001 21030422001001 cal 8800 black ceramic wave dial 300m 오메가 씨마스터 다이버 300M オメガ シーマスター ダイバー"}, {"id": "omg-21030422003001", "brand": "omega", "line": "Seamaster Diver 300M", "cat": "diver", "name": "Seamaster Diver 300M 210.30.42.20.03.001", "ref": "210.30.42.20.03.001", "cal": "Cal. 8800", "wr": "300m", "case": "42mm"}, {"id": "omg-21030422004001", "brand": "omega", "line": "Seamaster Diver 300M", "cat": "diver", "name": "Seamaster Diver 300M 210.30.42.20.04.001", "ref": "210.30.42.20.04.001", "cal": "Cal. 8800", "wr": "300m", "case": "42mm"}, {"id": "omg-21530442101001", "brand": "omega", "line": "Seamaster Planet Ocean", "cat": "diver", "name": "Seamaster Planet Ocean 600M 215.30.44.21.01.001", "ref": "215.30.44.21.01.001", "cal": "Cal. 8900", "wr": "600m", "case": "43.5mm"}, {"id": "omg-23430412101001", "brand": "omega", "line": "Seamaster 300", "cat": "diver", "name": "Seamaster 300 234.30.41.21.01.001", "ref": "234.30.41.21.01.001", "cal": "Cal. 8912", "wr": "300m", "case": "41mm"}, {"id": "omg-22010412103001", "brand": "omega", "line": "Seamaster Aqua Terra", "cat": "dress", "name": "Seamaster Aqua Terra 150M 220.10.41.21.03.001", "ref": "220.10.41.21.03.001", "cal": "Cal. 8900", "wr": "150m", "case": "41mm"}, {"id": "omg-13130412103001", "brand": "omega", "line": "Constellation", "cat": "dress", "name": "Constellation 131.30.41.21.03.001", "ref": "131.30.41.21.03.001", "cal": "Cal. 8900", "wr": "50m", "case": "41mm"}, {"id": "omg-43413402002001", "brand": "omega", "line": "De Ville Prestige", "cat": "dress", "name": "De Ville Prestige 434.13.40.20.02.001", "ref": "434.13.40.20.02.001", "cal": "Cal. 8800", "wr": "30m", "case": "40mm"}, {"id": "royal", "brand": "ap", "line": "Royal Oak", "cat": "sport", "name": "Royal Oak Selfwinding 41mm 15510ST", "ref": "15510ST.OO.1320ST.01", "cal": "Cal. 4302", "wr": "50m", "case": "41mm", "ko": "로열 오크 셀프와인딩 41mm 15510ST", "ja": "ロイヤル オーク セルフワインディング 41mm 15510ST", "live": "royal", "free": false, "thumb": "thumbs/royal.webp", "kw": "audemars piguet ap royal oak 15510st 15510 4302 bleu nuit nuage 50 grande tapisserie 오드마피게 오데마 피게 로열 오크 オーデマ ピゲ ロイヤル オーク"}, {"id": "ap-15510st", "brand": "ap", "line": "Royal Oak", "cat": "sport", "name": "Royal Oak 15510ST", "ref": "15510ST.OO.1220ST.04", "cal": "Cal. 4302", "wr": "50m", "case": "41mm"}, {"id": "ap-16202st", "brand": "ap", "line": "Royal Oak", "cat": "sport", "name": "Royal Oak Jumbo 16202ST", "ref": "16202ST.OO.1240ST.01", "cal": "Cal. 7121", "wr": "50m", "case": "39mm"}, {"id": "ap-15450st", "brand": "ap", "line": "Royal Oak", "cat": "sport", "name": "Royal Oak 15450ST", "ref": "15450ST.OO.1256ST.01", "cal": "Cal. 3120", "wr": "50m", "case": "37mm"}, {"id": "ap-26331st", "brand": "ap", "line": "Royal Oak", "cat": "chrono", "name": "Royal Oak Chronograph 26331ST", "ref": "26331ST.OO.1220ST.01", "cal": "Cal. 2385", "wr": "50m", "case": "41mm"}, {"id": "ap-26470st", "brand": "ap", "line": "Royal Oak Offshore", "cat": "chrono", "name": "Royal Oak Offshore Chronograph 26470ST", "ref": "26470ST.OO.A027CA.01", "cal": "Cal. 3126/3840", "wr": "100m", "case": "42mm"}, {"id": "ap-15720st", "brand": "ap", "line": "Royal Oak Offshore", "cat": "diver", "name": "Royal Oak Offshore Diver 15720ST", "ref": "15720ST.OO.A027CA.01", "cal": "Cal. 4308", "wr": "300m", "case": "42mm"}, {"id": "ap-15210cr", "brand": "ap", "line": "Code 11.59", "cat": "dress", "name": "Code 11.59 15210CR", "ref": "15210CR.OO.A002CR.01", "cal": "Cal. 4302", "wr": "30m", "case": "41mm"}, {"id": "pp-5711", "brand": "patek", "line": "Nautilus", "cat": "sport", "name": "Nautilus 5711/1A-010", "ref": "5711/1A-010", "cal": "Cal. 26-330 S C (2019~2021) · 324 S C (2006~2019)", "wr": "120m", "case": "40mm", "ko": "파텍필립 노틸러스 5711/1A-010", "ja": "パテック フィリップ ノーチラス 5711/1A-010", "live": "nautilus", "free": false, "thumb": "thumbs/nautilus.webp", "kw": "patek philippe nautilus 5711 5711/1a-010 26-330 steel blue dial 파텍필립 노틸러스 パテック フィリップ ノーチラス"}, {"id": "pp-5811", "brand": "patek", "line": "Nautilus", "cat": "sport", "name": "Nautilus 5811/1G-001", "ref": "5811/1G-001", "cal": "Cal. 26-330 S C", "wr": "120m", "case": "41mm"}, {"id": "pp-5712", "brand": "patek", "line": "Nautilus", "cat": "sport", "name": "Nautilus 5712/1A-001", "ref": "5712/1A-001", "cal": "Cal. 240 PS IRM C LU", "wr": "60m", "case": "40mm"}, {"id": "pp-5167a", "brand": "patek", "line": "Aquanaut", "cat": "sport", "name": "Aquanaut 5167A-001", "ref": "5167A-001", "cal": "Cal. 26-330 S C (최근 생산) · 324 S C (이전)", "wr": "120m", "case": "40mm"}, {"id": "pp-5168g", "brand": "patek", "line": "Aquanaut", "cat": "sport", "name": "Aquanaut 5168G-001", "ref": "5168G-001", "cal": "Cal. 324 S C", "wr": "120m", "case": "42.2mm"}, {"id": "pp-5227g", "brand": "patek", "line": "Calatrava", "cat": "dress", "name": "Calatrava 5227G-001", "ref": "5227G-001", "cal": "Cal. 324 S C", "wr": "30m", "case": "39mm"}, {"id": "pp-5196g", "brand": "patek", "line": "Calatrava", "cat": "dress", "name": "Calatrava 5196G-001", "ref": "5196G-001", "cal": "Cal. 215 PS", "wr": "30m", "case": "37mm"}, {"id": "pp-5396g", "brand": "patek", "line": "Complications", "cat": "dress", "name": "Annual Calendar 5396G-011", "ref": "5396G-011", "cal": "Cal. 26-330 S QA LU", "wr": "30m", "case": "38.5mm"}, {"id": "pp-5330g", "brand": "patek", "line": "Complications", "cat": "gmt", "name": "World Time 5330G-001", "ref": "5330G-001", "cal": "Cal. 240 HU C", "wr": "30m", "case": "40mm"}, {"id": "pp-5270p", "brand": "patek", "line": "Grand Complications", "cat": "chrono", "name": "Grand Complications 5270P-001", "ref": "5270P-001", "cal": "Cal. CH 29-535 PS Q", "wr": "30m", "case": "41mm"}, {"id": "pp-5821a", "brand": "patek", "line": "Cubitus", "cat": "sport", "name": "Cubitus 5821/1A-001", "ref": "5821/1A-001", "cal": "Cal. 26-330 S C", "wr": "30m", "case": "45mm"}, {"id": "vc-4500v-b128", "brand": "vc", "line": "Overseas", "cat": "sport", "name": "Overseas 4500V/110A-B128", "ref": "4500V/110A-B128", "cal": "Cal. 5100", "wr": "150m", "case": "41mm", "ko": "바쉐론 콘스탄틴 오버시즈 4500V/110A-B128", "ja": "ヴァシュロン・コンスタンタン オーヴァーシーズ 4500V/110A-B128", "live": "overseas", "free": false, "thumb": "thumbs/overseas.webp", "kw": "vacheron constantin overseas 4500v/110a-b128 4500v blue dial caliber 5100 바쉐론 콘스탄틴 오버시즈 ヴァシュロン・コンスタンタン オーヴァーシーズ"}, {"id": "vc-4500v-b483", "brand": "vc", "line": "Overseas", "cat": "sport", "name": "Overseas 4500V/110A-B483", "ref": "4500V/110A-B483", "cal": "Cal. 5100", "wr": "150m", "case": "41mm"}, {"id": "vc-4520v-b128", "brand": "vc", "line": "Overseas", "cat": "sport", "name": "Overseas 4520V/210A-B128", "ref": "4520V/210A-B128", "cal": "Cal. 5100", "wr": "150m", "case": "41mm"}, {"id": "vc-5500v-b148", "brand": "vc", "line": "Overseas", "cat": "chrono", "name": "Overseas Chronograph 5500V/110A-B148", "ref": "5500V/110A-B148", "cal": "Cal. 5200", "wr": "150m", "case": "42.5mm"}, {"id": "vc-7900v-b334", "brand": "vc", "line": "Overseas", "cat": "gmt", "name": "Overseas Dual Time 7900V/110A-B334", "ref": "7900V/110A-B334", "cal": "Cal. 5110 DT", "wr": "150m", "case": "41mm"}, {"id": "vc-85180", "brand": "vc", "line": "Patrimony", "cat": "dress", "name": "Patrimony 85180/000R-9248", "ref": "85180/000R-9248", "cal": "Cal. 2450 Q6", "wr": "30m", "case": "40mm"}, {"id": "vc-82172", "brand": "vc", "line": "Traditionnelle", "cat": "dress", "name": "Traditionnelle 82172/000R-9382", "ref": "82172/000R-9382", "cal": "Cal. 4400 AS", "wr": "30m", "case": "38mm"}, {"id": "vc-82035", "brand": "vc", "line": "Historiques", "cat": "dress", "name": "Historiques American 1921 82035/000R-9359", "ref": "82035/000R-9359", "cal": "Cal. 4400 AS", "wr": "30m", "case": "40mm"}, {"id": "iwc-371605", "brand": "iwc", "line": "Portugieser", "cat": "chrono", "name": "Portugieser Chronograph IW371605", "ref": "IW371605", "cal": "Cal. 69355", "wr": "30m", "case": "41mm"}, {"id": "iwc-500705", "brand": "iwc", "line": "Portugieser", "cat": "dress", "name": "Portugieser Automatic IW500705", "ref": "IW500705", "cal": "Cal. 52010", "wr": "30m", "case": "42.3mm"}, {"id": "iwc-503302", "brand": "iwc", "line": "Portugieser", "cat": "dress", "name": "Portugieser Perpetual Calendar IW503302", "ref": "IW503302", "cal": "Cal. 52610", "wr": "30m", "case": "42.3mm"}, {"id": "iwc-329301", "brand": "iwc", "line": "Big Pilot’s Watch", "cat": "pilot", "name": "Big Pilot’s Watch 43 IW329301", "ref": "IW329301", "cal": "Cal. 82100", "wr": "100m", "case": "43mm"}, {"id": "iwc-501001", "brand": "iwc", "line": "Big Pilot’s Watch", "cat": "pilot", "name": "Big Pilot’s Watch IW501001", "ref": "IW501001", "cal": "Cal. 52110", "wr": "60m", "case": "46.2mm"}, {"id": "iwc-388101", "brand": "iwc", "line": "Pilot’s Watch", "cat": "chrono", "name": "Pilot’s Watch Chronograph 41 IW388101", "ref": "IW388101", "cal": "Cal. 69385", "wr": "100m", "case": "41mm"}, {"id": "iwc-328201", "brand": "iwc", "line": "Pilot’s Watch", "cat": "pilot", "name": "Pilot’s Watch Mark XX IW328201", "ref": "IW328201", "cal": "Cal. 32111", "wr": "100m", "case": "40mm", "ko": "IWC 파일럿 워치 마크 XX IW328201", "ja": "IWC パイロット・ウォッチ マーク XX IW328201", "live": "markxx", "free": false, "thumb": "thumbs/markxx.webp", "kw": "iwc pilot watch mark xx iw328201 32111 40mm leatherette strap 파일럿 워치 마크 XX パイロット・ウォッチ マーク XX"}, {"id": "iwc-328901", "brand": "iwc", "line": "Ingenieur", "cat": "sport", "name": "Ingenieur Automatic 40 IW328901", "ref": "IW328901", "cal": "Cal. 32111", "wr": "100m", "case": "40mm"}, {"id": "iwc-328802", "brand": "iwc", "line": "Aquatimer", "cat": "diver", "name": "Aquatimer Automatic 42 IW328802", "ref": "IW328802", "cal": "Cal. 32111", "wr": "300m", "case": "42mm"}, {"id": "iwc-356501", "brand": "iwc", "line": "Portofino", "cat": "dress", "name": "Portofino Automatic IW356501", "ref": "IW356501", "cal": "Cal. 35111", "wr": "30m", "case": "40mm"}, {"id": "car-wssa0018", "brand": "cartier", "line": "Santos de Cartier", "cat": "sport", "name": "Santos de Cartier Large WSSA0018", "ref": "WSSA0018", "cal": "Cal. 1847 MC", "wr": "100m", "case": "39.8mm"}, {"id": "car-wssa0029", "brand": "cartier", "line": "Santos de Cartier", "cat": "sport", "name": "Santos de Cartier Medium WSSA0029", "ref": "WSSA0029", "cal": "Cal. 1847 MC", "wr": "100m", "case": "35.1mm"}, {"id": "car-wssa0017", "brand": "cartier", "line": "Santos de Cartier", "cat": "chrono", "name": "Santos Chronograph WSSA0017", "ref": "WSSA0017", "cal": "Cal. 1904-CH MC", "wr": "100m", "case": ""}, {"id": "car-wsta0041", "brand": "cartier", "line": "Tank Must", "cat": "dress", "name": "Tank Must Large WSTA0041", "ref": "WSTA0041", "cal": "Quartz", "wr": "30m", "case": "33.7x25.5mm", "ko": "까르띠에 탱크 머스트 라지 WSTA0041", "ja": "カルティエ タンク マスト ラージ WSTA0041", "live": "tankmust", "free": false, "thumb": "thumbs/tank.webp", "kw": "cartier tank must large wsta0041 quartz leather roman spinel 까르띠에 탱크 머스트 カルティエ タンク マスト"}, {"id": "car-wsta0042", "brand": "cartier", "line": "Tank Must", "cat": "dress", "name": "Tank Must Small WSTA0042", "ref": "WSTA0042", "cal": "Quartz", "wr": "30m", "case": ""}, {"id": "car-wspa0009", "brand": "cartier", "line": "Panthère de Cartier", "cat": "dress", "name": "Panthère de Cartier Medium WSPA0009", "ref": "WSPA0009", "cal": "Quartz", "wr": "30m", "case": ""}, {"id": "car-wsbb0049", "brand": "cartier", "line": "Ballon Bleu", "cat": "dress", "name": "Ballon Bleu de Cartier 42 WSBB0049", "ref": "WSBB0049", "cal": "Cal. 1847 MC", "wr": "30m", "case": "42mm"}, {"id": "jlc-q3978480", "brand": "jlc", "line": "Reverso", "cat": "dress", "name": "Reverso Tribute Small Seconds Q3978480", "ref": "Q3978480", "cal": "Cal. 822/2", "wr": "30m", "case": "27.4mm", "ko": "예거 르쿨트르 리베르소 트리뷰트 스몰 세컨드 Q3978480", "ja": "ジャガー・ルクルト レベルソ トリビュート スモールセコンド Q3978480", "live": "reverso", "free": false, "thumb": "thumbs/reverso.webp", "kw": "jaeger-lecoultre reverso tribute small seconds q3978480 cal 822/2 blue sunray dial 3978480 예거 르쿨트르 리베르소 트리뷰트 ジャガー・ルクルト レベルソ トリビュート"}, {"id": "jlc-q3848420", "brand": "jlc", "line": "Reverso", "cat": "dress", "name": "Reverso Classic Large Q3848420", "ref": "Q3848420", "cal": "Cal. 822/2", "wr": "30m", "case": ""}, {"id": "jlc-q1368430", "brand": "jlc", "line": "Master Ultra Thin", "cat": "dress", "name": "Master Ultra Thin Moon Q1368430", "ref": "Q1368430", "cal": "Cal. 925/AA", "wr": "50m", "case": "39mm"}, {"id": "jlc-q1218420", "brand": "jlc", "line": "Master Ultra Thin", "cat": "dress", "name": "Master Ultra Thin Small Seconds Q1218420", "ref": "Q1218420", "cal": "Cal. 896/1", "wr": "50m", "case": "39mm"}, {"id": "jlc-q1238420", "brand": "jlc", "line": "Master Ultra Thin", "cat": "dress", "name": "Master Ultra Thin Date Q1238420", "ref": "Q1238420", "cal": "Cal. 899/1", "wr": "50m", "case": "39mm"}, {"id": "jlc-q4018420", "brand": "jlc", "line": "Master Control", "cat": "dress", "name": "Master Control Date Q4018420", "ref": "Q4018420", "cal": "Cal. 899/1", "wr": "50m", "case": "40mm"}, {"id": "jlc-q906863j", "brand": "jlc", "line": "Polaris", "cat": "diver", "name": "Polaris Date Q906863J", "ref": "Q906863J", "cal": "Cal. 899/1", "wr": "200m", "case": "42mm"}, {"id": "jlc-q9008480", "brand": "jlc", "line": "Polaris", "cat": "sport", "name": "Polaris Automatic Q9008480", "ref": "Q9008480", "cal": "Cal. 898E/1", "wr": "100m", "case": "41mm"}, {"id": "gs-sbga211", "brand": "gs", "line": "Heritage", "cat": "dress", "name": "Heritage “Snowflake” SBGA211", "ref": "SBGA211", "cal": "Cal. 9R65 Spring Drive", "wr": "100m", "case": "41mm", "ko": "그랜드 세이코 스노우플레이크 SBGA211", "ja": "グランドセイコー スノーフレーク SBGA211", "live": "snowflake", "free": false, "thumb": "thumbs/snowflake.webp", "kw": "grand seiko snowflake sbga211 9r65 spring drive titan titanium 그랜드 세이코 눈송이 スノーフレーク"}, {"id": "gs-slgh005", "brand": "gs", "line": "Heritage", "cat": "dress", "name": "Heritage “White Birch” SLGH005", "ref": "SLGH005", "cal": "Cal. 9SA5", "wr": "100m", "case": "40mm"}, {"id": "gs-slga009", "brand": "gs", "line": "Evolution 9", "cat": "dress", "name": "Evolution 9 “White Birch” SLGA009", "ref": "SLGA009", "cal": "Cal. 9RA2 Spring Drive", "wr": "100m", "case": "40mm"}, {"id": "gs-sbgy007", "brand": "gs", "line": "Elegance", "cat": "dress", "name": "Elegance “Omiwatari” SBGY007", "ref": "SBGY007", "cal": "Cal. 9R31 Spring Drive", "wr": "30m", "case": "38.5mm"}, {"id": "gs-slga015", "brand": "gs", "line": "Evolution 9", "cat": "diver", "name": "Evolution 9 Diver SLGA015", "ref": "SLGA015", "cal": "Cal. 9RA5 Spring Drive", "wr": "200m", "case": ""}, {"id": "gs-sbga229", "brand": "gs", "line": "Sport", "cat": "diver", "name": "Sport Diver SBGA229", "ref": "SBGA229", "cal": "Cal. 9R65 Spring Drive", "wr": "200m", "case": ""}, {"id": "gs-sbge201", "brand": "gs", "line": "Sport", "cat": "gmt", "name": "Sport GMT SBGE201", "ref": "SBGE201", "cal": "Cal. 9R66 Spring Drive", "wr": "200m", "case": ""}, {"id": "gs-sbgj237", "brand": "gs", "line": "Sport", "cat": "gmt", "name": "Sport GMT SBGJ237", "ref": "SBGJ237", "cal": "Cal. 9S86", "wr": "200m", "case": ""}, {"id": "seiko", "brand": "seiko", "line": "Prospex", "cat": "diver", "name": "Seiko SPB143", "ref": "SPB143", "cal": "Cal. 6R35", "wr": "200m", "case": "40.5mm", "ko": "Seiko SPB143", "ja": "セイコー SPB143", "live": "seiko", "free": true, "thumb": "thumbs/seiko.webp", "kw": "seiko prospex spb143 6r35 diver 200m 세이코 프로스펙스 セイコー プロスペックス"}, {"id": "sk-spb103", "brand": "seiko", "line": "Prospex", "cat": "diver", "name": "Prospex “Sumo” SPB103J1", "ref": "SPB103J1", "cal": "Cal. 6R35", "wr": "200m", "case": "45mm"}, {"id": "sk-srpe93", "brand": "seiko", "line": "Prospex", "cat": "diver", "name": "Prospex “Turtle” SRPE93K1", "ref": "SRPE93K1", "cal": "Cal. 4R36", "wr": "200m", "case": "45mm"}, {"id": "sk-spb153", "brand": "seiko", "line": "Prospex", "cat": "diver", "name": "Prospex SPB153J1", "ref": "SPB153J1", "cal": "Cal. 6R35", "wr": "200m", "case": "42.7mm"}, {"id": "sk-spb121", "brand": "seiko", "line": "Prospex", "cat": "sport", "name": "Prospex Alpinist SPB121J1", "ref": "SPB121J1", "cal": "Cal. 6R35", "wr": "200m", "case": "39.5mm"}, {"id": "sk-ssc911", "brand": "seiko", "line": "Prospex", "cat": "chrono", "name": "Prospex Speedtimer SSC911P1", "ref": "SSC911P1", "cal": "Cal. V192 Solar", "wr": "100m", "case": "41.4mm"}, {"id": "sk-srpd55", "brand": "seiko", "line": "Seiko 5 Sports", "cat": "sport", "name": "Seiko 5 Sports SRPD55K1", "ref": "SRPD55K1", "cal": "Cal. 4R36", "wr": "100m", "case": "42.5mm"}, {"id": "sk-ssk001", "brand": "seiko", "line": "Seiko 5 Sports", "cat": "gmt", "name": "Seiko 5 Sports GMT SSK001", "ref": "SSK001", "cal": "Cal. 4R34", "wr": "100m", "case": "42.5mm"}, {"id": "sk-srpe53", "brand": "seiko", "line": "Seiko 5 Sports", "cat": "sport", "name": "Seiko 5 Sports SRPE53K1", "ref": "SRPE53K1", "cal": "Cal. 4R36", "wr": "100m", "case": "40mm"}, {"id": "sk-srpb43", "brand": "seiko", "line": "Presage", "cat": "dress", "name": "Presage Cocktail Time SRPB43J1", "ref": "SRPB43J1", "cal": "Cal. 4R35", "wr": "50m", "case": "40.5mm"}, {"id": "sk-spb165", "brand": "seiko", "line": "Presage", "cat": "dress", "name": "Presage Sharp Edged SPB165J1", "ref": "SPB165J1", "cal": "Cal. 6R35", "wr": "100m", "case": "39.3mm"}, {"id": "sk-sje083", "brand": "seiko", "line": "King Seiko", "cat": "dress", "name": "King Seiko SJE083J1", "ref": "SJE083J1", "cal": "Cal. 6L35", "wr": "50m", "case": "38.1mm"}, {"id": "f950", "brand": "citizen", "line": "Attesa", "cat": "gps", "name": "Attesa F950", "ref": "CC4000-59E", "cal": "Cal. F950", "wr": "10 bar (100m)", "case": "44mm", "ko": "Attesa F950", "ja": "Attesa F950", "live": "f950", "free": true, "thumb": "thumbs/f950.webp", "kw": "attesa f950 citizen cc4000 cc4000-59e eco-drive radio gps 시티즌 아테사 シチズン アテッサ"}, {"id": "cit-cc9015-54e", "brand": "citizen", "line": "Attesa", "cat": "gps", "name": "Attesa CC9015-54E", "ref": "CC9015-54E", "cal": "Cal. F900", "wr": "10 bar (100m)", "case": "43.5mm"}, {"id": "cit-cb1120-50l", "brand": "citizen", "line": "Attesa", "cat": "gps", "name": "Attesa CB1120-50L", "ref": "CB1120-50L", "cal": "Cal. H149", "func": "전파 수신(일·중·미·유럽) · 솔라 쿼츠 (GPS 아님)", "wr": "10 bar (100m)", "case": "38mm", "kw": "citizen attesa cb1120 h149 radio controlled solar 전파 시계"}, {"id": "cit-bn0151-09l", "brand": "citizen", "line": "Promaster", "cat": "diver", "name": "Promaster Dive BN0151-09L", "ref": "BN0151-09L", "cal": "Cal. E168 Eco-Drive", "wr": "200m", "case": "44mm"}, {"id": "cit-ny0040-09e", "brand": "citizen", "line": "Promaster", "cat": "diver", "name": "Promaster NY0040-09E", "ref": "NY0040-09E", "cal": "Cal. 8203", "wr": "200m", "case": "42mm"}, {"id": "cit-jy8078-52l", "brand": "citizen", "line": "Promaster", "cat": "pilot", "name": "Promaster Skyhawk A-T JY8078-52L", "ref": "JY8078-52L", "cal": "Cal. U680", "wr": "200m", "case": "46mm"}, {"id": "carrera", "brand": "tag", "line": "Carrera", "cat": "chrono", "name": "Carrera Chronograph CBS2210.FC6534", "ref": "CBS2210.FC6534", "cal": "Cal. TH20-00", "wr": "100m", "case": "39mm", "ko": "까레라 크로노그래프 39mm", "ja": "カレラ クロノグラフ 39mm", "live": "carrera", "free": false, "thumb": "thumbs/carrera.webp", "kw": "tag heuer carrera chronograph th20-00 cbs2210 fc6534 glassbox 태그호이어 까레라 크로노그래프 タグ・ホイヤー カレラ"}, {"id": "tag-cbs2212", "brand": "tag", "line": "Carrera", "cat": "chrono", "name": "Carrera Chronograph CBS2212.FC6535", "ref": "CBS2212.FC6535", "cal": "Cal. TH20-00", "wr": "100m", "case": "39mm", "ko": "까레라 크로노그래프 39mm 블루", "ja": "カレラ クロノグラフ 39mm ブルー"}, {"id": "tag-wbn2110", "brand": "tag", "line": "Carrera", "cat": "dress", "name": "Carrera Date WBN2110", "ref": "WBN2110.BA0639", "cal": "Cal. 5", "wr": "100m", "case": "39mm"}, {"id": "tag-caw211p", "brand": "tag", "line": "Monaco", "cat": "chrono", "name": "Monaco Calibre 11 CAW211P", "ref": "CAW211P.FC6356", "cal": "Cal. 11", "wr": "100m", "case": ""}, {"id": "tag-wbp201a", "brand": "tag", "line": "Aquaracer", "cat": "diver", "name": "Aquaracer Professional 300 WBP201A", "ref": "WBP201A.BA0632", "cal": "Cal. 5", "wr": "300m", "case": "43mm"}, {"id": "tag-wbp1120", "brand": "tag", "line": "Aquaracer", "cat": "gps", "name": "Aquaracer Professional 200 Solargraph WBP1120", "ref": "WBP1120.BA0627", "cal": "Cal. TH50-00 Solar", "func": "솔라 쿼츠 (태양광 충전 · GPS 아님)", "wr": "200m", "case": "40mm", "kw": "tag heuer aquaracer solargraph th50-00 solar quartz"}, {"id": "tag-waz1010", "brand": "tag", "line": "Formula 1", "cat": "chrono", "name": "Formula 1 Chronograph WAZ1010", "ref": "WAZ1010.BA0842", "cal": "Quartz", "wr": "200m", "case": "43mm"}, {"id": "tud-79030n", "brand": "tudor", "line": "Black Bay", "cat": "diver", "name": "Black Bay 58 M79030N", "ref": "M79030N-0001", "cal": "Cal. MT5402", "wr": "200m", "case": "39mm", "ko": "튜더 블랙 베이 58 M79030N-0001", "ja": "チューダー ブラックベイ 58 M79030N-0001", "live": "bb58", "free": false, "thumb": "thumbs/bb58.webp", "kw": "tudor black bay fifty-eight 58 m79030n 79030n 39mm diver mt5402 튜더 블랙 베이 58 チューダー ブラックベイ フィフティエイト"}, {"id": "tud-79230n", "brand": "tudor", "line": "Black Bay", "cat": "diver", "name": "Black Bay 41 M79230N", "ref": "M79230N-0009", "cal": "Cal. MT5602", "wr": "200m", "case": "41mm"}, {"id": "tud-79000n", "brand": "tudor", "line": "Black Bay", "cat": "diver", "name": "Black Bay 54 M79000N", "ref": "M79000N-0001", "cal": "Cal. MT5400", "wr": "200m", "case": "37mm"}, {"id": "tud-79830rb", "brand": "tudor", "line": "Black Bay", "cat": "gmt", "name": "Black Bay GMT M79830RB", "ref": "M79830RB-0001", "cal": "Cal. MT5652", "wr": "200m", "case": "41mm"}, {"id": "tud-79470", "brand": "tudor", "line": "Black Bay", "cat": "gmt", "name": "Black Bay Pro M79470", "ref": "M79470-0001", "cal": "Cal. MT5652", "wr": "200m", "case": "39mm"}, {"id": "tud-79360n", "brand": "tudor", "line": "Black Bay", "cat": "chrono", "name": "Black Bay Chrono M79360N", "ref": "M79360N-0001", "cal": "Cal. MT5813", "wr": "200m", "case": "41mm"}, {"id": "tud-25407n", "brand": "tudor", "line": "Pelagos", "cat": "diver", "name": "Pelagos 39 M25407N", "ref": "M25407N-0001", "cal": "Cal. MT5400", "wr": "200m", "case": "39mm"}, {"id": "tud-25600tn", "brand": "tudor", "line": "Pelagos", "cat": "diver", "name": "Pelagos M25600TN", "ref": "M25600TN-0001", "cal": "Cal. MT5612", "wr": "500m", "case": "42mm"}, {"id": "tud-79950", "brand": "tudor", "line": "Ranger", "cat": "sport", "name": "Ranger M79950", "ref": "M79950-0001", "cal": "Cal. MT5402", "wr": "100m", "case": "39mm"}, {"id": "tud-28600", "brand": "tudor", "line": "Royal", "cat": "dress", "name": "Royal 41 M28600", "ref": "M28600-0005", "cal": "Cal. T603", "wr": "100m", "case": "41mm"}, {"id": "brl-ab0138241c1a1", "brand": "breitling", "line": "Navitimer", "cat": "pilot", "name": "Navitimer B01 Chronograph 43 AB0138241C1A1", "ref": "AB0138241C1A1", "cal": "Cal. B01", "wr": "30m", "case": "43mm", "ko": "내비타이머 B01 크로노그래프 43 (아이스 블루)", "ja": "ナビタイマー B01 クロノグラフ 43", "live": "navitimer", "free": false, "thumb": "thumbs/navi.webp", "kw": "breitling navitimer b01 chronograph 43 ab0138241c1a1 ice blue steel bracelet 브라이틀링 내비타이머 아이스 블루 ナビタイマー"}, {"id": "brl-a17326211b1a1", "brand": "breitling", "line": "Navitimer", "cat": "pilot", "name": "Navitimer Automatic 41 A17326211B1A1", "ref": "A17326211B1A1", "cal": "Cal. 17", "wr": "30m", "case": "41mm"}, {"id": "brl-ab0134101b1a1", "brand": "breitling", "line": "Chronomat", "cat": "chrono", "name": "Chronomat B01 42 AB0134101B1A1", "ref": "AB0134101B1A1", "cal": "Cal. B01", "wr": "100m", "case": "42mm"}, {"id": "brl-ab2010121b1a1", "brand": "breitling", "line": "Superocean Heritage", "cat": "diver", "name": "Superocean Heritage B20 Automatic 42 AB2010121B1A1", "ref": "AB2010121B1A1", "cal": "Cal. B20", "wr": "150m", "case": "42mm"}, {"id": "brl-a17375e71c1a1", "brand": "breitling", "line": "Superocean", "cat": "diver", "name": "Superocean Automatic 42 A17375E71C1A1", "ref": "A17375E71C1A1", "cal": "Cal. 17", "wr": "300m", "case": "42mm"}, {"id": "brl-a32320101b1a1", "brand": "breitling", "line": "Avenger", "cat": "gmt", "name": "Avenger Automatic GMT 44 A32320101B1A1", "ref": "A32320101B1A1", "cal": "Cal. Breitling 32", "wr": "300m", "case": "44mm", "kw": "breitling avenger gmt 44 브라이틀링 어벤져 44mm"}, {"id": "brl-ab0118221b1p1", "brand": "breitling", "line": "Premier", "cat": "chrono", "name": "Premier B01 Chronograph 42 AB0118221B1P1", "ref": "AB0118221B1P1", "cal": "Cal. B01", "wr": "100m", "case": "42mm"}, {"id": "brl-x82310d91b1s1", "brand": "breitling", "line": "Endurance Pro", "cat": "sport", "name": "Endurance Pro X82310D91B1S1", "ref": "X82310D91B1S1", "cal": "Cal. 82", "wr": "100m", "case": "44mm"}, {"id": "brl-e79363101b1e1", "brand": "breitling", "line": "Aerospace", "cat": "pilot", "name": "Aerospace Evo E79363101B1E1", "ref": "E79363101B1E1", "cal": "Cal. 79", "wr": "100m", "case": "43mm"}, {"id": "lng-l37424566", "brand": "longines", "line": "HydroConquest", "cat": "diver", "name": "HydroConquest 41 L3.742.4.56.6", "ref": "L3.742.4.56.6", "cal": "Cal. L888", "wr": "300m", "case": "41mm"}, {"id": "lng-l37744502", "brand": "longines", "line": "Legend Diver", "cat": "diver", "name": "Legend Diver 42 L3.774.4.50.2", "ref": "L3.774.4.50.2", "cal": "Cal. L888", "wr": "300m", "case": "42mm"}, {"id": "lng-l28364529", "brand": "longines", "line": "Ultra-Chron", "cat": "diver", "name": "Ultra-Chron L2.836.4.52.9", "ref": "L2.836.4.52.9", "cal": "Cal. L836", "wr": "300m", "case": "43mm"}, {"id": "lng-l38304526", "brand": "longines", "line": "Conquest", "cat": "sport", "name": "Conquest 41 L3.830.4.52.6", "ref": "L3.830.4.52.6", "cal": "Cal. L888", "wr": "100m", "case": "41mm"}, {"id": "lng-l38124636", "brand": "longines", "line": "Spirit", "cat": "gmt", "name": "Spirit Zulu Time 42 L3.812.4.63.6", "ref": "L3.812.4.63.6", "cal": "Cal. L844.4", "wr": "100m", "case": "42mm", "ko": "롱진 스피릿 줄루 타임 42 L3.812.4.63.6", "ja": "ロンジン スピリット ズールータイム 42 L3.812.4.63.6", "live": "longines", "free": false, "thumb": "thumbs/zulu.webp", "kw": "longines spirit zulu time 42 l3.812.4.63.6 l844.4 gmt anthracite green ceramic bezel 롱진 스피릿 줄루 타임 ロンジン ズールータイム"}, {"id": "lng-l38104936", "brand": "longines", "line": "Spirit", "cat": "pilot", "name": "Spirit 40 L3.810.4.93.6", "ref": "L3.810.4.93.6", "cal": "Cal. L888.4", "wr": "100m", "case": "40mm"}, {"id": "lng-l29094783", "brand": "longines", "line": "Master Collection", "cat": "dress", "name": "Master Collection Moonphase L2.909.4.78.3", "ref": "L2.909.4.78.3", "cal": "Cal. L899", "wr": "30m", "case": "40mm"}, {"id": "gs-dw5600e", "brand": "gshock", "line": "DW-5600", "cat": "sport", "name": "DW-5600E-1 “Square”", "ref": "DW-5600E-1", "cal": "Module 3229", "wr": "20 bar (200m)", "case": "42.8mm", "ko": "G-SHOCK DW-5600E-1", "ja": "G-SHOCK DW-5600E-1", "live": "dw5600", "free": true, "thumb": "thumbs/dw5600.webp", "kw": "gshock casio dw-5600 dw5600e 3229 square square shock resist el backlight 지샥 쥐샥 카시오 디지털 ジーショック カシオ"}, {"id": "gs-ga2100", "brand": "gshock", "line": "GA-2100", "cat": "sport", "name": "GA-2100-1A1 “CasiOak”", "ref": "GA-2100-1A1", "cal": "Module 5611 · Quartz", "wr": "200m", "case": "", "kw": "gshock casio casioak 쥐샥 카시오"}, {"id": "gs-gwm5610u", "brand": "gshock", "line": "GW-M5610", "cat": "gps", "name": "GW-M5610U-1 Solar", "ref": "GW-M5610U-1", "cal": "Module 3495 · Tough Solar", "func": "전파 수신(Multi-Band 6) · Tough Solar (GPS 아님)", "wr": "200m", "case": "", "kw": "gshock casio gw-m5610u 3495 multiband 6 radio solar"}, {"id": "gs-gw5000u", "brand": "gshock", "line": "GW-5000", "cat": "gps", "name": "GW-5000U-1 Solar", "ref": "GW-5000U-1", "cal": "Module 3495 · Tough Solar", "func": "전파 수신(Multi-Band 6) · Tough Solar (GPS 아님)", "wr": "200m", "case": "", "kw": "gshock casio gw-5000u 3495 multiband 6 radio solar"}, {"id": "gs-gmwb5000d", "brand": "gshock", "line": "GMW-B5000", "cat": "gps", "name": "GMW-B5000D-1 Full Metal", "ref": "GMW-B5000D-1", "cal": "Tough Solar", "func": "전파 수신(Multi-Band 6) · Bluetooth · Tough Solar (GPS 아님)", "wr": "200m", "case": ""}, {"id": "gs-gab2100", "brand": "gshock", "line": "GA-B2100", "cat": "gps", "name": "GA-B2100-1A Solar", "ref": "GA-B2100-1A", "cal": "Tough Solar", "func": "Bluetooth · Tough Solar (GPS 아님)", "wr": "200m", "case": ""}, {"id": "gs-ga110", "brand": "gshock", "line": "GA-110", "cat": "sport", "name": "GA-110-1B", "ref": "GA-110-1B", "cal": "Quartz", "wr": "200m", "case": ""}, {"id": "gs-gw9400", "brand": "gshock", "line": "Master of G", "cat": "gps", "name": "GW-9400-1 Rangeman", "ref": "GW-9400-1", "cal": "Tough Solar", "func": "전파 수신(Multi-Band 6) · Tough Solar (GPS 아님)", "wr": "200m", "case": ""}, {"id": "gs-gwg2000", "brand": "gshock", "line": "Master of G", "cat": "gps", "name": "GWG-2000-1A1 Mudmaster", "ref": "GWG-2000-1A1", "cal": "Tough Solar", "func": "전파 수신(Multi-Band 6) · Bluetooth · Tough Solar (GPS 아님)", "wr": "200m", "case": ""}, {"id": "gs-mtgb3000", "brand": "gshock", "line": "MT-G", "cat": "gps", "name": "MTG-B3000-1A", "ref": "MTG-B3000-1A", "cal": "Tough Solar", "func": "전파 수신(Multi-Band 6) · Bluetooth · Tough Solar (GPS 아님)", "wr": "200m", "case": ""}, {"id": "gs-gbd200", "brand": "gshock", "line": "GBD-200", "cat": "sport", "name": "GBD-200-1", "ref": "GBD-200-1", "cal": "Quartz", "wr": "200m", "case": ""}];
    const CAT_ORDER = ['diver', 'gmt', 'chrono', 'dress', 'gps', 'sport', 'pilot'];
    const CAT_LABEL_KEY = { diver: 'catDiver', gmt: 'catGmt', chrono: 'catChrono', dress: 'catDress', gps: 'catGps', sport: 'catSport', pilot: 'catPilot' };
    const EMBLEMS = {
      crown: '<path d="M4 17h16M5 15 4 8l4.5 3L12 5l3.5 6L20 8l-1 7z"/>',
      omega: '<path d="M8 16.5a6.5 6.5 0 1 1 8 0"/><path d="M6.5 16.5h4M13.5 16.5h4"/>',
      octagon: '<path d="M8.2 3.8h7.6l4.4 4.4v7.6l-4.4 4.4H8.2l-4.4-4.4V8.2z"/><path d="M10.1 8.9h3.8l1.2 1.2v3.8l-1.2 1.2h-3.8l-1.2-1.2v-3.8z"/>',
      diamond: '<path d="M12 3 21 12l-9 9-9-9z"/><path d="M12 8.2 15.8 12 12 15.8 8.2 12z"/>',
      star4: '<path d="M12 3.2c.9 4.6 3.6 7.3 8.8 8.8-5.2 1.5-7.9 4.2-8.8 8.8-.9-4.6-3.6-7.3-8.8-8.8 5.2-1.5 7.9-4.2 8.8-8.8z"/>',
      compass: '<circle cx="12" cy="12" r="8.6"/><path d="M15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6z"/>',
      shield: '<path d="M12 3 19.5 5.8v5.9c0 4.3-2.9 7.6-7.5 9.3-4.6-1.7-7.5-5-7.5-9.3V5.8z"/><rect x="9.4" y="9.6" width="5.2" height="5.2" rx="1" transform="rotate(45 12 12.2)"/>',
      reverso: '<rect x="6.5" y="2.8" width="11" height="18.4" rx="3"/><path d="M12 6.2v11.6M9.4 12h5.2"/>',
      sunburst: '<circle cx="12" cy="12" r="3.4"/><path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1"/>',
      wave: '<path d="M3 9.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 14.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
      gps: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3"/><circle cx="12" cy="12" r="2.6"/>',
      chevron: '<path d="M5 4.5h14l-2.4 15h-9.2z"/><path d="M8 8.5h8l-1.2 7.5H9.2z"/>',
      hexrose: '<path d="M12 3 19.8 7.5v9L12 21l-7.8-4.5v-9z"/><circle cx="12" cy="12" r="3"/>',
      wings: '<path d="M12 6.8v11"/><path d="M9.2 15.6a2.8 2.8 0 0 0 5.6 0"/><path d="M3.4 10.6 12 5.8l8.6 4.8"/><path d="M5.6 13.4 12 10l6.4 3.4"/><circle cx="12" cy="5" r="1.2"/>',
      hourglass: '<path d="M8.4 3.5h7.2M8.4 20.5h7.2M9.4 3.5c0 4.4 5.2 4.9 5.2 8.5s-5.2 4.1-5.2 8.5M14.6 3.5c0 4.4-5.2 4.9-5.2 8.5s5.2 4.1 5.2 8.5"/><path d="M3.6 11.2 7.6 9.6M3.8 13.8 7.6 12.4M20.4 11.2 16.4 9.6M20.2 13.8 16.4 12.4"/>',
      squareG: '<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.5"/><path d="M15.2 9.2a4 4 0 1 0 0 5.6h-3"/>'
    };
    const FAV_KEY = 'wb_favs_v1';
    /* v38: BAR_SIZE_KEY · CARD_SIZE_KEY 는 위 설정 스텝 바 블록에 선언 */
    const V37_SHOW = 4;
    let brandOpen = null, brandCat = 'all', brandHl = null;
    let brandScrollMem = null;
    let brandShowAll = {};
    let qsBrand = null;
    let lastHomeBrand = null;   /* v40: 직전에 펼쳤던 홈(브랜드) 브랜드 — 쇼케이스 ← 뒤로가기 폴백 · PTR 복원 */
    let catalogOpenId = null;
    let currentListTab = 'brands';
    let srchQuery = '';

    function catModelById(id) { for (let i = 0; i < CATALOG.length; i++) if (CATALOG[i].id === id) return CATALOG[i]; return null; }
    function catBrandByKey(k) { for (let i = 0; i < CAT_BRANDS.length; i++) if (CAT_BRANDS[i].key === k) return CAT_BRANDS[i]; return null; }
    function catBrandOf(m) { return catBrandByKey(m.brand) || CAT_BRANDS[0]; }
    function catName(m) { return lang === 'ko' ? (m.ko || m.name) : (lang === 'ja' ? (m.ja || m.name) : m.name); }
    function catBrandName(m) { return catBrandOf(m).name; }
    function catCatText(c) { return t(CAT_LABEL_KEY[c] || 'catSport'); }
    function catLiveShort(m) { return m.live === 'f950' ? 'Attesa F950' : (m.live === 'seiko' ? 'SPB143' : (m.live === 'sub' ? 'Submariner' : (m.live === 'moon' ? 'Moonwatch' : (m.live === 'royal' ? 'Royal Oak' : (m.live === 'carrera' ? 'Carrera' : (m.live === 'dw5600' ? 'G-SHOCK' : (m.live === 'pepsi' ? 'GMT-Master II' : (m.live === 'snowflake' ? 'Snowflake' : (m.live === 'nautilus' ? 'Nautilus 5711' : (m.live === 'tankmust' ? 'Tank Must' : (m.live === 'markxx' ? 'Mark XX' : (m.live === 'bb58' ? 'Black Bay 58' : (m.live === 'smp300' ? 'Seamaster' : (m.live === 'overseas' ? 'Overseas 4500V' : (m.live === 'reverso' ? 'Reverso' : (m.live === 'longines' ? 'Zulu Time' : (''))))))))))))))))); }
    function catLiveFree(m) { return !!m.live && (DEV_UNLOCK_ALL ? true : !!m.free); }
    function catThumbInner(m) {
      if (m.thumb) return '<img src="' + m.thumb + '" alt="" loading="lazy" decoding="async">';
      return '<b style="color:' + catBrandOf(m).accent + '">' + catBrandOf(m).mono + '</b>';
    }
    function catThumbCls(m) { return m.thumb ? '' : ' mono'; }
    function catCountText(n) { return t('colCountFmt').replace('{n}', n); }
    /* v54 (#14): 한글 브랜드명·별칭·분류명·공백/구두점 제거 참조번호까지 색인 */
    const CAT_BRAND_ALIAS = {
      patek: '파텍필립 파텍 필립', vc: '바쉐론콘스탄틴 바쉐론 콘스탄틴', ap: '오드마피게 오데마피게 AP', rolex: '롤렉스',
      cartier: '까르띠에', jlc: '예거르쿨트르 예거 르쿨트르', omega: '오메가', iwc: '아이더블유씨 IWC', breitling: '브라이틀링',
      gs: '그랜드 GS', tudor: '튜더', tag: '태그호이어', longines: '론진 롱진', seiko: '세이코', citizen: '시티즌', gshock: '지샥 쥐샥 G-SHOCK'
    };
    const CAT_CAT_ALIAS = {
      diver: '다이버 diver ダイバー', gmt: 'gmt タイムゾーン', chrono: '크로노그래프 크로노 chronograph クロノグラフ',
      dress: '드레스 정장 dress ドレス', gps: 'gps 위성 솔라', sport: '스포츠 sport スポーツ', pilot: '파일럿 pilot パイロット'
    };
    function catNormStr(v) { return String(v || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ''); }
    function catHay(m) {
      const parts = [m.id, m.brand, catBrandName(m), m.line, m.ref, m.cal, m.func || '', m.wr, m.case, m.kw || '', m.name, CAT_BRAND_ALIAS[m.brand] || '', CAT_CAT_ALIAS[m.cat] || ''];
      if (m.ko) parts.push(m.ko); if (m.ja) parts.push(m.ja);
      return parts.join(' ').toLowerCase();
    }
    const CAT_NORM_HAY = new WeakMap();
    function catNormHay(m) {
      let v = CAT_NORM_HAY.get(m);
      if (v === undefined) { v = catNormStr(catHay(m)); CAT_NORM_HAY.set(m, v); }
      return v;
    }
    /* v66 #21: 실동작 6종은 사진·현지어 이름까지 준비됨 / 나머지 도감 항목은 썸네일·한/일 이름이 비어 있어 '자료 준비 중'을 정직하게 표시 */
    function catPending(m) { return !m.live && (!m.thumb || !m.ko || !m.ja); }
    function catBadgeHtml(m) {
      if (m.live) {
        /* v39: 목록 배지 글자도 모델 등급(m.free) 기준 — 자물쇠 배지와 모순되지 않게 (DEV_UNLOCK_ALL은 실제 접근만 제어) */
        const free = !!m.free;
        return '<span class="bm-badge live' + (free ? ' free' : '') + '">' + (free ? t('liveFree') : 'PRO') + '</span>';
      }
      return '<span class="bm-badge' + (catPending(m) ? ' pending' : '') + '">' + t('catalogTag') + (catPending(m) ? ' · ' + t('catPending') : '') + '</span>';
    }
    /* ── v39: 자물쇠 배지(표시 전용) ──
       무료 실동작(F950·SPB143, free:true) = 배지 없음 / Pro 실동작(sub, free:false) + 아직 실동작 전 정보 모델 = 배지 표시.
       표시 판정은 모델 등급(live/free)만 보고 DEV_UNLOCK_ALL과 분리한다.
       → DEV_UNLOCK_ALL=true(현재 테스트)에선 배지만 보이고 탭하면 잠금 없이 그대로 열림,
         상업용 출시 때 false 한 줄로 바꾸면 같은 배지가 곧바로 실제 Pro 잠금과 일치한다. */
    function isLockBadged(m) { return !!(m && ((m.live && !m.free) || !m.live)); }
    function lockBadgeHtml(m, cls) {
      if (!isLockBadged(m)) return '';
      return '<span class="' + (cls || 'lk-badge') + '" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10.6" width="14" height="9.8" rx="2.4"/><path d="M8.2 10.6V7.9a3.8 3.8 0 0 1 7.6 0v2.7"/></svg></span>';
    }

    /* ── 브랜드 홈 (2안 · 1열 와이드 배너 + 분류별 아코디언) ── */
    function brandCats(key) {
      const set = {}; CATALOG.forEach(m => { if (m.brand === key) set[m.cat] = true; });
      return CAT_ORDER.filter(c => set[c]);
    }
    function renderBrandHome(opts) {
      opts = opts || {};
      syncHdrLivePill(); /* v107: 헤더 'N LIVE' 배지도 렌더할 때마다 카탈로그 실동작 수로 다시 계산 */
      const box = document.getElementById('brandList'); if (!box) return;
      if (brandOpen && !catBrandByKey(brandOpen)) brandOpen = null;
      box.innerHTML = CAT_BRANDS.map(b => {
        const models = CATALOG.filter(m => m.brand === b.key);
        const open = brandOpen === b.key;
        const em = EMBLEMS[b.emblem] || '';
        const visual = b.thumb
          ? '<span class="bc-visual"><img src="' + b.thumb + '" alt="" loading="lazy" decoding="async"></span>'
          : '<span class="bc-visual bc-plate"><svg viewBox="0 0 24 24" aria-hidden="true">' + em + '</svg></span>';
        const meta = t('modelsUnit').replace('{n}', models.length) + (b.since ? ' · ' + b.since : '');
        /* 브랜드 성격별 워드마크 타이포(세리프/산스 · 자간 · 굵기) + 샴페인 골드 헤어라인 */
        /* v41: 브랜드별 서체 성격 — 세리프(클래식) · 기하 산스 · 콘덴스드(굵은 스포츠) · 이탤릭(기울임) (공식 로고 복제 없이 타이포만 맞춤) */
        const wfont = b.serif
          ? "Georgia, 'Noto Serif', 'Times New Roman', FreeSerif, serif"
          : (b.cond ? "'sans-serif-condensed', 'Roboto Condensed', 'Arial Narrow', Roboto, Pretendard, sans-serif" : "Roboto, Pretendard, -apple-system, 'Segoe UI', sans-serif");
        const wstyle = 'font-family:' + wfont + ';font-size:calc(' + b.fs + 'px * var(--wbc-fs, 1));letter-spacing:' + b.ls + ';font-weight:' + b.wt + (b.it ? ';font-style:italic' : '');
        let html = '<article class="bcard' + (open ? ' open' : '') + (b.serif ? ' serif' : '') + '" data-brand="' + b.key + '">'
          + '<button type="button" class="bcard-head" onclick="toggleBrand(\'' + b.key + '\')" aria-expanded="' + open + '">'
          + '<span class="bc-emblem"><svg viewBox="0 0 24 24" aria-hidden="true">' + em + '</svg></span>'
          + '<span class="bc-text"><span class="bc-word" data-bfs="' + b.fs + '" style="' + wstyle + '"><span>' + b.name + '</span><svg class="bc-chev" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9.5 12 15.5 18 9.5"/></svg></span>'
          + '<span class="bc-rule"></span>'
          + '<span class="bc-tag">' + (b.tag[lang] || b.tag.ko) + '</span></span>'
          + visual
          + '<span class="bc-subrow"><span class="bc-lines">' + b.lines + '</span><span class="bc-meta">' + meta + '</span></span>'
          + '</button>';
        if (open) html += renderBrandBody(b);
        html += '</article>';
        return html;
      }).join('');
      const cnt = document.getElementById('brandCount');
      if (cnt) cnt.textContent = t('bhomeCount').replace('{b}', CAT_BRANDS.length).replace('{m}', CATALOG.length);
      fitBrandWords();
    }
    function renderBrandBody(b) {
      const all = CATALOG.filter(m => m.brand === b.key);
      const cats = brandCats(b.key);
      if (brandCat !== 'all' && cats.indexOf(brandCat) === -1) brandCat = 'all';
      const chips = ['all'].concat(cats).map(c =>
        '<button type="button" class="bchip' + (brandCat === c ? ' active' : '') + '" data-cat="' + c + '" onclick="setBrandCat(\'' + c + '\', event)">' + (c === 'all' ? t('catAll') : catCatText(c)) + '</button>').join('');
      let html = '<div class="bcard-body"><div class="bchips">' + chips + '</div>';
      const showCats = brandCat === 'all' ? cats : [brandCat];
      let sections = 0;
      showCats.forEach(c => {
        const list = all.filter(m => m.cat === c);
        if (!list.length) return;
        sections++;
        const key = b.key + '|' + brandCat + '|' + c;
        const expanded = !!brandShowAll[key];
        const vis = expanded ? list : list.slice(0, V37_SHOW);
        html += '<div class="bsec" data-cat="' + c + '"><div class="bsec-head"><span class="bsec-title">' + catCatText(c) + '</span><span class="bsec-count">' + list.length + '</span></div><div class="bmgrid">';
        vis.forEach(m => { html += renderModelRow(m); });
        html += '</div>';
        if (list.length > V37_SHOW) {
          html += '<button type="button" class="bmore" onclick="showMoreModels(\'' + key + '\')">' + (expanded ? t('lessBtn') : (t('moreBtn') + ' + (' + list.length + ')')) + '</button>';
        }
        html += '</div>';
      });
      if (!sections) html += '<div class="bsec-empty">' + t('searchEmpty') + '</div>';
      html += '</div>';
      return html;
    }
    function renderModelRow(m) {
      const live = !!m.live;
      const hl = brandHl === m.id;
      const cur = live && m.live === activeWatchId;
      const metaBits = [m.ref, m.cal, m.wr].filter(Boolean).join(' · ');
      return '<button type="button" class="bmodel' + (hl ? ' hl' : '') + (cur ? ' cur' : '') + '" data-id="' + m.id + '" onclick="tapModel(\'' + m.id + '\', true)">'
        + '<span class="bm-tw"><span class="bm-thumb' + catThumbCls(m) + '">' + catThumbInner(m) + '</span>' + lockBadgeHtml(m) + '</span>'
        + '<span class="bm-info"><span class="bm-name">' + catName(m) + '</span><span class="bm-meta">' + metaBits + '</span></span>'
        + catBadgeHtml(m) + '</button>';
    }
    function scrollToBrandHeader(smooth) {
      const sc = document.getElementById('tab-brands'); if (!sc || !brandOpen) return;
      const card = sc.querySelector('.bcard[data-brand="' + brandOpen + '"]'); if (!card) return;
      const top = card.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
      sc.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
    }
    function toggleBrand(key) {
      if (brandOpen === key) { brandOpen = null; brandHl = null; brandCat = 'all'; renderBrandHome(); return; }
      brandOpen = key; brandCat = 'all'; brandHl = null; lastHomeBrand = key;
      renderBrandHome();
      requestAnimationFrame(() => scrollToBrandHeader(true));
    }
    function setBrandCat(cat, ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      brandCat = cat; renderBrandHome(); scrollToBrandHeader(false);
    }
    function showMoreModels(key) {
      brandShowAll[key] = !brandShowAll[key];
      renderBrandHome(); scrollToBrandHeader(false);
    }
    function tapModel(id, fromBrand) {
      const m = catModelById(id); if (!m) return;
      if (fromBrand) {
        const sc = document.getElementById('tab-brands');
        brandScrollMem = { brand: brandOpen || m.brand, top: sc ? sc.scrollTop : 0 };
        lastHomeBrand = brandOpen || m.brand;
      }
      logWatchEvent(id, 'view');
      if (m.live) openShowcaseModel(id);
      else openCatalogSheet(id);
    }
    function openShowcaseModel(id) {
      const m = catModelById(id); if (!m) return;
      if (!m.live) { openCatalogSheet(id); return; }
      if (m.live === 'sub' && !DEV_UNLOCK_ALL) { startSubPreview(); return; }
      if (m.live === 'moon' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (m.live === 'royal' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (m.live === 'carrera' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (m.live === 'pepsi' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (m.live === 'snowflake' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (m.live === 'nautilus' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (m.live === 'tankmust' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (m.live === 'markxx' && !DEV_UNLOCK_ALL) { startProPreview(id); return; }
      if (catLiveFree(m) || m.live === 'sub' || m.live === 'moon' || m.live === 'royal' || m.live === 'carrera' || m.live === 'pepsi' || m.live === 'snowflake' || m.live === 'nautilus' || m.live === 'tankmust' || m.live === 'markxx') {
        qsBrand = m.brand; lastHomeBrand = m.brand;
        if (activeWatchId !== m.live) setActiveWatch(m.live);
        switchTab('demo');
      } else {
        startProPreview(id);
      }
    }
    /* 쇼케이스 ← 뒤로가기: 직전에 보던 브랜드 펼침 + 해당 모델 강조 + 스크롤 위치 유지
       v40: 쇼케이스에서 브랜드 칩(브랜드 선택)을 바꿨으면 그 브랜드(qsBrand)가 펼쳐진 채로 복귀
            · 한 번 쓴 스크롤 기억은 비워 다른 탭을 거친 뒤 stale 위치로 튀지 않게 */
    function showcaseBack() {
      const m = catModelById(activeWatchId);
      const qb = (qsBrand && catBrandByKey(qsBrand)) ? qsBrand : null;
      const hb = (lastHomeBrand && catBrandByKey(lastHomeBrand)) ? lastHomeBrand : null;
      const brand = qb || hb || (m ? m.brand : (brandOpen || CAT_BRANDS[0].key));
      const mem = brandScrollMem && brandScrollMem.brand === brand ? brandScrollMem.top : null;
      brandScrollMem = null;
      brandOpen = brand; brandCat = 'all'; brandHl = (m && m.brand === brand) ? activeWatchId : null;
      lastHomeBrand = brand;
      brandShowAll = {};
      currentListTab = 'brands';
      switchTab('brands', { keepBrand: true });
      requestAnimationFrame(() => {
        const sc = document.getElementById('tab-brands'); if (!sc) return;
        if (mem !== null) sc.scrollTop = mem;
        else scrollToBrandHeader(false);
      });
    }

    /* ── 하단 빠른 전환: 작은 브랜드 칩 + 선택 브랜드 모델 원형 칩 ── */
    function qsTargetBrand() {
      if (qsBrand && catBrandByKey(qsBrand)) return qsBrand;
      const m = catModelById(activeWatchId);
      qsBrand = m ? m.brand : CAT_BRANDS[0].key;
      return qsBrand;
    }
    function renderQuickSwitch() {
      /* v38: 브랜드 알약 줄 제거 — 브랜드 선택은 고정 2×2 격자 버튼 → 바텀시트(openBrandPicker) */
      const mm = document.getElementById('qsModels');
      if (!mm) return;
      const cur = qsTargetBrand();
      const models = CATALOG.filter(m => m.brand === cur);
      mm.innerHTML = models.map(m => {
        const active = m.live && m.live === activeWatchId;
        const img = m.thumb ? '<img src="' + m.thumb + '" alt="" loading="lazy" decoding="async">' : '<b>' + catBrandOf(m).mono + '</b>';
        return '<button type="button" class="qs-model' + (active ? ' active' : '') + '" data-id="' + m.id + '" onclick="tapModel(\'' + m.id + '\', false)">'
          + '<span class="qs-ring"><span class="qs-in' + (m.thumb ? '' : ' mono') + '" style="color:' + catBrandOf(m).accent + '">' + img + '</span></span>'
          + lockBadgeHtml(m, 'qs-lock')
          + '<span class="qs-lab">' + qsLabel(m) + '</span></button>';
      }).join('');
    }
    /* 빠른 전환 칩 라벨: 실동작=짧은 이름 / 도감=모델명 속 레퍼런스 토큰 (예: 126610LN · Q3978480 · DW-5600E-1) */
    function qsLabel(m) {
      if (m.live) return catLiveShort(m);
      const toks = m.name.replace(/[“”"]/g, '').split(/\s+/).filter(w => /\d/.test(w));
      for (let i = toks.length - 1; i >= 0; i--) { if (/[A-Za-z]/.test(toks[i])) return toks[i]; }
      if (toks.length) return toks[toks.length - 1];
      return m.name.split(' ')[0];
    }
    function setQsBrand(key) {
      qsBrand = key; renderQuickSwitch();
      const mm = document.getElementById('qsModels'); if (mm) mm.scrollLeft = 0;
    }
    /* ── v38: 브랜드 선택 바텀시트 (네임밸류 순 16 브랜드 2열 · CAT_BRANDS 단일 원본 순서) ── */
    const BRAND_HAS_LIVE = {};
    CATALOG.forEach((m) => { if (m.live) BRAND_HAS_LIVE[m.brand] = 1; });
    /* v107: 홈 헤더 'N LIVE' 배지 — 실동작(live) 모델 수는 CATALOG에서 직접 센다(숫자 하드코딩 금지) */
    function catLiveTotal() { return CATALOG.filter(m => m.live).length; }
    function syncHdrLivePill() {
      const el = document.getElementById('hdrLiveText'); if (!el) return;
      el.textContent = catLiveTotal() + ' LIVE';
    }
    function renderBrandPicker() {
      const grid = document.getElementById('bpGrid'); if (!grid) return;
      const cur = qsTargetBrand();
      grid.innerHTML = CAT_BRANDS.map((b) => {
        const on = b.key === cur;
        const wf = b.serif ? "Georgia, 'Times New Roman', serif" : "Pretendard, -apple-system, 'Segoe UI', Roboto, sans-serif";
        const fs = (b.fs * 0.74).toFixed(1) + 'px';
        return '<button type="button" class="bp-item' + (on ? ' active' : '') + '" data-brand="' + b.key + '" role="option" aria-selected="' + (on ? 'true' : 'false') + '" onclick="pickBrand(\'' + b.key + '\')">'
          + '<span class="bp-name" style="font-family:' + wf + ';font-size:' + fs + ';letter-spacing:' + b.ls + ';font-weight:' + b.wt + '">' + b.name + '</span>'
          + '<span class="bp-flags">' + (BRAND_HAS_LIVE[b.key] ? '<span class="bp-live">LIVE</span>' : '') + '<span class="bp-check" aria-hidden="true">✓</span></span></button>';
      }).join('');
      const sub = document.getElementById('bpSub');
      if (sub) sub.textContent = t('bhomeCount').replace('{b}', CAT_BRANDS.length).replace('{m}', CATALOG.length);
      fitBrandPickerNames();
    }
    function fitBrandPickerNames() {
      const grid = document.getElementById('bpGrid'); if (!grid || !grid.offsetParent) return;
      grid.querySelectorAll('.bp-name').forEach((n) => {
        n.style.fontSize = n.dataset.fs || n.style.fontSize;
        n.dataset.fs = n.style.fontSize;
        if (n.scrollWidth > n.clientWidth && n.clientWidth > 0) {
          const curFs = parseFloat(getComputedStyle(n).fontSize) || 10;
          const fs = Math.max(7.5, curFs * (n.clientWidth / n.scrollWidth) * 0.97);
          n.style.fontSize = fs.toFixed(2) + 'px';
        }
      });
    }
    /* v43: 브랜드 선택 시트를 2×2 브랜드 버튼·시계 칩 줄 바로 위에 띄운다 —
       bottom = 실제 하단바 + 시계 칩 줄 높이 + 8px 여백(동적 계산), 딤(blur)은 시트 위쪽만 덮어 버튼·칩 줄·하단바는 그대로 보인다 */
    function positionBrandPicker() {
      const m = document.getElementById('brandPicker'); if (!m || !m.classList.contains('open')) return;
      const sheet = m.querySelector('.bp-sheet'); if (!sheet) return;
      const qs = document.getElementById('quickSwitch');
      const nav = document.querySelector('nav.bottom-nav');
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      let bot = 0;
      const qr = qs ? qs.getBoundingClientRect() : null;
      if (document.body.classList.contains('view-hero') && qr && qr.height > 0) {
        bot = vh - qr.top + 8;                 /* 하단바 + 시계 칩 줄(빠른 전환 바) 높이 + 8px */
      } else {
        const nr = nav ? nav.getBoundingClientRect() : null;
        bot = (nr && nr.height > 0 ? (vh - nr.top) : 0) + 8;
      }
      bot = Math.max(0, Math.round(bot));
      m.style.setProperty('--bp-bot', bot + 'px');
      const sr = sheet.getBoundingClientRect();
      m.style.setProperty('--bp-dim-h', Math.max(0, Math.round(sr.top)) + 'px');  /* 딤 = 화면 맨 위 ~ 시트 상단 */
      if (typeof fitBrandPickerNames === 'function') fitBrandPickerNames();
    }
    function bpOutsideClose(e) {
      const tg = e.target;
      if (tg && tg.closest && (tg.closest('.bp-sheet') || tg.closest('#qsGridBtn'))) return;  /* 시트 안·토글 버튼은 제외 */
      closeBrandPicker();
    }
    function openBrandPicker() {
      const m = document.getElementById('brandPicker'); if (!m) return;
      renderBrandPicker();
      m.classList.add('open');
      const g = document.getElementById('qsGridBtn'); if (g) g.classList.add('open'); /* v42: 시트가 열린 동안만 브랜드 버튼 골드 발광 */
      positionBrandPicker();
      requestAnimationFrame(positionBrandPicker);
      document.addEventListener('pointerdown', bpOutsideClose, true);   /* v43: 바깥(딤 영역·페이지) 탭으로 닫힘 */
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    function closeBrandPicker() {
      const m = document.getElementById('brandPicker'); if (m) m.classList.remove('open');
      const g = document.getElementById('qsGridBtn'); if (g) g.classList.remove('open');
      document.removeEventListener('pointerdown', bpOutsideClose, true);
      if (typeof swFlushPendingUpdate === 'function') swFlushPendingUpdate();
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    function toggleBrandPicker() {
      const m = document.getElementById('brandPicker');
      if (m && m.classList.contains('open')) closeBrandPicker(); else openBrandPicker();
    }
    window.addEventListener('resize', () => { const m = document.getElementById('brandPicker'); if (m && m.classList.contains('open')) positionBrandPicker(); if (typeof fitHwTags === 'function') fitHwTags(); });
    /* v55 (#0 사용자 요청): 브랜드 버튼을 누르면 그 브랜드의 시계가 바로 나온다 —
       LIVE 실동작 시계가 있으면 그 시계로, 없으면 그 브랜드 첫 번째 모델로 즉시 전환하고 피커를 닫는다.
       (ROLEX→Submariner · OMEGA→Moonwatch · AP→Royal Oak · TAG HEUER→Carrera · SEIKO→SPB143 · CITIZEN→Attesa F950 · PATEK→첫 모델) */
    function pickBrand(key) {
      if (!catBrandByKey(key)) return;
      closeBrandPicker();
      setQsBrand(key);
      hapticTap();
      const models = CATALOG.filter(m => m.brand === key);
      if (!models.length) return;
      const pick = models.find(m => !!m.live) || models[0];
      tapModel(pick.id, false); /* 실동작 → 쇼케이스 즉시 전환 / 도감 모델 → 상세 시트 */
    }

    /* ── 찜(보관함) ── */
    function loadFavs() { try { const a = JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); return Array.isArray(a) ? a.filter(id => !!catModelById(id)) : []; } catch (e) { return []; } }
    function saveFavs(a) { try { localStorage.setItem(FAV_KEY, JSON.stringify(a)); } catch (e) {} }
    function isFav(id) { return loadFavs().indexOf(id) !== -1; }
    function toggleFavorite(id) {
      if (!catModelById(id)) return;
      let a = loadFavs(); const i = a.indexOf(id);
      if (i >= 0) { a.splice(i, 1); toast(t('toastFavDel')); } else { a.unshift(id); toast(t('toastFavAdd')); }
      saveFavs(a);
      syncFavBtn();
      if (document.getElementById('tab-vault') && document.getElementById('tab-vault').classList.contains('active')) renderVault();
      if (catalogOpenId === id) renderCatalogSheet();
    }
    function syncFavBtn() {
      const b = document.getElementById('showFavBtn'); if (!b) return;
      const on = isFav(activeWatchId);
      b.classList.toggle('on', !!on);
      const label = t(on ? 'ariaUnfav' : 'ariaFav');
      b.setAttribute('aria-label', label); b.setAttribute('title', label);
    }

    /* ── 쇼케이스 헤더 · 목록 헤더 ── */
    function updateShowHeaderText() {
      const w = WATCHES.find(x => x.id === activeWatchId) || WATCHES[0];
      const t1 = document.getElementById('showTitle'), t2 = document.getElementById('showSub');
      if (t1) t1.textContent = w.id === 'f950' ? 'Citizen Attesa F950' : (w.id === 'seiko' ? 'Seiko Prospex SPB143' : (w.id === 'sub' ? 'Rolex Submariner Date' : (w.id === 'moon' ? 'Omega Speedmaster Moonwatch' : (w.id === 'royal' ? 'Audemars Piguet Royal Oak' : (w.id === 'carrera' ? 'TAG Heuer Carrera Chronograph' : (w.id === 'dw5600' ? 'Casio G-SHOCK DW-5600E-1' : (w.id === 'pepsi' ? 'Rolex GMT-Master II 126710BLRO' : (w.id === 'snowflake' ? 'Grand Seiko Snowflake SBGA211' : (w.id === 'nautilus' ? 'Patek Philippe Nautilus 5711/1A-010' : (w.id === 'tankmust' ? 'Cartier Tank Must Large WSTA0041' : (w.id === 'markxx' ? 'IWC Pilot’s Watch Mark XX' : (w.id === 'navitimer' ? 'Breitling Navitimer B01 43' : (w.id === 'bb58' ? 'Tudor Black Bay Fifty-Eight' : (w.id === 'smp300' ? 'Omega Seamaster Diver 300M' : (w.id === 'overseas' ? 'Vacheron Constantin Overseas 4500V' : (w.id === 'reverso' ? 'Jaeger-LeCoultre Reverso Tribute Small Seconds' : (w.id === 'longines' ? 'Longines Spirit Zulu Time 42 L3.812.4.63.6' : 'Citizen Attesa F950')))))))))))))))));
      if (t2) t2.textContent = w.brand + ' · ' + w.model;
    }
    function updateListHeader(tab) {
      const el = document.getElementById('listHdrSub'); if (!el) return;
      const key = tab === 'search' ? 'hdrSearchSub' : (tab === 'vault' ? 'hdrVaultSub' : 'hdrBrandsSub');
      let str = t(key);
      if (tab === 'brands' || tab === 'search') str += ' · ' + t('modelsUnit').replace('{n}', CATALOG.length);
      el.textContent = str;
    }

    /* ── 보관함 (찜 · 최근 본 시계 · 통계) ── */
    function fmtEventTime(ts) {
      const d = new Date(ts), now = new Date();
      const hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
      const same = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
      if (same) return t('statsToday') + ' ' + hm;
      return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hm;
    }
    function renderVault() {
      const favBox = document.getElementById('vaultFavs'), recBox = document.getElementById('vaultRecent');
      if (!favBox || !recBox) return;
      const favs = loadFavs();
      let fh = '<div class="vault-sec"><div class="vault-sec-title"><span>' + t('vaultFavTitle') + '</span><span class="cnt">' + favs.length + '</span></div>';
      if (!favs.length) fh += '<div class="stat-empty">' + t('vaultFavEmpty') + '</div>';
      else fh += '<div class="vault-list">' + favs.map(id => {
        const m = catModelById(id);
        return '<div class="vrow' + (m.live && m.live === activeWatchId ? ' wearing' : '') + '">'
          + '<button type="button" class="vrow-open" data-id="' + id + '" onclick="vaultOpen(\'' + id + '\')">'
          + '<span class="src-thumb' + catThumbCls(m) + '">' + catThumbInner(m) + '</span>'
          + '<span class="vrow-info"><span class="vrow-name">' + catName(m) + '</span><span class="vrow-meta">' + catBrandName(m) + ' · ' + m.ref + (m.cal ? ' · ' + m.cal : '') + '</span></span></button>'
          + '<button type="button" class="vrow-fav" onclick="toggleFavorite(\'' + id + '\')" aria-label="' + t('ariaUnfav') + '"><svg viewBox="0 0 24 24"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.6 9.7l5.8-.8z"/></svg></button></div>';
      }).join('') + '</div>';
      fh += '</div>';
      favBox.innerHTML = fh;

      const ev = loadWatchEvents();
      const seen = {}; const recent = [];
      ev.forEach(e => { if (!seen[e.id] && catModelById(e.id)) { seen[e.id] = 1; recent.push(e); } });
      const rec = recent.slice(0, 10);
      let rh = '<div class="vault-sec"><div class="vault-sec-title"><span>' + t('vaultRecentTitle') + '</span><span class="cnt">' + recent.length + '</span></div>';
      if (!rec.length) rh += '<div class="stat-empty">' + t('vaultRecentEmpty') + '</div>';
      else rh += '<div class="vault-list">' + rec.map(e => {
        const m = catModelById(e.id);
        const isWear = e.kind === 'wear';
        return '<button type="button" class="vrow' + (isWear ? ' wearing' : '') + '" data-id="' + m.id + '" data-kind="' + (isWear ? 'wear' : 'view') + '" onclick="vaultOpen(\'' + m.id + '\')">'
          + '<span class="src-thumb' + catThumbCls(m) + '">' + catThumbInner(m) + '</span>'
          + '<span class="vrow-info"><span class="vrow-name">' + catName(m) + '</span><span class="vrow-meta">' + catBrandName(m) + ' · ' + m.ref + '</span></span>'
          + '<span class="vrow-kind' + (isWear ? ' wear' : '') + '">' + (isWear ? t('statWear') : t('statView')) + '</span>'
          + '<span class="vrow-time">' + fmtEventTime(e.t) + '</span></button>';
      }).join('') + '</div>';
      rh += '</div>';
      recBox.innerHTML = rh;
      const cnt = document.getElementById('vaultCount');
      if (cnt) cnt.textContent = t('vaultCount').replace('{f}', favs.length).replace('{r}', recent.length);
      renderStats();
    }
    function vaultOpen(id) { const m = catModelById(id); if (!m) return; if (m.live) openShowcaseModel(id); else openCatalogSheet(id); }

    function renderStats() {
      const box = document.getElementById('statsBody'); if (!box) return;
      const total = CATALOG.length;
      const liveN = CATALOG.filter(m => m.live).length;
      const favN = loadFavs().length;
      const cur = catModelById(activeWatchId) || CATALOG[0];
      const ev = loadWatchEvents();
      const wears = {};
      ev.forEach(e => { if (e.kind === 'wear' && catModelById(e.id)) wears[e.id] = (wears[e.id] || 0) + 1; });
      const wearRows = Object.keys(wears).sort((a, b) => wears[b] - wears[a]);
      const maxW = wearRows.length ? wears[wearRows[0]] : 1;
      let html = '<div class="stat-tiles">'
        + '<div class="stat-tile"><div class="stat-num">' + total + '</div><div class="stat-lbl">' + t('statsModels') + '</div></div>'
        + '<div class="stat-tile free"><div class="stat-num">' + liveN + '</div><div class="stat-lbl">' + t('statsLive') + '</div></div>'
        + '<div class="stat-tile pro"><div class="stat-num">' + favN + '</div><div class="stat-lbl">' + t('statsFav') + '</div></div>'
        + '</div>';
      html += '<div class="panel-card"><div class="sec-title"><span>' + t('statsNow') + '</span></div>'
        + '<div class="stat-now">'
        + '<span class="src-thumb' + catThumbCls(cur) + '">' + catThumbInner(cur) + '</span>'
        + '<div class="stat-now-info"><div class="stat-now-name">' + catName(cur) + '</div><div class="stat-now-meta">' + catBrandName(cur) + ' · ' + cur.ref + (cur.cal ? ' · ' + cur.cal : '') + '</div></div>'
        + '<span class="bm-badge live free" style="height:22px">' + t('liveTag') + '</span>'
        + '</div></div>';
      if (wearRows.length) {
        html += '<div class="panel-card"><div class="sec-title"><span>' + t('statsWears') + '</span></div>'
          + wearRows.map(id => {
            const m = catModelById(id);
            const w = Math.max(6, Math.round((wears[id] / maxW) * 100));
            return '<div class="stat-bar-row" data-id="' + id + '"><span class="stat-bar-name">' + catName(m) + '</span>'
              + '<span class="stat-bar-track"><span class="stat-bar-fill" style="width:' + w + '%"></span></span>'
              + '<span class="stat-bar-num">' + wears[id] + '</span></div>';
          }).join('') + '</div>';
      }
      box.innerHTML = html;
    }

    /* ── 검색 (도감 전체 실시간 필터 · 실동작 우선) ── */
    function renderSearch() {
      const listEl = document.getElementById('srchList'); if (!listEl) return;
      const q = (srchQuery || '').trim().toLowerCase();
      const qn = catNormStr(q);
      let res = q ? CATALOG.filter(m => catHay(m).indexOf(q) !== -1 || (qn && catNormHay(m).indexOf(qn) !== -1)) : CATALOG.slice();
      /* v38: 실동작 우선 → 같은 연관도는 네임밸류 순서(BRAND_RANK, CAT_BRANDS 단일 원본) */
      res = res.slice().sort((a, b) => (b.live ? 1 : 0) - (a.live ? 1 : 0) || brandRank(a.brand) - brandRank(b.brand));
      const cnt = document.getElementById('srchCount'); if (cnt) cnt.textContent = catCountText(res.length);
      if (!res.length) { listEl.innerHTML = '<div class="srch-empty">' + t('searchEmpty') + '</div>'; return; }
      listEl.innerHTML = res.map(m => {
        const cur = m.live && m.live === activeWatchId;
        const meta = [m.ref, m.cal, m.wr].filter(Boolean).join(' · ');
        return '<button type="button" class="src-row' + (cur ? ' wearing' : '') + '" data-id="' + m.id + '" onclick="tapModel(\'' + m.id + '\', false)">'
          + '<span class="src-tw"><span class="src-thumb' + catThumbCls(m) + '">' + catThumbInner(m) + '</span>' + lockBadgeHtml(m) + '</span>'
          + '<span class="src-info"><span class="src-brand">' + catBrandName(m) + ' · ' + m.line + '</span><span class="src-name">' + catName(m) + '</span><span class="src-meta">' + meta + '</span></span>'
          + catBadgeHtml(m) + '</button>';
      }).join('');
    }
    function setSearchQuery(v) { srchQuery = v || ''; renderSearch(); }

    /* ── 최근 열람/착용 기록 (보관함·통계 공용 · localStorage wb_recent_v1) ── */
    const RECENT_KEY = 'wb_recent_v1';
    function loadWatchEvents() {
      try {
        const a = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
        return Array.isArray(a) ? a.filter(e => e && typeof e.id === 'string' && typeof e.t === 'number') : [];
      } catch (e) { return []; }
    }
    function logWatchEvent(id, kind) {
      if (!catModelById(id)) return;
      try {
        const ev = loadWatchEvents();
        const last = ev[0], now = Date.now();
        if (last && last.id === id && last.kind === kind && now - last.t < 8000) return;
        ev.unshift({ id: id, kind: kind, t: now });
        localStorage.setItem(RECENT_KEY, JSON.stringify(ev.slice(0, 60)));
      } catch (e) {}
      const vp = document.getElementById('tab-vault');
      if (vp && vp.classList.contains('active')) renderVault();
    }

    /* ── 도감 상세 시트 ── */
    function openCatalogSheet(id) {
      const m = catModelById(id); if (!m) return;
      catalogOpenId = id;
      renderCatalogSheet();
      const el = document.getElementById('catalogSheet');
      if (el) el.classList.add('open');
      logWatchEvent(id, 'view');
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    function closeCatalogSheet() {
      const el = document.getElementById('catalogSheet'); if (el) el.classList.remove('open');
      catalogOpenId = null;
      if (typeof swFlushPendingUpdate === 'function') swFlushPendingUpdate();
      if (typeof wbHistorySync === 'function') wbHistorySync(); /* v84 */
    }
    function renderCatalogSheet() {
      const m = catalogOpenId ? catModelById(catalogOpenId) : null;
      const box = document.getElementById('catalogBody'); if (!m || !box) return;
      const b = catBrandOf(m);
      const live = !!m.live;
      const free = !!m.free; /* v40: 상세 시트 등급 문구도 모델 등급 기준 — 목록 배지(sub PRO+자물쇠)와 일치. DEV_UNLOCK_ALL은 실제 접근만 제어 */
      const fav = isFav(m.id);
      const vis = m.thumb
        ? '<span class="cs-visual"><img src="' + m.thumb + '" alt="" loading="lazy"></span>'
        : '<span class="cs-visual mono" style="color:' + b.accent + '"><b>' + b.mono + '</b></span>';
      let tags = '<span class="cs-tag">' + catCatText(m.cat) + '</span><span class="cs-tag">' + m.line + '</span>';
      if (live) tags += '<span class="cs-tag green">' + t('liveTag') + '</span>' + (free ? '<span class="cs-tag gold">' + t('colFree') + '</span>' : '<span class="cs-tag">PRO</span>');
      else tags += '<span class="cs-tag">' + t('catalogTag') + '</span>' + (catPending(m) ? '<span class="cs-tag pending">' + t('catPending') + '</span>' : '');
      const rows = [
        [t('specBrandL'), b.name], [t('specRefL'), m.ref], [t('specCalL'), m.cal || '—'],
        [t('specLineL'), m.line], [t('specCatL'), catCatText(m.cat)], [t('specWrOnly'), m.wr || '—']
      ];
      if (m.func) rows.push([t('specFuncL'), m.func]);   /* v77: 구동·수신 방식(전파/솔라) 표기 — cat 은 필터 호환을 위해 유지 */
      if (m.case) rows.push([t('specCaseL'), m.case]);
      rows.push([t('catSourceLabel'), live ? t('catSourceLive') : t('catSourceCatalog')]); /* v66 #21: 출처 구분 — 실동작 쇼케이스 vs 공개 사양 요약 */
      box.innerHTML = '<div class="cs-top">' + vis + '<div style="min-width:0"><div class="cs-brand">' + b.name + '</div><div class="cs-name">' + catName(m) + '</div><div class="cs-line">' + b.lines + '</div></div></div>'
        + '<div class="cs-tags">' + tags + '</div>'
        + '<table class="cs-spec">' + rows.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>').join('') + '</table>'
        + (live ? '' : '<div class="cs-note">' + t('catSheetNote') + '</div>')
        + '<div class="cs-actions">'
        + '<button type="button" class="modal-btn' + (fav ? ' fav-on' : '') + '" id="csFavBtn" onclick="toggleFavorite(\'' + m.id + '\')">' + (fav ? '★ ' + t('favAdded') : '☆ ' + t('favAdd')) + '</button>'
        + (live ? '<button type="button" class="modal-btn primary" onclick="closeCatalogSheet();openShowcaseModel(\'' + m.id + '\')">' + t('catSheetLive') + '</button>' : '')
        + '</div>';
    }
