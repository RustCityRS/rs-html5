// 783 obf: bootstrap.je
export class ClanChannelUser {
    // 783 obf: bootstrap.je._bdv
    field_2586: string;
    // 783 obf: bootstrap.je._bea
    field_3265: unknown;
    // 783 obf: bootstrap.je._cny
    worldId: number;
    // 783 obf: bootstrap.je._inx
    readonly field_3266: number;
    // 783 obf: bootstrap.je._iob
    field_3262: unknown;
    // 783 obf: bootstrap.je._bdt
    field_515: unknown;

    // 783 obf: bootstrap.je.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4?: boolean);
    // 783 obf: bootstrap.je.<init>
    constructor(arg0: string, arg1: unknown, arg2: number, arg3: number, arg4?: unknown) {
        this.field_2586 = arg0;
        this.field_3265 = arg1;
        this.worldId = arg2;
        this.field_3266 = arg3;
        this.field_3262 = arg4;
    }

    // 783 obf: bootstrap.je._ifb
    getDisplayName(): string {
        return this.field_2586;
    }

    // 783 obf: bootstrap.je._nvr
    getWorldID(): number {
        return this.worldId;
    }

    // 783 obf: bootstrap.je._kyk
    method_2908(): unknown {
        return this.field_3265;
    }

    // 783 obf: bootstrap.je._ute
    method_2909(): number {
        return this.field_3266;
    }

    // 783 obf: bootstrap.je._utg
    method_2910(): unknown {
        return this.field_3262;
    }

    // 783 obf: bootstrap.je._uti
    method_2911(arg0: unknown, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_3265 = arg0;
        this.worldId = arg1;
        this.field_515 = arg2;
        this.field_2586 = arg3;
        this.field_3262 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
