// 780 obf: bootstrap.kb
export class ClanChannelUser {
    // 780 obf: bootstrap.kb._bee
    field_3144: string;
    // 780 obf: bootstrap.kb._bek
    field_3145: number;
    // 780 obf: bootstrap.kb._com
    worldId: number;
    // 780 obf: bootstrap.kb._ioa
    readonly field_3146: number;
    // 780 obf: bootstrap.kb._ioe
    field_3147: unknown;
    // 780 obf: bootstrap.kb._bec
    field_662: unknown;

    // 780 obf: bootstrap.kb.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4?: boolean);
    // 780 obf: bootstrap.kb.<init>
    constructor(arg0: string, arg1: number, arg2: number, arg3: number, arg4?: unknown) {
        this.field_3144 = arg0;
        this.field_3145 = arg1;
        this.worldId = arg2;
        this.field_3146 = arg3;
        this.field_3147 = arg4;
    }

    // 780 obf: bootstrap.kb._ift
    getDisplayName(): string {
        return this.field_3144;
    }

    // 780 obf: bootstrap.kb._nwa
    getWorldID(): number {
        return this.worldId;
    }

    // 780 obf: bootstrap.kb._kza
    method_2804(): number {
        return this.field_3145;
    }

    // 780 obf: bootstrap.kb._ury
    method_2805(): number {
        return this.field_3146;
    }

    // 780 obf: bootstrap.kb._usa
    method_2806(): unknown {
        return this.field_3147;
    }

    // 780 obf: bootstrap.kb._usc
    method_2807(arg0: number, arg1: number, arg2: unknown, arg3: string, arg4: unknown): void {
        this.field_3145 = arg0;
        this.worldId = arg1;
        this.field_662 = arg2;
        this.field_3144 = arg3;
        this.field_3147 = arg4;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
