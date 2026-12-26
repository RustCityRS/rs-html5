// 854 obf: bootstrap.byb
export class class_72 {
    // 854 obf: bootstrap.byb._fbv
    readonly field_3238: number;
    // 854 obf: bootstrap.byb._fbw
    readonly field_3239: number;

    // 854 obf: bootstrap.byb.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._fbv
        field_3238: number;
        // 854 obf: bootstrap._fbw
        field_3239: number;
    }) {
        if (arg0.field_3238 === undefined || arg0.field_3239 === undefined) {
            throw new Error('1182 ');
        }

        this.field_3238 = arg0.field_3238;
        this.field_3239 = arg0.field_3239;
    }

    // 854 obf: bootstrap.byb._fby
    method_2610(): number {
        return this.field_3239;
    }

    // 854 obf: bootstrap.byb._fbz
    method_2611(): boolean {
        return this.field_3238 !== 0;
    }

    // 854 obf: bootstrap.byb._fca
    method_2612(): boolean {
        return (this.field_3238 & 1) != 0;
    }

    // 854 obf: bootstrap.byb._fcc
    method_2613(arg0: number): boolean {
        return ((this.field_3238 >> (arg0 + 1)) & 1) != 0;
    }

    // 854 obf: bootstrap.byb._fcd
    method_2614(): number {
        return (this.field_3238 >> 1) & 1023;
    }

    // 854 obf: bootstrap.byb._fce
    method_2615(): number {
        return (this.field_3238 >> 11) & 127;
    }

    // 854 obf: bootstrap.byb._fcg
    method_2616(): number {
        return (this.field_3238 >> 18) & 7;
    }

    // 854 obf: bootstrap.byb._fch
    method_2617(): boolean {
        return ((this.field_3238 >> 21) & 1) != 0;
    }

    // 854 obf: bootstrap.byb._fcj
    method_2618(): boolean {
        return ((this.field_3238 >> 22) & 1) != 0;
    }

    // 854 obf: bootstrap.byb._fcl
    method_2619(): boolean {
        return ((this.field_3238 >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
