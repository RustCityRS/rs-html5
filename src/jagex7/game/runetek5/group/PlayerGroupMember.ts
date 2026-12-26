import type { PlayerGroup } from './PlayerGroup';

import type { Packet } from '../../../bytepacking/Packet';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerStat } from '../player/PlayerStat';

// 855 obf: bootstrap.bvf.a
const field_6914 = 1;
// 855 obf: bootstrap.bvf.b
const field_6915 = 2;

// 855 obf: bootstrap.bvf
export class PlayerGroupMember {
    readonly #field_1: PlayerStat[];
    #field_2: boolean;
    #field_3: unknown;
    #field_4: number;
    #field_5: boolean;
    readonly #field_6: VarContainerSparse;
    #field_7: number;
    #field_8: number;
    #field_9: number;
    #field_10: VarContainerSparse | undefined;

    // 855 obf: bootstrap.bvf.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1513 ');
        }

        this.#field_3 = arg0.method_661();
        const var1_2 = arg0.g1();
        this.#field_2 = (var1_2 & field_6914) !== 0;
        this.#field_5 = (var1_2 & field_6915) !== 0;
        this.#field_1 = new Array<PlayerStat>(arg1.method_3560().method_3544());
        const var2_2 = arg0.g1();
        if (var2_2 > this.#field_1.length) {
            throw new Error('1512 ' + var2_2 + '1512 ' + this.#field_1.length);
        }
        for (let var3_2 = 0; var3_2 < this.#field_1.length; var3_2++) {
            const var4_2 = new PlayerStat({
                field_3606: arg1.method_3560().method_3543(var3_2),
                field_3607: true
            });
            this.#field_1[var3_2] = var4_2;
            if (var3_2 < var2_2) {
                var4_2.method_3522(arg0.g4());
            } else {
                var4_2.method_3522(0);
            }
            var4_2.method_3525(var4_2.method_3526());
        }
        this.#field_6 = VarContainerSparse();
        const var5_2 = arg0.method_142();
        if (var5_2 !== 0) {
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                const var7_2 = arg1.method_3921().method_3639(arg0);
                if (var7_2 === null) throw new TypeError("Cannot read properties of null (reading 'id')");
                this.#field_6.method_2919(var7_2.id, var7_2.id);
            }
        }
        this.#field_4 = arg0.method_142();
        if (this.#field_4 === 65535) {
            this.#field_4 = -1;
        }
        this.#field_7 = arg0.g1();
        this.#field_8 = arg0.g1();
        this.#field_9 = arg0.g1();
    }

    // 855 obf: bootstrap.bvf._qks
    method_3793(arg0: number): PlayerStat {
        return this.#field_1[arg0];
    }

    // 855 obf: bootstrap.bvf._qkt
    method_3792(): boolean {
        return this.#field_2;
    }

    // 855 obf: bootstrap.bvf._ffa
    getDisplayName(): unknown {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bvf._ffb
    method_2987(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 855 obf: bootstrap.bvf._qkv
    method_3790(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.bvf._qkx
    method_3983(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 855 obf: bootstrap.bvf._qky
    method_3791(): boolean {
        return this.#field_5;
    }

    // 855 obf: bootstrap.bvf._qkz
    method_3984(arg0: boolean): void {
        this.#field_5 = arg0;
    }

    // 855 obf: bootstrap.bvf._qlb
    method_3982(): VarContainerSparse {
        return this.#field_6;
    }

    // 855 obf: bootstrap.bvf._lmj
    method_3503(): number {
        return this.#field_7;
    }

    // 855 obf: bootstrap.bvf._qld
    method_3985(arg0: number): void {
        this.#field_7 = arg0;
    }

    // 855 obf: bootstrap.bvf._dor
    method_1507(): number {
        return this.#field_8;
    }

    // 855 obf: bootstrap.bvf._qle
    method_1786(arg0: number): void {
        this.#field_8 = arg0;
    }

    // 855 obf: bootstrap.bvf._lde
    method_1321(): number {
        return this.#field_9;
    }

    // 855 obf: bootstrap.bvf._ldf
    method_3431(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 855 obf: bootstrap.bvf._qlf
    method_3788(): VarContainerSparse | undefined {
        return this.#field_10;
    }

    // 855 obf: bootstrap.bvf._qlg
    method_3986(arg0: PlayerGroupMember): void {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].method_3522(arg0.method_3793(var1_2).method_3520());
            this.#field_1[var1_2].method_3525(this.#field_1[var1_2].method_3526());
        }
        this.#field_6.clear();
        const var2_2 = arg0.method_3982().method_2917();
        for (const var3 in var2_2) {
            this.#field_6.method_2919(Number(var3), var2_2[Number(var3)]);
        }
        this.#field_2 = arg0.method_3792();
    }

    // 855 obf: bootstrap.bvf._qli
    method_3789(): void {
        this.#field_10 = VarContainerSparse();
    }
}
