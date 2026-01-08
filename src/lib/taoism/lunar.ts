import { Solar, EightChar } from 'lunar-javascript';

export interface DestinyResult {
  eightChar: {
    year: string;
    month: string;
    day: string;
    time: string;
  };
  dayMaster: string; // 日主 (Ex: 丙火)
  wuxing: { [key: string]: number }; // 五行统计
  luckyElement: string; // 喜用神 (Simplified)
}

export class DestinyEngine {
  static calculate(birthDate: Date): DestinyResult {
    const solar = Solar.fromDate(birthDate);
    const lunar = solar.getLunar();
    const eightChar = lunar.getEightChar();

    // 1. Get Pillars
    const yearPillar = eightChar.getYear();
    const monthPillar = eightChar.getMonth();
    const dayPillar = eightChar.getDay();
    const timePillar = eightChar.getTime();

    // 2. Day Master (The Element of the Day Stem)
    const dayStem = dayPillar.charAt(0);
    const dayMaster = this.getDayMasterElement(dayStem);

    // 3. Wuxing Statistics (Simple count of stems and branches)
    // In a real app, we would weight these (Stem=1, Branch=1-3 depending on hidden stems)
    // For this prototype, we'll do a simple tally based on the character's primary element.
    const wuxing = this.calculateWuxingBalance(eightChar);

    return {
      eightChar: {
        year: yearPillar,
        month: monthPillar,
        day: dayPillar,
        time: timePillar
      },
      dayMaster: `${dayStem} (${dayMaster})`,
      wuxing: wuxing,
      luckyElement: this.determineLuckyElement(wuxing, dayMaster)
    };
  }

  private static getDayMasterElement(stem: string): string {
    const map: Record<string, string> = {
      '甲': 'Wood [木]', '乙': 'Wood [木]',
      '丙': 'Fire [火]', '丁': 'Fire [火]',
      '戊': 'Earth [土]', '己': 'Earth [土]',
      '庚': 'Metal [金]', '辛': 'Metal [金]',
      '壬': 'Water [水]', '癸': 'Water [水]'
    };
    return map[stem] || 'Unknown';
  }

  private static calculateWuxingBalance(eightChar: EightChar): Record<string, number> {
     // Simplified logic: Using Lunar's built-in WuXing parser if available or manual mapping
     // Lunar-javascript 8char object gives us the string pillars.
     // We will iterate all 8 characters and map them to 5 elements.
     
     const fullString = eightChar.getYear() + eightChar.getMonth() + eightChar.getDay() + eightChar.getTime();
     const elements = { 'Gold': 0, 'Wood': 0, 'Water': 0, 'Fire': 0, 'Earth': 0 };
     
     // Mapping for Stems (天干)
     const stems: Record<string, keyof typeof elements> = {
         '甲': 'Wood', '乙': 'Wood', '丙': 'Fire', '丁': 'Fire', '戊': 'Earth', 
         '己': 'Earth', '庚': 'Gold', '辛': 'Gold', '壬': 'Water', '癸': 'Water'
     };
     // Mapping for Branches (地支 - Main Qi)
     const branches: Record<string, keyof typeof elements> = {
         '子': 'Water', '丑': 'Earth', '寅': 'Wood', '卯': 'Wood', '辰': 'Earth',
         '巳': 'Fire', '午': 'Fire', '未': 'Earth', '申': 'Gold', '酉': 'Gold',
         '戌': 'Earth', '亥': 'Water'
     };

     for (const char of fullString) {
         if (stems[char]) elements[stems[char]]++;
         if (branches[char]) elements[branches[char]]++;
     }
     
     return elements;
  }

  private static determineLuckyElement(wuxing: Record<string, number>, _dayMaster: string): string {
      // Very simplified logic: Find the weakest element that is not 0 (to support flow) or the one that balances the strongest.
      // For this Cyber-Prototype, we return the element with the LOWEST count to suggest "We need to patch this sector".
      
      let minVal = 99;
      let weakest = 'Metal [金]';
      
      for (const [elm, count] of Object.entries(wuxing)) {
          if (count < minVal) {
              minVal = count;
              weakest = elm + " [" + (elm === 'Gold' ? '金' : elm === 'Wood' ? '木' : elm === 'Water' ? '水' : elm === 'Fire' ? '火' : '土') + "]";
          }
      }
      return weakest;
  }
}
