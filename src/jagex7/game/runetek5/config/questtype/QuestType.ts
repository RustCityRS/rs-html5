import type { class_108 } from '../../../../unidentified/class_108';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.ra
export class QuestType {
    // 854 obf: bootstrap.ra._hj
    readonly myList: {
        method_2020: () => { method_2061: (arg0: unknown, arg1: unknown) => unknown };
        list: (arg0: unknown) => {
            method_3505: (arg0: {
                method_3744: () => unknown;
                getVarValue: (arg0: unknown) => unknown;
                getVarBitValue: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 854 obf: bootstrap.ra._hh
    readonly myID: string;
    // 854 obf: bootstrap.ra.name
    name: string;
    // 854 obf: bootstrap.ra._bgy
    field_3901!: string;
    // 854 obf: bootstrap.ra._bha
    progressVarps!: number[];
    // 854 obf: bootstrap.ra._bhc
    varpStartStates!: number[];
    // 854 obf: bootstrap.ra._bhd
    varpEndStates!: number[];
    // 854 obf: bootstrap.ra._bhf
    progressVarbits!: number[];
    // 854 obf: bootstrap.ra._bhg
    varbitStartStates!: number[];
    // 854 obf: bootstrap.ra._bhi
    varbitEndStates!: number[];
    // 854 obf: bootstrap.ra._bey
    private field_3902: number;
    // 854 obf: bootstrap.ra.type
    type: number;
    // 854 obf: bootstrap.ra._bez
    private field_3903: number;
    // 854 obf: bootstrap.ra._bfb
    members: boolean;
    // 854 obf: bootstrap.ra._bfd
    private field_3904: number;
    // 854 obf: bootstrap.ra._bhj
    field_3905!: number[];
    // 854 obf: bootstrap.ra._bhl
    field_3906!: number;
    // 854 obf: bootstrap.ra._bhn
    questRequirements!: number[];
    // 854 obf: bootstrap.ra._bho
    requiredSkills!: number[];
    // 854 obf: bootstrap.ra._bhq
    requiredSkillLevels!: number[];
    // 854 obf: bootstrap.ra._bhs
    questPointsRequired!: number;
    // 854 obf: bootstrap.ra._bhu
    varpRequirements!: number[];
    // 854 obf: bootstrap.ra._bhv
    varpMinValues!: number[];
    // 854 obf: bootstrap.ra._bhx
    varpMaxValues!: number[];
    // 854 obf: bootstrap.ra._bhy
    varpRequirementNames!: string[];
    // 854 obf: bootstrap.ra._bhz
    varbitRequirements!: number[];
    // 854 obf: bootstrap.ra._bia
    varbitMinValues!: number[];
    // 854 obf: bootstrap.ra._bic
    varbitMaxValues!: number[];
    // 854 obf: bootstrap.ra._bid
    varbitRequirementNames!: string[];
    // 854 obf: bootstrap.ra.params
    params!: (string | number)[];
    // 854 obf: bootstrap.ra.icon
    icon: number;

    // 854 obf: bootstrap.ra.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 854 obf: bootstrap._ql
            method_2020: () => { method_2061: (arg0: unknown, arg1: unknown) => unknown };

            // 854 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3505: (arg0: {
                    method_3744: () => number | null | undefined;
                    getVarValue: (arg0: unknown) => number;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 854 obf: bootstrap.ra.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 854 obf: bootstrap._ql
            method_2020: () => { method_2061: (arg0: unknown, arg1: unknown) => unknown };

            // 854 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3505: (arg0: {
                    method_3744: () => unknown;
                    getVarValue: (arg0: unknown) => unknown;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1024 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.name = '';

        this.field_3902 = -1;
        this.type = 0;
        this.field_3903 = 0;
        this.members = false;
        this.field_3904 = 0;

        this.icon = -1;
    }

    // 854 obf: bootstrap.ra._bfe
    getID(): string {
        return this.myID;
    }

    // 854 obf: bootstrap.ra.getName
    getName(): string {
        return this.name;
    }

    // 854 obf: bootstrap.ra._bfg
    method_3487(): string {
        return this.field_3901;
    }

    // 854 obf: bootstrap.ra._bfh
    method_3765(): number[] {
        return this.progressVarps;
    }

    // 854 obf: bootstrap.ra._bfj
    method_3766(): number[] {
        return this.varpStartStates;
    }

    // 854 obf: bootstrap.ra._bfl
    method_3767(): number[] {
        return this.varpEndStates;
    }

    // 854 obf: bootstrap.ra._bfm
    method_3768(): number[] {
        return this.progressVarbits;
    }

    // 854 obf: bootstrap.ra._bfn
    method_3769(): number[] {
        return this.varbitStartStates;
    }

    // 854 obf: bootstrap.ra._bfo
    method_3770(): number[] {
        return this.varbitEndStates;
    }

    // 854 obf: bootstrap.ra._bfq
    method_3771(): number {
        return this.field_3902;
    }

    // 854 obf: bootstrap.ra._ye
    method_353(): number {
        return this.type;
    }

    // 854 obf: bootstrap.ra._bfs
    method_3488(): number {
        return this.field_3903;
    }

    // 854 obf: bootstrap.ra._bfu
    method_2848(): boolean {
        return this.members;
    }

    // 854 obf: bootstrap.ra._bfw
    method_3489(): number {
        return this.field_3904;
    }

    // 854 obf: bootstrap.ra._bfy
    method_3772(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 854 obf: bootstrap.ra._bfz
    method_3773(): number {
        return this.field_3906;
    }

    // 854 obf: bootstrap.ra._bga
    method_3490(): number[] {
        return this.questRequirements;
    }

    // 854 obf: bootstrap.ra._bgc
    method_3494(): number[] {
        return this.requiredSkills;
    }

    // 854 obf: bootstrap.ra._bge
    method_3495(): number[] {
        return this.requiredSkillLevels;
    }

    // 854 obf: bootstrap.ra._bgg
    method_3492(): number {
        return this.questPointsRequired;
    }

    // 854 obf: bootstrap.ra._bgh
    method_3497(): number[] {
        return this.varpRequirements;
    }

    // 854 obf: bootstrap.ra._bgj
    method_3774(): number[] {
        return this.varpMinValues;
    }

    // 854 obf: bootstrap.ra._bgk
    method_3775(): number[] {
        return this.varpMaxValues;
    }

    // 854 obf: bootstrap.ra._bgl
    method_3498(): string[] {
        return this.varpRequirementNames;
    }

    // 854 obf: bootstrap.ra._bgn
    method_3500(): number[] {
        return this.varbitRequirements;
    }

    // 854 obf: bootstrap.ra._bgo
    method_3776(): number[] {
        return this.varbitMinValues;
    }

    // 854 obf: bootstrap.ra._bgq
    method_3777(): number[] {
        return this.varbitMaxValues;
    }

    // 854 obf: bootstrap.ra._bgs
    method_3501(): string[] {
        return this.varbitRequirementNames;
    }

    // 854 obf: bootstrap.ra._bgu
    method_2452(): (string | number)[] {
        return this.params;
    }

    // 854 obf: bootstrap.ra._bgw
    method_2032(): number {
        return this.icon;
    }

    // 854 obf: bootstrap.ra.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1025 ' + this.myID + '1025 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_2057(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 854 obf: bootstrap.ra._yk
    method_2057(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.method_111(true);
        } else if (arg1 === 2) {
            this.field_3901 = arg0.method_111(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.method_112();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.method_112();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_3902 = arg0.method_112();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.field_3903 = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.field_3904 = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_3905 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_3905[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_3906 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.method_112();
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
            this.questPointsRequired = arg0.method_112();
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
                this.varpRequirementNames[var10] = arg0.method_111();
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
                this.varbitRequirementNames[var11] = arg0.method_111();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.method_111();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 854 obf: bootstrap.ra._bif
    postDecode(): void {
        if (this.field_3901 === undefined) {
            this.field_3901 = this.name;
        }
    }

    // 854 obf: bootstrap.ra.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.ra._bih
    method_3504(arg0: {
        // 854 obf: bootstrap._loe
        getVarValue: (arg0: unknown) => number;

        // 854 obf: bootstrap._lok
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_2020().method_2061(VarDomainType.field_1043, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_2020() as { method_2061: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_2021: (arg0: unknown) => unknown;
                    }
                ).method_2021(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 854 obf: bootstrap.ra._bii
    method_3505(arg0: {
        // 854 obf: bootstrap._loe
        getVarValue: (arg0: unknown) => number;

        // 854 obf: bootstrap._lok
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_2020().method_2061(VarDomainType.field_1043, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_2020() as { method_2061: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_2021: (arg0: unknown) => unknown;
                    }
                ).method_2021(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 854 obf: bootstrap.ra._bij
    method_3503(
        arg0: { method_3744: () => number; getVarValue: (arg0: unknown) => number; getVarBitValue: (arg0: unknown) => number },
        arg1: class_108
    ): boolean {
        if (arg0.method_3744() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.method_2961(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.myList.list(this.questRequirements[var2]).method_3505(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.myList.method_2020().method_2061(VarDomainType.field_1043, this.varpRequirements[var3]);
                const var5 = arg0.getVarValue(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.myList.method_2020() as { method_2061: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_2021: (arg0: number) => unknown;
                    }
                ).method_2021(this.varbitRequirements[var6]);
                const var8 = arg0.getVarBitValue(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 854 obf: bootstrap.ra._bil
    method_3493(arg0: PlayerVarDomain): boolean {
        if ((arg0.method_3744() as number) < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.ra._bim
    method_3496(arg0: class_108, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.method_2961(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.ra._bio
    method_3491(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.myList.list(this.questRequirements[arg1]).method_3505(arg0 as { method_3744: () => unknown; getVarValue: (arg0: unknown) => unknown; getVarBitValue: (arg0: unknown) => unknown; })) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.ra._biq
    method_3499(arg0: { getVarValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.myList.method_2020().method_2061(VarDomainType.field_1043, this.varpRequirements[arg1]);
        const var2 = arg0.getVarValue(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.ra._bir
    method_3502(arg0: { getVarBitValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.myList.method_2020() as { method_2061: (arg0: unknown, arg1: unknown) => unknown } & {
                method_2021: (arg0: number) => unknown;
            }
        ).method_2021(this.varbitRequirements[arg1]);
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
