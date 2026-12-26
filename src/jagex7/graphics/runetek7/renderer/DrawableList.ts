// Candidate method: _bfn = reset

// 831 obf: bootstrap.bcp
export class DrawableList {
    // 831 obf: bootstrap.bcp.data
    data: unknown[];
    // 831 obf: bootstrap.bcp._bnc
    drawCount: number;

    // 831 obf: bootstrap.bcp.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 831 obf: bootstrap.bcp.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 831 obf: bootstrap.bcp._ipk
    method_2796(arg0: {
        // 831 obf: bootstrap._bnc
        drawCount: number;
        // 831 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 831 obf: bootstrap.bcp._bfn
    method_154(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 831 obf: bootstrap.bcp._ipl
    method_2797(): void {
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
