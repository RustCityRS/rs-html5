import type { PlayerSkillXPTable } from './PlayerSkillXPTable';

// 858 obf: bootstrap.beu.a
// 858 obf: bootstrap.beu
export class PlayerSkill {
    readonly #field_1: number;
    readonly #field_2: boolean;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: PlayerSkillXPTable;
    readonly #field_6: number;

    // 858 obf: bootstrap.beu.<init>
    constructor(arg0: {
        // 858 obf: bootstrap.id
        id: number;
        // 858 obf: bootstrap._exl
        maxLevel: number;
        // 858 obf: bootstrap._exn
        membersOnly: boolean;
        // 858 obf: bootstrap._exo
        getActive: boolean;
        // 858 obf: bootstrap._exq
        cappedLevel: number;
        // 858 obf: bootstrap._exr
        xpTable: PlayerSkillXPTable;
        // 858 obf: bootstrap._exs
        baseLevel: number;
    }) {
        if (arg0.id === undefined || arg0.maxLevel === undefined || arg0.membersOnly === undefined || arg0.getActive === undefined || arg0.cappedLevel === undefined || arg0.xpTable === undefined || arg0.baseLevel === undefined) {
            throw new Error('1060 ');
        }
        this.#field_1 = arg0.maxLevel;
        this.#field_2 = arg0.membersOnly;
        this.#field_5 = arg0.xpTable;
        this.#field_6 = arg0.baseLevel;
        if (this.#field_2) {
            this.#field_4 = arg0.cappedLevel;
            this.#field_3 = this.getFineXPFromLevel(arg0.cappedLevel);
        } else {
            this.#field_4 = -1;
            this.#field_3 = -1;
        }
    }

    // 858 obf: bootstrap.beu._exn
    membersOnly(): boolean {
        return this.#field_2;
    }

    // 858 obf: bootstrap.beu._gea
    method_643(arg0: number): number {
        if (arg0 > this.#field_1) {
            arg0 = this.#field_1;
        }
        return this.#field_5.method_643(arg0 - this.#field_6);
    }

    // 858 obf: bootstrap.beu._geb
    getFineXPFromLevel(arg0: number): number {
        return this.method_643(arg0) * 10;
    }

    // 858 obf: bootstrap.beu._gec
    method_644(arg0: number): number {
        const var1_2 = this.#field_5.method_644(arg0) + this.#field_6;
        if (var1_2 > this.#field_1) {
            return this.#field_1;
        }
        return var1_2;
    }

    // 858 obf: bootstrap.beu._gee
    getLevelFromFineXP(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_644(var1);
    }

    // 858 obf: bootstrap.beu._geg
    getCappedXP(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.beu._gei
    getCappedLevel(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.beu._gej
    isCapped(): boolean {
        return this.#field_3 !== -1;
    }
}
