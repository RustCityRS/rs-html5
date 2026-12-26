// 855 obf: bootstrap.bld.g
const field_6114 = 1;
// 855 obf: bootstrap.bld.s
const field_6115 = 2;
// 855 obf: bootstrap.bld.i
const field_6116 = 4;
// 855 obf: bootstrap.bld.n
const field_6117 = 8;
// 855 obf: bootstrap.bld.b
const field_6118 = 16;
// 855 obf: bootstrap.bld.r
const field_6119 = 32;
// 855 obf: bootstrap.bld.e
const field_6120 = 64;
// 855 obf: bootstrap.bld.t
const field_6121 = 128;
// 855 obf: bootstrap.bld.d
const field_6122 = 256;
// 855 obf: bootstrap.bld.a
const field_6123 = 512;
// 855 obf: bootstrap.bld.x
const field_6124 = 1024;
// 855 obf: bootstrap.bld.m
const field_6125 = 2048;
// 855 obf: bootstrap.bld.u
const field_6126 = 4096;
// 855 obf: bootstrap.bld.y
const field_6127 = 8192;
// 855 obf: bootstrap.bld.k
const field_6128 = 16384;
// 855 obf: bootstrap.bld.j
const field_6129 = 32768;
// 855 obf: bootstrap.bld.h
const field_6130 = 65536;
// 855 obf: bootstrap.bld.c
const field_6131 = 131072;
// 855 obf: bootstrap.bld.o
const field_6132 = 262144;
// 855 obf: bootstrap.bld.v
const field_6133 = 524288;

// 855 obf: bootstrap.bld
export class GWCWorld {
    // 855 obf: bootstrap.bld._zt
    field_2112: number;
    // 855 obf: bootstrap.bld.location
    location: { countryCode: number; field_2734: unknown };
    // 855 obf: bootstrap.bld.flags
    flags: number;
    // 855 obf: bootstrap.bld._zv
    private readonly locationCode: number;
    // 855 obf: bootstrap.bld._zw
    private readonly locationName: string | undefined;
    // 855 obf: bootstrap.bld._zy
    private readonly worldid: number;
    // 855 obf: bootstrap.bld.activity
    activity: string;
    // 855 obf: bootstrap.bld._baa
    private readonly field_3466: string;
    // 855 obf: bootstrap.bld._bac
    private population: number;

    // 855 obf: bootstrap.bld.<init>
    constructor(
        arg0: number,
        arg1: {
            // 855 obf: bootstrap._wqz
            countryCode: number;
            // 855 obf: bootstrap._bds
            field_2734: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_2112 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_3466 = arg7;
        this.population = arg8;
    }

    // 855 obf: bootstrap.bld._bae
    getType(): number {
        return this.field_2112;
    }

    // 855 obf: bootstrap.bld._baf
    getLocation(): { countryCode: number; field_2734: unknown } {
        return this.location;
    }

    // 855 obf: bootstrap.bld._bag
    getFlags(): number {
        return this.flags;
    }

    // 855 obf: bootstrap.bld._bah
    method_3351(): number {
        return this.locationCode;
    }

    // 855 obf: bootstrap.bld._bai
    method_3352(): string | undefined {
        return this.locationName;
    }

    // 855 obf: bootstrap.bld._bak
    method_3353(): number {
        return this.worldid;
    }

    // 855 obf: bootstrap.bld._bal
    getActivity(): string {
        return this.activity;
    }

    // 855 obf: bootstrap.bld._bam
    getHost(): string {
        return this.field_3466;
    }

    // 855 obf: bootstrap.bld._ban
    getPopulation(): number {
        return this.population;
    }

    // 855 obf: bootstrap.bld._bao
    getPing(): number {
        return -1;
    }

    // 855 obf: bootstrap.bld._baq
    method_3354(arg0: number): void {
        this.population = arg0;
    }

    // 855 obf: bootstrap.bld._bat
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 855 obf: bootstrap.bld._bav
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_2734;
    }

    // 855 obf: bootstrap.bld._baw
    isMembers(): boolean {
        return (this.flags & field_6114) != 0;
    }

    // 855 obf: bootstrap.bld._bay
    isQuickchat(): boolean {
        return (this.flags & field_6115) != 0;
    }

    // 855 obf: bootstrap.bld._baz
    isPVP(): boolean {
        return (this.flags & field_6116) != 0;
    }

    // 855 obf: bootstrap.bld._bba
    isLootshare(): boolean {
        return (this.flags & field_6117) != 0;
    }

    // 855 obf: bootstrap.bld._bbb
    method_3355(): boolean {
        return (this.flags & field_6118) != 0;
    }

    // 855 obf: bootstrap.bld._bbd
    method_3356(): boolean {
        return (this.flags & field_6119) != 0;
    }

    // 855 obf: bootstrap.bld._bbf
    method_3357(): boolean {
        return (this.flags & field_6120) != 0;
    }

    // 855 obf: bootstrap.bld._bbh
    method_3358(): boolean {
        return (this.flags & field_6122) != 0;
    }

    // 855 obf: bootstrap.bld._bbj
    method_3359(): boolean {
        return (this.flags & field_6123) != 0;
    }

    // 855 obf: bootstrap.bld._bbk
    method_3360(): boolean {
        return (this.flags & field_6124) != 0;
    }

    // 855 obf: bootstrap.bld._bbl
    method_3361(): boolean {
        return (this.flags & field_6125) != 0;
    }

    // 855 obf: bootstrap.bld._bbn
    method_3362(): boolean {
        return (this.flags & field_6126) != 0;
    }

    // 855 obf: bootstrap.bld._bbp
    method_3363(): boolean {
        return (this.flags & field_6127) != 0;
    }

    // 855 obf: bootstrap.bld._bbq
    method_3364(): boolean {
        return (this.flags & field_6128) != 0;
    }

    // 855 obf: bootstrap.bld._bbs
    method_3365(): boolean {
        return (this.flags & field_6129) != 0;
    }

    // 855 obf: bootstrap.bld._bbt
    method_3366(): boolean {
        return (this.flags & field_6130) != 0;
    }

    // 855 obf: bootstrap.bld._bbu
    method_3367(): boolean {
        return (this.flags & field_6131) != 0;
    }

    // 855 obf: bootstrap.bld._bbv
    method_3368(): boolean {
        return (this.flags & field_6132) != 0;
    }

    // 855 obf: bootstrap.bld._bbx
    method_3369(): boolean {
        return (this.flags & field_6133) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
