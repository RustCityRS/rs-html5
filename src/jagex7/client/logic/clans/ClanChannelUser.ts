// 858 obf: bootstrap.bfx
export class ClanChannelUser {
    // 858 obf: bootstrap.bfx._bef
    field_1587: string;
    // 858 obf: bootstrap.bfx._ben
    field_1787: unknown;
    // 858 obf: bootstrap.bfx._cqg
    worldId: number;
    // 858 obf: bootstrap.bfx._iyk
    readonly field_2168: number;
    // 858 obf: bootstrap.bfx._iyn
    field_2169: unknown;
    // 858 obf: bootstrap.bfx._bee
    field_914: unknown;

    // 858 obf: bootstrap.bfx.<init>
    constructor(arg0: string, arg1: number, arg2: number, arg3: number, arg4?: boolean);
    // 858 obf: bootstrap.bfx.<init>
    constructor(arg0: string, arg1: unknown, arg2: number, arg3: number, arg4?: unknown) {
        this.field_1587 = arg0;
        this.field_1787 = arg1;
        this.worldId = arg2;
        this.field_2168 = arg3;
        this.field_2169 = arg4;
    }

    // 858 obf: bootstrap.bfx._fey
    getDisplayName(): string {
        return this.field_1587;
    }

    // 858 obf: bootstrap.bfx._oqf
    getWorldID(): number {
        return this.worldId;
    }

    // 858 obf: bootstrap.bfx._lly
    getRank(): unknown {
        return this.field_1787;
    }

    // 858 obf: bootstrap.bfx._whh
    method_2668(): number {
        return this.field_2168;
    }

    // 858 obf: bootstrap.bfx._whj
    method_2669(): unknown {
        return this.field_2169;
    }

    // 858 obf: bootstrap.bfx._whk
    method_2670(arg0: unknown, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_1787 = arg0;
        this.worldId = arg1;
        this.field_914 = arg2;
        this.field_1587 = arg3;
        this.field_2169 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
