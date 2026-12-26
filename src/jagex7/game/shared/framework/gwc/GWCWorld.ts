// 780 obf: bootstrap.bj.f
const field_6189 = 1;
// 780 obf: bootstrap.bj.q
const field_6190 = 2;
// 780 obf: bootstrap.bj.h
const field_6191 = 4;
// 780 obf: bootstrap.bj.m
const field_6192 = 8;
// 780 obf: bootstrap.bj.b
const field_6193 = 16;
// 780 obf: bootstrap.bj.p
const field_6194 = 32;
// 780 obf: bootstrap.bj.e
const field_6195 = 64;
// 780 obf: bootstrap.bj.r
const field_6196 = 128;
// 780 obf: bootstrap.bj.d
const field_6197 = 256;
// 780 obf: bootstrap.bj.a
const field_6198 = 512;
// 780 obf: bootstrap.bj.u
const field_6199 = 1024;
// 780 obf: bootstrap.bj.k
const field_6200 = 2048;
// 780 obf: bootstrap.bj.s
const field_6201 = 4096;
// 780 obf: bootstrap.bj.v
const field_6202 = 8192;
// 780 obf: bootstrap.bj.j
const field_6203 = 16384;
// 780 obf: bootstrap.bj.i
const field_6204 = 32768;
// 780 obf: bootstrap.bj.g
const field_6205 = 65536;
// 780 obf: bootstrap.bj.c
const field_6206 = 131072;
// 780 obf: bootstrap.bj.n
const field_6207 = 262144;
// 780 obf: bootstrap.bj.t
const field_6208 = 524288;

// 780 obf: bootstrap.bj
export class GWCWorld {
    // 780 obf: bootstrap.bj._zs
    field_1495: number;
    // 780 obf: bootstrap.bj.location
    location: { countryCode: number; field_3144: unknown };
    // 780 obf: bootstrap.bj.flags
    flags: number;
    // 780 obf: bootstrap.bj._zu
    private readonly locationCode: number;
    // 780 obf: bootstrap.bj._zw
    private readonly locationName: string | undefined;
    // 780 obf: bootstrap.bj._zy
    private readonly worldid: number;
    // 780 obf: bootstrap.bj.activity
    activity: string;
    // 780 obf: bootstrap.bj._bab
    private readonly field_3829: string;
    // 780 obf: bootstrap.bj._bac
    private population: number;

    // 780 obf: bootstrap.bj.<init>
    constructor(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._vah
            countryCode: number;
            // 780 obf: bootstrap._bee
            field_3144: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_1495 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_3829 = arg7;
        this.population = arg8;
    }

    // 780 obf: bootstrap.bj._bad
    getType(): number {
        return this.field_1495;
    }

    // 780 obf: bootstrap.bj._bae
    getLocation(): { countryCode: number; field_3144: unknown } {
        return this.location;
    }

    // 780 obf: bootstrap.bj._baf
    getFlags(): number {
        return this.flags;
    }

    // 780 obf: bootstrap.bj._bag
    method_3518(): number {
        return this.locationCode;
    }

    // 780 obf: bootstrap.bj._bai
    method_3519(): string | undefined {
        return this.locationName;
    }

    // 780 obf: bootstrap.bj._bak
    method_3520(): number {
        return this.worldid;
    }

    // 780 obf: bootstrap.bj._bam
    getActivity(): string {
        return this.activity;
    }

    // 780 obf: bootstrap.bj._ban
    getHost(): string {
        return this.field_3829;
    }

    // 780 obf: bootstrap.bj._bap
    getPopulation(): number {
        return this.population;
    }

    // 780 obf: bootstrap.bj._bat
    getPing(): number {
        return -1;
    }

    // 780 obf: bootstrap.bj._bau
    method_3521(arg0: number): void {
        this.population = arg0;
    }

    // 780 obf: bootstrap.bj._bav
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 780 obf: bootstrap.bj._bax
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_3144;
    }

    // 780 obf: bootstrap.bj._baz
    isMembers(): boolean {
        return (this.flags & field_6189) != 0;
    }

    // 780 obf: bootstrap.bj._bbb
    isQuickchat(): boolean {
        return (this.flags & field_6190) != 0;
    }

    // 780 obf: bootstrap.bj._bbc
    isPVP(): boolean {
        return (this.flags & field_6191) != 0;
    }

    // 780 obf: bootstrap.bj._bbd
    isLootshare(): boolean {
        return (this.flags & field_6192) != 0;
    }

    // 780 obf: bootstrap.bj._bbe
    method_3522(): boolean {
        return (this.flags & field_6193) != 0;
    }

    // 780 obf: bootstrap.bj._bbg
    method_3523(): boolean {
        return (this.flags & field_6194) != 0;
    }

    // 780 obf: bootstrap.bj._bbi
    method_3524(): boolean {
        return (this.flags & field_6195) != 0;
    }

    // 780 obf: bootstrap.bj._bbk
    method_3525(): boolean {
        return (this.flags & field_6197) != 0;
    }

    // 780 obf: bootstrap.bj._bbl
    method_3526(): boolean {
        return (this.flags & field_6198) != 0;
    }

    // 780 obf: bootstrap.bj._bbn
    method_3527(): boolean {
        return (this.flags & field_6199) != 0;
    }

    // 780 obf: bootstrap.bj._bbp
    method_3528(): boolean {
        return (this.flags & field_6200) != 0;
    }

    // 780 obf: bootstrap.bj._bbr
    method_3529(): boolean {
        return (this.flags & field_6201) != 0;
    }

    // 780 obf: bootstrap.bj._bbt
    method_3530(): boolean {
        return (this.flags & field_6202) != 0;
    }

    // 780 obf: bootstrap.bj._bbv
    method_3531(): boolean {
        return (this.flags & field_6203) != 0;
    }

    // 780 obf: bootstrap.bj._bbx
    method_3532(): boolean {
        return (this.flags & field_6204) != 0;
    }

    // 780 obf: bootstrap.bj._bby
    method_3533(): boolean {
        return (this.flags & field_6205) != 0;
    }

    // 780 obf: bootstrap.bj._bca
    method_3534(): boolean {
        return (this.flags & field_6206) != 0;
    }

    // 780 obf: bootstrap.bj._bcc
    method_3535(): boolean {
        return (this.flags & field_6207) != 0;
    }

    // 780 obf: bootstrap.bj._bcd
    method_3536(): boolean {
        return (this.flags & field_6208) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
