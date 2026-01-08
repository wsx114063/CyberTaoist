// ============================================
// 符咒圖騰資料庫 - 20種傳統中式符咒
// ============================================

export interface TalismanPattern {
    id: string;
    name: string;
    element: string;
    category: '五行' | '鎮煞' | '招財' | '祈福';
    pathData: string;
    waypoints: {x: number, y: number}[];
    description: string;
}

// ============================================
// 一、五行符系列 (5種)
// ============================================

// 1. 太白金星符 (金)
export const PATTERN_METAL: TalismanPattern = {
    id: 'talisman_metal',
    name: '太白金星符',
    element: 'Metal',
    category: '五行',
    pathData: 'M200,30 L200,100 M150,65 L250,65 M200,100 L200,370 M100,150 L300,150 M100,220 L300,220 M120,290 L280,290 M150,360 L250,360',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 65}, {x: 200, y: 100},
        {x: 150, y: 65}, {x: 250, y: 65},
        {x: 200, y: 200}, {x: 200, y: 370},
        {x: 100, y: 150}, {x: 300, y: 150},
        {x: 100, y: 220}, {x: 300, y: 220},
        {x: 120, y: 290}, {x: 280, y: 290},
        {x: 150, y: 360}, {x: 250, y: 360}
    ],
    description: "金氣加持，增強決斷力"
};

// 2. 青龍萬壽符 (木)
export const PATTERN_WOOD: TalismanPattern = {
    id: 'talisman_wood',
    name: '青龍萬壽符',
    element: 'Wood',
    category: '五行',
    pathData: 'M200,30 L200,120 M150,75 L250,75 M100,120 L300,120 L300,200 L100,200 L100,120 M200,200 L200,370 M120,260 L280,260 M150,320 L250,320',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 75}, {x: 200, y: 120},
        {x: 150, y: 75}, {x: 250, y: 75},
        {x: 100, y: 120}, {x: 300, y: 120},
        {x: 300, y: 200}, {x: 100, y: 200},
        {x: 200, y: 280}, {x: 200, y: 370},
        {x: 120, y: 260}, {x: 280, y: 260},
        {x: 150, y: 320}, {x: 250, y: 320}
    ],
    description: "生生不息，補木運生機"
};

// 3. 玄武鎮海符 (水)
export const PATTERN_WATER: TalismanPattern = {
    id: 'talisman_water',
    name: '玄武鎮海符',
    element: 'Water',
    category: '五行',
    pathData: 'M200,30 L200,100 M140,65 L260,65 M80,130 Q200,80 320,130 M80,180 Q200,230 320,180 M80,230 Q200,180 320,230 M200,260 L200,370 M140,320 L260,320',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 65}, {x: 200, y: 100},
        {x: 140, y: 65}, {x: 260, y: 65},
        {x: 80, y: 130}, {x: 200, y: 105}, {x: 320, y: 130},
        {x: 80, y: 180}, {x: 200, y: 205}, {x: 320, y: 180},
        {x: 80, y: 230}, {x: 200, y: 205}, {x: 320, y: 230},
        {x: 200, y: 315}, {x: 200, y: 370},
        {x: 140, y: 320}, {x: 260, y: 320}
    ],
    description: "上善若水，智慧通達"
};

// 4. 朱雀焚天符 (火)
export const PATTERN_FIRE: TalismanPattern = {
    id: 'talisman_fire',
    name: '朱雀焚天符',
    element: 'Fire',
    category: '五行',
    pathData: 'M200,30 L200,100 M140,65 L260,65 M200,130 L120,200 L200,270 L280,200 L200,130 M200,270 L200,370 M140,320 L260,320 M160,360 L240,360',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 65}, {x: 200, y: 100},
        {x: 140, y: 65}, {x: 260, y: 65},
        {x: 200, y: 130}, {x: 120, y: 200}, {x: 200, y: 270}, {x: 280, y: 200},
        {x: 200, y: 320}, {x: 200, y: 370},
        {x: 140, y: 320}, {x: 260, y: 320},
        {x: 160, y: 360}, {x: 240, y: 360}
    ],
    description: "烈火煉心，旺氣衝天"
};

// 5. 后土安宅符 (土)
export const PATTERN_EARTH: TalismanPattern = {
    id: 'talisman_earth',
    name: '后土安宅符',
    element: 'Earth',
    category: '五行',
    pathData: 'M200,30 L200,100 M140,65 L260,65 M100,130 L300,130 L300,230 L100,230 L100,130 M150,180 L250,180 M200,230 L200,370 M120,300 L280,300',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 65}, {x: 200, y: 100},
        {x: 140, y: 65}, {x: 260, y: 65},
        {x: 100, y: 130}, {x: 300, y: 130}, {x: 300, y: 230}, {x: 100, y: 230},
        {x: 150, y: 180}, {x: 250, y: 180},
        {x: 200, y: 280}, {x: 200, y: 370},
        {x: 120, y: 300}, {x: 280, y: 300}
    ],
    description: "厚德載物，安宅鎮土"
};

// ============================================
// 二、鎮煞符系列 (5種)
// ============================================

// 6. 太極護身符
export const PATTERN_TAIJI: TalismanPattern = {
    id: 'talisman_taiji',
    name: '太極護身符',
    element: 'Yin-Yang',
    category: '鎮煞',
    pathData: 'M200,30 L200,90 M150,60 L250,60 M200,120 A80,80 0 1,1 200,280 A80,80 0 1,1 200,120 M200,160 A40,40 0 0,0 200,240 M200,200 L200,370 M150,330 L250,330',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 60}, {x: 200, y: 90},
        {x: 150, y: 60}, {x: 250, y: 60},
        {x: 200, y: 120}, {x: 280, y: 200}, {x: 200, y: 280}, {x: 120, y: 200},
        {x: 200, y: 160}, {x: 200, y: 240},
        {x: 200, y: 320}, {x: 200, y: 370},
        {x: 150, y: 330}, {x: 250, y: 330}
    ],
    description: "陰陽調和，護身辟邪"
};

// 7. 八卦鎮宅符
export const PATTERN_BAGUA: TalismanPattern = {
    id: 'talisman_bagua',
    name: '八卦鎮宅符',
    element: 'Bagua',
    category: '鎮煞',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M120,110 L280,110 M120,140 L170,140 M230,140 L280,140 M120,170 L280,170 M200,200 L120,280 L200,360 L280,280 L200,200 M200,240 L200,320',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 120, y: 110}, {x: 280, y: 110},
        {x: 120, y: 140}, {x: 170, y: 140}, {x: 230, y: 140}, {x: 280, y: 140},
        {x: 120, y: 170}, {x: 280, y: 170},
        {x: 200, y: 200}, {x: 120, y: 280}, {x: 200, y: 360}, {x: 280, y: 280}
    ],
    description: "八方鎮守，宅運興隆"
};

// 8. 五雷號令符
export const PATTERN_THUNDER: TalismanPattern = {
    id: 'talisman_thunder',
    name: '五雷號令符',
    element: 'Thunder',
    category: '鎮煞',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M150,110 L250,110 L200,160 L250,210 L150,210 L200,160 M200,210 L200,370 M140,280 L260,280 M160,340 L240,340',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 150, y: 110}, {x: 250, y: 110}, {x: 200, y: 160},
        {x: 250, y: 210}, {x: 150, y: 210},
        {x: 200, y: 290}, {x: 200, y: 370},
        {x: 140, y: 280}, {x: 260, y: 280},
        {x: 160, y: 340}, {x: 240, y: 340}
    ],
    description: "五雷轟頂，驅邪鎮煞"
};

// 9. 北斗七星符
export const PATTERN_BEIDOU: TalismanPattern = {
    id: 'talisman_beidou',
    name: '北斗七星符',
    element: 'Stars',
    category: '鎮煞',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M120,120 L150,150 L180,120 L220,160 L260,140 L290,180 L310,150 M200,200 L200,370 M150,280 L250,280 M170,340 L230,340',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 120, y: 120}, {x: 150, y: 150}, {x: 180, y: 120}, {x: 220, y: 160},
        {x: 260, y: 140}, {x: 290, y: 180}, {x: 310, y: 150},
        {x: 200, y: 280}, {x: 200, y: 370},
        {x: 150, y: 280}, {x: 250, y: 280}
    ],
    description: "北斗護命，延年益壽"
};

// 10. 天罡破邪符
export const PATTERN_TIANGANG: TalismanPattern = {
    id: 'talisman_tiangang',
    name: '天罡破邪符',
    element: 'Tiangang',
    category: '鎮煞',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M200,110 L140,170 M200,110 L260,170 M200,110 L200,200 M140,200 L260,200 M200,200 L200,370 M150,290 L250,290 M170,350 L230,350',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 200, y: 110}, {x: 140, y: 170}, {x: 260, y: 170},
        {x: 200, y: 155}, {x: 200, y: 200},
        {x: 140, y: 200}, {x: 260, y: 200},
        {x: 200, y: 285}, {x: 200, y: 370},
        {x: 150, y: 290}, {x: 250, y: 290}
    ],
    description: "天罡正氣，破邪顯威"
};

// ============================================
// 三、招財符系列 (5種)
// ============================================

// 11. 財神招寶符
export const PATTERN_CAISHEN: TalismanPattern = {
    id: 'talisman_caishen',
    name: '財神招寶符',
    element: 'Wealth',
    category: '招財',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M130,110 L200,110 L200,180 L130,180 L130,110 M200,110 L270,110 L270,180 L200,180 M200,200 L200,370 M150,270 L250,270 M140,330 L260,330',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 130, y: 110}, {x: 200, y: 110}, {x: 270, y: 110},
        {x: 130, y: 180}, {x: 200, y: 180}, {x: 270, y: 180},
        {x: 200, y: 270}, {x: 200, y: 370},
        {x: 150, y: 270}, {x: 250, y: 270},
        {x: 140, y: 330}, {x: 260, y: 330}
    ],
    description: "財神臨門，招財進寶"
};

// 12. 五路財神符
export const PATTERN_WULU: TalismanPattern = {
    id: 'talisman_wulu',
    name: '五路財神符',
    element: 'Wealth',
    category: '招財',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M200,110 L100,180 M200,110 L300,180 M200,110 L200,200 M100,180 L300,180 M200,200 L200,370 M130,280 L270,280 M160,340 L240,340',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 200, y: 110}, {x: 100, y: 180}, {x: 300, y: 180},
        {x: 200, y: 155}, {x: 200, y: 200},
        {x: 100, y: 180}, {x: 300, y: 180},
        {x: 200, y: 280}, {x: 200, y: 370},
        {x: 130, y: 280}, {x: 270, y: 280}
    ],
    description: "五路皆通，財源廣進"
};

// 13. 開運招財符
export const PATTERN_KAIYUN: TalismanPattern = {
    id: 'talisman_kaiyun',
    name: '開運招財符',
    element: 'Luck',
    category: '招財',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M120,120 L280,120 M120,160 L280,160 M150,200 L250,200 M200,200 L200,370 M140,270 L260,270 M160,330 L240,330',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 120, y: 120}, {x: 200, y: 120}, {x: 280, y: 120},
        {x: 120, y: 160}, {x: 200, y: 160}, {x: 280, y: 160},
        {x: 150, y: 200}, {x: 250, y: 200},
        {x: 200, y: 285}, {x: 200, y: 370},
        {x: 140, y: 270}, {x: 260, y: 270}
    ],
    description: "開運轉命，財星高照"
};

// 14. 聚寶盆符
export const PATTERN_JUBAO: TalismanPattern = {
    id: 'talisman_jubao',
    name: '聚寶盆符',
    element: 'Treasure',
    category: '招財',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M120,130 L280,130 M140,130 L120,200 L280,200 L260,130 M200,200 L200,370 M150,260 L250,260 M130,320 L270,320 M160,360 L240,360',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 120, y: 130}, {x: 280, y: 130},
        {x: 140, y: 130}, {x: 120, y: 200}, {x: 280, y: 200}, {x: 260, y: 130},
        {x: 200, y: 280}, {x: 200, y: 370},
        {x: 150, y: 260}, {x: 250, y: 260},
        {x: 130, y: 320}, {x: 270, y: 320}
    ],
    description: "聚寶生財，富貴滿堂"
};

// 15. 金蟾獻寶符
export const PATTERN_JINCHAN: TalismanPattern = {
    id: 'talisman_jinchan',
    name: '金蟾獻寶符',
    element: 'Toad',
    category: '招財',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M150,120 A50,40 0 1,1 250,120 A50,40 0 1,1 150,120 M170,140 L170,160 M230,140 L230,160 M200,170 L200,370 M140,260 L260,260 M160,330 L240,330',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 150, y: 120}, {x: 200, y: 100}, {x: 250, y: 120}, {x: 200, y: 160},
        {x: 170, y: 150}, {x: 230, y: 150},
        {x: 200, y: 265}, {x: 200, y: 370},
        {x: 140, y: 260}, {x: 260, y: 260},
        {x: 160, y: 330}, {x: 240, y: 330}
    ],
    description: "金蟾吐財，招財納福"
};

// ============================================
// 四、祈福符系列 (5種)
// ============================================

// 16. 觀音護佑符
export const PATTERN_GUANYIN: TalismanPattern = {
    id: 'talisman_guanyin',
    name: '觀音護佑符',
    element: 'Compassion',
    category: '祈福',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M200,100 L200,160 M160,130 L240,130 M200,160 A60,50 0 1,1 200,260 M200,260 L200,370 M150,310 L250,310 M170,350 L230,350',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 200, y: 100}, {x: 200, y: 130}, {x: 200, y: 160},
        {x: 160, y: 130}, {x: 240, y: 130},
        {x: 260, y: 210}, {x: 200, y: 260}, {x: 140, y: 210},
        {x: 200, y: 315}, {x: 200, y: 370},
        {x: 150, y: 310}, {x: 250, y: 310}
    ],
    description: "觀音慈悲，護佑平安"
};

// 17. 文昌開智符
export const PATTERN_WENCHANG: TalismanPattern = {
    id: 'talisman_wenchang',
    name: '文昌開智符',
    element: 'Wisdom',
    category: '祈福',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M130,110 L270,110 M130,110 L130,190 L270,190 L270,110 M200,150 L200,190 M200,210 L200,370 M150,280 L250,280 M170,340 L230,340',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 130, y: 110}, {x: 270, y: 110},
        {x: 130, y: 190}, {x: 270, y: 190},
        {x: 200, y: 150}, {x: 200, y: 190},
        {x: 200, y: 285}, {x: 200, y: 370},
        {x: 150, y: 280}, {x: 250, y: 280}
    ],
    description: "文昌星照，開智增慧"
};

// 18. 月老姻緣符
export const PATTERN_YUELAO: TalismanPattern = {
    id: 'talisman_yuelao',
    name: '月老姻緣符',
    element: 'Love',
    category: '祈福',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M150,130 L200,100 L250,130 L200,180 L150,130 M200,180 L200,260 M140,220 C140,280 200,320 200,260 M260,220 C260,280 200,320 200,260 M200,290 L200,370 M160,340 L240,340',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 150, y: 130}, {x: 200, y: 100}, {x: 250, y: 130}, {x: 200, y: 180},
        {x: 200, y: 220}, {x: 200, y: 260},
        {x: 140, y: 250}, {x: 260, y: 250},
        {x: 200, y: 330}, {x: 200, y: 370},
        {x: 160, y: 340}, {x: 240, y: 340}
    ],
    description: "月老牽線，良緣天成"
};

// 19. 福祿壽符
export const PATTERN_FULUSHOU: TalismanPattern = {
    id: 'talisman_fulushou',
    name: '福祿壽符',
    element: 'Fortune',
    category: '祈福',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M120,110 L180,110 L180,170 L120,170 L120,110 M220,110 L280,110 L280,170 L220,170 L220,110 M170,200 L230,200 L230,260 L170,260 L170,200 M200,280 L200,370 M160,340 L240,340',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 120, y: 110}, {x: 180, y: 110}, {x: 180, y: 170}, {x: 120, y: 170},
        {x: 220, y: 110}, {x: 280, y: 110}, {x: 280, y: 170}, {x: 220, y: 170},
        {x: 170, y: 200}, {x: 230, y: 230}, {x: 170, y: 260},
        {x: 200, y: 325}, {x: 200, y: 370}
    ],
    description: "福祿壽全，吉祥如意"
};

// 20. 平安吉祥符
export const PATTERN_PINGAN: TalismanPattern = {
    id: 'talisman_pingan',
    name: '平安吉祥符',
    element: 'Peace',
    category: '祈福',
    pathData: 'M200,30 L200,80 M160,55 L240,55 M120,110 L280,110 M120,150 L280,150 M200,110 L200,190 M140,190 L260,190 M200,210 L200,370 M150,280 L250,280 M170,340 L230,340',
    waypoints: [
        {x: 200, y: 30}, {x: 200, y: 55}, {x: 200, y: 80},
        {x: 160, y: 55}, {x: 240, y: 55},
        {x: 120, y: 110}, {x: 200, y: 110}, {x: 280, y: 110},
        {x: 120, y: 150}, {x: 200, y: 150}, {x: 280, y: 150},
        {x: 200, y: 150}, {x: 200, y: 190},
        {x: 140, y: 190}, {x: 260, y: 190},
        {x: 200, y: 285}, {x: 200, y: 370},
        {x: 150, y: 280}, {x: 250, y: 280}
    ],
    description: "平安吉祥，諸事順遂"
};

// ============================================
// 符咒索引
// ============================================

// 按五行分類（用於命理補運）
export const PATTERNS_BY_ELEMENT: Record<string, TalismanPattern> = {
    'Metal': PATTERN_METAL,
    'Wood': PATTERN_WOOD,
    'Water': PATTERN_WATER,
    'Fire': PATTERN_FIRE,
    'Earth': PATTERN_EARTH
};

// 所有符咒列表
export const ALL_PATTERNS: TalismanPattern[] = [
    // 五行符
    PATTERN_METAL, PATTERN_WOOD, PATTERN_WATER, PATTERN_FIRE, PATTERN_EARTH,
    // 鎮煞符
    PATTERN_TAIJI, PATTERN_BAGUA, PATTERN_THUNDER, PATTERN_BEIDOU, PATTERN_TIANGANG,
    // 招財符
    PATTERN_CAISHEN, PATTERN_WULU, PATTERN_KAIYUN, PATTERN_JUBAO, PATTERN_JINCHAN,
    // 祈福符
    PATTERN_GUANYIN, PATTERN_WENCHANG, PATTERN_YUELAO, PATTERN_FULUSHOU, PATTERN_PINGAN
];

// 按分類索引
export const PATTERNS_BY_CATEGORY: Record<string, TalismanPattern[]> = {
    '五行': [PATTERN_METAL, PATTERN_WOOD, PATTERN_WATER, PATTERN_FIRE, PATTERN_EARTH],
    '鎮煞': [PATTERN_TAIJI, PATTERN_BAGUA, PATTERN_THUNDER, PATTERN_BEIDOU, PATTERN_TIANGANG],
    '招財': [PATTERN_CAISHEN, PATTERN_WULU, PATTERN_KAIYUN, PATTERN_JUBAO, PATTERN_JINCHAN],
    '祈福': [PATTERN_GUANYIN, PATTERN_WENCHANG, PATTERN_YUELAO, PATTERN_FULUSHOU, PATTERN_PINGAN]
};

// 相容舊API
export const PATTERNS = PATTERNS_BY_ELEMENT;

// 隨機取得一個符咒
export function getRandomPattern(category?: '五行' | '鎮煞' | '招財' | '祈福'): TalismanPattern {
    const pool = category ? PATTERNS_BY_CATEGORY[category] : ALL_PATTERNS;
    return pool[Math.floor(Math.random() * pool.length)];
}
