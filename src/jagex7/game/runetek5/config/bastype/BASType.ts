import type { Packet } from '../../../../bytepacking/Packet';

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.bmg
export class BASType {
    // 855 obf: bootstrap.bmg._hg
    readonly myList: unknown;
    // 855 obf: bootstrap.bmg._he
    readonly myID: number;
    // 855 obf: bootstrap.bmg._jw
    ready: number;
    // 855 obf: bootstrap.bmg._ola
    private randomreadyanim: number[] | null;
    // 855 obf: bootstrap.bmg._olc
    private randomreadyanim_weight: number[] | null;
    // 855 obf: bootstrap.bmg._ole
    private randomreadyanim_totalweight: number;
    // 855 obf: bootstrap.bmg._olf
    private field_3950: number;
    // 855 obf: bootstrap.bmg._olh
    private field_3951: number;
    // 855 obf: bootstrap.bmg._oli
    private field_3952: number;
    // 855 obf: bootstrap.bmg._olj
    private field_3953: number;
    // 855 obf: bootstrap.bmg._olk
    private field_3954: number;
    // 855 obf: bootstrap.bmg._oll
    private field_3955: number;
    // 855 obf: bootstrap.bmg._oln
    private field_3956: number;
    // 855 obf: bootstrap.bmg._olp
    private field_3957: number;
    // 855 obf: bootstrap.bmg._olq
    private field_3958: number;
    // 855 obf: bootstrap.bmg._olr
    private field_3959: number;
    // 855 obf: bootstrap.bmg._ols
    private field_3960: number;
    // 855 obf: bootstrap.bmg._olt
    private field_3961: number;
    // 855 obf: bootstrap.bmg._olu
    private field_3962: number;
    // 855 obf: bootstrap.bmg._olv
    private field_3963: number;
    // 855 obf: bootstrap.bmg._olx
    private field_3964: number;
    // 855 obf: bootstrap.bmg._olz
    private field_3965: number;
    // 855 obf: bootstrap.bmg._oma
    private field_3966: number;
    // 855 obf: bootstrap.bmg._omc
    private field_3967: number;
    // 855 obf: bootstrap.bmg._ome
    private field_3968: number;
    // 855 obf: bootstrap.bmg._omg
    private field_3969: number;
    // 855 obf: bootstrap.bmg._omh
    private field_3970: number;
    // 855 obf: bootstrap.bmg._omi
    private field_3971: number;
    // 855 obf: bootstrap.bmg._omj
    private field_3972: number;
    // 855 obf: bootstrap.bmg._omk
    private field_3973: number;
    // 855 obf: bootstrap.bmg._oml
    field_3974: number;
    // 855 obf: bootstrap.bmg._omm
    field_3502: number;
    // 855 obf: bootstrap.bmg._omo
    field_3484: number;
    // 855 obf: bootstrap.bmg._omq
    field_3495: boolean;
    // 855 obf: bootstrap.bmg.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1449 ');
        }
        this.myList = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.field_3950 = -1;
        this.field_3951 = -1;
        this.field_3952 = -1;
        this.field_3953 = -1;
        this.field_3954 = -1;
        this.field_3955 = -1;
        this.field_3956 = -1;
        this.field_3957 = -1;
        this.field_3958 = -1;
        this.field_3959 = -1;
        this.field_3960 = -1;
        this.field_3961 = -1;
        this.field_3962 = -1;
        this.field_3963 = -1;
        this.field_3964 = -1;
        this.field_3965 = -1;
        this.field_3966 = -1;
        this.field_3967 = -1;
        this.field_3968 = -1;
        this.field_3969 = -1;
        this.field_3970 = 0;
        this.field_3971 = 0;
        this.field_3972 = 0;
        this.field_3973 = 0;
        this.field_3974 = -1;
        this.field_3502 = -1;
        this.field_3484 = -1;
        this.field_3495 = true;
    }

    // 855 obf: bootstrap.bmg._oms
    method_3490(): number {
        return this.ready;
    }

    // 855 obf: bootstrap.bmg._omt
    method_3488(): number[] | null {
        return this.randomreadyanim;
    }

    // 855 obf: bootstrap.bmg._omv
    method_3489(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 855 obf: bootstrap.bmg._omw
    method_2965(): number {
        return this.field_3950;
    }

    // 855 obf: bootstrap.bmg._omx
    method_2966(): number {
        return this.field_3951;
    }

    // 855 obf: bootstrap.bmg._omy
    method_2967(): number {
        return this.field_3952;
    }

    // 855 obf: bootstrap.bmg._ona
    method_2968(): number {
        return this.field_3953;
    }

    // 855 obf: bootstrap.bmg._onc
    method_2969(): number {
        return this.field_3954;
    }

    // 855 obf: bootstrap.bmg._ond
    method_2970(): number {
        return this.field_3955;
    }

    // 855 obf: bootstrap.bmg._ong
    method_2979(): number {
        return this.field_3956;
    }

    // 855 obf: bootstrap.bmg._oni
    method_2980(): number {
        return this.field_3957;
    }

    // 855 obf: bootstrap.bmg._onj
    method_2971(): number {
        return this.field_3958;
    }

    // 855 obf: bootstrap.bmg._onk
    method_2972(): number {
        return this.field_3959;
    }

    // 855 obf: bootstrap.bmg._onm
    method_2973(): number {
        return this.field_3960;
    }

    // 855 obf: bootstrap.bmg._ono
    method_2974(): number {
        return this.field_3961;
    }

    // 855 obf: bootstrap.bmg._onq
    method_2981(): number {
        return this.field_3962;
    }

    // 855 obf: bootstrap.bmg._onr
    method_2982(): number {
        return this.field_3963;
    }

    // 855 obf: bootstrap.bmg._ons
    method_2975(): number {
        return this.field_3964;
    }

    // 855 obf: bootstrap.bmg._ont
    method_2976(): number {
        return this.field_3965;
    }

    // 855 obf: bootstrap.bmg._onu
    method_2977(): number {
        return this.field_3966;
    }

    // 855 obf: bootstrap.bmg._onw
    method_2978(): number {
        return this.field_3967;
    }

    // 855 obf: bootstrap.bmg._onx
    method_2983(): number {
        return this.field_3968;
    }

    // 855 obf: bootstrap.bmg._ony
    method_2984(): number {
        return this.field_3969;
    }

    // 855 obf: bootstrap.bmg._onz
    method_2961(): number {
        return this.field_3970;
    }

    // 855 obf: bootstrap.bmg._oob
    method_2962(): number {
        return this.field_3971;
    }

    // 855 obf: bootstrap.bmg._ooc
    method_2963(): number {
        return this.field_3972;
    }

    // 855 obf: bootstrap.bmg._ooe
    method_2964(): number {
        return this.field_3973;
    }

    // 855 obf: bootstrap.bmg._fwv
    method_1845(): number {
        return this.field_3484;
    }

    // 855 obf: bootstrap.bmg.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1450 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1997(arg0, var1);
        }
    }

    // 855 obf: bootstrap.bmg._yd
    method_1997(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.field_3952 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_3964 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.field_3965 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.field_3966 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.field_3967 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.field_3958 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.field_3959 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.field_3960 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.field_3961 = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.field_3970 = arg0.g1() * 4;
            this.field_3971 = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.method_142();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.method_142();
        } else if (arg1 === 33) {
            arg0.method_647();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.method_142();
        } else if (arg1 === 36) {
            arg0.method_647();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.field_3950 = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.field_3951 = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.field_3953 = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.field_3954 = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.field_3955 = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_3974 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_3502 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.field_3484 = arg0.method_142();
        } else if (arg1 === 46) {
            this.field_3968 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_3969 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_3962 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_3963 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_3956 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_3957 = arg0.gSmart2or4null();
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
            this.field_3495 = false;
        } else if (arg1 === 54) {
            this.field_3972 = arg0.g1() << 2;
            this.field_3973 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 855 obf: bootstrap.bmg._oog
    method_2960(): number {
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
