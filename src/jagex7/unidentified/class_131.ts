// 822 obf: bootstrap.rf
export class class_131 {
    // 822 obf: bootstrap.rf._fep
    readonly field_3116: number;
    // 822 obf: bootstrap.rf._fer
    readonly field_3117: number;

    // 822 obf: bootstrap.rf.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._fep
        field_3116: number;
        // 822 obf: bootstrap._fer
        field_3117: number;
    }) {
        if (arg0.field_3116 === undefined || arg0.field_3117 === undefined) {
            throw new Error('919 ');
        }

        this.field_3116 = arg0.field_3116;
        this.field_3117 = arg0.field_3117;
    }

    // 822 obf: bootstrap.rf._fet
    method_2667(): number {
        return this.field_3117;
    }

    // 822 obf: bootstrap.rf._feu
    method_2668(): boolean {
        return this.field_3116 !== 0;
    }

    // 822 obf: bootstrap.rf._few
    method_2669(): boolean {
        return (this.field_3116 & 1) != 0;
    }

    // 822 obf: bootstrap.rf._fex
    method_2670(arg0: number): boolean {
        return ((this.field_3116 >> (arg0 + 1)) & 1) != 0;
    }

    // 822 obf: bootstrap.rf._fez
    method_2671(): number {
        return (this.field_3116 >> 1) & 1023;
    }

    // 822 obf: bootstrap.rf._ffa
    method_2672(): number {
        return (this.field_3116 >> 11) & 127;
    }

    // 822 obf: bootstrap.rf._ffc
    method_2673(): number {
        return (this.field_3116 >> 18) & 7;
    }

    // 822 obf: bootstrap.rf._ffe
    method_2674(): boolean {
        return ((this.field_3116 >> 21) & 1) != 0;
    }

    // 822 obf: bootstrap.rf._ffg
    method_2675(): boolean {
        return ((this.field_3116 >> 22) & 1) != 0;
    }

    // 822 obf: bootstrap.rf._ffh
    method_2676(): boolean {
        return ((this.field_3116 >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
