// 822 obf: bootstrap.bdh.g
const field_5441 = 1;
// 822 obf: bootstrap.bdh.s
const field_5442 = 2;
// 822 obf: bootstrap.bdh.i
const field_5443 = 4;
// 822 obf: bootstrap.bdh.n
const field_5444 = 8;
// 822 obf: bootstrap.bdh.b
const field_5445 = 16;
// 822 obf: bootstrap.bdh.r
const field_5446 = 32;
// 822 obf: bootstrap.bdh.e
const field_5447 = 64;
// 822 obf: bootstrap.bdh.t
const field_5448 = 128;
// 822 obf: bootstrap.bdh.d
const field_5449 = 256;
// 822 obf: bootstrap.bdh.a
const field_5450 = 512;
// 822 obf: bootstrap.bdh.x
const field_5451 = 1024;
// 822 obf: bootstrap.bdh.m
const field_5452 = 2048;
// 822 obf: bootstrap.bdh.u
const field_5453 = 4096;
// 822 obf: bootstrap.bdh.y
const field_5454 = 8192;
// 822 obf: bootstrap.bdh.k
const field_5455 = 16384;
// 822 obf: bootstrap.bdh.j
const field_5456 = 32768;
// 822 obf: bootstrap.bdh.h
const field_5457 = 65536;
// 822 obf: bootstrap.bdh.c
const field_5458 = 131072;
// 822 obf: bootstrap.bdh.o
const field_5459 = 262144;
// 822 obf: bootstrap.bdh.v
const field_5460 = 524288;

// 822 obf: bootstrap.bdh
export class GWCWorld {
    // 822 obf: bootstrap.bdh._zu
    field_1857: number;
    // 822 obf: bootstrap.bdh.location
    location: { countryCode: number; field_1656: unknown };
    // 822 obf: bootstrap.bdh.flags
    flags: number;
    // 822 obf: bootstrap.bdh._zv
    private readonly locationCode: number;
    // 822 obf: bootstrap.bdh._zx
    private readonly locationName: string | undefined;
    // 822 obf: bootstrap.bdh._zy
    private readonly worldid: number;
    // 822 obf: bootstrap.bdh.activity
    activity: string;
    // 822 obf: bootstrap.bdh._baa
    private readonly field_1858: string;
    // 822 obf: bootstrap.bdh._bac
    private population: number;

    // 822 obf: bootstrap.bdh.<init>
    constructor(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap._wdp
            countryCode: number;
            // 822 obf: bootstrap._beb
            field_1656: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_1857 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_1858 = arg7;
        this.population = arg8;
    }

    // 822 obf: bootstrap.bdh._bae
    getType(): number {
        return this.field_1857;
    }

    // 822 obf: bootstrap.bdh._baf
    getLocation(): { countryCode: number; field_1656: unknown } {
        return this.location;
    }

    // 822 obf: bootstrap.bdh._bah
    getFlags(): number {
        return this.flags;
    }

    // 822 obf: bootstrap.bdh._baj
    method_1940(): number {
        return this.locationCode;
    }

    // 822 obf: bootstrap.bdh._bal
    method_1941(): string | undefined {
        return this.locationName;
    }

    // 822 obf: bootstrap.bdh._bam
    method_1942(): number {
        return this.worldid;
    }

    // 822 obf: bootstrap.bdh._bao
    getActivity(): string {
        return this.activity;
    }

    // 822 obf: bootstrap.bdh._bap
    getHost(): string {
        return this.field_1858;
    }

    // 822 obf: bootstrap.bdh._baq
    getPopulation(): number {
        return this.population;
    }

    // 822 obf: bootstrap.bdh._bau
    getPing(): number {
        return -1;
    }

    // 822 obf: bootstrap.bdh._baw
    method_1943(arg0: number): void {
        this.population = arg0;
    }

    // 822 obf: bootstrap.bdh._bax
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 822 obf: bootstrap.bdh._bay
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_1656;
    }

    // 822 obf: bootstrap.bdh._bba
    isMembers(): boolean {
        return (this.flags & field_5441) != 0;
    }

    // 822 obf: bootstrap.bdh._bbc
    isQuickchat(): boolean {
        return (this.flags & field_5442) != 0;
    }

    // 822 obf: bootstrap.bdh._bbd
    isPVP(): boolean {
        return (this.flags & field_5443) != 0;
    }

    // 822 obf: bootstrap.bdh._bbf
    isLootshare(): boolean {
        return (this.flags & field_5444) != 0;
    }

    // 822 obf: bootstrap.bdh._bbh
    method_1944(): boolean {
        return (this.flags & field_5445) != 0;
    }

    // 822 obf: bootstrap.bdh._bbi
    method_1945(): boolean {
        return (this.flags & field_5446) != 0;
    }

    // 822 obf: bootstrap.bdh._bbk
    method_1946(): boolean {
        return (this.flags & field_5447) != 0;
    }

    // 822 obf: bootstrap.bdh._bbl
    method_1947(): boolean {
        return (this.flags & field_5449) != 0;
    }

    // 822 obf: bootstrap.bdh._bbn
    method_1948(): boolean {
        return (this.flags & field_5450) != 0;
    }

    // 822 obf: bootstrap.bdh._bbp
    method_1949(): boolean {
        return (this.flags & field_5451) != 0;
    }

    // 822 obf: bootstrap.bdh._bbr
    method_1950(): boolean {
        return (this.flags & field_5452) != 0;
    }

    // 822 obf: bootstrap.bdh._bbt
    method_1951(): boolean {
        return (this.flags & field_5453) != 0;
    }

    // 822 obf: bootstrap.bdh._bbu
    method_1952(): boolean {
        return (this.flags & field_5454) != 0;
    }

    // 822 obf: bootstrap.bdh._bbv
    method_1953(): boolean {
        return (this.flags & field_5455) != 0;
    }

    // 822 obf: bootstrap.bdh._bbx
    method_1954(): boolean {
        return (this.flags & field_5456) != 0;
    }

    // 822 obf: bootstrap.bdh._bbz
    method_1955(): boolean {
        return (this.flags & field_5457) != 0;
    }

    // 822 obf: bootstrap.bdh._bcb
    method_1956(): boolean {
        return (this.flags & field_5458) != 0;
    }

    // 822 obf: bootstrap.bdh._bcd
    method_1957(): boolean {
        return (this.flags & field_5459) != 0;
    }

    // 822 obf: bootstrap.bdh._bcf
    method_1958(): boolean {
        return (this.flags & field_5460) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
