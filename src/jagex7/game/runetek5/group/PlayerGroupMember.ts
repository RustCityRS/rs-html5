import type { PlayerGroup } from './PlayerGroup';

import type { Packet } from '../../../bytepacking/Packet';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerStat } from '../player/PlayerStat';

// 858 obf: bootstrap.pf.a
const field_3037 = 1;
// 858 obf: bootstrap.pf.b
const field_3038 = 2;

// 858 obf: bootstrap.pf
export class PlayerGroupMember {
    readonly #field_1: PlayerStat[];
    #field_2: boolean;
    #field_3: string;
    #field_4: number;
    #field_5: boolean;
    readonly #field_6: VarContainerSparse;
    #field_7: number;
    #field_8: number;
    #field_9: number;
    #field_10: VarContainerSparse | undefined;

    // 858 obf: bootstrap.pf.<init>
    constructor(arg0: Packet, arg1: Parameters<typeof PlayerGroup.prototype.decode>[1]) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1586 ');
        }

        this.#field_3 = arg0.gjstr();
        const var1_2 = arg0.g1();
        this.#field_2 = (var1_2 & field_3037) !== 0;
        this.#field_5 = (var1_2 & field_3038) !== 0;
        this.#field_1 = new Array<PlayerStat>(arg1.getSkillDefaults().getSkillCount());
        const var2_2 = arg0.g1();
        if (var2_2 > this.#field_1.length) {
            throw new Error('1585 ' + var2_2 + '1585 ' + this.#field_1.length);
        }
        for (let var3_2 = 0; var3_2 < this.#field_1.length; var3_2++) {
            const var4_2 = new PlayerStat({
                skill: arg1.getSkillDefaults().getSkill(var3_2),
                fineXP: true
            });
            this.#field_1[var3_2] = var4_2;
            if (var3_2 < var2_2) {
                var4_2.setXP(arg0.g4());
            } else {
                var4_2.setXP(0);
            }
            var4_2.setCurrentLevel(var4_2.getXPLevel());
        }
        this.#field_6 = VarContainerSparse();
        const var5_2 = arg0.g2();
        if (var5_2 !== 0) {
            for (let var6_2 = 0; var6_2 < var5_2; var6_2++) {
                const var7_2 = arg1.getVarPlayerTypeList().method_645(arg0);
                if (var7_2 === null) throw new TypeError("Cannot read properties of null (reading 'id')");
                this.#field_6.method_641(var7_2.id, var7_2.id);
            }
        }
        this.#field_4 = arg0.g2();
        if (this.#field_4 === 65535) {
            this.#field_4 = -1;
        }
        this.#field_7 = arg0.g1();
        this.#field_8 = arg0.g1();
        this.#field_9 = arg0.g1();
    }

    // 858 obf: bootstrap.pf._qjs
    method_647(arg0: number): PlayerStat {
        return this.#field_1[arg0];
    }

    // 858 obf: bootstrap.pf._qju
    method_648(): boolean {
        return this.#field_2;
    }

    // 858 obf: bootstrap.pf._fey
    getDisplayName(): string {
        return this.#field_3;
    }

    // 858 obf: bootstrap.pf._fez
    method_649(arg0: string): void {
        this.#field_3 = arg0;
    }

    // 858 obf: bootstrap.pf._qjw
    method_650(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.pf._qjx
    method_651(arg0: number): void {
        this.#field_4 = arg0;
    }

    // 858 obf: bootstrap.pf._qjz
    method_652(): boolean {
        return this.#field_5;
    }

    // 858 obf: bootstrap.pf._qka
    method_653(arg0: boolean): void {
        this.#field_5 = arg0;
    }

    // 858 obf: bootstrap.pf._qkb
    method_646(): VarContainerSparse {
        return this.#field_6;
    }

    // 858 obf: bootstrap.pf._lly
    getRank(): number {
        return this.#field_7;
    }

    // 858 obf: bootstrap.pf._qkc
    method_654(arg0: number): void {
        this.#field_7 = arg0;
    }

    // 858 obf: bootstrap.pf._dpm
    getStatus(): number {
        return this.#field_8;
    }

    // 858 obf: bootstrap.pf._qkd
    method_595(arg0: number): void {
        this.#field_8 = arg0;
    }

    // 858 obf: bootstrap.pf._lcq
    getTeam(): number {
        return this.#field_9;
    }

    // 858 obf: bootstrap.pf._lcr
    setTeam(arg0: number): void {
        this.#field_9 = arg0;
    }

    // 858 obf: bootstrap.pf._qkf
    method_655(): VarContainerSparse | undefined {
        return this.#field_10;
    }

    // 858 obf: bootstrap.pf._qkh
    method_656(arg0: PlayerGroupMember): void {
        for (let var1_2 = 0; var1_2 < this.#field_1.length; var1_2++) {
            this.#field_1[var1_2].setXP(arg0.method_647(var1_2).getXP());
            this.#field_1[var1_2].setCurrentLevel(this.#field_1[var1_2].getXPLevel());
        }
        this.#field_6.clear();
        const var2_2 = arg0.method_646().method_639();
        for (const var3 in var2_2) {
            this.#field_6.method_641(Number(var3), var2_2[Number(var3)]);
        }
        this.#field_2 = arg0.method_648();
    }

    // 858 obf: bootstrap.pf._qkj
    method_657(): void {
        this.#field_10 = VarContainerSparse();
    }
}
