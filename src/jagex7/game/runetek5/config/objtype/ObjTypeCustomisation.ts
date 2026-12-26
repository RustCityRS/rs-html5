import type { ObjType } from './ObjType';
import type { Packet } from '../../../../bytepacking/Packet';
import { ObjWearModels } from './ObjWearModels';

// 858 obf: bootstrap.bka
export class ObjTypeCustomisation {
    readonly #field_5: ObjWearModels;
    readonly #field_6: ObjWearModels;
    readonly #field_7: number[] | null;
    readonly #field_8: number[] | null;

    // 858 obf: bootstrap.bka.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._vnd
        field_1731: ObjType | undefined;
        field_1765: { field_1724: number } | { field_1615: number } | undefined;
        // 858 obf: bootstrap._efb
        packet: Packet;
    }) {
        if (arg0.field_1731 === undefined || arg0.packet === undefined) {
            throw new Error('887 ');
        }
        const var1 = 1;
        const var2 = 2;
        const var3 = 4;
        const var4 = 8;

        const var9 = arg0.field_1731;
        const var10 = arg0.packet;
        let var11 = var9.getManWear();
        if (var11 !== null) {
            this.#field_5 = var11.clone();
        } else {
            this.#field_5 = new ObjWearModels({});
        }
        var11 = var9.getWomanWear();
        if (var11 != null) {
            this.#field_6 = var11.clone();
        } else {
            this.#field_6 = new ObjWearModels({});
        }
        this.#field_7 = var9.getRecolD()?.slice(0) ?? null;
        this.#field_8 = var9.getRetexD()?.slice(0) ?? null;
        const var12 = var10.g1();
        if ((var12 & var1) !== 0) {
            this.#field_5.setWear1(var10.gSmart2or4null());
            this.#field_6.setWear1(var10.gSmart2or4null());
            if (var9.getManWear().getWear2() !== -1 || var9.getWomanWear().getWear2() !== -1) {
                this.#field_5.setWear2(var10.gSmart2or4null());
                this.#field_6.setWear2(var10.gSmart2or4null());
            }
            if (var9.getManWear().getWear3() !== -1 || var9.getWomanWear().getWear3() !== -1) {
                this.#field_5.setWear3(var10.gSmart2or4null());
                this.#field_6.setWear3(var10.gSmart2or4null());
            }
        }
        if ((var12 & var2) !== 0) {
            this.#field_5.setHead1(var10.gSmart2or4null());
            this.#field_6.setHead1(var10.gSmart2or4null());
            if (var9.getManWear().getHead2() !== -1 || var9.getWomanWear().getHead2() !== -1) {
                this.#field_5.setHead2(var10.gSmart2or4null());
                this.#field_6.setHead2(var10.gSmart2or4null());
            }
        }
        if ((var12 & var3) !== 0) {
            const var13 = var10.g2();
            const var14: number[] = new Array<number>(4);
            var14[0] = var13 & 15;
            var14[1] = (var13 >> 4) & 15;
            var14[2] = (var13 >> 8) & 15;
            var14[3] = (var13 >> 12) & 15;
            for (let var15 = 0; var15 < 4; var15++) {
                if (var14[var15] !== 15) {
                    this.#field_7![var14[var15]] = var10.g2();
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
                    this.#field_8![var17[var18]] = var10.g2();
                }
            }
        }
    }

    // 858 obf: bootstrap.bka._bfh
    getManWear(): ObjWearModels {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bka._bfi
    getWomanWear(): ObjWearModels {
        return this.#field_6;
    }

    // 858 obf: bootstrap.bka._bfk
    getRecolD(): number[] | null {
        return this.#field_7;
    }

    // 858 obf: bootstrap.bka._bfm
    getRetexD(): number[] | null {
        return this.#field_8;
    }

    // 858 obf: bootstrap.bka._bfn
    equals(arg0?: ObjTypeCustomisation): boolean {
        if (arg0 === null || arg0 === undefined) {
            return false;
        }
        if (!this.#field_5.equals(arg0.getManWear())) {
            return false;
        }
        if (!this.#field_6.equals(arg0.getWomanWear())) {
            return false;
        }
        if (!this.#method_6585(this.#field_7, arg0.getRecolD())) {
            return false;
        }
        if (!this.#method_6585(this.#field_8, arg0.getRetexD())) {
            return false;
        }
        return true;
    }

    #method_6585(arg0?: number[] | null, arg1?: number[] | null): boolean {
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
