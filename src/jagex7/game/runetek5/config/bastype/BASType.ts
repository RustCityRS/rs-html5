import type { Packet } from '../../../../bytepacking/Packet';

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.dz
export class BASType {
    // 854 obf: bootstrap.dz._hj
    readonly myList: unknown;
    // 854 obf: bootstrap.dz._hh
    readonly myID: number;
    // 854 obf: bootstrap.dz._kd
    ready: number;
    // 854 obf: bootstrap.dz._ojx
    private randomreadyanim: number[] | null;
    // 854 obf: bootstrap.dz._ojz
    private randomreadyanim_weight: number[] | null;
    // 854 obf: bootstrap.dz._okb
    private randomreadyanim_totalweight: number;
    // 854 obf: bootstrap.dz._okc
    private field_2687: number;
    // 854 obf: bootstrap.dz._okd
    private field_2688: number;
    // 854 obf: bootstrap.dz._okf
    private field_2689: number;
    // 854 obf: bootstrap.dz._okg
    private field_2690: number;
    // 854 obf: bootstrap.dz._okh
    private field_2691: number;
    // 854 obf: bootstrap.dz._oki
    private field_2692: number;
    // 854 obf: bootstrap.dz._okj
    private field_2693: number;
    // 854 obf: bootstrap.dz._okk
    private field_2694: number;
    // 854 obf: bootstrap.dz._okm
    private field_2695: number;
    // 854 obf: bootstrap.dz._oko
    private field_2696: number;
    // 854 obf: bootstrap.dz._okq
    private field_2697: number;
    // 854 obf: bootstrap.dz._okr
    private field_2698: number;
    // 854 obf: bootstrap.dz._oks
    private field_2699: number;
    // 854 obf: bootstrap.dz._oku
    private field_2700: number;
    // 854 obf: bootstrap.dz._okw
    private field_2701: number;
    // 854 obf: bootstrap.dz._okx
    private field_2702: number;
    // 854 obf: bootstrap.dz._okz
    private field_2703: number;
    // 854 obf: bootstrap.dz._olb
    private field_2704: number;
    // 854 obf: bootstrap.dz._old
    private field_2705: number;
    // 854 obf: bootstrap.dz._ole
    private field_2706: number;
    // 854 obf: bootstrap.dz._olf
    private field_2707: number;
    // 854 obf: bootstrap.dz._olh
    private field_2708: number;
    // 854 obf: bootstrap.dz._olj
    private field_2709: number;
    // 854 obf: bootstrap.dz._oll
    private field_2710: number;
    // 854 obf: bootstrap.dz._olm
    field_2711: number;
    // 854 obf: bootstrap.dz._oln
    field_2243: number;
    // 854 obf: bootstrap.dz._olo
    field_2209: number;
    // 854 obf: bootstrap.dz._olp
    field_2230: boolean;
    // 854 obf: bootstrap.dz.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1658 ');
        }
        this.myList = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.field_2687 = -1;
        this.field_2688 = -1;
        this.field_2689 = -1;
        this.field_2690 = -1;
        this.field_2691 = -1;
        this.field_2692 = -1;
        this.field_2693 = -1;
        this.field_2694 = -1;
        this.field_2695 = -1;
        this.field_2696 = -1;
        this.field_2697 = -1;
        this.field_2698 = -1;
        this.field_2699 = -1;
        this.field_2700 = -1;
        this.field_2701 = -1;
        this.field_2702 = -1;
        this.field_2703 = -1;
        this.field_2704 = -1;
        this.field_2705 = -1;
        this.field_2706 = -1;
        this.field_2707 = 0;
        this.field_2708 = 0;
        this.field_2709 = 0;
        this.field_2710 = 0;
        this.field_2711 = -1;
        this.field_2243 = -1;
        this.field_2209 = -1;
        this.field_2230 = true;
    }

    // 854 obf: bootstrap.dz._olr
    method_2238(): number {
        return this.ready;
    }

    // 854 obf: bootstrap.dz._olt
    method_2239(): number[] | null {
        return this.randomreadyanim;
    }

    // 854 obf: bootstrap.dz._olv
    method_2240(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 854 obf: bootstrap.dz._olw
    method_2241(): number {
        return this.field_2687;
    }

    // 854 obf: bootstrap.dz._oly
    method_2242(): number {
        return this.field_2688;
    }

    // 854 obf: bootstrap.dz._olz
    method_2243(): number {
        return this.field_2689;
    }

    // 854 obf: bootstrap.dz._oma
    method_2244(): number {
        return this.field_2690;
    }

    // 854 obf: bootstrap.dz._omc
    method_2245(): number {
        return this.field_2691;
    }

    // 854 obf: bootstrap.dz._omd
    method_2246(): number {
        return this.field_2692;
    }

    // 854 obf: bootstrap.dz._omf
    method_2247(): number {
        return this.field_2693;
    }

    // 854 obf: bootstrap.dz._omg
    method_2248(): number {
        return this.field_2694;
    }

    // 854 obf: bootstrap.dz._omi
    method_2249(): number {
        return this.field_2695;
    }

    // 854 obf: bootstrap.dz._omk
    method_2250(): number {
        return this.field_2696;
    }

    // 854 obf: bootstrap.dz._omm
    method_2251(): number {
        return this.field_2697;
    }

    // 854 obf: bootstrap.dz._omn
    method_2252(): number {
        return this.field_2698;
    }

    // 854 obf: bootstrap.dz._omo
    method_2253(): number {
        return this.field_2699;
    }

    // 854 obf: bootstrap.dz._omp
    method_2254(): number {
        return this.field_2700;
    }

    // 854 obf: bootstrap.dz._omq
    method_2255(): number {
        return this.field_2701;
    }

    // 854 obf: bootstrap.dz._oms
    method_2256(): number {
        return this.field_2702;
    }

    // 854 obf: bootstrap.dz._omt
    method_2257(): number {
        return this.field_2703;
    }

    // 854 obf: bootstrap.dz._omu
    method_2258(): number {
        return this.field_2704;
    }

    // 854 obf: bootstrap.dz._omw
    method_2259(): number {
        return this.field_2705;
    }

    // 854 obf: bootstrap.dz._omx
    method_2260(): number {
        return this.field_2706;
    }

    // 854 obf: bootstrap.dz._omz
    method_2261(): number {
        return this.field_2707;
    }

    // 854 obf: bootstrap.dz._onb
    method_2262(): number {
        return this.field_2708;
    }

    // 854 obf: bootstrap.dz._ond
    method_2263(): number {
        return this.field_2709;
    }

    // 854 obf: bootstrap.dz._ong
    method_2264(): number {
        return this.field_2710;
    }

    // 854 obf: bootstrap.dz._fwt
    method_1482(): number {
        return this.field_2209;
    }

    // 854 obf: bootstrap.dz.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1659 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2057(arg0, var1);
        }
    }

    // 854 obf: bootstrap.dz._yk
    method_2057(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.field_2689 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_2701 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.field_2702 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.field_2703 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.field_2704 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.field_2695 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.field_2696 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.field_2697 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.field_2698 = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.field_2707 = arg0.g1() * 4;
            this.field_2708 = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.method_112();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.method_112();
        } else if (arg1 === 33) {
            arg0.method_163();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.method_112();
        } else if (arg1 === 36) {
            arg0.method_163();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.field_2687 = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.field_2688 = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.field_2690 = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.field_2691 = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.field_2692 = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_2711 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_2243 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.field_2209 = arg0.method_112();
        } else if (arg1 === 46) {
            this.field_2705 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_2706 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_2699 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_2700 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_2693 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_2694 = arg0.gSmart2or4null();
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
            this.field_2230 = false;
        } else if (arg1 === 54) {
            this.field_2709 = arg0.g1() << 2;
            this.field_2710 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 854 obf: bootstrap.dz._oni
    method_2265(): number {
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
