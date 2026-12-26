// 855 obf: bootstrap.za
export class ServerKeyProperties {
    // 855 mapped synthetic member
    private isKeyEnabled: boolean;
    // 855 obf: bootstrap.za._izl
    private opKey: unknown[];
    // 855 obf: bootstrap.za._izm
    private opKeyModifier: unknown[];
    // 855 obf: bootstrap.za._izo
    private readonly opKeyRate: Int32Array;
    // 855 obf: bootstrap.za._izq
    private opKeyRepeatCycle: unknown;
    // 855 obf: bootstrap.za._izs
    private readonly opKeyDelay: Int32Array;
    // 855 obf: bootstrap.za._izt
    private opKeyChar: unknown[];
    // 855 mapped synthetic member
    private isCharEnabled: boolean;
    // 855 obf: bootstrap.za._izv
    readonly field_2352: null;

    // 855 obf: bootstrap.za.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.opKey = new Array<unknown>(11);
        this.opKeyModifier = new Array<unknown>(11);
        this.opKeyRate = new Int32Array(11);
        this.opKeyRepeatCycle = null;
        this.opKeyDelay = new Int32Array(11);
        this.opKeyChar = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_2352 = null;
    }

    // 855 obf: bootstrap.za._hmt
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 855 obf: bootstrap.za._izw
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 855 obf: bootstrap.za._izy
    getOpKey(): unknown[] {
        return this.opKey;
    }

    // 855 obf: bootstrap.za._izz
    method_2054(arg0: unknown[]): void {
        this.opKey = arg0;
    }

    // 855 obf: bootstrap.za._jab
    getOpKeyModifiers(): unknown[] {
        return this.opKeyModifier;
    }

    // 855 obf: bootstrap.za._jac
    method_2055(arg0: unknown[]): void {
        this.opKeyModifier = arg0;
    }

    // 855 obf: bootstrap.za._jad
    getOpKeyRate(): Int32Array {
        return this.opKeyRate;
    }

    // 855 obf: bootstrap.za._jae
    getOpKeyRepeatCycle(): unknown {
        return this.opKeyRepeatCycle;
    }

    // 855 obf: bootstrap.za._jag
    setOpKeyRepeatCycle(arg0: unknown): void {
        this.opKeyRepeatCycle = arg0;
    }

    // 855 obf: bootstrap.za._jah
    getOpKeyDelay(): Int32Array {
        return this.opKeyDelay;
    }

    // 855 obf: bootstrap.za._jai
    getOpKeyChar(): unknown[] {
        return this.opKeyChar;
    }

    // 855 obf: bootstrap.za._jak
    method_2056(arg0: unknown[]): void {
        this.opKeyChar = arg0;
    }

    // 855 obf: bootstrap.za._izu
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 855 obf: bootstrap.za._jal
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
