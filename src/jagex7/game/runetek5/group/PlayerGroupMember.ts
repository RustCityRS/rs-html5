import type { PlayerGroup } from './PlayerGroup';

import type { Packet } from '../../../bytepacking/Packet';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerStat } from '../player/PlayerStat';

// 831 obf: bootstrap.ben.a
const field_6272 = 1;
// 831 obf: bootstrap.ben.b
const field_6273 = 2;

// 831 obf: bootstrap.ben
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

    // 831 obf: bootstrap.ben.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('717 ');
        }

        this.#field_3 = arg0.method_241();
        const var1_2 = arg0.g1();
        this.#field_2 = (var1_2 & field_6272) !== 0;
        this.#field_5 = (var1_2 & field_6273) !== 0;
        this.#field_1 = new Array<PlayerStat>(arg1.method_3292().method_3293());
        const var2_2 = arg0.g1();
        if (var2_2 > this.#field_1.length) {
            throw new Error('716 ' + var2_2 + '716 ' + this.#field_1.length);
        }
        for (let var3_2 = 0; var3_2 < this.#field_1.length; var3_2++) {
            const var4_2 = new PlayerStat({
                field_3682: arg1.method_3292().method_3294(var3_2),
                field_3683: true
            });
            this.#field_1[var3_2] = var4_2;
            if (var3_2 < var2_2) {
                var4_2.method_3284(arg0.g4());
            } else {
                var4_2.method_3284(0);
            }
            var4_2.method_3285(var4_2.method_2718());
        }
        this.#field_6 = VarContainerSparse();
        const var5_2 = arg0.method_226();
        if (var5_2 !== 0) {
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                const var7_2 = arg1.method_3295().method_3296(arg0);
                if (var7_2 === null) throw new TypeError("Cannot read properties of null (reading 'id')");
                this.#field_6.method_1597(var7_2.id, var7_2.id);
            }
        }
        this.#field_4 = arg0.method_226();
        if (this.#field_4 === 65535) {
            this.#field_4 = -1;
        }
        this.#field_7 = arg0.g1();
        this.#field_8 = arg0.g1();
        this.#field_9 = arg0.g1();
    }

    // 831 obf: bootstrap.ben._qix
    method_3298(arg0: number): PlayerStat {
        return this.#field_1[arg0];
    }

    // 831 obf: bootstrap.ben._qiz
    method_3299(): boolean {
        return this.#field_2;
    }

    // 831 obf: bootstrap.ben._fiv
    getDisplayName(): unknown {
        return this.#field_3;
    }

    // 831 obf: bootstrap.ben._fiw
    method_1741(arg0: unknown): void {
        this.#field_3 = arg0;
    }

    // 831 obf: bootstrap.ben._qja
    method_3300(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.ben._qjb
    method_3301(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 831 obf: bootstrap.ben._qjd
    method_3302(): boolean {
        return this.#field_5;
    }

    // 831 obf: bootstrap.ben._qje
    method_3303(arg0: boolean): void {
        this.#field_5 = arg0;
    }

    // 831 obf: bootstrap.ben._qjg
    method_3297(): VarContainerSparse {
        return this.#field_6;
    }

    // 831 obf: bootstrap.ben._lng
    method_2600(): number {
        return this.#field_7;
    }

    // 831 obf: bootstrap.ben._qjh
    method_3304(arg0: number): void {
        this.#field_7 = arg0;
    }

    // 831 obf: bootstrap.ben._drp
    method_1202(): number {
        return this.#field_8;
    }

    // 831 obf: bootstrap.ben._qjj
    method_1962(arg0: number): void {
        this.#field_8 = arg0;
    }

    // 831 obf: bootstrap.ben._led
    method_1854(): number {
        return this.#field_9;
    }

    // 831 obf: bootstrap.ben._lef
    method_3265(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 831 obf: bootstrap.ben._qjk
    method_3305(): VarContainerSparse | undefined {
        return this.#field_10;
    }

    // 831 obf: bootstrap.ben._qjm
    method_3306(arg0: PlayerGroupMember): void {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].method_3284(arg0.method_3298(var1_2).method_2717());
            this.#field_1[var1_2].method_3285(this.#field_1[var1_2].method_2718());
        }
        this.#field_6.clear();
        const var2_2 = arg0.method_3297().method_1595();
        for (const var3 in var2_2) {
            this.#field_6.method_1597(Number(var3), var2_2[Number(var3)]);
        }
        this.#field_2 = arg0.method_3299();
    }

    // 831 obf: bootstrap.ben._qjo
    method_3307(): void {
        this.#field_10 = VarContainerSparse();
    }
}
