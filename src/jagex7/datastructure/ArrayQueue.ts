// 789 obf: bootstrap.bla
export class ArrayQueue<T = unknown> {
    // 789 obf: bootstrap.bla.data
    data: (T | undefined)[];
    // 789 obf: bootstrap.bla._ewg
    private field_1399: number;
    // 789 obf: bootstrap.bla._ewh
    private field_1400: number;
    // 789 obf: bootstrap.bla._ewi
    private readonly field_1401: boolean;

    // 789 obf: bootstrap.bla.<init>
    constructor(arg0: boolean);
    // 789 obf: bootstrap.bla.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_1399 = 0;
        this.field_1400 = 0;
        this.field_1401 = arg0 ?? true;
    }

    // 789 obf: bootstrap.bla._ewj
    method_1388(arg0: T): void {
        if (this.field_1400 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_1400] = arg0;
        }
        this.field_1400++;
    }

    // 789 obf: bootstrap.bla._ewk
    method_1389(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_1400;
        let var4 = this.field_1399;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_1399++;
        var4 = this.field_1399;
        if (this.field_1401) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_1399 = 0;
                this.field_1400 = this.data.length;
            } else {
                var1[this.field_1399 - 1] = undefined;
            }
        } else {
            var1[this.field_1399 - 1] = undefined;
            if (this.field_1399 === var3) {
                this.field_1399 = 0;
                this.field_1400 = 0;
            }
        }
        return var5;
    }

    // 789 obf: bootstrap.bla._ewm
    method_1390(): T | undefined {
        if (this.field_1399 === this.field_1400) {
            return undefined;
        } else {
            return this.data[this.field_1399];
        }
    }

    // 789 obf: bootstrap.bla.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('586 ');
        }
        if (arg0 >= this.method_527()) {
            throw new Error('587 ');
        }
        return this.data[this.field_1399 + arg0];
    }

    // 789 obf: bootstrap.bla._blb
    method_527(): number {
        return this.field_1400 - this.field_1399;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
