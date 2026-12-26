// 858 obf: bootstrap.bsd
export class ServerKeyProperties {
    // 858 mapped synthetic member
    private isKeyEnabled: boolean;
    // 858 obf: bootstrap.bsd._izl
    private opKey: unknown[];
    // 858 obf: bootstrap.bsd._izn
    private opKeyModifier: unknown[];
    // 858 obf: bootstrap.bsd._izo
    private readonly opKeyRate: Int32Array;
    // 858 obf: bootstrap.bsd._izq
    private opKeyRepeatCycle: unknown;
    // 858 obf: bootstrap.bsd._izs
    private readonly opKeyDelay: Int32Array;
    // 858 obf: bootstrap.bsd._izt
    private opKeyChar: unknown[];
    // 858 mapped synthetic member
    private isCharEnabled: boolean;
    // 858 obf: bootstrap.bsd._izv
    readonly field_1521: null;

    // 858 obf: bootstrap.bsd.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.opKey = new Array<unknown>(11);
        this.opKeyModifier = new Array<unknown>(11);
        this.opKeyRate = new Int32Array(11);
        this.opKeyRepeatCycle = null;
        this.opKeyDelay = new Int32Array(11);
        this.opKeyChar = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_1521 = null;
    }

    // 858 obf: bootstrap.bsd._hly
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 858 obf: bootstrap.bsd._izx
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 858 obf: bootstrap.bsd._izz
    getOpKey(): unknown[] {
        return this.opKey;
    }

    // 858 obf: bootstrap.bsd._jaa
    setOpKey(arg0: unknown[]): void {
        this.opKey = arg0;
    }

    // 858 obf: bootstrap.bsd._jab
    getOpKeyModifiers(): unknown[] {
        return this.opKeyModifier;
    }

    // 858 obf: bootstrap.bsd._jac
    setOpKeyModifier(arg0: unknown[]): void {
        this.opKeyModifier = arg0;
    }

    // 858 obf: bootstrap.bsd._jae
    getOpKeyRate(): Int32Array {
        return this.opKeyRate;
    }

    // 858 obf: bootstrap.bsd._jaf
    getOpKeyRepeatCycle(): unknown {
        return this.opKeyRepeatCycle;
    }

    // 858 obf: bootstrap.bsd._jah
    setOpKeyRepeatCycle(arg0: unknown): void {
        this.opKeyRepeatCycle = arg0;
    }

    // 858 obf: bootstrap.bsd._jaj
    getOpKeyDelay(): Int32Array {
        return this.opKeyDelay;
    }

    // 858 obf: bootstrap.bsd._jak
    getOpKeyChar(): unknown[] {
        return this.opKeyChar;
    }

    // 858 obf: bootstrap.bsd._jal
    setOpKeyChar(arg0: unknown[]): void {
        this.opKeyChar = arg0;
    }

    // 858 obf: bootstrap.bsd._izu
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 858 obf: bootstrap.bsd._jam
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
