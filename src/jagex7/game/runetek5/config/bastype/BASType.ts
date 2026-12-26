import type { Packet } from '../../../../bytepacking/Packet';

// Candidate method: _xv = decodeNext

// 783 obf: bootstrap.bgc
export class BASType {
    // 783 obf: bootstrap.bgc._hc
    readonly field_169: unknown;
    // 783 obf: bootstrap.bgc._ha
    readonly myID: number;
    // 783 obf: bootstrap.bgc._jo
    ready: number;
    // 783 obf: bootstrap.bgc._npl
    private randomreadyanim: number[] | null;
    // 783 obf: bootstrap.bgc._npn
    private randomreadyanim_weight: number[] | null;
    // 783 obf: bootstrap.bgc._npp
    private randomreadyanim_totalweight: number;
    // 783 obf: bootstrap.bgc._npq
    private field_3824: number;
    // 783 obf: bootstrap.bgc._npr
    private field_3825: number;
    // 783 obf: bootstrap.bgc._npt
    private field_3826: number;
    // 783 obf: bootstrap.bgc._npv
    private field_3827: number;
    // 783 obf: bootstrap.bgc._npx
    private field_3828: number;
    // 783 obf: bootstrap.bgc._npz
    private field_3829: number;
    // 783 obf: bootstrap.bgc._nqb
    private field_3830: number;
    // 783 obf: bootstrap.bgc._nqc
    private field_3831: number;
    // 783 obf: bootstrap.bgc._nqd
    private field_3832: number;
    // 783 obf: bootstrap.bgc._nqe
    private field_3833: number;
    // 783 obf: bootstrap.bgc._nqf
    private field_3834: number;
    // 783 obf: bootstrap.bgc._nqh
    private field_3835: number;
    // 783 obf: bootstrap.bgc._nqj
    private field_3836: number;
    // 783 obf: bootstrap.bgc._nql
    private field_3837: number;
    // 783 obf: bootstrap.bgc._nqn
    private field_3838: number;
    // 783 obf: bootstrap.bgc._nqo
    private field_3839: number;
    // 783 obf: bootstrap.bgc._nqq
    private field_3840: number;
    // 783 obf: bootstrap.bgc._nqr
    private field_3841: number;
    // 783 obf: bootstrap.bgc._nqt
    private field_3842: number;
    // 783 obf: bootstrap.bgc._nqv
    private field_3843: number;
    // 783 obf: bootstrap.bgc._nqx
    private field_3844: number;
    // 783 obf: bootstrap.bgc._nqz
    private field_3845: number;
    // 783 obf: bootstrap.bgc._nra
    private field_3846: number;
    // 783 obf: bootstrap.bgc._nrb
    private field_3847: number;
    // 783 obf: bootstrap.bgc._nrd
    field_3848: number;
    // 783 obf: bootstrap.bgc._nrf
    field_1878: number;
    // 783 obf: bootstrap.bgc._nrg
    field_1829: number;
    // 783 obf: bootstrap.bgc._nri
    field_1858: boolean;
    // 783 obf: bootstrap.bgc.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1540 ');
        }
        this.field_169 = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.field_3824 = -1;
        this.field_3825 = -1;
        this.field_3826 = -1;
        this.field_3827 = -1;
        this.field_3828 = -1;
        this.field_3829 = -1;
        this.field_3830 = -1;
        this.field_3831 = -1;
        this.field_3832 = -1;
        this.field_3833 = -1;
        this.field_3834 = -1;
        this.field_3835 = -1;
        this.field_3836 = -1;
        this.field_3837 = -1;
        this.field_3838 = -1;
        this.field_3839 = -1;
        this.field_3840 = -1;
        this.field_3841 = -1;
        this.field_3842 = -1;
        this.field_3843 = -1;
        this.field_3844 = 0;
        this.field_3845 = 0;
        this.field_3846 = 0;
        this.field_3847 = 0;
        this.field_3848 = -1;
        this.field_1878 = -1;
        this.field_1829 = -1;
        this.field_1858 = true;
    }

    // 783 obf: bootstrap.bgc._nrk
    method_3741(): number {
        return this.ready;
    }

    // 783 obf: bootstrap.bgc._nrm
    method_3742(): number[] | null {
        return this.randomreadyanim;
    }

    // 783 obf: bootstrap.bgc._nro
    method_3743(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 783 obf: bootstrap.bgc._nrp
    method_2352(): number {
        return this.field_3824;
    }

    // 783 obf: bootstrap.bgc._nrq
    method_2353(): number {
        return this.field_3825;
    }

    // 783 obf: bootstrap.bgc._nrr
    method_2354(): number {
        return this.field_3826;
    }

    // 783 obf: bootstrap.bgc._nrs
    method_2355(): number {
        return this.field_3827;
    }

    // 783 obf: bootstrap.bgc._nrt
    method_2356(): number {
        return this.field_3828;
    }

    // 783 obf: bootstrap.bgc._nrv
    method_2357(): number {
        return this.field_3829;
    }

    // 783 obf: bootstrap.bgc._nrw
    method_2366(): number {
        return this.field_3830;
    }

    // 783 obf: bootstrap.bgc._nrx
    method_2367(): number {
        return this.field_3831;
    }

    // 783 obf: bootstrap.bgc._nrz
    method_2358(): number {
        return this.field_3832;
    }

    // 783 obf: bootstrap.bgc._nsa
    method_2359(): number {
        return this.field_3833;
    }

    // 783 obf: bootstrap.bgc._nsc
    method_2360(): number {
        return this.field_3834;
    }

    // 783 obf: bootstrap.bgc._nse
    method_2361(): number {
        return this.field_3835;
    }

    // 783 obf: bootstrap.bgc._nsg
    method_2368(): number {
        return this.field_3836;
    }

    // 783 obf: bootstrap.bgc._nsi
    method_2369(): number {
        return this.field_3837;
    }

    // 783 obf: bootstrap.bgc._nsk
    method_2362(): number {
        return this.field_3838;
    }

    // 783 obf: bootstrap.bgc._nsm
    method_2363(): number {
        return this.field_3839;
    }

    // 783 obf: bootstrap.bgc._nsn
    method_2364(): number {
        return this.field_3840;
    }

    // 783 obf: bootstrap.bgc._nso
    method_2365(): number {
        return this.field_3841;
    }

    // 783 obf: bootstrap.bgc._nsq
    method_2370(): number {
        return this.field_3842;
    }

    // 783 obf: bootstrap.bgc._nsr
    method_2371(): number {
        return this.field_3843;
    }

    // 783 obf: bootstrap.bgc._nst
    method_2348(): number {
        return this.field_3844;
    }

    // 783 obf: bootstrap.bgc._nsv
    method_2349(): number {
        return this.field_3845;
    }

    // 783 obf: bootstrap.bgc._nsw
    method_2350(): number {
        return this.field_3846;
    }

    // 783 obf: bootstrap.bgc._nsy
    method_2351(): number {
        return this.field_3847;
    }

    // 783 obf: bootstrap.bgc._fsm
    method_1663(): number {
        return this.field_1829;
    }

    // 783 obf: bootstrap.bgc.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1541 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1880(arg0, var1);
        }
    }

    // 783 obf: bootstrap.bgc._xv
    method_1880(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.field_3826 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_3838 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.field_3839 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.field_3840 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.field_3841 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.field_3832 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.field_3833 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.field_3834 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.field_3835 = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.field_3844 = arg0.g1() * 4;
            this.field_3845 = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.method_171();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.method_171();
        } else if (arg1 === 33) {
            arg0.method_188();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.method_171();
        } else if (arg1 === 36) {
            arg0.method_188();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.field_3824 = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.field_3825 = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.field_3827 = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.field_3828 = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.field_3829 = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_3848 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_1878 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.field_1829 = arg0.method_171();
        } else if (arg1 === 46) {
            this.field_3842 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_3843 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_3836 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_3837 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_3830 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_3831 = arg0.gSmart2or4null();
        } else if (arg1 === 52) {
            const var3 = arg0.g1();
            this.randomreadyanim = new Array<number>(var3);
            this.randomreadyanim_weight = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.randomreadyanim[var4] = arg0.gSmart2or4null();
                const var5 = arg0.g1();
                this.randomreadyanim_weight[var4] = var5;
                this.randomreadyanim_totalweight += var5;
            }
        } else if (arg1 === 53) {
            this.field_1858 = false;
        } else if (arg1 === 54) {
            this.field_3846 = arg0.g1() << 2;
            this.field_3847 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 783 obf: bootstrap.bgc._nsz
    method_2347(): number {
        if (this.ready !== -1) {
            return this.ready;
        }
        if (this.randomreadyanim !== null) {
            let var1 = Math.floor(Math.random() * this.randomreadyanim_totalweight);
            let var2 = 0;
            while (var1 >= this.randomreadyanim_weight![var2]) {
                var1 -= this.randomreadyanim_weight![var2];
                var2++;
            }
            return this.randomreadyanim[var2];
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
