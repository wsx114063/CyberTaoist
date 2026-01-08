import { type TalismanPattern } from '../../lib/taoism/patterns';

// 品質等級類型
export type QualityGrade = '上上' | '上' | '中' | '下' | '下下';

// 驗證結果介面
export interface ValidationResult {
    score: number;        // 0-100 分數
    grade: QualityGrade;  // 品質等級
    passed: boolean;      // 是否通過（下下不通過）
    feedback: string;     // 評語
}

// 根據分數獲取品質等級
function getGrade(score: number): { grade: QualityGrade; passed: boolean; feedback: string } {
    if (score >= 90) {
        return {
            grade: '上上',
            passed: true,
            feedback: '心誠則靈，符力圓滿！'
        };
    } else if (score >= 75) {
        return {
            grade: '上',
            passed: true,
            feedback: '繪製精良，符力充沛！'
        };
    } else if (score >= 60) {
        return {
            grade: '中',
            passed: true,
            feedback: '尚可，符力中等。'
        };
    } else if (score >= 40) {
        return {
            grade: '下',
            passed: true,
            feedback: '心有雜念，符力微弱。'
        };
    } else {
        return {
            grade: '下下',
            passed: false,
            feedback: '符咒失效！心不誠，神不應！'
        };
    }
}

export class TalismanValidator {
    static validate(userStroke: { x: number, y: number }[], pattern: TalismanPattern): ValidationResult {
        // 最少筆畫檢查
        if (userStroke.length < 10) {
            return {
                score: 0,
                grade: '下下',
                passed: false,
                feedback: '符咒未完成！請認真繪製！'
            };
        }

        const threshold = 50; // 關鍵點容許誤差（像素）
        let hits = 0;
        let totalDistance = 0;

        // 計算每個關鍵點的命中情況
        pattern.waypoints.forEach(target => {
            let minDist = Infinity;
            userStroke.forEach(p => {
                const dist = Math.sqrt(Math.pow(p.x - target.x, 2) + Math.pow(p.y - target.y, 2));
                if (dist < minDist) minDist = dist;
            });

            if (minDist < threshold) {
                hits++;
            }
            totalDistance += Math.min(minDist, threshold * 2); // 限制最大距離影響
        });

        // 計算筆順連貫性（相鄰點的距離不應過大）
        let smoothness = 1;
        let jumpCount = 0;
        for (let i = 1; i < userStroke.length; i++) {
            const dist = Math.sqrt(
                Math.pow(userStroke[i].x - userStroke[i - 1].x, 2) +
                Math.pow(userStroke[i].y - userStroke[i - 1].y, 2)
            );
            if (dist > 50) { // 跳躍過大
                jumpCount++;
            }
        }
        smoothness = Math.max(0.5, 1 - (jumpCount / userStroke.length) * 0.5);

        // 噪點懲罰（筆畫偏離關鍵路徑）
        let noisePoints = 0;
        userStroke.forEach(p => {
            const nearAny = pattern.waypoints.some(target => {
                const dist = Math.sqrt(Math.pow(p.x - target.x, 2) + Math.pow(p.y - target.y, 2));
                return dist < threshold * 2;
            });
            if (!nearAny) noisePoints++;
        });
        const noisePenalty = Math.max(0.6, 1 - (noisePoints / userStroke.length) * 0.4);

        // 計算覆蓋率分數
        const coverageScore = (hits / pattern.waypoints.length);

        // 計算精準度分數（平均距離越小越好）
        const avgDistance = totalDistance / pattern.waypoints.length;
        const precisionScore = Math.max(0, 1 - avgDistance / (threshold * 2));

        // 綜合評分（0-100）
        const rawScore = (coverageScore * 0.5 + precisionScore * 0.3 + smoothness * 0.1 + noisePenalty * 0.1) * 100;
        const finalScore = Math.round(Math.max(0, Math.min(100, rawScore)));

        const { grade, passed, feedback } = getGrade(finalScore);

        return {
            score: finalScore,
            grade,
            passed,
            feedback
        };
    }
}
