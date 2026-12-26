// 789 obf: bootstrap.ca
export class class_117 {
    // 789 obf: bootstrap.ca._fav
    readonly field_3012: number;
    // 789 obf: bootstrap.ca._fax
    readonly field_3013: number;

    // 789 obf: bootstrap.ca.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._fav
        field_3012: number;
        // 789 obf: bootstrap._fax
        field_3013: number;
    }) {
        if (arg0.field_3012 === undefined || arg0.field_3013 === undefined) {
            throw new Error('615 ');
        }

        this.field_3012 = arg0.field_3012;
        this.field_3013 = arg0.field_3013;
    }

    // 789 obf: bootstrap.ca._faz
    method_2550(): number {
        return this.field_3013;
    }

    // 789 obf: bootstrap.ca._fbb
    method_2551(): boolean {
        return this.field_3012 !== 0;
    }

    // 789 obf: bootstrap.ca._fbd
    method_2552(): boolean {
        return (this.field_3012 & 1) != 0;
    }

    // 789 obf: bootstrap.ca._fbf
    method_2553(arg0: number): boolean {
        return ((this.field_3012 >> (arg0 + 1)) & 1) != 0;
    }

    // 789 obf: bootstrap.ca._fbh
    method_2554(): number {
        return (this.field_3012 >> 1) & 1023;
    }

    // 789 obf: bootstrap.ca._fbi
    method_2555(): number {
        return (this.field_3012 >> 11) & 127;
    }

    // 789 obf: bootstrap.ca._fbk
    method_2556(): number {
        return (this.field_3012 >> 18) & 7;
    }

    // 789 obf: bootstrap.ca._fbm
    method_2557(): boolean {
        return ((this.field_3012 >> 21) & 1) != 0;
    }

    // 789 obf: bootstrap.ca._fbp
    method_2558(): boolean {
        return ((this.field_3012 >> 22) & 1) != 0;
    }

    // 789 obf: bootstrap.ca._fbr
    method_2559(): boolean {
        return ((this.field_3012 >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
