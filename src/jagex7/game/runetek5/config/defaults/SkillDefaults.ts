import type { Packet } from '../../../../bytepacking/Packet';
import { PlayerSkill } from './PlayerSkill';
import { PlayerSkillXPTable } from './PlayerSkillXPTable';

// 858 obf: bootstrap.bmx
export class SkillDefaults {
    readonly #field_1: PlayerSkill[] | null = null;

    // 858 obf: bootstrap.bmx.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.data
        data: Packet | undefined;
    }) {
        if (arg0.data === undefined) {
            throw new Error('1020 ');
        }
        let var3: PlayerSkillXPTable[] | null = null;

        const var4 = arg0.data;
        while (true) {
            const var5 = var4.g1();
            if (var5 === 0) {
                break;
            } else if (var5 === 1) {
                const var6 = var4.g1();
                this.#field_1 = new Array<PlayerSkill>(var6);
                for (let var7 = 0; var7 < var6; var7++) {
                    const var8 = var4.g1();
                    const var9 = var4.g2();
                    const var10 = var4.g1();
                    let var11 = 0;
                    let var12 = PlayerSkillXPTable.field_485;
                    let var13 = 1;
                    const var14 = (var10 & 1) !== 0;
                    if ((var10 & 2) !== 0) {
                        var11 = var4.g1();
                    }
                    if ((var10 & 4) !== 0) {
                        var12 = var3![var4.g1()];
                    }
                    if ((var10 & 8) !== 0) {
                        var13 = var4.g1s();
                    }
                    const var15 = var4.g1() === 1;
                    this.#field_1[var8] = new PlayerSkill({
                        id: var8,
                        maxLevel: var9,
                        membersOnly: var14,
                        getActive: var15,
                        cappedLevel: var11,
                        xpTable: var12,
                        baseLevel: var13
                    });
                }
            } else if (var5 === 2) {
                var3 = new Array<PlayerSkillXPTable>(var4.g1());
                let var16 = var4.g1();
                while (var16 !== 255) {
                    const var17: number[] = new Array<number>(var4.g2());
                    for (let var18 = 0; var18 < var17.length; var18++) {
                        var17[var18] = var4.g4();
                    }
                    var3[var16] = new PlayerSkillXPTable({ xpTable: var17 });
                    var16 = var4.g1();
                }
            } else {
                throw new Error('1019 ' + var5);
            }
        }
    }

    // 858 obf: bootstrap.bmx._exh
    getSkill(arg0: number): PlayerSkill {
        return this.#field_1![arg0];
    }

    // 858 obf: bootstrap.bmx._exj
    getSkillCount(): number {
        return this.#field_1!.length;
    }
}
