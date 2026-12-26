import type { Packet } from '../../../../bytepacking/Packet';

// Candidate method: _ye = decodeNext

// 780 obf: bootstrap.ol
export class BASType {
    // 780 obf: bootstrap.ol._gx
    readonly field_2127: unknown;
    // 780 obf: bootstrap.ol._gv
    readonly myID: number;
    // 780 obf: bootstrap.ol._ji
    ready: number;
    // 780 obf: bootstrap.ol._npr
    private randomreadyanim: number[] | null;
    // 780 obf: bootstrap.ol._nps
    private randomreadyanim_weight: number[] | null;
    // 780 obf: bootstrap.ol._npu
    private randomreadyanim_totalweight: number;
    // 780 obf: bootstrap.ol._npv
    private field_2818: number;
    // 780 obf: bootstrap.ol._npx
    private field_2819: number;
    // 780 obf: bootstrap.ol._npy
    private field_2820: number;
    // 780 obf: bootstrap.ol._npz
    private field_2821: number;
    // 780 obf: bootstrap.ol._nqa
    private field_2822: number;
    // 780 obf: bootstrap.ol._nqb
    private field_2823: number;
    // 780 obf: bootstrap.ol._nqc
    private field_2824: number;
    // 780 obf: bootstrap.ol._nqe
    private field_2825: number;
    // 780 obf: bootstrap.ol._nqg
    private field_2826: number;
    // 780 obf: bootstrap.ol._nqh
    private field_2827: number;
    // 780 obf: bootstrap.ol._nqi
    private field_2828: number;
    // 780 obf: bootstrap.ol._nqj
    private field_2829: number;
    // 780 obf: bootstrap.ol._nqk
    private field_2830: number;
    // 780 obf: bootstrap.ol._nql
    private field_2831: number;
    // 780 obf: bootstrap.ol._nqn
    private field_2832: number;
    // 780 obf: bootstrap.ol._nqo
    private field_2833: number;
    // 780 obf: bootstrap.ol._nqp
    private field_2834: number;
    // 780 obf: bootstrap.ol._nqq
    private field_2835: number;
    // 780 obf: bootstrap.ol._nqr
    private field_2836: number;
    // 780 obf: bootstrap.ol._nqs
    private field_2837: number;
    // 780 obf: bootstrap.ol._nqu
    private field_2838: number;
    // 780 obf: bootstrap.ol._nqw
    private field_2839: number;
    // 780 obf: bootstrap.ol._nqy
    private field_2840: number;
    // 780 obf: bootstrap.ol._nra
    private field_2841: number;
    // 780 obf: bootstrap.ol._nrb
    field_2842: number;
    // 780 obf: bootstrap.ol._nrd
    field_2814: number;
    // 780 obf: bootstrap.ol._nre
    field_2792: number;
    // 780 obf: bootstrap.ol._nrf
    field_2802: boolean;
    // 780 obf: bootstrap.ol.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1256 ');
        }
        this.field_2127 = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.field_2818 = -1;
        this.field_2819 = -1;
        this.field_2820 = -1;
        this.field_2821 = -1;
        this.field_2822 = -1;
        this.field_2823 = -1;
        this.field_2824 = -1;
        this.field_2825 = -1;
        this.field_2826 = -1;
        this.field_2827 = -1;
        this.field_2828 = -1;
        this.field_2829 = -1;
        this.field_2830 = -1;
        this.field_2831 = -1;
        this.field_2832 = -1;
        this.field_2833 = -1;
        this.field_2834 = -1;
        this.field_2835 = -1;
        this.field_2836 = -1;
        this.field_2837 = -1;
        this.field_2838 = 0;
        this.field_2839 = 0;
        this.field_2840 = 0;
        this.field_2841 = 0;
        this.field_2842 = -1;
        this.field_2814 = -1;
        this.field_2792 = -1;
        this.field_2802 = true;
    }

    // 780 obf: bootstrap.ol._nrh
    method_2196(): number {
        return this.ready;
    }

    // 780 obf: bootstrap.ol._nrj
    method_2197(): number[] | null {
        return this.randomreadyanim;
    }

    // 780 obf: bootstrap.ol._nrl
    method_2198(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 780 obf: bootstrap.ol._nrm
    method_2199(): number {
        return this.field_2818;
    }

    // 780 obf: bootstrap.ol._nrn
    method_2200(): number {
        return this.field_2819;
    }

    // 780 obf: bootstrap.ol._nro
    method_2201(): number {
        return this.field_2820;
    }

    // 780 obf: bootstrap.ol._nrp
    method_2202(): number {
        return this.field_2821;
    }

    // 780 obf: bootstrap.ol._nrr
    method_2203(): number {
        return this.field_2822;
    }

    // 780 obf: bootstrap.ol._nrt
    method_2204(): number {
        return this.field_2823;
    }

    // 780 obf: bootstrap.ol._nru
    method_2205(): number {
        return this.field_2824;
    }

    // 780 obf: bootstrap.ol._nrw
    method_2206(): number {
        return this.field_2825;
    }

    // 780 obf: bootstrap.ol._nrx
    method_2207(): number {
        return this.field_2826;
    }

    // 780 obf: bootstrap.ol._nry
    method_2208(): number {
        return this.field_2827;
    }

    // 780 obf: bootstrap.ol._nsa
    method_2209(): number {
        return this.field_2828;
    }

    // 780 obf: bootstrap.ol._nsc
    method_2210(): number {
        return this.field_2829;
    }

    // 780 obf: bootstrap.ol._nsd
    method_2211(): number {
        return this.field_2830;
    }

    // 780 obf: bootstrap.ol._nse
    method_2212(): number {
        return this.field_2831;
    }

    // 780 obf: bootstrap.ol._nsg
    method_2213(): number {
        return this.field_2832;
    }

    // 780 obf: bootstrap.ol._nsi
    method_2214(): number {
        return this.field_2833;
    }

    // 780 obf: bootstrap.ol._nsj
    method_2215(): number {
        return this.field_2834;
    }

    // 780 obf: bootstrap.ol._nsl
    method_2216(): number {
        return this.field_2835;
    }

    // 780 obf: bootstrap.ol._nsn
    method_2217(): number {
        return this.field_2836;
    }

    // 780 obf: bootstrap.ol._nso
    method_2218(): number {
        return this.field_2837;
    }

    // 780 obf: bootstrap.ol._nsp
    method_2219(): number {
        return this.field_2838;
    }

    // 780 obf: bootstrap.ol._nsq
    method_2220(): number {
        return this.field_2839;
    }

    // 780 obf: bootstrap.ol._nsr
    method_2221(): number {
        return this.field_2840;
    }

    // 780 obf: bootstrap.ol._nss
    method_2222(): number {
        return this.field_2841;
    }

    // 780 obf: bootstrap.ol._fsx
    method_1429(): number {
        return this.field_2792;
    }

    // 780 obf: bootstrap.ol.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1257 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1802(arg0, var1);
        }
    }

    // 780 obf: bootstrap.ol._ye
    method_1802(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.field_2820 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_2832 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.field_2833 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.field_2834 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.field_2835 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.field_2826 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.field_2827 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.field_2828 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.field_2829 = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.field_2838 = arg0.g1() * 4;
            this.field_2839 = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.method_69();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.method_69();
        } else if (arg1 === 33) {
            arg0.method_302();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.method_69();
        } else if (arg1 === 36) {
            arg0.method_302();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.field_2818 = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.field_2819 = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.field_2821 = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.field_2822 = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.field_2823 = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_2842 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_2814 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.field_2792 = arg0.method_69();
        } else if (arg1 === 46) {
            this.field_2836 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_2837 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_2830 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_2831 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_2824 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_2825 = arg0.gSmart2or4null();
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
            this.field_2802 = false;
        } else if (arg1 === 54) {
            this.field_2840 = arg0.g1() << 2;
            this.field_2841 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 780 obf: bootstrap.ol._nst
    method_2223(): number {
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
