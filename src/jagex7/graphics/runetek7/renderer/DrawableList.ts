// Candidate method: _bkr = reset

// 780 obf: bootstrap.ls
export class DrawableList {
    // 780 obf: bootstrap.ls.data
    data: unknown[];
    // 780 obf: bootstrap.ls._bmc
    drawCount: number;

    // 780 obf: bootstrap.ls.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 780 obf: bootstrap.ls.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 780 obf: bootstrap.ls._idb
    method_3718(arg0: {
        // 780 obf: bootstrap._bmc
        drawCount: number;
        // 780 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 780 obf: bootstrap.ls._bkr
    method_179(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 780 obf: bootstrap.ls._idd
    method_3719(): void {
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
