// 831 obf: bootstrap.bwd.g
const field_6469 = 1;
// 831 obf: bootstrap.bwd.s
const field_6470 = 2;
// 831 obf: bootstrap.bwd.i
const field_6471 = 4;
// 831 obf: bootstrap.bwd.n
const field_6472 = 8;
// 831 obf: bootstrap.bwd.b
const field_6473 = 16;
// 831 obf: bootstrap.bwd.r
const field_6474 = 32;
// 831 obf: bootstrap.bwd.e
const field_6475 = 64;
// 831 obf: bootstrap.bwd.t
const field_6476 = 128;
// 831 obf: bootstrap.bwd.d
const field_6477 = 256;
// 831 obf: bootstrap.bwd.a
const field_6478 = 512;
// 831 obf: bootstrap.bwd.x
const field_6479 = 1024;
// 831 obf: bootstrap.bwd.m
const field_6480 = 2048;
// 831 obf: bootstrap.bwd.u
const field_6481 = 4096;
// 831 obf: bootstrap.bwd.y
const field_6482 = 8192;
// 831 obf: bootstrap.bwd.k
const field_6483 = 16384;
// 831 obf: bootstrap.bwd.j
const field_6484 = 32768;
// 831 obf: bootstrap.bwd.h
const field_6485 = 65536;
// 831 obf: bootstrap.bwd.c
const field_6486 = 131072;
// 831 obf: bootstrap.bwd.o
const field_6487 = 262144;
// 831 obf: bootstrap.bwd.v
const field_6488 = 524288;

// 831 obf: bootstrap.bwd
export class GWCWorld {
    // 831 obf: bootstrap.bwd._bak
    field_2378: number;
    // 831 obf: bootstrap.bwd.location
    location: { countryCode: number; field_2258: unknown };
    // 831 obf: bootstrap.bwd.flags
    flags: number;
    // 831 obf: bootstrap.bwd._bal
    private readonly locationCode: number;
    // 831 obf: bootstrap.bwd._ban
    private readonly locationName: string | undefined;
    // 831 obf: bootstrap.bwd._bao
    private readonly worldid: number;
    // 831 obf: bootstrap.bwd.activity
    activity: string;
    // 831 obf: bootstrap.bwd._bap
    private readonly field_4060: string;
    // 831 obf: bootstrap.bwd._baq
    private population: number;

    // 831 obf: bootstrap.bwd.<init>
    constructor(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap._wne
            countryCode: number;
            // 831 obf: bootstrap._bep
            field_2258: unknown;
        },
        arg2: number,
        arg3: number,
        arg4: string | undefined,
        arg5: number,
        arg6: string,
        arg7: string,
        arg8: number
    ) {
        this.field_2378 = arg0;
        this.location = arg1;
        this.flags = arg2;
        this.locationCode = arg3;
        this.locationName = arg4;
        this.worldid = arg5;
        this.activity = arg6;
        this.field_4060 = arg7;
        this.population = arg8;
    }

    // 831 obf: bootstrap.bwd._bau
    getType(): number {
        return this.field_2378;
    }

    // 831 obf: bootstrap.bwd._baw
    getLocation(): { countryCode: number; field_2258: unknown } {
        return this.location;
    }

    // 831 obf: bootstrap.bwd._bax
    getFlags(): number {
        return this.flags;
    }

    // 831 obf: bootstrap.bwd._baz
    method_3651(): number {
        return this.locationCode;
    }

    // 831 obf: bootstrap.bwd._bba
    method_3652(): string | undefined {
        return this.locationName;
    }

    // 831 obf: bootstrap.bwd._bbc
    method_3586(): number {
        return this.worldid;
    }

    // 831 obf: bootstrap.bwd._bbd
    getActivity(): string {
        return this.activity;
    }

    // 831 obf: bootstrap.bwd._bbf
    getHost(): string {
        return this.field_4060;
    }

    // 831 obf: bootstrap.bwd._bbh
    getPopulation(): number {
        return this.population;
    }

    // 831 obf: bootstrap.bwd._bbi
    getPing(): number {
        return -1;
    }

    // 831 obf: bootstrap.bwd._bbj
    method_3653(arg0: number): void {
        this.population = arg0;
    }

    // 831 obf: bootstrap.bwd._bbk
    getLocationCode(): number {
        if (this.locationCode !== 0) {
            return this.locationCode;
        }
        return this.getLocation().countryCode;
    }

    // 831 obf: bootstrap.bwd._bbm
    getLocationName(): unknown {
        if (this.locationCode !== 0) {
            return this.locationName;
        }
        return this.getLocation().field_2258;
    }

    // 831 obf: bootstrap.bwd._bbn
    isMembers(): boolean {
        return (this.flags & field_6469) != 0;
    }

    // 831 obf: bootstrap.bwd._bbp
    isQuickchat(): boolean {
        return (this.flags & field_6470) != 0;
    }

    // 831 obf: bootstrap.bwd._bbr
    isPVP(): boolean {
        return (this.flags & field_6471) != 0;
    }

    // 831 obf: bootstrap.bwd._bbs
    isLootshare(): boolean {
        return (this.flags & field_6472) != 0;
    }

    // 831 obf: bootstrap.bwd._bbu
    method_3654(): boolean {
        return (this.flags & field_6473) != 0;
    }

    // 831 obf: bootstrap.bwd._bbv
    method_3655(): boolean {
        return (this.flags & field_6474) != 0;
    }

    // 831 obf: bootstrap.bwd._bbw
    method_3656(): boolean {
        return (this.flags & field_6475) != 0;
    }

    // 831 obf: bootstrap.bwd._bbx
    method_3657(): boolean {
        return (this.flags & field_6477) != 0;
    }

    // 831 obf: bootstrap.bwd._bbz
    method_3658(): boolean {
        return (this.flags & field_6478) != 0;
    }

    // 831 obf: bootstrap.bwd._bcb
    method_3659(): boolean {
        return (this.flags & field_6479) != 0;
    }

    // 831 obf: bootstrap.bwd._bcc
    method_3660(): boolean {
        return (this.flags & field_6480) != 0;
    }

    // 831 obf: bootstrap.bwd._bcd
    method_3661(): boolean {
        return (this.flags & field_6481) != 0;
    }

    // 831 obf: bootstrap.bwd._bce
    method_3662(): boolean {
        return (this.flags & field_6482) != 0;
    }

    // 831 obf: bootstrap.bwd._bcg
    method_3663(): boolean {
        return (this.flags & field_6483) != 0;
    }

    // 831 obf: bootstrap.bwd._bci
    method_3664(): boolean {
        return (this.flags & field_6484) != 0;
    }

    // 831 obf: bootstrap.bwd._bck
    method_3665(): boolean {
        return (this.flags & field_6485) != 0;
    }

    // 831 obf: bootstrap.bwd._bcm
    method_3666(): boolean {
        return (this.flags & field_6486) != 0;
    }

    // 831 obf: bootstrap.bwd._bco
    method_3667(): boolean {
        return (this.flags & field_6487) != 0;
    }

    // 831 obf: bootstrap.bwd._bcp
    method_3668(): boolean {
        return (this.flags & field_6488) != 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
