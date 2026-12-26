// 783 obf: bootstrap.vo
export class class_156 {
    // 783 obf: bootstrap.vo._eyt
    readonly field_79: number;
    // 783 obf: bootstrap.vo._eyv
    readonly field_80: number;

    // 783 obf: bootstrap.vo.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._eyt
        field_79: number;
        // 783 obf: bootstrap._eyv
        field_80: number;
    }) {
        if (arg0.field_79 === undefined || arg0.field_80 === undefined) {
            throw new Error('1077 ');
        }

        this.field_79 = arg0.field_79;
        this.field_80 = arg0.field_80;
    }

    // 783 obf: bootstrap.vo._eyx
    method_55(): number {
        return this.field_80;
    }

    // 783 obf: bootstrap.vo._eyz
    method_56(): boolean {
        return this.field_79 !== 0;
    }

    // 783 obf: bootstrap.vo._eza
    method_57(): boolean {
        return (this.field_79 & 1) != 0;
    }

    // 783 obf: bootstrap.vo._ezb
    method_58(arg0: number): boolean {
        return ((this.field_79 >> (arg0 + 1)) & 1) != 0;
    }

    // 783 obf: bootstrap.vo._ezd
    method_59(): number {
        return (this.field_79 >> 1) & 1023;
    }

    // 783 obf: bootstrap.vo._ezf
    method_60(): number {
        return (this.field_79 >> 11) & 127;
    }

    // 783 obf: bootstrap.vo._ezg
    method_61(): number {
        return (this.field_79 >> 18) & 7;
    }

    // 783 obf: bootstrap.vo._ezi
    method_62(): boolean {
        return ((this.field_79 >> 21) & 1) != 0;
    }

    // 783 obf: bootstrap.vo._ezj
    method_63(): boolean {
        return ((this.field_79 >> 22) & 1) != 0;
    }

    // 783 obf: bootstrap.vo._ezl
    method_64(): boolean {
        return ((this.field_79 >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
