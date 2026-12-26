// 831 obf: bootstrap.bhh
export class ServerKeyProperties {
    // 831 mapped synthetic member
    private isKeyEnabled: boolean;
    // 831 obf: bootstrap.bhh._jbp
    private opKey: unknown[];
    // 831 obf: bootstrap.bhh._jbq
    private opKeyModifier: unknown[];
    // 831 obf: bootstrap.bhh._jbr
    private readonly opKeyRate: Int32Array;
    // 831 obf: bootstrap.bhh._jbs
    private opKeyRepeatCycle: unknown;
    // 831 obf: bootstrap.bhh._jbu
    private readonly opKeyDelay: Int32Array;
    // 831 obf: bootstrap.bhh._jbw
    private opKeyChar: unknown[];
    // 831 mapped synthetic member
    private isCharEnabled: boolean;
    // 831 obf: bootstrap.bhh._jbz
    readonly field_2743: null;

    // 831 obf: bootstrap.bhh.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.opKey = new Array<unknown>(11);
        this.opKeyModifier = new Array<unknown>(11);
        this.opKeyRate = new Int32Array(11);
        this.opKeyRepeatCycle = null;
        this.opKeyDelay = new Int32Array(11);
        this.opKeyChar = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_2743 = null;
    }

    // 831 obf: bootstrap.bhh._hoe
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 831 obf: bootstrap.bhh._jca
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 831 obf: bootstrap.bhh._jcc
    getOpKey(): unknown[] {
        return this.opKey;
    }

    // 831 obf: bootstrap.bhh._jce
    method_2172(arg0: unknown[]): void {
        this.opKey = arg0;
    }

    // 831 obf: bootstrap.bhh._jcf
    getOpKeyModifiers(): unknown[] {
        return this.opKeyModifier;
    }

    // 831 obf: bootstrap.bhh._jcg
    method_2173(arg0: unknown[]): void {
        this.opKeyModifier = arg0;
    }

    // 831 obf: bootstrap.bhh._jch
    getOpKeyRate(): Int32Array {
        return this.opKeyRate;
    }

    // 831 obf: bootstrap.bhh._jci
    getOpKeyRepeatCycle(): unknown {
        return this.opKeyRepeatCycle;
    }

    // 831 obf: bootstrap.bhh._jcj
    setOpKeyRepeatCycle(arg0: unknown): void {
        this.opKeyRepeatCycle = arg0;
    }

    // 831 obf: bootstrap.bhh._jck
    getOpKeyDelay(): Int32Array {
        return this.opKeyDelay;
    }

    // 831 obf: bootstrap.bhh._jcl
    getOpKeyChar(): unknown[] {
        return this.opKeyChar;
    }

    // 831 obf: bootstrap.bhh._jcn
    method_2174(arg0: unknown[]): void {
        this.opKeyChar = arg0;
    }

    // 831 obf: bootstrap.bhh._jbx
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 831 obf: bootstrap.bhh._jcp
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
