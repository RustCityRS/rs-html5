// 858 bootstrap.bne (module 241)

function defaultThresholds(): number[] {
    const thresholds = new Array<number>(120);
    let points = 0;
    for (let level = 1; level <= thresholds.length; level++) {
        points += Math.floor(level + 300 * Math.pow(2, level / 7));
        thresholds[level - 1] = Math.floor(points / 4);
    }
    return thresholds;
}

export class PlayerSkillXPTable {
    static readonly DEFAULT = new PlayerSkillXPTable();

    private readonly thresholds: number[];

    constructor(thresholds: number[] = defaultThresholds()) {
        this.thresholds = thresholds;
        for (let level = 1; level < thresholds.length; level++) {
            if (thresholds[level - 1] < 0) {
                throw new Error('1724 ' + (level - 1));
            }
            if (thresholds[level] < thresholds[level - 1]) {
                throw new Error('1725 ' + level);
            }
        }
    }

    getLevelFromXP(xp: number): number {
        let level = 0;
        while (level < this.thresholds.length && xp >= this.thresholds[level]) {
            level++;
        }
        return level;
    }

    getLevelFromFineXP(xp: number): number {
        return this.getLevelFromXP(xp / 10);
    }

    getXPFromLevel(level: number): number {
        if (level < 1) {
            return 0;
        }
        return this.thresholds[Math.min(level, this.thresholds.length) - 1];
    }

    getFineXPFromLevel(level: number): number {
        return this.getXPFromLevel(level) * 10;
    }
}
