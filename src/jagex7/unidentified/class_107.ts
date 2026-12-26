// 780 obf: bootstrap.bzr
export class class_107 {
    // 780 obf: bootstrap.bzr._ezb
    readonly field_2119: number;
    // 780 obf: bootstrap.bzr._ezc
    readonly field_2120: number;

    // 780 obf: bootstrap.bzr.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._ezb
        field_2119: number;
        // 780 obf: bootstrap._ezc
        field_2120: number;
    }) {
        if (arg0.field_2119 === undefined || arg0.field_2120 === undefined) {
            throw new Error('801 ');
        }

        this.field_2119 = arg0.field_2119;
        this.field_2120 = arg0.field_2120;
    }

    // 780 obf: bootstrap.bzr._ezd
    method_1673(): number {
        return this.field_2120;
    }

    // 780 obf: bootstrap.bzr._ezf
    method_1674(): boolean {
        return this.field_2119 !== 0;
    }

    // 780 obf: bootstrap.bzr._ezg
    method_1675(): boolean {
        return (this.field_2119 & 1) != 0;
    }

    // 780 obf: bootstrap.bzr._ezi
    method_1676(arg0: number): boolean {
        return ((this.field_2119 >> (arg0 + 1)) & 1) != 0;
    }

    // 780 obf: bootstrap.bzr._ezk
    method_1677(): number {
        return (this.field_2119 >> 1) & 1023;
    }

    // 780 obf: bootstrap.bzr._ezl
    method_1678(): number {
        return (this.field_2119 >> 11) & 127;
    }

    // 780 obf: bootstrap.bzr._ezm
    method_1679(): number {
        return (this.field_2119 >> 18) & 7;
    }

    // 780 obf: bootstrap.bzr._ezo
    method_1680(): boolean {
        return ((this.field_2119 >> 21) & 1) != 0;
    }

    // 780 obf: bootstrap.bzr._ezq
    method_1681(): boolean {
        return ((this.field_2119 >> 22) & 1) != 0;
    }

    // 780 obf: bootstrap.bzr._ezr
    method_1682(): boolean {
        return ((this.field_2119 >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
