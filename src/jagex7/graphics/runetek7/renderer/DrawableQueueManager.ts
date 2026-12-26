// 789 obf: bootstrap.bpb
export class DrawableQueueManager {
    // 789 obf: bootstrap.bpb._plu
    private readonly field_3388: {
        method_3118: (arg0: boolean) => void;
        method_3119: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        method_3120: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 789 obf: bootstrap.bpb._plw
    field_1093: number;
    // 789 obf: bootstrap.bpb._plx
    field_3389: number;
    // 789 obf: bootstrap.bpb._brj
    drawEyeDepth: number;

    // 789 obf: bootstrap.bpb.<init>
    constructor(
        arg0: {
            method_3118: (arg0: boolean) => void;
            method_3119: (arg0: unknown) => void;
            isDrawGathering: () => unknown;
            setDrawGathering: (arg0: unknown) => void;
            decreaseDrawCount: () => void;
            method_3120: (arg0: unknown) => { drawCount: unknown };
        }[],
        arg1: number,
        arg2: number
    ) {
        this.field_3388 = arg0;
        this.field_1093 = arg1;
        this.field_3389 = arg2;
        this.drawEyeDepth = 0;
    }

    // 789 obf: bootstrap.bpb._ply
    method_3121(arg0: number): void {
        this.field_1093 = arg0;
        for (const var1 in this.field_3388) {
            const var2 = parseInt(var1) === arg0;
            this.field_3388[var1].method_3118(var2);
        }
    }

    // 789 obf: bootstrap.bpb._bmf
    method_3118(arg0: number, arg1: unknown): void {
        this.field_3388[arg0].method_3118(arg1 as boolean);
    }

    // 789 obf: bootstrap.bpb._bmh
    method_3119(arg0: number, arg1: unknown): void {
        this.field_3388[arg0].method_3119(arg1);
    }

    // 789 obf: bootstrap.bpb._bmi
    isDrawGathering(arg0: number): unknown {
        return this.field_3388[arg0].isDrawGathering();
    }

    // 789 obf: bootstrap.bpb._bmj
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.field_3388[arg0].setDrawGathering(arg1);
    }

    // 789 obf: bootstrap.bpb._bml
    decreaseDrawCount(arg0: number): void {
        this.field_3388[arg0].decreaseDrawCount();
    }

    // 789 obf: bootstrap.bpb._plz
    method_976(): unknown {
        return this.field_3388[this.field_1093].method_3120(this.field_3389).drawCount;
    }

    // 789 obf: bootstrap.bpb.append
    append(arg0: unknown): void {
        (
            this.field_3388[this.field_1093].method_3120(this.field_3389) as { drawCount: unknown } & { append: (arg0: unknown) => void }
        ).append(arg0);
    }

    // 789 obf: bootstrap.bpb._pmb
    method_1034(arg0: number, arg1: unknown): void {
        (this.field_3388[arg0].method_3120(this.field_3389) as { drawCount: unknown } & { append: (arg0: unknown) => void }).append(arg1);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
