// 789 obf: bootstrap.qq
export class ClanChannelUser {
    // 789 obf: bootstrap.qq._bdm
    field_1709: string;
    // 789 obf: bootstrap.qq._bds
    field_2727: unknown;
    // 789 obf: bootstrap.qq._cpd
    worldId: number;
    // 789 obf: bootstrap.qq._ipp
    readonly field_2728: number;
    // 789 obf: bootstrap.qq._ipt
    field_2735: unknown;
    // 789 obf: bootstrap.qq._bdl
    field_762: unknown;

    // 789 obf: bootstrap.qq.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4?: boolean);
    // 789 obf: bootstrap.qq.<init>
    constructor(arg0: string, arg1: unknown, arg2: number, arg3: number, arg4?: unknown) {
        this.field_1709 = arg0;
        this.field_2727 = arg1;
        this.worldId = arg2;
        this.field_2728 = arg3;
        this.field_2735 = arg4;
    }

    // 789 obf: bootstrap.qq._ihc
    getDisplayName(): string {
        return this.field_1709;
    }

    // 789 obf: bootstrap.qq._ode
    getWorldID(): number {
        return this.worldId;
    }

    // 789 obf: bootstrap.qq._lcv
    method_2323(): unknown {
        return this.field_2727;
    }

    // 789 obf: bootstrap.qq._vfl
    method_2324(): number {
        return this.field_2728;
    }

    // 789 obf: bootstrap.qq._vfm
    method_2325(): unknown {
        return this.field_2735;
    }

    // 789 obf: bootstrap.qq._vfn
    method_2319(arg0: unknown, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_2727 = arg0;
        this.worldId = arg1;
        this.field_762 = arg2;
        this.field_1709 = arg3;
        this.field_2735 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
