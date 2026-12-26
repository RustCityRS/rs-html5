// 789 obf: bootstrap.bti
export class ServerKeyProperties {
    // 789 mapped synthetic member
    private isKeyEnabled: boolean;
    // 789 obf: bootstrap.bti._iqp
    private field_2950: unknown[];
    // 789 obf: bootstrap.bti._iqr
    private field_2951: unknown[];
    // 789 obf: bootstrap.bti._iqt
    private field_2952: Int32Array;
    // 789 obf: bootstrap.bti._iqv
    private field_2953: unknown;
    // 789 obf: bootstrap.bti._iqx
    private field_2954: unknown[];
    // 789 mapped synthetic member
    private isCharEnabled: boolean;
    // 789 obf: bootstrap.bti._ira
    readonly field_2955: null;

    // 789 obf: bootstrap.bti.<init>
    constructor() {
        this.isKeyEnabled = false;
        this.field_2950 = new Array<unknown>(11);
        this.field_2951 = new Array<unknown>(11);
        this.field_2952 = new Int32Array(11);
        this.field_2953 = null;
        this.field_2954 = new Array<unknown>(11);
        this.isCharEnabled = false;
        this.field_2955 = null;
    }

    // 789 obf: bootstrap.bti._hih
    opKeyEnabled(): boolean {
        return this.isKeyEnabled;
    }

    // 789 obf: bootstrap.bti._irb
    setOpKeyEnabled(arg0: boolean): void {
        this.isKeyEnabled = arg0;
    }

    // 789 obf: bootstrap.bti._ird
    method_2440(): unknown[] {
        return this.field_2950;
    }

    // 789 obf: bootstrap.bti._ire
    method_2441(arg0: unknown[]): void {
        this.field_2950 = arg0;
    }

    // 789 obf: bootstrap.bti._irg
    method_2442(): unknown[] {
        return this.field_2951;
    }

    // 789 obf: bootstrap.bti._irh
    method_2443(arg0: unknown[]): void {
        this.field_2951 = arg0;
    }

    // 789 obf: bootstrap.bti._iri
    method_2444(): Int32Array {
        return this.field_2952;
    }

    // 789 obf: bootstrap.bti._irj
    method_2445(arg0: Int32Array): void {
        this.field_2952 = arg0;
    }

    // 789 obf: bootstrap.bti._irl
    method_2446(): unknown {
        return this.field_2953;
    }

    // 789 obf: bootstrap.bti._irn
    method_2447(arg0: unknown): void {
        this.field_2953 = arg0;
    }

    // 789 obf: bootstrap.bti._irp
    method_2448(): unknown[] {
        return this.field_2954;
    }

    // 789 obf: bootstrap.bti._irq
    method_2449(arg0: unknown[]): void {
        this.field_2954 = arg0;
    }

    // 789 obf: bootstrap.bti._iqy
    opCharEnabled(): boolean {
        return this.isCharEnabled;
    }

    // 789 obf: bootstrap.bti._irr
    setOpCharEnabled(arg0: boolean): void {
        this.isCharEnabled = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
