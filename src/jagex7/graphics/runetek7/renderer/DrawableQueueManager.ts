// 780 obf: bootstrap.ld
export class DrawableQueueManager {
    // 780 obf: bootstrap.ld._pfa
    private readonly field_3937: {
        method_3720: (arg0: boolean) => void;
        method_3721: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        method_3723: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 780 obf: bootstrap.ld._pfc
    field_1152: number;
    // 780 obf: bootstrap.ld._pfe
    field_3938: number;
    // 780 obf: bootstrap.ld._brh
    drawEyeDepth: number;

    // 780 obf: bootstrap.ld.<init>
    constructor(
        arg0: {
            method_3720: (arg0: boolean) => void;
            method_3721: (arg0: unknown) => void;
            isDrawGathering: () => unknown;
            setDrawGathering: (arg0: unknown) => void;
            decreaseDrawCount: () => void;
            method_3723: (arg0: unknown) => { drawCount: unknown };
        }[],
        arg1: number,
        arg2: number
    ) {
        this.field_3937 = arg0;
        this.field_1152 = arg1;
        this.field_3938 = arg2;
        this.drawEyeDepth = 0;
    }

    // 780 obf: bootstrap.ld._pfg
    method_3725(arg0: number): void {
        this.field_1152 = arg0;
        for (const var1 in this.field_3937) {
            const var2 = parseInt(var1) === arg0;
            this.field_3937[var1].method_3720(var2);
        }
    }

    // 780 obf: bootstrap.ld._bmn
    method_3720(arg0: number, arg1: unknown): void {
        this.field_3937[arg0].method_3720(arg1 as boolean);
    }

    // 780 obf: bootstrap.ld._bmo
    method_3721(arg0: number, arg1: unknown): void {
        this.field_3937[arg0].method_3721(arg1);
    }

    // 780 obf: bootstrap.ld._bmq
    isDrawGathering(arg0: number): unknown {
        return this.field_3937[arg0].isDrawGathering();
    }

    // 780 obf: bootstrap.ld._bms
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.field_3937[arg0].setDrawGathering(arg1);
    }

    // 780 obf: bootstrap.ld._bmu
    decreaseDrawCount(arg0: number): void {
        this.field_3937[arg0].decreaseDrawCount();
    }

    // 780 obf: bootstrap.ld._pfi
    method_984(): unknown {
        return this.field_3937[this.field_1152].method_3723(this.field_3938).drawCount;
    }

    // 780 obf: bootstrap.ld.append
    append(arg0: unknown): void {
        (
            this.field_3937[this.field_1152].method_3723(this.field_3938) as { drawCount: unknown } & { append: (arg0: unknown) => void }
        ).append(arg0);
    }

    // 780 obf: bootstrap.ld._pfj
    method_1086(arg0: number, arg1: unknown): void {
        (this.field_3937[arg0].method_3723(this.field_3938) as { drawCount: unknown } & { append: (arg0: unknown) => void }).append(arg1);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
