import type { class_137 } from '../../../../unidentified/class_137';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.btc
export class QuestType {
    // 831 obf: bootstrap.btc._hf
    readonly myList: {
        method_1998: () => { method_1875: (arg0: unknown, arg1: unknown) => unknown };
        list: (arg0: unknown) => {
            method_3523: (arg0: {
                method_3524: () => unknown;
                getVarValue: (arg0: unknown) => unknown;
                getVarBitValue: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 831 obf: bootstrap.btc._he
    readonly myID: string;
    // 831 obf: bootstrap.btc.name
    name: string;
    // 831 obf: bootstrap.btc._bhs
    field_3853!: string;
    // 831 obf: bootstrap.btc._bht
    progressVarps!: number[];
    // 831 obf: bootstrap.btc._bhv
    varpStartStates!: number[];
    // 831 obf: bootstrap.btc._bhw
    varpEndStates!: number[];
    // 831 obf: bootstrap.btc._bhy
    progressVarbits!: number[];
    // 831 obf: bootstrap.btc._bia
    varbitStartStates!: number[];
    // 831 obf: bootstrap.btc._bic
    varbitEndStates!: number[];
    // 831 obf: bootstrap.btc._bfw
    private field_3854: number;
    // 831 obf: bootstrap.btc.type
    type: number;
    // 831 obf: bootstrap.btc._bfx
    private field_3855: number;
    // 831 obf: bootstrap.btc._bfy
    members: boolean;
    // 831 obf: bootstrap.btc._bfz
    private field_3856: number;
    // 831 obf: bootstrap.btc._bid
    field_3857!: number[];
    // 831 obf: bootstrap.btc._bie
    field_3858!: number;
    // 831 obf: bootstrap.btc._bii
    questRequirements!: number[];
    // 831 obf: bootstrap.btc._bik
    requiredSkills!: number[];
    // 831 obf: bootstrap.btc._bil
    requiredSkillLevels!: number[];
    // 831 obf: bootstrap.btc._bim
    questPointsRequired!: number;
    // 831 obf: bootstrap.btc._bio
    varpRequirements!: number[];
    // 831 obf: bootstrap.btc._bip
    varpMinValues!: number[];
    // 831 obf: bootstrap.btc._bir
    varpMaxValues!: number[];
    // 831 obf: bootstrap.btc._biv
    varpRequirementNames!: string[];
    // 831 obf: bootstrap.btc._bix
    varbitRequirements!: number[];
    // 831 obf: bootstrap.btc._biy
    varbitMinValues!: number[];
    // 831 obf: bootstrap.btc._biz
    varbitMaxValues!: number[];
    // 831 obf: bootstrap.btc._bja
    varbitRequirementNames!: string[];
    // 831 obf: bootstrap.btc.params
    params!: (string | number)[];
    // 831 obf: bootstrap.btc.icon
    icon: number;

    // 831 obf: bootstrap.btc.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 831 obf: bootstrap._ql
            method_1998: () => { method_1875: (arg0: unknown, arg1: unknown) => unknown };

            // 831 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3523: (arg0: {
                    method_3524: () => number | null | undefined;
                    getVarValue: (arg0: unknown) => number;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 831 obf: bootstrap.btc.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 831 obf: bootstrap._ql
            method_1998: () => { method_1875: (arg0: unknown, arg1: unknown) => unknown };

            // 831 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3523: (arg0: {
                    method_3524: () => unknown;
                    getVarValue: (arg0: unknown) => unknown;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('29 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.name = '';

        this.field_3854 = -1;
        this.type = 0;
        this.field_3855 = 0;
        this.members = false;
        this.field_3856 = 0;

        this.icon = -1;
    }

    // 831 obf: bootstrap.btc._bgb
    getID(): string {
        return this.myID;
    }

    // 831 obf: bootstrap.btc.getName
    getName(): string {
        return this.name;
    }

    // 831 obf: bootstrap.btc._bgc
    method_3525(): string {
        return this.field_3853;
    }

    // 831 obf: bootstrap.btc._bge
    method_3526(): number[] {
        return this.progressVarps;
    }

    // 831 obf: bootstrap.btc._bgf
    method_3527(): number[] {
        return this.varpStartStates;
    }

    // 831 obf: bootstrap.btc._bgg
    method_3528(): number[] {
        return this.varpEndStates;
    }

    // 831 obf: bootstrap.btc._bgi
    method_3529(): number[] {
        return this.progressVarbits;
    }

    // 831 obf: bootstrap.btc._bgj
    method_3530(): number[] {
        return this.varbitStartStates;
    }

    // 831 obf: bootstrap.btc._bgk
    method_3531(): number[] {
        return this.varbitEndStates;
    }

    // 831 obf: bootstrap.btc._bgl
    method_3532(): number {
        return this.field_3854;
    }

    // 831 obf: bootstrap.btc._yn
    method_1163(): number {
        return this.type;
    }

    // 831 obf: bootstrap.btc._bgn
    method_3533(): number {
        return this.field_3855;
    }

    // 831 obf: bootstrap.btc._bgo
    method_3534(): boolean {
        return this.members;
    }

    // 831 obf: bootstrap.btc._bgp
    method_3535(): number {
        return this.field_3856;
    }

    // 831 obf: bootstrap.btc._bgr
    method_3536(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 831 obf: bootstrap.btc._bgs
    method_3537(): number {
        return this.field_3858;
    }

    // 831 obf: bootstrap.btc._bgu
    method_3538(): number[] {
        return this.questRequirements;
    }

    // 831 obf: bootstrap.btc._bgw
    method_3539(): number[] {
        return this.requiredSkills;
    }

    // 831 obf: bootstrap.btc._bgx
    method_3540(): number[] {
        return this.requiredSkillLevels;
    }

    // 831 obf: bootstrap.btc._bgz
    method_3541(): number {
        return this.questPointsRequired;
    }

    // 831 obf: bootstrap.btc._bhb
    method_3542(): number[] {
        return this.varpRequirements;
    }

    // 831 obf: bootstrap.btc._bhd
    method_3543(): number[] {
        return this.varpMinValues;
    }

    // 831 obf: bootstrap.btc._bhf
    method_3544(): number[] {
        return this.varpMaxValues;
    }

    // 831 obf: bootstrap.btc._bhh
    method_3545(): string[] {
        return this.varpRequirementNames;
    }

    // 831 obf: bootstrap.btc._bhj
    method_3546(): number[] {
        return this.varbitRequirements;
    }

    // 831 obf: bootstrap.btc._bhl
    method_3547(): number[] {
        return this.varbitMinValues;
    }

    // 831 obf: bootstrap.btc._bhm
    method_3548(): number[] {
        return this.varbitMaxValues;
    }

    // 831 obf: bootstrap.btc._bho
    method_3549(): string[] {
        return this.varbitRequirementNames;
    }

    // 831 obf: bootstrap.btc._bhq
    method_2407(): (string | number)[] {
        return this.params;
    }

    // 831 obf: bootstrap.btc._bhr
    method_2630(): number {
        return this.icon;
    }

    // 831 obf: bootstrap.btc.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('30 ' + this.myID + '30 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1983(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 831 obf: bootstrap.btc._zb
    method_1983(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.method_241(true);
        } else if (arg1 === 2) {
            this.field_3853 = arg0.method_241(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.method_226();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.method_226();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_3854 = arg0.method_226();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.field_3855 = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.field_3856 = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_3857 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_3857[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_3858 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.method_226();
            }
        } else if (arg1 === 14) {
            var3 = arg0.g1();
            this.requiredSkills = new Array<number>(var3);
            this.requiredSkillLevels = new Array<number>(var3);
            for (let var9 = 0; var9 < var3; var9++) {
                this.requiredSkills[var9] = arg0.g1();
                this.requiredSkillLevels[var9] = arg0.g1();
            }
        } else if (arg1 === 15) {
            this.questPointsRequired = arg0.method_226();
        } else if (arg1 === 17) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 18) {
            var3 = arg0.g1();
            this.varpRequirements = new Array<number>(var3);
            this.varpMinValues = new Array<number>(var3);
            this.varpMaxValues = new Array<number>(var3);
            this.varpRequirementNames = new Array<string>(var3);
            for (let var10 = 0; var10 < var3; var10++) {
                this.varpRequirements[var10] = arg0.g4();
                this.varpMinValues[var10] = arg0.g4();
                this.varpMaxValues[var10] = arg0.g4();
                this.varpRequirementNames[var10] = arg0.method_241();
            }
        } else if (arg1 === 19) {
            var3 = arg0.g1();
            this.varbitRequirements = new Array<number>(var3);
            this.varbitMinValues = new Array<number>(var3);
            this.varbitMaxValues = new Array<number>(var3);
            this.varbitRequirementNames = new Array<string>(var3);
            for (let var11 = 0; var11 < var3; var11++) {
                this.varbitRequirements[var11] = arg0.g4();
                this.varbitMinValues[var11] = arg0.g4();
                this.varbitMaxValues[var11] = arg0.g4();
                this.varbitRequirementNames[var11] = arg0.method_241();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.method_241();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 831 obf: bootstrap.btc._bjc
    postDecode(): void {
        if (this.field_3853 === undefined) {
            this.field_3853 = this.name;
        }
    }

    // 831 obf: bootstrap.btc.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.btc._bje
    method_3550(arg0: {
        // 831 obf: bootstrap._lpl
        getVarValue: (arg0: unknown) => number;

        // 831 obf: bootstrap._lpt
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_1998().method_1875(VarDomainType.field_295, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_1998() as { method_1875: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1999: (arg0: unknown) => unknown;
                    }
                ).method_1999(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 831 obf: bootstrap.btc._bjg
    method_3523(arg0: {
        // 831 obf: bootstrap._lpl
        getVarValue: (arg0: unknown) => number;

        // 831 obf: bootstrap._lpt
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_1998().method_1875(VarDomainType.field_295, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_1998() as { method_1875: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1999: (arg0: unknown) => unknown;
                    }
                ).method_1999(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 831 obf: bootstrap.btc._bjh
    method_3551(
        arg0: { method_3524: () => number; getVarValue: (arg0: unknown) => number; getVarBitValue: (arg0: unknown) => number },
        arg1: class_137
    ): boolean {
        if (arg0.method_3524() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.method_2725(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.myList.list(this.questRequirements[var2]).method_3523(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.myList.method_1998().method_1875(VarDomainType.field_295, this.varpRequirements[var3]);
                const var5 = arg0.getVarValue(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.myList.method_1998() as { method_1875: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1999: (arg0: number) => unknown;
                    }
                ).method_1999(this.varbitRequirements[var6]);
                const var8 = arg0.getVarBitValue(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 831 obf: bootstrap.btc._bji
    method_3552(arg0: PlayerVarDomain): boolean {
        if ((arg0.method_3524() as number) < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.btc._bjj
    method_3553(arg0: class_137, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.method_2725(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.btc._bjk
    method_3554(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.myList.list(this.questRequirements[arg1]).method_3523(arg0 as { method_3524: () => unknown; getVarValue: (arg0: unknown) => unknown; getVarBitValue: (arg0: unknown) => unknown; })) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.btc._bjm
    method_3555(arg0: { getVarValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.myList.method_1998().method_1875(VarDomainType.field_295, this.varpRequirements[arg1]);
        const var2 = arg0.getVarValue(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.btc._bjo
    method_3556(arg0: { getVarBitValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.myList.method_1998() as { method_1875: (arg0: unknown, arg1: unknown) => unknown } & {
                method_1999: (arg0: number) => unknown;
            }
        ).method_1999(this.varbitRequirements[arg1]);
        const var2 = arg0.getVarBitValue(var1);
        if (var2 < this.varbitMinValues[arg1] || var2 > this.varbitMaxValues[arg1]) {
            return false;
        }
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
