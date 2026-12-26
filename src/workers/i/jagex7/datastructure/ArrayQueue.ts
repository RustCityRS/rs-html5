import type { class_44 } from '../unidentified/class_44';

// 855 obf: i.beh
export class ArrayQueue {
    // 855 obf: i.beh.data
    data: unknown[];
    // 855 obf: i.beh._ewd
    private field_9777: number;
    // 855 obf: i.beh._ewf
    private field_9778: number;
    // 855 obf: i.beh._ewh
    private readonly field_9779: boolean;

    // 855 obf: i.beh.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_9777 = 0;
        this.field_9778 = 0;
        this.field_9779 = arg0 ?? true;
    }

    // 855 obf: i.beh._ewi
    method_7397(arg0: class_44 | ArrayBuffer): void {
        if (this.field_9778 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_9778] = arg0;
        }
        this.field_9778++;
    }

    // 855 obf: i.beh._ewk
    method_7398(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_9778;
        let var4 = this.field_9777;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_9777++;
        var4 = this.field_9777;
        if (this.field_9779) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_9777 = 0;
                this.field_9778 = this.data.length;
            } else {
                var1[this.field_9777 - 1] = undefined;
            }
        } else {
            var1[this.field_9777 - 1] = undefined;
            if (this.field_9777 === var3) {
                this.field_9777 = 0;
                this.field_9778 = 0;
            }
        }
        return var5;
    }

    // 855 obf: i.beh._ewm
    method_7399(): unknown {
        if (this.field_9777 === this.field_9778) {
            return undefined;
        } else {
            return this.data[this.field_9777];
        }
    }

    // 855 obf: i.beh.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('944 ');
        }
        if (arg0 >= this.method_7400()) {
            throw new Error('945 ');
        }
        return this.data[this.field_9777 + arg0];
    }

    // 855 obf: i.beh._blg
    method_7400(): number {
        return this.field_9778 - this.field_9777;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
