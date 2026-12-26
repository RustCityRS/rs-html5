// 855 obf: bootstrap.bvd
export class ClanChannelUser {
    // 855 obf: bootstrap.bvd._bds
    field_2734: string;
    // 855 obf: bootstrap.bvd._bdx
    field_2751: unknown;
    // 855 obf: bootstrap.bvd._cph
    worldId: number;
    // 855 obf: bootstrap.bvd._iyh
    readonly field_3587: number;
    // 855 obf: bootstrap.bvd._iyk
    field_3593: unknown;
    // 855 obf: bootstrap.bvd._bdq
    field_429: unknown;

    // 855 obf: bootstrap.bvd.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4?: boolean);
    // 855 obf: bootstrap.bvd.<init>
    constructor(arg0: string, arg1: unknown, arg2: number, arg3: number, arg4?: unknown) {
        this.field_2734 = arg0;
        this.field_2751 = arg1;
        this.worldId = arg2;
        this.field_3587 = arg3;
        this.field_3593 = arg4;
    }

    // 855 obf: bootstrap.bvd._ffa
    getDisplayName(): string {
        return this.field_2734;
    }

    // 855 obf: bootstrap.bvd._orm
    getWorldID(): number {
        return this.worldId;
    }

    // 855 obf: bootstrap.bvd._lmj
    method_3503(): unknown {
        return this.field_2751;
    }

    // 855 obf: bootstrap.bvd._whp
    method_3504(): number {
        return this.field_3587;
    }

    // 855 obf: bootstrap.bvd._whr
    method_3505(): unknown {
        return this.field_3593;
    }

    // 855 obf: bootstrap.bvd._wht
    method_3501(arg0: unknown, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_2751 = arg0;
        this.worldId = arg1;
        this.field_429 = arg2;
        this.field_2734 = arg3;
        this.field_3593 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
