// 854 obf: bootstrap.bed
export class ClanChannelUser {
    // 854 obf: bootstrap.bed._bdv
    field_59: string;
    // 854 obf: bootstrap.bed._bec
    field_60: unknown;
    // 854 obf: bootstrap.bed._cpz
    worldId: number;
    // 854 obf: bootstrap.bed._iyh
    readonly field_61: number;
    // 854 obf: bootstrap.bed._iyk
    field_69: unknown;
    // 854 obf: bootstrap.bed._bdu
    field_68: unknown;

    // 854 obf: bootstrap.bed.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4?: boolean);
    // 854 obf: bootstrap.bed.<init>
    constructor(arg0: string, arg1: unknown, arg2: number, arg3: number, arg4?: unknown) {
        this.field_59 = arg0;
        this.field_60 = arg1;
        this.worldId = arg2;
        this.field_61 = arg3;
        this.field_69 = arg4;
    }

    // 854 obf: bootstrap.bed._ffs
    getDisplayName(): string {
        return this.field_59;
    }

    // 854 obf: bootstrap.bed._oqb
    getWorldID(): number {
        return this.worldId;
    }

    // 854 obf: bootstrap.bed._lmd
    method_2821(): unknown {
        return this.field_60;
    }

    // 854 obf: bootstrap.bed._wid
    method_3980(): number {
        return this.field_61;
    }

    // 854 obf: bootstrap.bed._wie
    method_3981(): unknown {
        return this.field_69;
    }

    // 854 obf: bootstrap.bed._wig
    method_107(arg0: unknown, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_60 = arg0;
        this.worldId = arg1;
        this.field_68 = arg2;
        this.field_59 = arg3;
        this.field_69 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
