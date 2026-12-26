// 858 obf: bootstrap.hp
export class DrawableList {
    // 858 obf: bootstrap.hp.data
    data: unknown[];
    // 858 obf: bootstrap.hp._bmy
    drawCount: number;

    // 858 obf: bootstrap.hp.<init>
    constructor(arg0: number) {
        this.data = Array<undefined>(arg0);
        this.drawCount = 0;
    }

    // 858 obf: bootstrap.hp.append
    append(arg0: unknown): void {
        this.data[this.drawCount++] = arg0;
    }

    // 858 obf: bootstrap.hp._ind
    method_2023(arg0: {
        // 858 obf: bootstrap._bmy
        drawCount: number;
        // 858 obf: bootstrap.data
        data: unknown[];
    }): void {
        for (let var1 = 0; var1 < arg0.drawCount; ++var1) {
            this.data[this.drawCount++] = arg0.data[var1];
        }
    }

    // 858 obf: bootstrap.hp._bff
    reset(): void {
        for (let var1 = 0; var1 < this.drawCount; ++var1) {
            this.data[var1] = undefined;
        }
        this.drawCount = 0;
    }

    // 858 obf: bootstrap.hp._ine
    method_2024(): void {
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
