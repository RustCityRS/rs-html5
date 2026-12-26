// 858 obf: bootstrap.bed.g
const field_4873 = 1;
// 858 obf: bootstrap.bed.s
const field_4874 = 2;
// 858 obf: bootstrap.bed.i
const field_4875 = 4;
// 858 obf: bootstrap.bed.n
const field_4876 = 8;
// 858 obf: bootstrap.bed.b
const field_4877 = 16;
// 858 obf: bootstrap.bed.r
const field_4878 = 32;
// 858 obf: bootstrap.bed.e
const field_4879 = 64;
// 858 obf: bootstrap.bed.t
const field_4880 = 128;
// 858 obf: bootstrap.bed.d
const field_4881 = 256;
// 858 obf: bootstrap.bed.a
const field_4882 = 512;
// 858 obf: bootstrap.bed.x
const field_4883 = 1024;
// 858 obf: bootstrap.bed.m
const field_4884 = 2048;
// 858 obf: bootstrap.bed.u
const field_4885 = 4096;
// 858 obf: bootstrap.bed.y
const field_4886 = 8192;
// 858 obf: bootstrap.bed.k
const field_4887 = 16384;
// 858 obf: bootstrap.bed.j
const field_4888 = 32768;
// 858 obf: bootstrap.bed.h
const field_4889 = 65536;
// 858 obf: bootstrap.bed.c
const field_4890 = 131072;
// 858 obf: bootstrap.bed.o
const field_4891 = 262144;
// 858 obf: bootstrap.bed.v
const field_4892 = 524288;

// 858 obf: bootstrap.bed
export class GWCWorld {
    // 858 obf: bootstrap.bed._zw
    field_1126: number;
    // 858 obf: bootstrap.bed.location
    location: { countryCode: number; field_1587: unknown };
    // 858 obf: bootstrap.bed.flags
    flags: number;
    // 858 obf: bootstrap.bed._zx
    private readonly locationCode: number;
    // 858 obf: bootstrap.bed._baa
    private readonly locationName: unknown;
    // 858 obf: bootstrap.bed._bab
    private readonly worldid: number;
    // 858 obf: bootstrap.bed.activity
    activity: string;
    // 858 obf: bootstrap.bed._bac
    private readonly field_2274: string;
    // 858 obf: bootstrap.bed._bae
    private population: number;

    // 858 obf: bootstrap.bed.<init>
    constructor(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap._wqj
            countryCode: number;
            // 858 obf: bootstrap._bef
            field_1587: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    );
    // 858 obf: bootstrap.bed.<init>
    constructor(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap._wqj
            countryCode: number;
            // 858 obf: bootstrap._bef
            field_1587: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_1126 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_2274 = arg7;
        this.population = arg8;
    }

    // 858 obf: bootstrap.bed._baf
    getType(): number {
        return this.field_1126;
    }

    // 858 obf: bootstrap.bed._bah
    getLocation(): { countryCode: number; field_1587: unknown } {
        return this.location;
    }

    // 858 obf: bootstrap.bed._baj
    getFlags(): number {
        return this.flags;
    }

    // 858 obf: bootstrap.bed._bak
    method_2716(): number {
        return this.locationCode;
    }

    // 858 obf: bootstrap.bed._bam
    method_2717(): unknown {
        return this.locationName;
    }

    // 858 obf: bootstrap.bed._bao
    method_2583(): number {
        return this.worldid;
    }

    // 858 obf: bootstrap.bed._bap
    getActivity(): string {
        return this.activity;
    }

    // 858 obf: bootstrap.bed._baq
    getHost(): string {
        return this.field_2274;
    }

    // 858 obf: bootstrap.bed._bau
    getPopulation(): number {
        return this.population;
    }

    // 858 obf: bootstrap.bed._bav
    getPing(): number {
        return -1;
    }

    // 858 obf: bootstrap.bed._bax
    setPopulation(arg0: number): void {
        this.population = arg0;
    }

    // 858 obf: bootstrap.bed._bay
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 858 obf: bootstrap.bed._baz
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_1587;
    }

    // 858 obf: bootstrap.bed._bba
    isMembers(): boolean {
        return (this.flags & field_4873) != 0;
    }

    // 858 obf: bootstrap.bed._bbc
    isQuickchat(): boolean {
        return (this.flags & field_4874) != 0;
    }

    // 858 obf: bootstrap.bed._bbe
    isPVP(): boolean {
        return (this.flags & field_4875) != 0;
    }

    // 858 obf: bootstrap.bed._bbf
    isLootshare(): boolean {
        return (this.flags & field_4876) != 0;
    }

    // 858 obf: bootstrap.bed._bbg
    method_2718(): boolean {
        return (this.flags & field_4877) != 0;
    }

    // 858 obf: bootstrap.bed._bbi
    method_2719(): boolean {
        return (this.flags & field_4878) != 0;
    }

    // 858 obf: bootstrap.bed._bbj
    method_2720(): boolean {
        return (this.flags & field_4879) != 0;
    }

    // 858 obf: bootstrap.bed._bbk
    method_2721(): boolean {
        return (this.flags & field_4881) != 0;
    }

    // 858 obf: bootstrap.bed._bbm
    method_2722(): boolean {
        return (this.flags & field_4882) != 0;
    }

    // 858 obf: bootstrap.bed._bbo
    method_2723(): boolean {
        return (this.flags & field_4883) != 0;
    }

    // 858 obf: bootstrap.bed._bbq
    method_2724(): boolean {
        return (this.flags & field_4884) != 0;
    }

    // 858 obf: bootstrap.bed._bbs
    method_2725(): boolean {
        return (this.flags & field_4885) != 0;
    }

    // 858 obf: bootstrap.bed._bbt
    method_2726(): boolean {
        return (this.flags & field_4886) != 0;
    }

    // 858 obf: bootstrap.bed._bbu
    method_2727(): boolean {
        return (this.flags & field_4887) != 0;
    }

    // 858 obf: bootstrap.bed._bbw
    method_2728(): boolean {
        return (this.flags & field_4888) != 0;
    }

    // 858 obf: bootstrap.bed._bbx
    method_2729(): boolean {
        return (this.flags & field_4889) != 0;
    }

    // 858 obf: bootstrap.bed._bbz
    method_2730(): boolean {
        return (this.flags & field_4890) != 0;
    }

    // 858 obf: bootstrap.bed._bca
    method_2731(): boolean {
        return (this.flags & field_4891) != 0;
    }

    // 858 obf: bootstrap.bed._bcb
    method_2732(): boolean {
        return (this.flags & field_4892) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
