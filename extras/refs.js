/* 共用參考資料：五個國外色彩計劃＋五個心智圖範例（各專案共用，來源見 /workspace/sop/color_mindmap_refs.md） */
window.XREFS = {
  color: [
    {
      id: 'longyearbyen',
      zh: '朗伊爾城色彩計劃', en: 'Longyearbyen Colour Scheme',
      where: '挪威・斯瓦巴群島 Svalbard, Norway', when: '1981 起持續 1981–ongoing', who: 'Grete Smedal（色彩設計師）',
      palette: ['#B5432F', '#D9A13B', '#4F7D5C', '#2F6E7A', '#E9E2D3'],
      why: '一位設計師負責整座小鎮：用 NCS 色彩系統替每棟房子指定一色，窗框、外飾和牆同色系，新舊房子用色彩串成一體；2002 年納入都市計畫，新建物要經色彩審查。',
      lesson: '一套「全區色票＋每棟一色＋同色收邊」的規則，比單棟漂亮更重要。',
      src: [
        { t: 'Arkitekturguide for Nord-Norge og Svalbard（特羅姆瑟大學）', u: 'https://arkitekturguide.uit.no/items/show/977' },
        { t: 'Smedal, G.〈The Longyearbyen Project: approach and method〉Colour for Architecture Today, Taylor & Francis 2009', u: 'https://www.taylorfrancis.com/chapters/edit/10.4324/9781315881379-17/longyearbyen-project-approach-method-grete-smedal' }
      ]
    },
    {
      id: 'burano',
      zh: '布拉諾島彩色房屋', en: 'Burano, Venetian Lagoon',
      where: '義大利・威尼斯潟湖 Venice, Italy', when: '傳統延續至今 living tradition', who: '島上居民與社區',
      palette: ['#E4572E', '#F3C13A', '#3F88C5', '#6BBF59', '#F2A1B4'],
      why: '潟湖小島上一戶一色的鮮豔房子，從水上遠看就認得出家；相鄰房子刻意不同色，成了全世界辨識度最高的街景之一。',
      lesson: '「相鄰不同色、整排有節奏」：高彩度可以很多色，但要有規律地輪替。',
      src: [ { t: 'Wikipedia: Burano', u: 'https://en.wikipedia.org/wiki/Burano' } ]
    },
    {
      id: 'tirana',
      zh: '地拉那彩繪立面', en: 'Tirana Façade Painting',
      where: '阿爾巴尼亞・地拉那 Tirana, Albania', when: '2000 年代初 early 2000s', who: '時任市長、畫家 Edi Rama',
      palette: ['#F28C28', '#7A3E9D', '#2A9D8F', '#E63946', '#F4D35E'],
      why: '把灰暗的共產時期公寓立面漆上大膽色塊與幾何圖形，低成本快速改變城市氣氛與市民的歸屬感（BBC 稱他是「把色彩帶回阿爾巴尼亞的市長」）。',
      lesson: '色彩是最便宜、最快的「改造」工具；但要誠實面對：外觀之外的問題仍要解決。',
      src: [
        { t: 'Wikipedia: Tirana（Rama 主導立面上色）', u: 'https://en.wikipedia.org/wiki/Tirana' },
        { t: 'Wikipedia: Edi Rama', u: 'https://en.wikipedia.org/wiki/Edi_Rama' }
      ]
    },
    {
      id: 'favela',
      zh: '里約貧民窟彩繪計畫', en: 'Favela Painting (Haas&Hahn)',
      where: '巴西・里約熱內盧 Rio de Janeiro, Brazil', when: '2006 起 since 2006', who: 'Haas&Hahn（Jeroen Koolhaas、Dre Urhahn）',
      palette: ['#FF5A5F', '#FFB400', '#00A699', '#7B0099', '#3D9BE9'],
      why: '荷蘭藝術家與居民一起把整片山坡房屋漆成放射狀彩虹（Praça Cantão, Santa Marta），社區自己動手，色彩變成地標與觀光資源。',
      lesson: '大面積用「漸層／放射」統一整體，就算每塊顏色不同也不亂；讓使用者參與。',
      src: [ { t: 'Wikipedia: Favela Painting', u: 'https://en.wikipedia.org/wiki/Favela_Painting' } ]
    },
    {
      id: 'lenclos',
      zh: '朗克洛「色彩地理學」', en: 'Jean-Philippe Lenclos – Geography of Colour',
      where: '法國・巴黎 Paris, France', when: '數十年田野調查 decades of fieldwork', who: 'Jean-Philippe Lenclos（Atelier 3D Couleur）',
      palette: ['#C9A27E', '#8C5A3C', '#D8CFC0', '#5E6B4E', '#A3B1B8'],
      why: '到現場採集牆面、屋頂、門窗、土石的顏色樣本，整理成地方色票，再依此替城市與建築做色彩計劃；作品收藏於法國國立現代美術館。',
      lesson: '色彩計劃從「現場取樣」開始：先調查本地色，再決定主色與點綴色。',
      src: [ { t: 'Wikipedia: Jean-Philippe Lenclos', u: 'https://en.wikipedia.org/wiki/Jean-Philippe_Lenclos' } ]
    }
  ],
  mind: [
    {
      id: 'buzan', zh: '博贊心智圖', en: 'Tony Buzan’s Mind Map', when: '1970 年代 1970s', where: '英國 UK',
      why: '中心放主題圖像，向外長出彎曲、由粗到細的彩色主枝；一條線只寫一個關鍵字，配小圖示。',
      lesson: '中心＋彩色主枝＋一線一詞，是本平台心智圖的基本格式。',
      src: [ { t: 'Wikipedia: Mind map', u: 'https://en.wikipedia.org/wiki/Mind_map' }, { t: 'Wikipedia: Tony Buzan', u: 'https://en.wikipedia.org/wiki/Tony_Buzan' } ]
    },
    {
      id: 'encyclopedie', zh: '《百科全書》人類知識體系樹', en: 'Figurative System of Human Knowledge', when: '1751', where: '法國 France（Diderot & d’Alembert）',
      why: '把人類知識依「記憶、理性、想像」三大能力分枝，一層層展開成知識樹，是百科全書的目錄地圖。',
      lesson: '先定 3–6 個「大類」，再往下分，層級清楚、不交叉。',
      src: [ { t: 'Wikipedia: Figurative system of human knowledge', u: 'https://en.wikipedia.org/wiki/Figurative_system_of_human_knowledge' } ]
    },
    {
      id: 'porphyry', zh: '波菲利之樹', en: 'Porphyrian Tree', when: '約西元 3 世紀 c. 3rd century', where: '古羅馬・希臘哲學 Roman-Greek philosophy',
      why: '從最上位概念一路二分到個體，是最早的分類樹圖之一，中世紀手抄本常畫成真正的樹。',
      lesson: '每一層用同一個標準分類（例如：國家 → 城市 → 站點）。',
      src: [ { t: 'Wikipedia: Porphyrian tree', u: 'https://en.wikipedia.org/wiki/Porphyrian_tree' } ]
    },
    {
      id: 'darwin', zh: '達爾文「I think」演化樹草圖', en: 'Darwin’s “I think” Tree Sketch', when: '1837', where: '英國 UK（Notebook B）',
      why: '筆記本上的一張小草圖，用分岔的線條表達物種從共同祖先分化，頂端寫著「I think」，是思考過程本身的地圖。',
      lesson: '心智圖可以是「想法正在長出來」的草圖，不必一開始就完美。',
      src: [ { t: 'Wikipedia: Tree of life (biology)（含 1837 草圖）', u: 'https://en.wikipedia.org/wiki/Tree_of_life_(biology)' } ]
    },
    {
      id: 'lombardi', zh: '隆巴迪網絡圖', en: 'Mark Lombardi’s Network Drawings', when: '1990 年代 1990s', where: '美國 USA',
      why: '用鉛筆弧線把人物、公司、金流連成網絡，研究資料變成大幅藝術作品，紐約 MoMA 等美術館收藏。',
      lesson: '除了樹狀，還要畫出「跨枝的關係線」（例如：同一個主題出現在不同國家）。',
      src: [ { t: 'Wikipedia: Mark Lombardi', u: 'https://en.wikipedia.org/wiki/Mark_Lombardi' } ]
    }
  ],
  threads: {
    url: 'https://www.threads.com/@designkuntw/post/DeLr55lAILY',
    zh: '@designkuntw Threads 貼文（10 秒循環動態插畫廣告）'
  }
};
