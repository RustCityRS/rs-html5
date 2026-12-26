// 822 obf: bootstrap.bqt
export class DrawableQueueManager {
    // 822 obf: bootstrap.bqt._ptu
    private readonly drawableQueues: {
        method_3491: (arg0: boolean) => void;
        method_3492: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        getDrawArrays: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 822 obf: bootstrap.bqt._ptw
    drawRenderPassType: number;
    // 822 obf: bootstrap.bqt._ptx
    drawSortMode: number;
    // 822 obf: bootstrap.bqt._brl
    drawEyeDepth: number;

    // 822 obf: bootstrap.bqt.<init>
    constructor(
        arg0: {
            method_3491: (arg0: boolean) => void;
            method_3492: (arg0: unknown) => void;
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

    // 822 obf: bootstrap.bqt._pty
    method_3742(arg0: number): void {
        this.drawRenderPassType = arg0;
        for (const var1 in this.drawableQueues) {
            const var2 = parseInt(var1) === arg0;
            this.drawableQueues[var1].method_3491(var2);
        }
    }

    // 822 obf: bootstrap.bqt._bmn
    method_3491(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].method_3491(arg1 as boolean);
    }

    // 822 obf: bootstrap.bqt._bmo
    method_3492(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].method_3492(arg1);
    }

    // 822 obf: bootstrap.bqt._bmq
    isDrawGathering(arg0: number): unknown {
        return this.drawableQueues[arg0].isDrawGathering();
    }

    // 822 obf: bootstrap.bqt._bms
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].setDrawGathering(arg1);
    }

    // 822 obf: bootstrap.bqt._bmt
    decreaseDrawCount(arg0: number): void {
        this.drawableQueues[arg0].decreaseDrawCount();
    }

    // 822 obf: bootstrap.bqt._pua
    method_738(): unknown {
        return this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode).drawCount;
    }

    // 822 obf: bootstrap.bqt.append
    append(arg0: unknown): void {
        (
            this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode) as { drawCount: unknown } & {
                append: (arg0: unknown) => void;
            }
        ).append(arg0);
    }

    // 822 obf: bootstrap.bqt._puc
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
