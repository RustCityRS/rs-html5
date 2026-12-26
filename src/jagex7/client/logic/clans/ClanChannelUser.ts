// 822 obf: bootstrap.bdp
export class ClanChannelUser {
    // 822 obf: bootstrap.bdp._beb
    field_1656: string;
    // 822 obf: bootstrap.bdp._bei
    field_2855: unknown;
    // 822 obf: bootstrap.bdp._cpq
    worldId: number;
    // 822 obf: bootstrap.bdp._ius
    readonly field_2856: number;
    // 822 obf: bootstrap.bdp._iuv
    field_2857: unknown;
    // 822 obf: bootstrap.bdp._bea
    field_1004: unknown;

    // 822 obf: bootstrap.bdp.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4?: boolean);
    // 822 obf: bootstrap.bdp.<init>
    constructor(arg0: string, arg1: unknown, arg2: number, arg3: number, arg4?: unknown) {
        this.field_1656 = arg0;
        this.field_2855 = arg1;
        this.worldId = arg2;
        this.field_2856 = arg3;
        this.field_2857 = arg4;
    }

    // 822 obf: bootstrap.bdp._fif
    getDisplayName(): string {
        return this.field_1656;
    }

    // 822 obf: bootstrap.bdp._okr
    getWorldID(): number {
        return this.worldId;
    }

    // 822 obf: bootstrap.bdp._lhg
    method_2191(): unknown {
        return this.field_2855;
    }

    // 822 obf: bootstrap.bdp._vus
    method_2339(): number {
        return this.field_2856;
    }

    // 822 obf: bootstrap.bdp._vuu
    method_2340(): unknown {
        return this.field_2857;
    }

    // 822 obf: bootstrap.bdp._vuw
    method_2341(arg0: unknown, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_2855 = arg0;
        this.worldId = arg1;
        this.field_1004 = arg2;
        this.field_1656 = arg3;
        this.field_2857 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
