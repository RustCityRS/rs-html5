// 783 obf: bootstrap.ck
export class DrawableQueueManager {
    // 783 obf: bootstrap.ck._pej
    private readonly field_3756: {
        method_3633: (arg0: boolean) => void;
        method_3634: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        method_3636: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 783 obf: bootstrap.ck._pel
    field_1409: number;
    // 783 obf: bootstrap.ck._pen
    field_3757: number;
    // 783 obf: bootstrap.ck._brb
    drawEyeDepth: number;

    // 783 obf: bootstrap.ck.<init>
    constructor(
        arg0: {
            method_3633: (arg0: boolean) => void;
            method_3634: (arg0: unknown) => void;
            isDrawGathering: () => unknown;
            setDrawGathering: (arg0: unknown) => void;
            decreaseDrawCount: () => void;
            method_3636: (arg0: unknown) => { drawCount: unknown };
        }[],
        arg1: number,
        arg2: number
    ) {
        this.field_3756 = arg0;
        this.field_1409 = arg1;
        this.field_3757 = arg2;
        this.drawEyeDepth = 0;
    }

    // 783 obf: bootstrap.ck._pep
    method_3640(arg0: number): void {
        this.field_1409 = arg0;
        for (const var1 in this.field_3756) {
            const var2 = parseInt(var1) === arg0;
            this.field_3756[var1].method_3633(var2);
        }
    }

    // 783 obf: bootstrap.ck._bmd
    method_3633(arg0: number, arg1: unknown): void {
        this.field_3756[arg0].method_3633(arg1 as boolean);
    }

    // 783 obf: bootstrap.ck._bmf
    method_3634(arg0: number, arg1: unknown): void {
        this.field_3756[arg0].method_3634(arg1);
    }

    // 783 obf: bootstrap.ck._bmg
    isDrawGathering(arg0: number): unknown {
        return this.field_3756[arg0].isDrawGathering();
    }

    // 783 obf: bootstrap.ck._bmh
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.field_3756[arg0].setDrawGathering(arg1);
    }

    // 783 obf: bootstrap.ck._bmi
    decreaseDrawCount(arg0: number): void {
        this.field_3756[arg0].decreaseDrawCount();
    }

    // 783 obf: bootstrap.ck._per
    method_1093(): unknown {
        return this.field_3756[this.field_1409].method_3636(this.field_3757).drawCount;
    }

    // 783 obf: bootstrap.ck.append
    append(arg0: unknown): void {
        (
            this.field_3756[this.field_1409].method_3636(this.field_3757) as { drawCount: unknown } & { append: (arg0: unknown) => void }
        ).append(arg0);
    }

    // 783 obf: bootstrap.ck._pes
    method_1316(arg0: number, arg1: unknown): void {
        (this.field_3756[arg0].method_3636(this.field_3757) as { drawCount: unknown } & { append: (arg0: unknown) => void }).append(arg1);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
