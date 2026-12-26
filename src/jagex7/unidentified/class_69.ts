// 831 obf: bootstrap.byg
export class class_69 {
    // 831 obf: bootstrap.byg._few
    readonly field_2748: number;
    // 831 obf: bootstrap.byg._fey
    readonly field_2749: number;

    // 831 obf: bootstrap.byg.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._few
        field_2748: number;
        // 831 obf: bootstrap._fey
        field_2749: number;
    }) {
        if (arg0.field_2748 === undefined || arg0.field_2749 === undefined) {
            throw new Error('182 ');
        }

        this.field_2748 = arg0.field_2748;
        this.field_2749 = arg0.field_2749;
    }

    // 831 obf: bootstrap.byg._fez
    method_2177(): number {
        return this.field_2749;
    }

    // 831 obf: bootstrap.byg._ffa
    method_2178(): boolean {
        return this.field_2748 !== 0;
    }

    // 831 obf: bootstrap.byg._ffb
    method_2179(): boolean {
        return (this.field_2748 & 1) != 0;
    }

    // 831 obf: bootstrap.byg._ffc
    method_2180(arg0: number): boolean {
        return ((this.field_2748 >> (arg0 + 1)) & 1) != 0;
    }

    // 831 obf: bootstrap.byg._ffe
    method_2181(): number {
        return (this.field_2748 >> 1) & 1023;
    }

    // 831 obf: bootstrap.byg._fff
    method_2182(): number {
        return (this.field_2748 >> 11) & 127;
    }

    // 831 obf: bootstrap.byg._ffh
    method_2183(): number {
        return (this.field_2748 >> 18) & 7;
    }

    // 831 obf: bootstrap.byg._ffj
    method_2184(): boolean {
        return ((this.field_2748 >> 21) & 1) != 0;
    }

    // 831 obf: bootstrap.byg._ffl
    method_2185(): boolean {
        return ((this.field_2748 >> 22) & 1) != 0;
    }

    // 831 obf: bootstrap.byg._ffn
    method_2186(): boolean {
        return ((this.field_2748 >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
