// 858 obf: bootstrap.bev
export class DrawableQueueManager {
    // 858 obf: bootstrap.bev._qcc
    private readonly drawableQueues: {
        method_2025: (arg0: boolean) => void;
        method_2026: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        getDrawArrays: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 858 obf: bootstrap.bev._qcd
    drawRenderPassType: number;
    // 858 obf: bootstrap.bev._qcf
    drawSortMode: number;
    // 858 obf: bootstrap.bev._bsf
    drawEyeDepth: number;

    // 858 obf: bootstrap.bev.<init>
    constructor(
        arg0: {
            method_2025: (arg0: boolean) => void;
            method_2026: (arg0: unknown) => void;
            isDrawGathering: () => unknown;
            setDrawGathering: (arg0: unknown) => void;
            decreaseDrawCount: () => void;
            getDrawArrays: (arg0: unknown) => { drawCount: unknown };
        }[],
        arg1: number,
        arg2: number
    ) {
        this.drawableQueues = arg0;
        this.drawRenderPassType = arg1;
        this.drawSortMode = arg2;
        this.drawEyeDepth = 0;
    }

    // 858 obf: bootstrap.bev._qch
    method_2031(arg0: number): void {
        this.drawRenderPassType = arg0;
        for (const var1 in this.drawableQueues) {
            const var2 = parseInt(var1) === arg0;
            this.drawableQueues[var1].method_2025(var2);
        }
    }

    // 858 obf: bootstrap.bev._bnj
    method_2025(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].method_2025(arg1 as boolean);
    }

    // 858 obf: bootstrap.bev._bnl
    method_2026(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].method_2026(arg1);
    }

    // 858 obf: bootstrap.bev._bnm
    isDrawGathering(arg0: number): unknown {
        return this.drawableQueues[arg0].isDrawGathering();
    }

    // 858 obf: bootstrap.bev._bnn
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].setDrawGathering(arg1);
    }

    // 858 obf: bootstrap.bev._bno
    decreaseDrawCount(arg0: number): void {
        this.drawableQueues[arg0].decreaseDrawCount();
    }

    // 858 obf: bootstrap.bev._qci
    method_464(): unknown {
        return this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode).drawCount;
    }

    // 858 obf: bootstrap.bev.append
    append(arg0: unknown): void {
        (
            this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode) as { drawCount: unknown } & {
                append: (arg0: unknown) => void;
            }
        ).append(arg0);
    }

    // 858 obf: bootstrap.bev._qcj
    append2(arg0: number, arg1: unknown): void {
        (this.drawableQueues[arg0].getDrawArrays(this.drawSortMode) as { drawCount: unknown } & { append: (arg0: unknown) => void }).append(
            arg1
        );
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
