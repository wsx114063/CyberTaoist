export interface HexagramResult {
    lines: number[]; // Array of 6 numbers (6, 7, 8, 9) - 6/9 are moving
    originalHexagram: string; // Name of base hexagram
    transformedHexagram: string; // Name of changed hexagram (if moving lines exist)
    judgment: string; // The text result
}

export class IChingDiviner {
    
    // Simulate casting 3 coins. 
    // Heads = 3, Tails = 2.
    // Sums: 
    // 6 (Old Yin - X) - Probability: 1/8
    // 7 (Young Yang - |) - Probability: 3/8
    // 8 (Young Yin - ||) - Probability: 3/8
    // 9 (Old Yang - O) - Probability: 1/8
    static castCoin(): number {
        const toss = () => (Math.random() > 0.5 ? 3 : 2);
        return toss() + toss() + toss();
    }

    static generateHexagram(): HexagramResult {
        const lines: number[] = [];
        for (let i = 0; i < 6; i++) {
            lines.push(this.castCoin());
        }

        // In a real app, we would map these lines to the 64 Hexagram lookup table.
        // For this prototype, we'll return a "Cyber-interpretation".
        
        return {
            lines,
            originalHexagram: "System.Hex[01] (乾为天)",
            transformedHexagram: "System.Hex[44] (天风姤)",
            judgment: "数据流稳定。核心编译成功。[上上签]"
        };
    }
}
