import type { ObjType } from './ObjType';
import type { Packet } from '../../../../bytepacking/Packet';
import { ObjWearModels } from './ObjWearModels';

// 822 obf: bootstrap.bcp
export class ObjTypeCustomisation {
    readonly #field_5: ObjWearModels;
    readonly #field_6: ObjWearModels;
    readonly #field_7: number[] | null;
    readonly #field_8: number[] | null;

    // 822 obf: bootstrap.bcp.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._vbk
        field_1693: ObjType | undefined;
        field_1822: { field_1094: number } | { field_1095: number } | undefined;
        // 822 obf: bootstrap._ehr
        packet: Packet;
    }) {
        if (arg0.field_1693 === undefined || arg0.packet === undefined) {
            throw new Error('765 ');
        }
        const var1 = 1;
        const var2 = 2;
        const var3 = 4;
        const var4 = 8;

        const var9 = arg0.field_1693;
        const var10 = arg0.packet;
        let var11 = var9.method_1831();
        if (var11 !== null) {
            this.#field_5 = var11.clone();
        } else {
            this.#field_5 = new ObjWearModels({});
        }
        var11 = var9.method_1832();
        if (var11 != null) {
            this.#field_6 = var11.clone();
        } else {
            this.#field_6 = new ObjWearModels({});
        }
        this.#field_7 = var9.method_1833()?.slice(0) ?? null;
        this.#field_8 = var9.method_1109()?.slice(0) ?? null;
        const var12 = var10.g1();
        if ((var12 & var1) !== 0) {
            this.#field_5.setWear1(var10.gSmart2or4null());
            this.#field_6.setWear1(var10.gSmart2or4null());
            if (var9.method_1831().getWear2() !== -1 || var9.method_1832().getWear2() !== -1) {
                this.#field_5.setWear2(var10.gSmart2or4null());
                this.#field_6.setWear2(var10.gSmart2or4null());
            }
            if (var9.method_1831().getWear3() !== -1 || var9.method_1832().getWear3() !== -1) {
                this.#field_5.setWear3(var10.gSmart2or4null());
                this.#field_6.setWear3(var10.gSmart2or4null());
            }
        }
        if ((var12 & var2) !== 0) {
            this.#field_5.setHead1(var10.gSmart2or4null());
            this.#field_6.setHead1(var10.gSmart2or4null());
            if (var9.method_1831().getHead2() !== -1 || var9.method_1832().getHead2() !== -1) {
                this.#field_5.setHead2(var10.gSmart2or4null());
                this.#field_6.setHead2(var10.gSmart2or4null());
            }
        }
        if ((var12 & var3) !== 0) {
            const var13 = var10.method_116();
            const var14: number[] = new Array<number>(4);
            var14[0] = var13 & 15;
            var14[1] = (var13 >> 4) & 15;
            var14[2] = (var13 >> 8) & 15;
            var14[3] = (var13 >> 12) & 15;
            for (let var15 = 0; var15 < 4; var15++) {
                if (var14[var15] !== 15) {
                    this.#field_7![var14[var15]] = var10.method_116();
                }
            }
        }
        if ((var12 & var4) !== 0) {
            const var16 = var10.g1();
            const var17: number[] = new Array<number>(2);
            var17[0] = var16 & 15;
            var17[1] = (var16 >> 4) & 15;
            for (let var18 = 0; var18 < 2; var18++) {
                if (var17[var18] !== 15) {
                    this.#field_8![var17[var18]] = var10.method_116();
                }
            }
        }
    }

    // 822 obf: bootstrap.bcp._bex
    method_1831(): ObjWearModels {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bcp._bey
    method_1832(): ObjWearModels {
        return this.#field_6;
    }

    // 822 obf: bootstrap.bcp._bfa
    method_1833(): number[] | null {
        return this.#field_7;
    }

    // 822 obf: bootstrap.bcp._bfc
    method_1109(): number[] | null {
        return this.#field_8;
    }

    // 822 obf: bootstrap.bcp._bfd
    method_1124(arg0?: ObjTypeCustomisation): boolean {
        if (arg0 === null || arg0 === undefined) {
            return false;
        }
        if (!this.#field_5.method_1124(arg0.method_1831())) {
            return false;
        }
        if (!this.#field_6.method_1124(arg0.method_1832())) {
            return false;
        }
        if (!this.#method_7853(this.#field_7, arg0.method_1833())) {
            return false;
        }
        if (!this.#method_7853(this.#field_8, arg0.method_1109())) {
            return false;
        }
        return true;
    }

    #method_7853(arg0?: number[] | null, arg1?: number[] | null): boolean {
        if (arg0 === undefined) {
            return arg1 === undefined;
        }
        if (arg1 === undefined) {
            return false;
        }
        if (arg0 === null) {
            return arg1 === null;
        }
        if (arg1 === null) {
            return false;
        }
        if (arg0.length !== arg1.length) {
            return false;
        }
        for (let var1 = 0; var1 < arg0.length; var1++) {
            if (arg0[var1] !== arg1[var1]) {
                return false;
            }
        }
        return true;
    }
}
