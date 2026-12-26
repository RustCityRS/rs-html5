import type { ObjType } from './ObjType';
import type { Packet } from '../../../../bytepacking/Packet';
import { ObjWearModels } from './ObjWearModels';

// 783 obf: bootstrap.nf
export class ObjTypeCustomisation {
    readonly #field_5: ObjWearModels;
    readonly #field_6: ObjWearModels;
    readonly #field_7: number[] | null;
    readonly #field_8: number[] | null;

    // 783 obf: bootstrap.nf.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._uau
        field_2887: ObjType | undefined;
        field_2999: { field_2883: number } | { field_2884: number } | undefined;
        // 783 obf: bootstrap._eci
        packet: Packet;
    }) {
        if (arg0.field_2887 === undefined || arg0.packet === undefined) {
            throw new Error('932 ');
        }
        const var1 = 1;
        const var2 = 2;
        const var3 = 4;
        const var4 = 8;

        const var9 = arg0.field_2887;
        const var10 = arg0.packet;
        let var11 = var9.method_2456();
        if (var11 !== null) {
            this.#field_5 = var11.clone();
        } else {
            this.#field_5 = new ObjWearModels({});
        }
        var11 = var9.method_2457();
        if (var11 != null) {
            this.#field_6 = var11.clone();
        } else {
            this.#field_6 = new ObjWearModels({});
        }
        this.#field_7 = var9.method_1783()?.slice(0) ?? null;
        this.#field_8 = var9.method_1784()?.slice(0) ?? null;
        const var12 = var10.g1();
        if ((var12 & var1) !== 0) {
            this.#field_5.method_2446(var10.gSmart2or4null());
            this.#field_6.method_2446(var10.gSmart2or4null());
            if (var9.method_2456().getWear2() !== -1 || var9.method_2457().getWear2() !== -1) {
                this.#field_5.method_2447(var10.gSmart2or4null());
                this.#field_6.method_2447(var10.gSmart2or4null());
            }
            if (var9.method_2456().getWear3() !== -1 || var9.method_2457().getWear3() !== -1) {
                this.#field_5.method_2448(var10.gSmart2or4null());
                this.#field_6.method_2448(var10.gSmart2or4null());
            }
        }
        if ((var12 & var2) !== 0) {
            this.#field_5.method_2449(var10.gSmart2or4null());
            this.#field_6.method_2449(var10.gSmart2or4null());
            if (var9.method_2456().getHead2() !== -1 || var9.method_2457().getHead2() !== -1) {
                this.#field_5.method_2450(var10.gSmart2or4null());
                this.#field_6.method_2450(var10.gSmart2or4null());
            }
        }
        if ((var12 & var3) !== 0) {
            const var13 = var10.method_171();
            const var14: number[] = new Array<number>(4);
            var14[0] = var13 & 15;
            var14[1] = (var13 >> 4) & 15;
            var14[2] = (var13 >> 8) & 15;
            var14[3] = (var13 >> 12) & 15;
            for (let var15 = 0; var15 < 4; var15++) {
                if (var14[var15] !== 15) {
                    this.#field_7![var14[var15]] = var10.method_171();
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
                    this.#field_8![var17[var18]] = var10.method_171();
                }
            }
        }
    }

    // 783 obf: bootstrap.nf._bei
    method_2456(): ObjWearModels {
        return this.#field_5;
    }

    // 783 obf: bootstrap.nf._bek
    method_2457(): ObjWearModels {
        return this.#field_6;
    }

    // 783 obf: bootstrap.nf._bem
    method_1783(): number[] | null {
        return this.#field_7;
    }

    // 783 obf: bootstrap.nf._beo
    method_1784(): number[] | null {
        return this.#field_8;
    }

    // 783 obf: bootstrap.nf._bep
    method_1759(arg0?: ObjTypeCustomisation): boolean {
        if (arg0 === null || arg0 === undefined) {
            return false;
        }
        if (!this.#field_5.method_1759(arg0.method_2456())) {
            return false;
        }
        if (!this.#field_6.method_1759(arg0.method_2457())) {
            return false;
        }
        if (!this.#method_7594(this.#field_7, arg0.method_1783())) {
            return false;
        }
        if (!this.#method_7594(this.#field_8, arg0.method_1784())) {
            return false;
        }
        return true;
    }

    #method_7594(arg0?: number[] | null, arg1?: number[] | null): boolean {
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
