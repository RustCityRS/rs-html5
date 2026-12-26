// 854 obf: bootstrap.bdn
export class DrawableQueueManager {
    // 854 obf: bootstrap.bdn._qcp
    private readonly field_2665: {
        method_2182: (arg0: boolean) => void;
        method_2183: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        method_2184: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 854 obf: bootstrap.bdn._qcq
    field_931: number;
    // 854 obf: bootstrap.bdn._qcr
    field_2666: number;
    // 854 obf: bootstrap.bdn._brv
    drawEyeDepth: number;

    // 854 obf: bootstrap.bdn.<init>
    constructor(
        arg0: {
            method_2182: (arg0: boolean) => void;
            method_2183: (arg0: unknown) => void;
            isDrawGathering: () => unknown;
            setDrawGathering: (arg0: unknown) => void;
            decreaseDrawCount: () => void;
            method_2184: (arg0: unknown) => { drawCount: unknown };
        }[],
        arg1: number,
        arg2: number
    ) {
        this.field_2665 = arg0;
        this.field_931 = arg1;
        this.field_2666 = arg2;
        this.drawEyeDepth = 0;
    }

    // 854 obf: bootstrap.bdn._qct
    method_2185(arg0: number): void {
        this.field_931 = arg0;
        for (const var1 in this.field_2665) {
            const var2 = parseInt(var1) === arg0;
            this.field_2665[var1].method_2182(var2);
        }
    }

    // 854 obf: bootstrap.bdn._bmq
    method_2182(arg0: number, arg1: unknown): void {
        this.field_2665[arg0].method_2182(arg1 as boolean);
    }

    // 854 obf: bootstrap.bdn._bmt
    method_2183(arg0: number, arg1: unknown): void {
        this.field_2665[arg0].method_2183(arg1);
    }

    // 854 obf: bootstrap.bdn._bmv
    isDrawGathering(arg0: number): unknown {
        return this.field_2665[arg0].isDrawGathering();
    }

    // 854 obf: bootstrap.bdn._bmw
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.field_2665[arg0].setDrawGathering(arg1);
    }

    // 854 obf: bootstrap.bdn._bmy
    decreaseDrawCount(arg0: number): void {
        this.field_2665[arg0].decreaseDrawCount();
    }

    // 854 obf: bootstrap.bdn._qcv
    method_728(): unknown {
        return this.field_2665[this.field_931].method_2184(this.field_2666).drawCount;
    }

    // 854 obf: bootstrap.bdn.append
    append(arg0: unknown): void {
        (
            this.field_2665[this.field_931].method_2184(this.field_2666) as { drawCount: unknown } & { append: (arg0: unknown) => void }
        ).append(arg0);
    }

    // 854 obf: bootstrap.bdn._qcx
    method_936(arg0: number, arg1: unknown): void {
        (this.field_2665[arg0].method_2184(this.field_2666) as { drawCount: unknown } & { append: (arg0: unknown) => void }).append(arg1);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
