// 831 obf: bootstrap.bqa
export class ClanChannelUser {
    // 831 obf: bootstrap.bqa._bep
    field_2258: string;
    // 831 obf: bootstrap.bqa._bew
    field_3060: unknown;
    // 831 obf: bootstrap.bqa._cql
    worldId: number;
    // 831 obf: bootstrap.bqa._jam
    readonly field_3061: number;
    // 831 obf: bootstrap.bqa._jaq
    field_3062: unknown;
    // 831 obf: bootstrap.bqa._ben
    field_550: unknown;

    // 831 obf: bootstrap.bqa.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4?: boolean);
    // 831 obf: bootstrap.bqa.<init>
    constructor(arg0: string, arg1: unknown, arg2: number, arg3: number, arg4?: unknown) {
        this.field_2258 = arg0;
        this.field_3060 = arg1;
        this.worldId = arg2;
        this.field_3061 = arg3;
        this.field_3062 = arg4;
    }

    // 831 obf: bootstrap.bqa._fiv
    getDisplayName(): string {
        return this.field_2258;
    }

    // 831 obf: bootstrap.bqa._ore
    getWorldID(): number {
        return this.worldId;
    }

    // 831 obf: bootstrap.bqa._lng
    method_2600(): unknown {
        return this.field_3060;
    }

    // 831 obf: bootstrap.bqa._wex
    method_2601(): number {
        return this.field_3061;
    }

    // 831 obf: bootstrap.bqa._wey
    method_2602(): unknown {
        return this.field_3062;
    }

    // 831 obf: bootstrap.bqa._wfa
    method_2603(arg0: unknown, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_3060 = arg0;
        this.worldId = arg1;
        this.field_550 = arg2;
        this.field_2258 = arg3;
        this.field_3062 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
