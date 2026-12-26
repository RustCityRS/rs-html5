// 780 obf: bootstrap.bnb
export class ServerKeyProperties {
    // 780 mapped synthetic member
    private isKeyEnabled: boolean;
    // 780 obf: bootstrap.bnb._iol
    private field_2113: unknown[];
    // 780 obf: bootstrap.bnb._ion
    private field_2114: unknown[];
    // 780 obf: bootstrap.bnb._ioo
    private field_2115: Int32Array;
    // 780 obf: bootstrap.bnb._ior
    private field_2116: unknown;
    // 780 obf: bootstrap.bnb._iot
    private field_2117: unknown[];
    // 780 mapped synthetic member
    private isCharEnabled: boolean;
    // 780 obf: bootstrap.bnb._iow
    readonly field_2118: null;

    // 780 obf: bootstrap.bnb.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.field_2113 = new Array<unknown>(11);
        this.field_2114 = new Array<unknown>(11);
        this.field_2115 = new Int32Array(11);
        this.field_2116 = null;
        this.field_2117 = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_2118 = null;
    }

    // 780 obf: bootstrap.bnb._hgh
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 780 obf: bootstrap.bnb._iox
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 780 obf: bootstrap.bnb._ioz
    method_1663(): unknown[] {
        return this.field_2113;
    }

    // 780 obf: bootstrap.bnb._ipa
    method_1664(arg0: unknown[]): void {
        this.field_2113 = arg0;
    }

    // 780 obf: bootstrap.bnb._ipc
    method_1665(): unknown[] {
        return this.field_2114;
    }

    // 780 obf: bootstrap.bnb._ipe
    method_1666(arg0: unknown[]): void {
        this.field_2114 = arg0;
    }

    // 780 obf: bootstrap.bnb._ipf
    method_1667(): Int32Array {
        return this.field_2115;
    }

    // 780 obf: bootstrap.bnb._ipg
    method_1668(arg0: Int32Array): void {
        this.field_2115 = arg0;
    }

    // 780 obf: bootstrap.bnb._ipi
    method_1669(): unknown {
        return this.field_2116;
    }

    // 780 obf: bootstrap.bnb._ipj
    method_1670(arg0: unknown): void {
        this.field_2116 = arg0;
    }

    // 780 obf: bootstrap.bnb._ipk
    method_1671(): unknown[] {
        return this.field_2117;
    }

    // 780 obf: bootstrap.bnb._ipl
    method_1672(arg0: unknown[]): void {
        this.field_2117 = arg0;
    }

    // 780 obf: bootstrap.bnb._iov
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 780 obf: bootstrap.bnb._ipm
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
