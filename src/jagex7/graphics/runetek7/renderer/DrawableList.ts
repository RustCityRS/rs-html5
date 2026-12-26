// Candidate method: _bkh = reset

// 789 obf: bootstrap.bmx
export class DrawableList {
    // 789 obf: bootstrap.bmx.data
    data: unknown[];
    // 789 obf: bootstrap.bmx._bls
    drawCount: number;

    // 789 obf: bootstrap.bmx.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 789 obf: bootstrap.bmx.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 789 obf: bootstrap.bmx._ieq
    method_2283(arg0: {
        // 789 obf: bootstrap._bls
        drawCount: number;
        // 789 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 789 obf: bootstrap.bmx._bkh
    method_444(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 789 obf: bootstrap.bmx._ier
    method_2284(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            for (let var2 = 0; var2 < var1; ++var2) {}
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
