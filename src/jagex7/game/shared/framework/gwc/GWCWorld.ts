// 789 obf: bootstrap.bei.f
const field_6627 = 1;
// 789 obf: bootstrap.bei.r
const field_6628 = 2;
// 789 obf: bootstrap.bei.h
const field_6629 = 4;
// 789 obf: bootstrap.bei.m
const field_6630 = 8;
// 789 obf: bootstrap.bei.b
const field_6631 = 16;
// 789 obf: bootstrap.bei.q
const field_6632 = 32;
// 789 obf: bootstrap.bei.e
const field_6633 = 64;
// 789 obf: bootstrap.bei.s
const field_6634 = 128;
// 789 obf: bootstrap.bei.d
const field_6635 = 256;
// 789 obf: bootstrap.bei.a
const field_6636 = 512;
// 789 obf: bootstrap.bei.v
const field_6637 = 1024;
// 789 obf: bootstrap.bei.k
const field_6638 = 2048;
// 789 obf: bootstrap.bei.t
const field_6639 = 4096;
// 789 obf: bootstrap.bei.x
const field_6640 = 8192;
// 789 obf: bootstrap.bei.j
const field_6641 = 16384;
// 789 obf: bootstrap.bei.i
const field_6642 = 32768;
// 789 obf: bootstrap.bei.g
const field_6643 = 65536;
// 789 obf: bootstrap.bei.c
const field_6644 = 131072;
// 789 obf: bootstrap.bei.n
const field_6645 = 262144;
// 789 obf: bootstrap.bei.u
const field_6646 = 524288;

// 789 obf: bootstrap.bei
export class GWCWorld {
    // 789 obf: bootstrap.bei._zg
    field_2516: number;
    // 789 obf: bootstrap.bei.location
    location: { countryCode: number; field_1709: unknown };
    // 789 obf: bootstrap.bei.flags
    flags: number;
    // 789 obf: bootstrap.bei._zh
    private readonly locationCode: number;
    // 789 obf: bootstrap.bei._zi
    private readonly locationName: string | undefined;
    // 789 obf: bootstrap.bei._zk
    private readonly worldid: number;
    // 789 obf: bootstrap.bei.activity
    activity: string;
    // 789 obf: bootstrap.bei._zl
    private readonly field_4170: string;
    // 789 obf: bootstrap.bei._zm
    private population: number;

    // 789 obf: bootstrap.bei.<init>
    constructor(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap._vnz
            countryCode: number;
            // 789 obf: bootstrap._bdm
            field_1709: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_2516 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_4170 = arg7;
        this.population = arg8;
    }

    // 789 obf: bootstrap.bei._zp
    getType(): number {
        return this.field_2516;
    }

    // 789 obf: bootstrap.bei._zq
    getLocation(): { countryCode: number; field_1709: unknown } {
        return this.location;
    }

    // 789 obf: bootstrap.bei._zr
    getFlags(): number {
        return this.flags;
    }

    // 789 obf: bootstrap.bei._zs
    method_3899(): number {
        return this.locationCode;
    }

    // 789 obf: bootstrap.bei._zu
    method_3900(): string | undefined {
        return this.locationName;
    }

    // 789 obf: bootstrap.bei._zw
    method_3856(): number {
        return this.worldid;
    }

    // 789 obf: bootstrap.bei._zy
    getActivity(): string {
        return this.activity;
    }

    // 789 obf: bootstrap.bei._baa
    getHost(): string {
        return this.field_4170;
    }

    // 789 obf: bootstrap.bei._bac
    getPopulation(): number {
        return this.population;
    }

    // 789 obf: bootstrap.bei._bae
    getPing(): number {
        return -1;
    }

    // 789 obf: bootstrap.bei._baf
    method_3901(arg0: number): void {
        this.population = arg0;
    }

    // 789 obf: bootstrap.bei._bag
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 789 obf: bootstrap.bei._bah
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_1709;
    }

    // 789 obf: bootstrap.bei._baj
    isMembers(): boolean {
        return (this.flags & field_6627) != 0;
    }

    // 789 obf: bootstrap.bei._bak
    isQuickchat(): boolean {
        return (this.flags & field_6628) != 0;
    }

    // 789 obf: bootstrap.bei._bal
    isPVP(): boolean {
        return (this.flags & field_6629) != 0;
    }

    // 789 obf: bootstrap.bei._bam
    isLootshare(): boolean {
        return (this.flags & field_6630) != 0;
    }

    // 789 obf: bootstrap.bei._bao
    method_3902(): boolean {
        return (this.flags & field_6631) != 0;
    }

    // 789 obf: bootstrap.bei._bap
    method_3903(): boolean {
        return (this.flags & field_6632) != 0;
    }

    // 789 obf: bootstrap.bei._baq
    method_3904(): boolean {
        return (this.flags & field_6633) != 0;
    }

    // 789 obf: bootstrap.bei._bau
    method_3905(): boolean {
        return (this.flags & field_6635) != 0;
    }

    // 789 obf: bootstrap.bei._bav
    method_3906(): boolean {
        return (this.flags & field_6636) != 0;
    }

    // 789 obf: bootstrap.bei._bax
    method_3907(): boolean {
        return (this.flags & field_6637) != 0;
    }

    // 789 obf: bootstrap.bei._bay
    method_3908(): boolean {
        return (this.flags & field_6638) != 0;
    }

    // 789 obf: bootstrap.bei._bba
    method_3909(): boolean {
        return (this.flags & field_6639) != 0;
    }

    // 789 obf: bootstrap.bei._bbc
    method_3910(): boolean {
        return (this.flags & field_6640) != 0;
    }

    // 789 obf: bootstrap.bei._bbd
    method_3911(): boolean {
        return (this.flags & field_6641) != 0;
    }

    // 789 obf: bootstrap.bei._bbe
    method_3912(): boolean {
        return (this.flags & field_6642) != 0;
    }

    // 789 obf: bootstrap.bei._bbg
    method_3913(): boolean {
        return (this.flags & field_6643) != 0;
    }

    // 789 obf: bootstrap.bei._bbi
    method_3914(): boolean {
        return (this.flags & field_6644) != 0;
    }

    // 789 obf: bootstrap.bei._bbj
    method_3915(): boolean {
        return (this.flags & field_6645) != 0;
    }

    // 789 obf: bootstrap.bei._bbl
    method_3916(): boolean {
        return (this.flags & field_6646) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
