// 858 obf: bootstrap.kp
export class ServerActiveProperties {
    // 858 obf: bootstrap.kp._faz
    readonly eventField: number;
    // 858 obf: bootstrap.kp._fba
    readonly field_1526: number;

    // 858 obf: bootstrap.kp.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._faz
        eventField: number;
        // 858 obf: bootstrap._fba
        field_1526: number;
    }) {
        if (arg0.eventField === undefined || arg0.field_1526 === undefined) {
            throw new Error('1046 ');
        }

        this.eventField = arg0.eventField;
        this.field_1526 = arg0.field_1526;
    }

    // 858 obf: bootstrap.kp._fbc
    method_1485(): number {
        return this.field_1526;
    }

    // 858 obf: bootstrap.kp._fbd
    method_1486(): boolean {
        return this.eventField !== 0;
    }

    // 858 obf: bootstrap.kp._fbf
    method_1487(): boolean {
        return (this.eventField & 1) != 0;
    }

    // 858 obf: bootstrap.kp._fbh
    method_1488(arg0: number): boolean {
        return ((this.eventField >> (arg0 + 1)) & 1) != 0;
    }

    // 858 obf: bootstrap.kp._fbj
    method_1489(): number {
        return (this.eventField >> 1) & 1023;
    }

    // 858 obf: bootstrap.kp._fbk
    method_1490(): number {
        return (this.eventField >> 11) & 127;
    }

    // 858 obf: bootstrap.kp._fbm
    method_1491(): number {
        return (this.eventField >> 18) & 7;
    }

    // 858 obf: bootstrap.kp._fbn
    method_1492(): boolean {
        return ((this.eventField >> 21) & 1) != 0;
    }

    // 858 obf: bootstrap.kp._fbp
    method_1493(): boolean {
        return ((this.eventField >> 22) & 1) != 0;
    }

    // 858 obf: bootstrap.kp._fbq
    method_1494(): boolean {
        return ((this.eventField >> 23) & 1) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
