// 858 obf: bootstrap.bne.a
// 858 obf: bootstrap.bne
export class PlayerSkillXPTable {
    readonly #field_1: number[];
    static field_485: PlayerSkillXPTable;

    // 858 obf: bootstrap.bne.<init>
    constructor(arg0?: {
        // 858 obf: bootstrap._exr
        xpTable: number[];
    }) {
        if (arg0 !== undefined && arg0.xpTable !== undefined) {
            this.#field_1 = arg0.xpTable;
            this.#method_6354();
        } else {
            this.#field_1 = new Array<number>(120);
            let var3 = 0;
            for (let var4 = 0; var4 < 120; var4++) {
                const var5 = var4 + 1;
                const var6 = Math.floor(var5 + 300 * Math.pow(2, var5 / 7));
                var3 += var6;
                this.#field_1[var4] = Math.floor(var3 / 4);
            }
            this.#method_6354();
        }
    }

    // 858 obf: bootstrap.bne._gec
    method_644(arg0: number): number {
        let var1_2 = 0;
        for (let var2 = 0; var2 < this.#field_1.length; var2++) {
            if (arg0 >= this.#field_1[var2]) {
                var1_2 = var2 + 1;
            } else {
                break;
            }
        }
        return var1_2;
    }

    // 858 obf: bootstrap.bne._gee
    getLevelFromFineXP(arg0: number): number {
        const var1 = arg0 / 10;
        return this.method_644(var1);
    }

    // 858 obf: bootstrap.bne._gea
    method_643(arg0: number): number {
        if (arg0 < 1) {
            return 0;
        }
        if (arg0 > this.#field_1.length) {
            arg0 = this.#field_1.length;
        }
        return this.#field_1[arg0 - 1];
    }

    // 858 obf: bootstrap.bne._geb
    getFineXPFromLevel(arg0: number): number {
        return this.method_643(arg0) * 10;
    }

    #method_6354(): void {
        for (let var1_2 = 1; var1_2 < this.#field_1.length; var1_2++) {
            if (this.#field_1[var1_2 - 1] < 0) {
                throw new Error('1724 ' + (var1_2 - 1));
            }
            if (this.#field_1[var1_2] < this.#field_1[var1_2 - 1]) {
                throw new Error('1725 ' + var1_2);
            }
        }
    }
}
// 858 obf: bootstrap.bne._ubx
PlayerSkillXPTable.field_485 = new PlayerSkillXPTable();
