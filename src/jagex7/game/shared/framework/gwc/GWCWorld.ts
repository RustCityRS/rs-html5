// 783 obf: bootstrap.ga.f
const field_5439 = 1;
// 783 obf: bootstrap.ga.r
const field_5440 = 2;
// 783 obf: bootstrap.ga.h
const field_5441 = 4;
// 783 obf: bootstrap.ga.m
const field_5442 = 8;
// 783 obf: bootstrap.ga.b
const field_5443 = 16;
// 783 obf: bootstrap.ga.q
const field_5444 = 32;
// 783 obf: bootstrap.ga.e
const field_5445 = 64;
// 783 obf: bootstrap.ga.s
const field_5446 = 128;
// 783 obf: bootstrap.ga.d
const field_5447 = 256;
// 783 obf: bootstrap.ga.a
const field_5448 = 512;
// 783 obf: bootstrap.ga.v
const field_5449 = 1024;
// 783 obf: bootstrap.ga.k
const field_5450 = 2048;
// 783 obf: bootstrap.ga.t
const field_5451 = 4096;
// 783 obf: bootstrap.ga.x
const field_5452 = 8192;
// 783 obf: bootstrap.ga.j
const field_5453 = 16384;
// 783 obf: bootstrap.ga.i
const field_5454 = 32768;
// 783 obf: bootstrap.ga.g
const field_5455 = 65536;
// 783 obf: bootstrap.ga.c
const field_5456 = 131072;
// 783 obf: bootstrap.ga.n
const field_5457 = 262144;
// 783 obf: bootstrap.ga.u
const field_5458 = 524288;

// 783 obf: bootstrap.ga
export class GWCWorld {
    // 783 obf: bootstrap.ga._zk
    field_2349: number;
    // 783 obf: bootstrap.ga.location
    location: { countryCode: number; field_2586: unknown };
    // 783 obf: bootstrap.ga.flags
    flags: number;
    // 783 obf: bootstrap.ga._zm
    private readonly locationCode: number;
    // 783 obf: bootstrap.ga._zq
    private readonly locationName: string | undefined;
    // 783 obf: bootstrap.ga._zs
    private readonly worldid: number;
    // 783 obf: bootstrap.ga.activity
    activity: string;
    // 783 obf: bootstrap.ga._zt
    private readonly field_2587: string;
    // 783 obf: bootstrap.ga._zu
    private population: number;

    // 783 obf: bootstrap.ga.<init>
    constructor(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap._vbm
            countryCode: number;
            // 783 obf: bootstrap._bdv
            field_2586: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_2349 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_2587 = arg7;
        this.population = arg8;
    }

    // 783 obf: bootstrap.ga._zv
    getType(): number {
        return this.field_2349;
    }

    // 783 obf: bootstrap.ga._zw
    getLocation(): { countryCode: number; field_2586: unknown } {
        return this.location;
    }

    // 783 obf: bootstrap.ga._zy
    getFlags(): number {
        return this.flags;
    }

    // 783 obf: bootstrap.ga._baa
    method_2120(): number {
        return this.locationCode;
    }

    // 783 obf: bootstrap.ga._bac
    method_2121(): string | undefined {
        return this.locationName;
    }

    // 783 obf: bootstrap.ga._bae
    method_2122(): number {
        return this.worldid;
    }

    // 783 obf: bootstrap.ga._bag
    getActivity(): string {
        return this.activity;
    }

    // 783 obf: bootstrap.ga._bah
    getHost(): string {
        return this.field_2587;
    }

    // 783 obf: bootstrap.ga._bai
    getPopulation(): number {
        return this.population;
    }

    // 783 obf: bootstrap.ga._baj
    getPing(): number {
        return -1;
    }

    // 783 obf: bootstrap.ga._bak
    method_2123(arg0: number): void {
        this.population = arg0;
    }

    // 783 obf: bootstrap.ga._bam
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 783 obf: bootstrap.ga._bao
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_2586;
    }

    // 783 obf: bootstrap.ga._bap
    isMembers(): boolean {
        return (this.flags & field_5439) != 0;
    }

    // 783 obf: bootstrap.ga._baq
    isQuickchat(): boolean {
        return (this.flags & field_5440) != 0;
    }

    // 783 obf: bootstrap.ga._bat
    isPVP(): boolean {
        return (this.flags & field_5441) != 0;
    }

    // 783 obf: bootstrap.ga._bau
    isLootshare(): boolean {
        return (this.flags & field_5442) != 0;
    }

    // 783 obf: bootstrap.ga._bav
    method_2124(): boolean {
        return (this.flags & field_5443) != 0;
    }

    // 783 obf: bootstrap.ga._baw
    method_2125(): boolean {
        return (this.flags & field_5444) != 0;
    }

    // 783 obf: bootstrap.ga._bax
    method_2126(): boolean {
        return (this.flags & field_5445) != 0;
    }

    // 783 obf: bootstrap.ga._bay
    method_2127(): boolean {
        return (this.flags & field_5447) != 0;
    }

    // 783 obf: bootstrap.ga._baz
    method_2128(): boolean {
        return (this.flags & field_5448) != 0;
    }

    // 783 obf: bootstrap.ga._bbb
    method_2129(): boolean {
        return (this.flags & field_5449) != 0;
    }

    // 783 obf: bootstrap.ga._bbd
    method_2130(): boolean {
        return (this.flags & field_5450) != 0;
    }

    // 783 obf: bootstrap.ga._bbf
    method_2131(): boolean {
        return (this.flags & field_5451) != 0;
    }

    // 783 obf: bootstrap.ga._bbg
    method_2132(): boolean {
        return (this.flags & field_5452) != 0;
    }

    // 783 obf: bootstrap.ga._bbi
    method_2133(): boolean {
        return (this.flags & field_5453) != 0;
    }

    // 783 obf: bootstrap.ga._bbj
    method_2134(): boolean {
        return (this.flags & field_5454) != 0;
    }

    // 783 obf: bootstrap.ga._bbl
    method_2135(): boolean {
        return (this.flags & field_5455) != 0;
    }

    // 783 obf: bootstrap.ga._bbm
    method_2136(): boolean {
        return (this.flags & field_5456) != 0;
    }

    // 783 obf: bootstrap.ga._bbn
    method_2137(): boolean {
        return (this.flags & field_5457) != 0;
    }

    // 783 obf: bootstrap.ga._bbo
    method_2138(): boolean {
        return (this.flags & field_5458) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
