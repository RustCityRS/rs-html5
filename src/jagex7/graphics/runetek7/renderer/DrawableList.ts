// Candidate method: _bel = reset

// 855 obf: bootstrap.gu
export class DrawableList {
    // 855 obf: bootstrap.gu.data
    data: unknown[];
    // 855 obf: bootstrap.gu._bly
    drawCount: number;

    // 855 obf: bootstrap.gu.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 855 obf: bootstrap.gu.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 855 obf: bootstrap.gu._ino
    method_3923(arg0: {
        // 855 obf: bootstrap._bly
        drawCount: number;
        // 855 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 855 obf: bootstrap.gu._bel
    method_380(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 855 obf: bootstrap.gu._inp
    method_3924(): void {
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
