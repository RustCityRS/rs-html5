// Candidate method: _beq = reset

// 854 obf: bootstrap.bca
export class DrawableList {
    // 854 obf: bootstrap.bca.data
    data: unknown[];
    // 854 obf: bootstrap.bca._bme
    drawCount: number;

    // 854 obf: bootstrap.bca.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 854 obf: bootstrap.bca.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 854 obf: bootstrap.bca._inm
    method_2178(arg0: {
        // 854 obf: bootstrap._bme
        drawCount: number;
        // 854 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 854 obf: bootstrap.bca._beq
    method_64(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 854 obf: bootstrap.bca._ino
    method_2179(): void {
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
