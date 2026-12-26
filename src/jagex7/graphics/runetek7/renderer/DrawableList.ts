// Candidate method: _bkr = reset

// 822 obf: bootstrap.bhf
export class DrawableList {
    // 822 obf: bootstrap.bhf.data
    data: unknown[];
    // 822 obf: bootstrap.bhf._bmd
    drawCount: number;

    // 822 obf: bootstrap.bhf.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 822 obf: bootstrap.bhf.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 822 obf: bootstrap.bhf._ijq
    method_32(arg0: {
        // 822 obf: bootstrap._bmd
        drawCount: number;
        // 822 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 822 obf: bootstrap.bhf._bkr
    method_33(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 822 obf: bootstrap.bhf._ijr
    method_34(): void {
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
