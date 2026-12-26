// 855 obf: bootstrap.rb
export class class_105 {
    // 855 obf: bootstrap.rb._fba
    readonly field_2369: number;
    // 855 obf: bootstrap.rb._fbc
    readonly field_2370: number;

    // 855 obf: bootstrap.rb.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._fba
        field_2369: number;
        // 855 obf: bootstrap._fbc
        field_2370: number;
    }) {
        if (arg0.field_2369 === undefined || arg0.field_2370 === undefined) {
            throw new Error('973 ');
        }

        this.field_2369 = arg0.field_2369;
        this.field_2370 = arg0.field_2370;
    }

    // 855 obf: bootstrap.rb._fbd
    method_2098(): number {
        return this.field_2370;
    }

    // 855 obf: bootstrap.rb._fbf
    method_2099(): boolean {
        return this.field_2369 !== 0;
    }

    // 855 obf: bootstrap.rb._fbh
    method_1298(): boolean {
        return (this.field_2369 & 1) != 0;
    }

    // 855 obf: bootstrap.rb._fbi
    method_1299(arg0: number): boolean {
        return ((this.field_2369 >> (arg0 + 1)) & 1) != 0;
    }

    // 855 obf: bootstrap.rb._fbj
    method_2100(): number {
        return (this.field_2369 >> 1) & 1023;
    }

    // 855 obf: bootstrap.rb._fbl
    method_2101(): number {
        return (this.field_2369 >> 11) & 127;
    }

    // 855 obf: bootstrap.rb._fbn
    method_2102(): number {
        return (this.field_2369 >> 18) & 7;
    }

    // 855 obf: bootstrap.rb._fbp
    method_2103(): boolean {
        return ((this.field_2369 >> 21) & 1) != 0;
    }

    // 855 obf: bootstrap.rb._fbq
    method_1297(): boolean {
        return ((this.field_2369 >> 22) & 1) != 0;
    }

    // 855 obf: bootstrap.rb._fbs
    method_2104(): boolean {
        return ((this.field_2369 >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
