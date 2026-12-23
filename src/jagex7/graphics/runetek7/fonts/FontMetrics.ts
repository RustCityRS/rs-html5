// 858 bootstrap.bnw (module 515)

interface FontData {
    member8367: number[];
    member8368: number;
    member8369: number;
    member8370: number;
    member8371: number;
    member8372: number;
    member8373?: number[][] | null;
}

export class FontMetrics {
    private readonly advances: number[];
    private readonly baseline: number;
    private readonly ascent: number;
    private readonly descent: number;
    private readonly kerning: number[][] | null;

    constructor(data: FontData) {
        const { member8367: advances, member8368: baseline, member8369: ascent, member8370: descent, member8373: kerning = null } = data;
        if (advances === undefined || baseline === undefined || ascent === undefined || descent === undefined) {
            throw new Error('1194 ');
        }
        this.advances = advances;
        this.baseline = baseline;
        this.ascent = ascent;
        this.descent = descent;
        this.kerning = kerning;
    }

    member3573(): number {
        return this.baseline;
    }

    member3570(): number {
        return this.ascent;
    }

    member3574(): number {
        return this.descent;
    }

    member3579(glyph: number, previous: number): number {
        return this.kerning !== null && previous !== -1 ? this.kerning[previous][glyph] : 0;
    }

    member3578(glyph: number): number {
        return this.advances[glyph];
    }
}
