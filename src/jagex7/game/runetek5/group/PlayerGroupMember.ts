import type { PlayerGroup } from './PlayerGroup';

import type { Packet } from '../../../bytepacking/Packet';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerStat } from '../player/PlayerStat';

// 854 obf: bootstrap.tf.a
const field_6012 = 1;
// 854 obf: bootstrap.tf.b
const field_6013 = 2;

// 854 obf: bootstrap.tf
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

    // 854 obf: bootstrap.tf.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1722 ');
        }

        this.#field_3 = arg0.method_111();
        const var1_2 = arg0.g1();
        this.#field_2 = (var1_2 & field_6012) !== 0;
        this.#field_5 = (var1_2 & field_6013) !== 0;
        this.#field_1 = new Array<PlayerStat>(arg1.method_2809().method_2810());
        const var2_2 = arg0.g1();
        if (var2_2 > this.#field_1.length) {
            throw new Error('1721 ' + var2_2 + '1721 ' + this.#field_1.length);
        }
        for (let var3_2 = 0; var3_2 < this.#field_1.length; var3_2++) {
            const var4_2 = new PlayerStat({
                field_3344: arg1.method_2809().method_2811(var3_2),
                field_3345: true
            });
            this.#field_1[var3_2] = var4_2;
            if (var3_2 < var2_2) {
                var4_2.method_2798(arg0.g4());
            } else {
                var4_2.method_2798(0);
            }
            var4_2.method_2801(var4_2.method_2802());
        }
        this.#field_6 = VarContainerSparse();
        const var5_2 = arg0.method_112();
        if (var5_2 !== 0) {
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                const var7_2 = arg1.method_2812().method_2813(arg0);
                if (var7_2 === null) throw new TypeError("Cannot read properties of null (reading 'id')");
                this.#field_6.method_2795(var7_2.id, var7_2.id);
            }
        }
        this.#field_4 = arg0.method_112();
        if (this.#field_4 === 65535) {
            this.#field_4 = -1;
        }
        this.#field_7 = arg0.g1();
        this.#field_8 = arg0.g1();
        this.#field_9 = arg0.g1();
    }

    // 854 obf: bootstrap.tf._qkq
    method_2815(arg0: number): PlayerStat {
        return this.#field_1[arg0];
    }

    // 854 obf: bootstrap.tf._qks
    method_2816(): boolean {
        return this.#field_2;
    }

    // 854 obf: bootstrap.tf._ffs
    getDisplayName(): unknown {
        return this.#field_3;
    }

    // 854 obf: bootstrap.tf._fft
    method_2789(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 854 obf: bootstrap.tf._qku
    method_2817(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.tf._qkv
    method_2818(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 854 obf: bootstrap.tf._qkw
    method_2819(): boolean {
        return this.#field_5;
    }

    // 854 obf: bootstrap.tf._qkx
    method_2820(arg0: boolean): void {
        this.#field_5 = arg0;
    }

    // 854 obf: bootstrap.tf._qkz
    method_2814(): VarContainerSparse {
        return this.#field_6;
    }

    // 854 obf: bootstrap.tf._lmd
    method_2821(): number {
        return this.#field_7;
    }

    // 854 obf: bootstrap.tf._qlb
    method_2822(arg0: number): void {
        this.#field_7 = arg0;
    }

    // 854 obf: bootstrap.tf._dpl
    method_974(): number {
        return this.#field_8;
    }

    // 854 obf: bootstrap.tf._qlc
    method_973(arg0: number): void {
        this.#field_8 = arg0;
    }

    // 854 obf: bootstrap.tf._lcu
    method_2547(): number {
        return this.#field_9;
    }

    // 854 obf: bootstrap.tf._lcv
    method_2823(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 854 obf: bootstrap.tf._qld
    method_2824(): VarContainerSparse | undefined {
        return this.#field_10;
    }

    // 854 obf: bootstrap.tf._qlf
    method_2825(arg0: PlayerGroupMember): void {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].method_2798(arg0.method_2815(var1_2).method_2796());
            this.#field_1[var1_2].method_2801(this.#field_1[var1_2].method_2802());
        }
        this.#field_6.clear();
        const var2_2 = arg0.method_2814().method_2793();
        for (const var3 in var2_2) {
            this.#field_6.method_2795(Number(var3), var2_2[Number(var3)]);
        }
        this.#field_2 = arg0.method_2816();
    }

    // 854 obf: bootstrap.tf._qlh
    method_2826(): void {
        this.#field_10 = VarContainerSparse();
    }
}
