// 822 obf: bootstrap.buv
export class ServerKeyProperties {
    // 822 mapped synthetic member
    private isKeyEnabled: boolean;
    // 822 obf: bootstrap.buv._ivm
    private opKey: unknown[];
    // 822 obf: bootstrap.buv._ivn
    private opKeyModifier: unknown[];
    // 822 obf: bootstrap.buv._ivp
    private readonly opKeyRate: Int32Array;
    // 822 obf: bootstrap.buv._ivq
    private opKeyRepeatCycle: unknown;
    // 822 obf: bootstrap.buv._ivs
    private readonly opKeyDelay: Int32Array;
    // 822 obf: bootstrap.buv._ivu
    private opKeyChar: unknown[];
    // 822 mapped synthetic member
    private isCharEnabled: boolean;
    // 822 obf: bootstrap.buv._ivw
    readonly field_3180: null;

    // 822 obf: bootstrap.buv.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.opKey = new Array<unknown>(11);
        this.opKeyModifier = new Array<unknown>(11);
        this.opKeyRate = new Int32Array(11);
        this.opKeyRepeatCycle = null;
        this.opKeyDelay = new Int32Array(11);
        this.opKeyChar = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_3180 = null;
    }

    // 822 obf: bootstrap.buv._hma
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 822 obf: bootstrap.buv._ivy
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 822 obf: bootstrap.buv._ivz
    getOpKey(): unknown[] {
        return this.opKey;
    }

    // 822 obf: bootstrap.buv._iwb
    method_2781(arg0: unknown[]): void {
        this.opKey = arg0;
    }

    // 822 obf: bootstrap.buv._iwd
    getOpKeyModifiers(): unknown[] {
        return this.opKeyModifier;
    }

    // 822 obf: bootstrap.buv._iwf
    method_2782(arg0: unknown[]): void {
        this.opKeyModifier = arg0;
    }

    // 822 obf: bootstrap.buv._iwg
    getOpKeyRate(): Int32Array {
        return this.opKeyRate;
    }

    // 822 obf: bootstrap.buv._iwi
    getOpKeyRepeatCycle(): unknown {
        return this.opKeyRepeatCycle;
    }

    // 822 obf: bootstrap.buv._iwk
    setOpKeyRepeatCycle(arg0: unknown): void {
        this.opKeyRepeatCycle = arg0;
    }

    // 822 obf: bootstrap.buv._iwl
    getOpKeyDelay(): Int32Array {
        return this.opKeyDelay;
    }

    // 822 obf: bootstrap.buv._iwm
    getOpKeyChar(): unknown[] {
        return this.opKeyChar;
    }

    // 822 obf: bootstrap.buv._iwo
    method_2783(arg0: unknown[]): void {
        this.opKeyChar = arg0;
    }

    // 822 obf: bootstrap.buv._ivv
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 822 obf: bootstrap.buv._iwq
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
