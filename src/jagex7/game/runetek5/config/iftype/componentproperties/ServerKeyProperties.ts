// 783 obf: bootstrap.bln
export class ServerKeyProperties {
    // 783 mapped synthetic member
    private isKeyEnabled: boolean;
    // 783 obf: bootstrap.bln._ioi
    private field_38: unknown[];
    // 783 obf: bootstrap.bln._ioj
    private field_39: unknown[];
    // 783 obf: bootstrap.bln._iok
    private field_40: Int32Array;
    // 783 obf: bootstrap.bln._iom
    private field_41: unknown;
    // 783 obf: bootstrap.bln._ioo
    private field_42: unknown[];
    // 783 mapped synthetic member
    private isCharEnabled: boolean;
    // 783 obf: bootstrap.bln._ios
    readonly field_43: null;

    // 783 obf: bootstrap.bln.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.field_38 = new Array<unknown>(11);
        this.field_39 = new Array<unknown>(11);
        this.field_40 = new Int32Array(11);
        this.field_41 = null;
        this.field_42 = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_43 = null;
    }

    // 783 obf: bootstrap.bln._hfs
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 783 obf: bootstrap.bln._iot
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 783 obf: bootstrap.bln._iou
    method_20(): unknown[] {
        return this.field_38;
    }

    // 783 obf: bootstrap.bln._iow
    method_21(arg0: unknown[]): void {
        this.field_38 = arg0;
    }

    // 783 obf: bootstrap.bln._iox
    method_22(): unknown[] {
        return this.field_39;
    }

    // 783 obf: bootstrap.bln._ioy
    method_23(arg0: unknown[]): void {
        this.field_39 = arg0;
    }

    // 783 obf: bootstrap.bln._ioz
    method_24(): Int32Array {
        return this.field_40;
    }

    // 783 obf: bootstrap.bln._ipb
    method_25(arg0: Int32Array): void {
        this.field_40 = arg0;
    }

    // 783 obf: bootstrap.bln._ipd
    method_26(): unknown {
        return this.field_41;
    }

    // 783 obf: bootstrap.bln._ipe
    method_27(arg0: unknown): void {
        this.field_41 = arg0;
    }

    // 783 obf: bootstrap.bln._ipf
    method_28(): unknown[] {
        return this.field_42;
    }

    // 783 obf: bootstrap.bln._iph
    method_29(arg0: unknown[]): void {
        this.field_42 = arg0;
    }

    // 783 obf: bootstrap.bln._ioq
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 783 obf: bootstrap.bln._ipi
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
