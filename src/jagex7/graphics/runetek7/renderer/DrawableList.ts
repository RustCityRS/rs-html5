// Candidate method: _bki = reset

// 783 obf: bootstrap.bwj
export class DrawableList {
    // 783 obf: bootstrap.bwj.data
    data: unknown[];
    // 783 obf: bootstrap.bwj._blt
    drawCount: number;

    // 783 obf: bootstrap.bwj.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 783 obf: bootstrap.bwj.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 783 obf: bootstrap.bwj._icg
    method_3315(arg0: {
        // 783 obf: bootstrap._blt
        drawCount: number;
        // 783 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 783 obf: bootstrap.bwj._bki
    method_388(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 783 obf: bootstrap.bwj._ici
    method_3316(): void {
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
