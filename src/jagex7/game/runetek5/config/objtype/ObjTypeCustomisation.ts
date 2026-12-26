import type { ObjType } from './ObjType';
import type { Packet } from '../../../../bytepacking/Packet';
import { ObjWearModels } from './ObjWearModels';

// 789 obf: bootstrap.tw
export class ObjTypeCustomisation {
    readonly #field_5: ObjWearModels;
    readonly #field_6: ObjWearModels;
    readonly #field_7: number[] | null;
    readonly #field_8: number[] | null;

    // 789 obf: bootstrap.tw.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._ulw
        field_1619: ObjType | undefined;
        field_1818: { field_1561: number } | { field_1562: number } | undefined;
        // 789 obf: bootstrap._efg
        packet: Packet;
    }) {
        if (arg0.field_1619 === undefined || arg0.packet === undefined) {
            throw new Error('470 ');
        }
        const var1 = 1;
        const var2 = 2;
        const var3 = 4;
        const var4 = 8;

        const var9 = arg0.field_1619;
        const var10 = arg0.packet;
        let var11 = var9.method_1587();
        if (var11 !== null) {
            this.#field_5 = var11.clone();
        } else {
            this.#field_5 = new ObjWearModels({});
        }
        var11 = var9.method_1588();
        if (var11 != null) {
            this.#field_6 = var11.clone();
        } else {
            this.#field_6 = new ObjWearModels({});
        }
        this.#field_7 = var9.method_1589()?.slice(0) ?? null;
        this.#field_8 = var9.method_1590()?.slice(0) ?? null;
        const var12 = var10.g1();
        if ((var12 & var1) !== 0) {
            this.#field_5.method_1582(var10.gSmart2or4null());
            this.#field_6.method_1582(var10.gSmart2or4null());
            if (var9.method_1587().getWear2() !== -1 || var9.method_1588().getWear2() !== -1) {
                this.#field_5.method_1583(var10.gSmart2or4null());
                this.#field_6.method_1583(var10.gSmart2or4null());
            }
            if (var9.method_1587().getWear3() !== -1 || var9.method_1588().getWear3() !== -1) {
                this.#field_5.method_1584(var10.gSmart2or4null());
                this.#field_6.method_1584(var10.gSmart2or4null());
            }
        }
        if ((var12 & var2) !== 0) {
            this.#field_5.method_1585(var10.gSmart2or4null());
            this.#field_6.method_1585(var10.gSmart2or4null());
            if (var9.method_1587().getHead2() !== -1 || var9.method_1588().getHead2() !== -1) {
                this.#field_5.method_1586(var10.gSmart2or4null());
                this.#field_6.method_1586(var10.gSmart2or4null());
            }
        }
        if ((var12 & var3) !== 0) {
            const var13 = var10.method_46();
            const var14: number[] = new Array<number>(4);
            var14[0] = var13 & 15;
            var14[1] = (var13 >> 4) & 15;
            var14[2] = (var13 >> 8) & 15;
            var14[3] = (var13 >> 12) & 15;
            for (let var15 = 0; var15 < 4; var15++) {
                if (var14[var15] !== 15) {
                    this.#field_7![var14[var15]] = var10.method_46();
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
                    this.#field_8![var17[var18]] = var10.method_46();
                }
            }
        }
    }

    // 789 obf: bootstrap.tw._bee
    method_1587(): ObjWearModels {
        return this.#field_5;
    }

    // 789 obf: bootstrap.tw._beg
    method_1588(): ObjWearModels {
        return this.#field_6;
    }

    // 789 obf: bootstrap.tw._beh
    method_1589(): number[] | null {
        return this.#field_7;
    }

    // 789 obf: bootstrap.tw._bej
    method_1590(): number[] | null {
        return this.#field_8;
    }

    // 789 obf: bootstrap.tw._bek
    method_41(arg0?: ObjTypeCustomisation): boolean {
        if (arg0 === null || arg0 === undefined) {
            return false;
        }
        if (!this.#field_5.method_41(arg0.method_1587())) {
            return false;
        }
        if (!this.#field_6.method_41(arg0.method_1588())) {
            return false;
        }
        if (!this.#method_7674(this.#field_7, arg0.method_1589())) {
            return false;
        }
        if (!this.#method_7674(this.#field_8, arg0.method_1590())) {
            return false;
        }
        return true;
    }

    #method_7674(arg0?: number[] | null, arg1?: number[] | null): boolean {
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
