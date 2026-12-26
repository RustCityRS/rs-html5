// 831 obf: bootstrap.wf
export class DrawableQueueManager {
    // 831 obf: bootstrap.wf._qbd
    private readonly field_3833: {
        method_2798: (arg0: boolean) => void;
        method_2799: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        method_2801: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 831 obf: bootstrap.wf._qbf
    field_1516: number;
    // 831 obf: bootstrap.wf._qbg
    field_3834: number;
    // 831 obf: bootstrap.wf._bsk
    drawEyeDepth: number;

    // 831 obf: bootstrap.wf.<init>
    constructor(
        arg0: {
            method_2798: (arg0: boolean) => void;
            method_2799: (arg0: unknown) => void;
            isDrawGathering: () => unknown;
            setDrawGathering: (arg0: unknown) => void;
            decreaseDrawCount: () => void;
            method_2801: (arg0: unknown) => { drawCount: unknown };
        }[],
        arg1: number,
        arg2: number
    ) {
        this.field_3833 = arg0;
        this.field_1516 = arg1;
        this.field_3834 = arg2;
        this.drawEyeDepth = 0;
    }

    // 831 obf: bootstrap.wf._qbh
    method_3479(arg0: number): void {
        this.field_1516 = arg0;
        for (const var1 in this.field_3833) {
            const var2 = parseInt(var1) === arg0;
            this.field_3833[var1].method_2798(var2);
        }
    }

    // 831 obf: bootstrap.wf._bno
    method_2798(arg0: number, arg1: unknown): void {
        this.field_3833[arg0].method_2798(arg1 as boolean);
    }

    // 831 obf: bootstrap.wf._bnp
    method_2799(arg0: number, arg1: unknown): void {
        this.field_3833[arg0].method_2799(arg1);
    }

    // 831 obf: bootstrap.wf._bnq
    isDrawGathering(arg0: number): unknown {
        return this.field_3833[arg0].isDrawGathering();
    }

    // 831 obf: bootstrap.wf._bnr
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.field_3833[arg0].setDrawGathering(arg1);
    }

    // 831 obf: bootstrap.wf._bns
    decreaseDrawCount(arg0: number): void {
        this.field_3833[arg0].decreaseDrawCount();
    }

    // 831 obf: bootstrap.wf._qbj
    method_923(): unknown {
        return this.field_3833[this.field_1516].method_2801(this.field_3834).drawCount;
    }

    // 831 obf: bootstrap.wf.append
    append(arg0: unknown): void {
        (
            this.field_3833[this.field_1516].method_2801(this.field_3834) as { drawCount: unknown } & { append: (arg0: unknown) => void }
        ).append(arg0);
    }

    // 831 obf: bootstrap.wf._qbl
    method_1053(arg0: number, arg1: unknown): void {
        (this.field_3833[arg0].method_2801(this.field_3834) as { drawCount: unknown } & { append: (arg0: unknown) => void }).append(arg1);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
