import type { ObjType } from './ObjType';
import type { Packet } from '../../../../bytepacking/Packet';
import { ObjWearModels } from './ObjWearModels';

// 831 obf: bootstrap.bdp
export class ObjTypeCustomisation {
    readonly #field_5: ObjWearModels;
    readonly #field_6: ObjWearModels;
    readonly #field_7: number[] | null;
    readonly #field_8: number[] | null;

    // 831 obf: bootstrap.bdp.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._vlq
        field_909: ObjType | undefined;
        field_2327: { field_2193: number } | { field_2194: number } | undefined;
        // 831 obf: bootstrap._eib
        packet: Packet;
    }) {
        if (arg0.field_909 === undefined || arg0.packet === undefined) {
            throw new Error('28 ');
        }
        const var1 = 1;
        const var2 = 2;
        const var3 = 4;
        const var4 = 8;

        const var9 = arg0.field_909;
        const var10 = arg0.packet;
        let var11 = var9.method_337();
        if (var11 !== null) {
            this.#field_5 = var11.clone();
        } else {
            this.#field_5 = new ObjWearModels({});
        }
        var11 = var9.method_338();
        if (var11 != null) {
            this.#field_6 = var11.clone();
        } else {
            this.#field_6 = new ObjWearModels({});
        }
        this.#field_7 = var9.method_339()?.slice(0) ?? null;
        this.#field_8 = var9.method_340()?.slice(0) ?? null;
        const var12 = var10.g1();
        if ((var12 & var1) !== 0) {
            this.#field_5.setWear1(var10.gSmart2or4null());
            this.#field_6.setWear1(var10.gSmart2or4null());
            if (var9.method_337().getWear2() !== -1 || var9.method_338().getWear2() !== -1) {
                this.#field_5.setWear2(var10.gSmart2or4null());
                this.#field_6.setWear2(var10.gSmart2or4null());
            }
            if (var9.method_337().getWear3() !== -1 || var9.method_338().getWear3() !== -1) {
                this.#field_5.setWear3(var10.gSmart2or4null());
                this.#field_6.setWear3(var10.gSmart2or4null());
            }
        }
        if ((var12 & var2) !== 0) {
            this.#field_5.setHead1(var10.gSmart2or4null());
            this.#field_6.setHead1(var10.gSmart2or4null());
            if (var9.method_337().getHead2() !== -1 || var9.method_338().getHead2() !== -1) {
                this.#field_5.setHead2(var10.gSmart2or4null());
                this.#field_6.setHead2(var10.gSmart2or4null());
            }
        }
        if ((var12 & var3) !== 0) {
            const var13 = var10.method_226();
            const var14: number[] = new Array<number>(4);
            var14[0] = var13 & 15;
            var14[1] = (var13 >> 4) & 15;
            var14[2] = (var13 >> 8) & 15;
            var14[3] = (var13 >> 12) & 15;
            for (let var15 = 0; var15 < 4; var15++) {
                if (var14[var15] !== 15) {
                    this.#field_7![var14[var15]] = var10.method_226();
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
                    this.#field_8![var17[var18]] = var10.method_226();
                }
            }
        }
    }

    // 831 obf: bootstrap.bdp._bfo
    method_337(): ObjWearModels {
        return this.#field_5;
    }

    // 831 obf: bootstrap.bdp._bfq
    method_338(): ObjWearModels {
        return this.#field_6;
    }

    // 831 obf: bootstrap.bdp._bfs
    method_339(): number[] | null {
        return this.#field_7;
    }

    // 831 obf: bootstrap.bdp._bft
    method_340(): number[] | null {
        return this.#field_8;
    }

    // 831 obf: bootstrap.bdp._bfu
    method_336(arg0?: ObjTypeCustomisation): boolean {
        if (arg0 === null || arg0 === undefined) {
            return false;
        }
        if (!this.#field_5.method_336(arg0.method_337())) {
            return false;
        }
        if (!this.#field_6.method_336(arg0.method_338())) {
            return false;
        }
        if (!this.#method_7548(this.#field_7, arg0.method_339())) {
            return false;
        }
        if (!this.#method_7548(this.#field_8, arg0.method_340())) {
            return false;
        }
        return true;
    }

    #method_7548(arg0?: number[] | null, arg1?: number[] | null): boolean {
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
