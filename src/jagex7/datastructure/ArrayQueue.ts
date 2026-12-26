// 855 obf: bootstrap.beh
export class ArrayQueue<T = unknown> {
    // 855 obf: bootstrap.beh.data
    data: (T | undefined)[];
    // 855 obf: bootstrap.beh._ewd
    private field_1688: number;
    // 855 obf: bootstrap.beh._ewf
    private field_1689: number;
    // 855 obf: bootstrap.beh._ewh
    private readonly field_1690: boolean;

    // 855 obf: bootstrap.beh.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_1688 = 0;
        this.field_1689 = 0;
        this.field_1690 = arg0 ?? true;
    }

    // 855 obf: bootstrap.beh._ewi
    method_1502(arg0: T): void {
        if (this.field_1689 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_1689] = arg0;
        }
        this.field_1689++;
    }

    // 855 obf: bootstrap.beh._ewk
    method_1503(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_1689;
        let var4 = this.field_1688;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_1688++;
        var4 = this.field_1688;
        if (this.field_1690) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_1688 = 0;
                this.field_1689 = this.data.length;
            } else {
                var1[this.field_1688 - 1] = undefined;
            }
        } else {
            var1[this.field_1688 - 1] = undefined;
            if (this.field_1688 === var3) {
                this.field_1688 = 0;
                this.field_1689 = 0;
            }
        }
        return var5;
    }

    // 855 obf: bootstrap.beh._ewm
    method_1504(): T | undefined {
        if (this.field_1688 === this.field_1689) {
            return undefined;
        } else {
            return this.data[this.field_1688];
        }
    }

    // 855 obf: bootstrap.beh.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('944 ');
        }
        if (arg0 >= this.method_449()) {
            throw new Error('945 ');
        }
        return this.data[this.field_1688 + arg0];
    }

    // 855 obf: bootstrap.beh._blg
    method_449(): number {
        return this.field_1689 - this.field_1688;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
