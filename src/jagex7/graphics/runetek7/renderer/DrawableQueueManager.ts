// 855 obf: bootstrap.oo
export class DrawableQueueManager {
    // 855 obf: bootstrap.oo._qde
    private readonly drawableQueues: {
        method_3925: (arg0: boolean) => void;
        method_3926: (arg0: unknown) => void;
        isDrawGathering: () => unknown;
        setDrawGathering: (arg0: unknown) => void;
        decreaseDrawCount: () => void;
        getDrawArrays: (arg0: unknown) => { drawCount: unknown };
    }[];
    // 855 obf: bootstrap.oo._qdg
    drawRenderPassType: number;
    // 855 obf: bootstrap.oo._qdi
    drawSortMode: number;
    // 855 obf: bootstrap.oo._brl
    drawEyeDepth: number;

    // 855 obf: bootstrap.oo.<init>
    constructor(
        arg0: {
            method_3925: (arg0: boolean) => void;
            method_3926: (arg0: unknown) => void;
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

    // 855 obf: bootstrap.oo._qdk
    method_3930(arg0: number): void {
        this.drawRenderPassType = arg0;
        for (const var1 in this.drawableQueues) {
            const var2 = parseInt(var1) === arg0;
            this.drawableQueues[var1].method_3925(var2);
        }
    }

    // 855 obf: bootstrap.oo._bmg
    method_3925(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].method_3925(arg1 as boolean);
    }

    // 855 obf: bootstrap.oo._bmi
    method_3926(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].method_3926(arg1);
    }

    // 855 obf: bootstrap.oo._bmk
    isDrawGathering(arg0: number): unknown {
        return this.drawableQueues[arg0].isDrawGathering();
    }

    // 855 obf: bootstrap.oo._bmm
    setDrawGathering(arg0: number, arg1: unknown): void {
        this.drawableQueues[arg0].setDrawGathering(arg1);
    }

    // 855 obf: bootstrap.oo._bmo
    decreaseDrawCount(arg0: number): void {
        this.drawableQueues[arg0].decreaseDrawCount();
    }

    // 855 obf: bootstrap.oo._qdm
    method_947(): unknown {
        return this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode).drawCount;
    }

    // 855 obf: bootstrap.oo.append
    append(arg0: unknown): void {
        (
            this.drawableQueues[this.drawRenderPassType].getDrawArrays(this.drawSortMode) as { drawCount: unknown } & {
                append: (arg0: unknown) => void;
            }
        ).append(arg0);
    }

    // 855 obf: bootstrap.oo._qdn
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
