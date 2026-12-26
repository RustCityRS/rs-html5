import type { Packet } from '../../../../bytepacking/Packet';

// Candidate method: _xl = decodeNext

// 789 obf: bootstrap.wd
export class BASType {
    // 789 obf: bootstrap.wd._he
    readonly field_1624: unknown;
    // 789 obf: bootstrap.wd._hc
    readonly myID: number;
    // 789 obf: bootstrap.wd._jv
    ready: number;
    // 789 obf: bootstrap.wd._nwv
    private randomreadyanim: number[] | null;
    // 789 obf: bootstrap.wd._nwx
    private randomreadyanim_weight: number[] | null;
    // 789 obf: bootstrap.wd._nwy
    private randomreadyanim_totalweight: number;
    // 789 obf: bootstrap.wd._nwz
    private field_3925: number;
    // 789 obf: bootstrap.wd._nxb
    private field_3926: number;
    // 789 obf: bootstrap.wd._nxc
    private field_3927: number;
    // 789 obf: bootstrap.wd._nxe
    private field_3928: number;
    // 789 obf: bootstrap.wd._nxg
    private field_3929: number;
    // 789 obf: bootstrap.wd._nxi
    private field_3930: number;
    // 789 obf: bootstrap.wd._nxk
    private field_3931: number;
    // 789 obf: bootstrap.wd._nxm
    private field_3932: number;
    // 789 obf: bootstrap.wd._nxn
    private field_3933: number;
    // 789 obf: bootstrap.wd._nxp
    private field_3934: number;
    // 789 obf: bootstrap.wd._nxq
    private field_3935: number;
    // 789 obf: bootstrap.wd._nxs
    private field_3936: number;
    // 789 obf: bootstrap.wd._nxu
    private field_3937: number;
    // 789 obf: bootstrap.wd._nxv
    private field_3938: number;
    // 789 obf: bootstrap.wd._nxx
    private field_3939: number;
    // 789 obf: bootstrap.wd._nxy
    private field_3940: number;
    // 789 obf: bootstrap.wd._nxz
    private field_3941: number;
    // 789 obf: bootstrap.wd._nya
    private field_3942: number;
    // 789 obf: bootstrap.wd._nyc
    private field_3943: number;
    // 789 obf: bootstrap.wd._nyd
    private field_3944: number;
    // 789 obf: bootstrap.wd._nye
    private field_3945: number;
    // 789 obf: bootstrap.wd._nyf
    private field_3946: number;
    // 789 obf: bootstrap.wd._nyg
    private field_3947: number;
    // 789 obf: bootstrap.wd._nyi
    private field_3948: number;
    // 789 obf: bootstrap.wd._nyj
    field_3949: number;
    // 789 obf: bootstrap.wd._nyl
    field_3912: number;
    // 789 obf: bootstrap.wd._nyn
    field_3889: number;
    // 789 obf: bootstrap.wd._nyo
    field_3900: boolean;
    // 789 obf: bootstrap.wd.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1080 ');
        }
        this.field_1624 = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.field_3925 = -1;
        this.field_3926 = -1;
        this.field_3927 = -1;
        this.field_3928 = -1;
        this.field_3929 = -1;
        this.field_3930 = -1;
        this.field_3931 = -1;
        this.field_3932 = -1;
        this.field_3933 = -1;
        this.field_3934 = -1;
        this.field_3935 = -1;
        this.field_3936 = -1;
        this.field_3937 = -1;
        this.field_3938 = -1;
        this.field_3939 = -1;
        this.field_3940 = -1;
        this.field_3941 = -1;
        this.field_3942 = -1;
        this.field_3943 = -1;
        this.field_3944 = -1;
        this.field_3945 = 0;
        this.field_3946 = 0;
        this.field_3947 = 0;
        this.field_3948 = 0;
        this.field_3949 = -1;
        this.field_3912 = -1;
        this.field_3889 = -1;
        this.field_3900 = true;
    }

    // 789 obf: bootstrap.wd._nyp
    method_3667(): number {
        return this.ready;
    }

    // 789 obf: bootstrap.wd._nyr
    method_3668(): number[] | null {
        return this.randomreadyanim;
    }

    // 789 obf: bootstrap.wd._nys
    method_3669(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 789 obf: bootstrap.wd._nyu
    method_1691(): number {
        return this.field_3925;
    }

    // 789 obf: bootstrap.wd._nyv
    method_1692(): number {
        return this.field_3926;
    }

    // 789 obf: bootstrap.wd._nyw
    method_1693(): number {
        return this.field_3927;
    }

    // 789 obf: bootstrap.wd._nyx
    method_1694(): number {
        return this.field_3928;
    }

    // 789 obf: bootstrap.wd._nyy
    method_1695(): number {
        return this.field_3929;
    }

    // 789 obf: bootstrap.wd._nyz
    method_1696(): number {
        return this.field_3930;
    }

    // 789 obf: bootstrap.wd._nzb
    method_1705(): number {
        return this.field_3931;
    }

    // 789 obf: bootstrap.wd._nzd
    method_1706(): number {
        return this.field_3932;
    }

    // 789 obf: bootstrap.wd._nze
    method_1697(): number {
        return this.field_3933;
    }

    // 789 obf: bootstrap.wd._nzg
    method_1698(): number {
        return this.field_3934;
    }

    // 789 obf: bootstrap.wd._nzh
    method_1699(): number {
        return this.field_3935;
    }

    // 789 obf: bootstrap.wd._nzj
    method_1700(): number {
        return this.field_3936;
    }

    // 789 obf: bootstrap.wd._nzk
    method_1707(): number {
        return this.field_3937;
    }

    // 789 obf: bootstrap.wd._nzm
    method_1708(): number {
        return this.field_3938;
    }

    // 789 obf: bootstrap.wd._nzn
    method_1701(): number {
        return this.field_3939;
    }

    // 789 obf: bootstrap.wd._nzp
    method_1702(): number {
        return this.field_3940;
    }

    // 789 obf: bootstrap.wd._nzq
    method_1703(): number {
        return this.field_3941;
    }

    // 789 obf: bootstrap.wd._nzr
    method_1704(): number {
        return this.field_3942;
    }

    // 789 obf: bootstrap.wd._nzs
    method_1709(): number {
        return this.field_3943;
    }

    // 789 obf: bootstrap.wd._nzu
    method_1710(): number {
        return this.field_3944;
    }

    // 789 obf: bootstrap.wd._nzv
    method_1687(): number {
        return this.field_3945;
    }

    // 789 obf: bootstrap.wd._nzx
    method_1688(): number {
        return this.field_3946;
    }

    // 789 obf: bootstrap.wd._nzz
    method_1689(): number {
        return this.field_3947;
    }

    // 789 obf: bootstrap.wd._oab
    method_1690(): number {
        return this.field_3948;
    }

    // 789 obf: bootstrap.wd._fvl
    method_1429(): number {
        return this.field_3889;
    }

    // 789 obf: bootstrap.wd.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1081 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1887(arg0, var1);
        }
    }

    // 789 obf: bootstrap.wd._xl
    method_1887(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.field_3927 = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_3939 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.field_3940 = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.field_3941 = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.field_3942 = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.field_3933 = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.field_3934 = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.field_3935 = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.field_3936 = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.field_3945 = arg0.g1() * 4;
            this.field_3946 = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.method_46();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.method_46();
        } else if (arg1 === 33) {
            arg0.method_292();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.method_46();
        } else if (arg1 === 36) {
            arg0.method_292();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.field_3925 = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.field_3926 = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.field_3928 = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.field_3929 = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.field_3930 = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_3949 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_3912 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.field_3889 = arg0.method_46();
        } else if (arg1 === 46) {
            this.field_3943 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_3944 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_3937 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_3938 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_3931 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_3932 = arg0.gSmart2or4null();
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
            this.field_3900 = false;
        } else if (arg1 === 54) {
            this.field_3947 = arg0.g1() << 2;
            this.field_3948 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 789 obf: bootstrap.wd._oad
    method_1686(): number {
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
