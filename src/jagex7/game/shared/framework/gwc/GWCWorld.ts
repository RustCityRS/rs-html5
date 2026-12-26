// 854 obf: bootstrap.bat.g
const field_6038 = 1;
// 854 obf: bootstrap.bat.s
const field_6039 = 2;
// 854 obf: bootstrap.bat.i
const field_6040 = 4;
// 854 obf: bootstrap.bat.n
const field_6041 = 8;
// 854 obf: bootstrap.bat.b
const field_6042 = 16;
// 854 obf: bootstrap.bat.r
const field_6043 = 32;
// 854 obf: bootstrap.bat.e
const field_6044 = 64;
// 854 obf: bootstrap.bat.t
const field_6045 = 128;
// 854 obf: bootstrap.bat.d
const field_6046 = 256;
// 854 obf: bootstrap.bat.a
const field_6047 = 512;
// 854 obf: bootstrap.bat.x
const field_6048 = 1024;
// 854 obf: bootstrap.bat.m
const field_6049 = 2048;
// 854 obf: bootstrap.bat.u
const field_6050 = 4096;
// 854 obf: bootstrap.bat.y
const field_6051 = 8192;
// 854 obf: bootstrap.bat.k
const field_6052 = 16384;
// 854 obf: bootstrap.bat.j
const field_6053 = 32768;
// 854 obf: bootstrap.bat.h
const field_6054 = 65536;
// 854 obf: bootstrap.bat.c
const field_6055 = 131072;
// 854 obf: bootstrap.bat.o
const field_6056 = 262144;
// 854 obf: bootstrap.bat.v
const field_6057 = 524288;

// 854 obf: bootstrap.bat
export class GWCWorld {
    // 854 obf: bootstrap.bat._zy
    field_1695: number;
    // 854 obf: bootstrap.bat.location
    location: { countryCode: number; field_59: unknown };
    // 854 obf: bootstrap.bat.flags
    flags: number;
    // 854 obf: bootstrap.bat._bab
    private readonly locationCode: number;
    // 854 obf: bootstrap.bat._bad
    private readonly locationName: string | undefined;
    // 854 obf: bootstrap.bat._baf
    private readonly worldid: number;
    // 854 obf: bootstrap.bat.activity
    activity: string;
    // 854 obf: bootstrap.bat._bah
    private readonly field_3352: string;
    // 854 obf: bootstrap.bat._bai
    private population: number;

    // 854 obf: bootstrap.bat.<init>
    constructor(
        arg0: number,
        arg1: {
            // 854 obf: bootstrap._wrc
            countryCode: number;
            // 854 obf: bootstrap._bdv
            field_59: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_1695 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_3352 = arg7;
        this.population = arg8;
    }

    // 854 obf: bootstrap.bat._baj
    getType(): number {
        return this.field_1695;
    }

    // 854 obf: bootstrap.bat._bal
    getLocation(): { countryCode: number; field_59: unknown } {
        return this.location;
    }

    // 854 obf: bootstrap.bat._bam
    getFlags(): number {
        return this.flags;
    }

    // 854 obf: bootstrap.bat._ban
    method_2856(): number {
        return this.locationCode;
    }

    // 854 obf: bootstrap.bat._bap
    method_2857(): string | undefined {
        return this.locationName;
    }

    // 854 obf: bootstrap.bat._bat
    method_2858(): number {
        return this.worldid;
    }

    // 854 obf: bootstrap.bat._bav
    getActivity(): string {
        return this.activity;
    }

    // 854 obf: bootstrap.bat._baw
    getHost(): string {
        return this.field_3352;
    }

    // 854 obf: bootstrap.bat._bax
    getPopulation(): number {
        return this.population;
    }

    // 854 obf: bootstrap.bat._bay
    getPing(): number {
        return -1;
    }

    // 854 obf: bootstrap.bat._baz
    method_2859(arg0: number): void {
        this.population = arg0;
    }

    // 854 obf: bootstrap.bat._bbb
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 854 obf: bootstrap.bat._bbd
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_59;
    }

    // 854 obf: bootstrap.bat._bbe
    isMembers(): boolean {
        return (this.flags & field_6038) != 0;
    }

    // 854 obf: bootstrap.bat._bbf
    isQuickchat(): boolean {
        return (this.flags & field_6039) != 0;
    }

    // 854 obf: bootstrap.bat._bbh
    isPVP(): boolean {
        return (this.flags & field_6040) != 0;
    }

    // 854 obf: bootstrap.bat._bbi
    isLootshare(): boolean {
        return (this.flags & field_6041) != 0;
    }

    // 854 obf: bootstrap.bat._bbk
    method_2860(): boolean {
        return (this.flags & field_6042) != 0;
    }

    // 854 obf: bootstrap.bat._bbl
    method_2861(): boolean {
        return (this.flags & field_6043) != 0;
    }

    // 854 obf: bootstrap.bat._bbm
    method_2862(): boolean {
        return (this.flags & field_6044) != 0;
    }

    // 854 obf: bootstrap.bat._bbn
    method_2863(): boolean {
        return (this.flags & field_6046) != 0;
    }

    // 854 obf: bootstrap.bat._bbo
    method_2864(): boolean {
        return (this.flags & field_6047) != 0;
    }

    // 854 obf: bootstrap.bat._bbp
    method_2865(): boolean {
        return (this.flags & field_6048) != 0;
    }

    // 854 obf: bootstrap.bat._bbq
    method_2866(): boolean {
        return (this.flags & field_6049) != 0;
    }

    // 854 obf: bootstrap.bat._bbs
    method_2867(): boolean {
        return (this.flags & field_6050) != 0;
    }

    // 854 obf: bootstrap.bat._bbt
    method_2868(): boolean {
        return (this.flags & field_6051) != 0;
    }

    // 854 obf: bootstrap.bat._bbv
    method_2869(): boolean {
        return (this.flags & field_6052) != 0;
    }

    // 854 obf: bootstrap.bat._bbw
    method_2870(): boolean {
        return (this.flags & field_6053) != 0;
    }

    // 854 obf: bootstrap.bat._bbx
    method_2871(): boolean {
        return (this.flags & field_6054) != 0;
    }

    // 854 obf: bootstrap.bat._bby
    method_2872(): boolean {
        return (this.flags & field_6055) != 0;
    }

    // 854 obf: bootstrap.bat._bbz
    method_2873(): boolean {
        return (this.flags & field_6056) != 0;
    }

    // 854 obf: bootstrap.bat._bca
    method_2874(): boolean {
        return (this.flags & field_6057) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
