// 854 obf: bootstrap.bzi
export class ServerKeyProperties {
    // 854 mapped synthetic member
    private isKeyEnabled: boolean;
    // 854 obf: bootstrap.bzi._izj
    private opKey: unknown[];
    // 854 obf: bootstrap.bzi._izk
    private opKeyModifier: unknown[];
    // 854 obf: bootstrap.bzi._izl
    private readonly opKeyRate: Int32Array;
    // 854 obf: bootstrap.bzi._izn
    private opKeyRepeatCycle: unknown;
    // 854 obf: bootstrap.bzi._izo
    private readonly opKeyDelay: Int32Array;
    // 854 obf: bootstrap.bzi._izp
    private opKeyChar: unknown[];
    // 854 mapped synthetic member
    private isCharEnabled: boolean;
    // 854 obf: bootstrap.bzi._izr
    readonly field_3233: null;

    // 854 obf: bootstrap.bzi.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.opKey = new Array<unknown>(11);
        this.opKeyModifier = new Array<unknown>(11);
        this.opKeyRate = new Int32Array(11);
        this.opKeyRepeatCycle = null;
        this.opKeyDelay = new Int32Array(11);
        this.opKeyChar = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_3233 = null;
    }

    // 854 obf: bootstrap.bzi._hmg
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 854 obf: bootstrap.bzi._izs
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 854 obf: bootstrap.bzi._izt
    getOpKey(): unknown[] {
        return this.opKey;
    }

    // 854 obf: bootstrap.bzi._izu
    method_2607(arg0: unknown[]): void {
        this.opKey = arg0;
    }

    // 854 obf: bootstrap.bzi._izw
    getOpKeyModifiers(): unknown[] {
        return this.opKeyModifier;
    }

    // 854 obf: bootstrap.bzi._izx
    method_2608(arg0: unknown[]): void {
        this.opKeyModifier = arg0;
    }

    // 854 obf: bootstrap.bzi._izz
    getOpKeyRate(): Int32Array {
        return this.opKeyRate;
    }

    // 854 obf: bootstrap.bzi._jab
    getOpKeyRepeatCycle(): unknown {
        return this.opKeyRepeatCycle;
    }

    // 854 obf: bootstrap.bzi._jac
    setOpKeyRepeatCycle(arg0: unknown): void {
        this.opKeyRepeatCycle = arg0;
    }

    // 854 obf: bootstrap.bzi._jae
    getOpKeyDelay(): Int32Array {
        return this.opKeyDelay;
    }

    // 854 obf: bootstrap.bzi._jaf
    getOpKeyChar(): unknown[] {
        return this.opKeyChar;
    }

    // 854 obf: bootstrap.bzi._jah
    method_2609(arg0: unknown[]): void {
        this.opKeyChar = arg0;
    }

    // 854 obf: bootstrap.bzi._izq
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 854 obf: bootstrap.bzi._jaj
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
