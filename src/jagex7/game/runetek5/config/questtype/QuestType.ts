import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import type { PlayerStats } from '../../player/PlayerStats';
import type { Packet } from '../../../../bytepacking/Packet';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// 858 obf: bootstrap.cag
export class QuestType {
    // 858 obf: bootstrap.cag._ha
    readonly myList: {
        getVarTypeProvider: () => { getVarType: (arg0: unknown, arg1: number) => unknown };
        list: (arg0: number) => {
            finishedQuest: (arg0: {
                getTotalQuestPoints: () => unknown;
                getVarValue: (arg0: unknown) => unknown;
                getVarBitValue: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 858 obf: bootstrap.cag._gz
    readonly myID: string;
    // 858 obf: bootstrap.cag.name
    name: string;
    // 858 obf: bootstrap.cag._bhm
    sortName!: string;
    // 858 obf: bootstrap.cag._bho
    progressVarps!: number[];
    // 858 obf: bootstrap.cag._bhp
    varpStartStates!: number[];
    // 858 obf: bootstrap.cag._bhr
    varpEndStates!: number[];
    // 858 obf: bootstrap.cag._bhs
    progressVarbits!: number[];
    // 858 obf: bootstrap.cag._bhu
    varbitStartStates!: number[];
    // 858 obf: bootstrap.cag._bhw
    varbitEndStates!: number[];
    // 858 obf: bootstrap.cag._bfo
    private field_2435: number;
    // 858 obf: bootstrap.cag.type
    type: number;
    // 858 obf: bootstrap.cag._bfq
    private difficulty: number;
    // 858 obf: bootstrap.cag._bfs
    members: boolean;
    // 858 obf: bootstrap.cag._bft
    private questPoints: number;
    // 858 obf: bootstrap.cag._bhx
    field_2436!: number[];
    // 858 obf: bootstrap.cag._bhy
    field_2437!: number;
    // 858 obf: bootstrap.cag._bia
    questRequirements!: number[];
    // 858 obf: bootstrap.cag._bic
    requiredSkills!: number[];
    // 858 obf: bootstrap.cag._bie
    requiredSkillLevels!: number[];
    // 858 obf: bootstrap.cag._bii
    questPointsRequired!: number;
    // 858 obf: bootstrap.cag._bik
    varpRequirements!: number[];
    // 858 obf: bootstrap.cag._bim
    varpMinValues!: number[];
    // 858 obf: bootstrap.cag._bio
    varpMaxValues!: number[];
    // 858 obf: bootstrap.cag._biq
    varpRequirementNames!: string[];
    // 858 obf: bootstrap.cag._bis
    varbitRequirements!: number[];
    // 858 obf: bootstrap.cag._biu
    varbitMinValues!: number[];
    // 858 obf: bootstrap.cag._biv
    varbitMaxValues!: number[];
    // 858 obf: bootstrap.cag._bix
    varbitRequirementNames!: string[];
    // 858 obf: bootstrap.cag.params
    params!: (string | number)[];
    // 858 obf: bootstrap.cag.icon
    icon: number;

    // 858 obf: bootstrap.cag.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 858 obf: bootstrap._qd
            getVarTypeProvider: () => { getVarType: (arg0: unknown, arg1: number) => unknown };

            // 858 obf: bootstrap.list
            list: (arg0: number) => {
                finishedQuest: (arg0: {
                    getTotalQuestPoints: () => unknown;
                    getVarValue: (arg0: unknown) => unknown;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 858 obf: bootstrap.cag.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 858 obf: bootstrap._qd
            getVarTypeProvider: () => { getVarType: (arg0: unknown, arg1: number) => unknown };

            // 858 obf: bootstrap.list
            list: (arg0: number) => {
                finishedQuest: (arg0: {
                    getTotalQuestPoints: () => unknown;
                    getVarValue: (arg0: unknown) => unknown;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('888 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.name = '';

        this.field_2435 = -1;
        this.type = 0;
        this.difficulty = 0;
        this.members = false;
        this.questPoints = 0;

        this.icon = -1;
    }

    // 858 obf: bootstrap.cag._bfv
    getID(): string {
        return this.myID;
    }

    // 858 obf: bootstrap.cag.getName
    getName(): string {
        return this.name;
    }

    // 858 obf: bootstrap.cag._bfx
    getSortName(): string {
        return this.sortName;
    }

    // 858 obf: bootstrap.cag._bfy
    getProgressVarps(): number[] {
        return this.progressVarps;
    }

    // 858 obf: bootstrap.cag._bfz
    getVarpStartStates(): number[] {
        return this.varpStartStates;
    }

    // 858 obf: bootstrap.cag._bgb
    getVarpEndStates(): number[] {
        return this.varpEndStates;
    }

    // 858 obf: bootstrap.cag._bgd
    getProgressVarbits(): number[] {
        return this.progressVarbits;
    }

    // 858 obf: bootstrap.cag._bgf
    getVarbitStartStates(): number[] {
        return this.varbitStartStates;
    }

    // 858 obf: bootstrap.cag._bgh
    getVarbitEndStates(): number[] {
        return this.varbitEndStates;
    }

    // 858 obf: bootstrap.cag._bgj
    method_2820(): number {
        return this.field_2435;
    }

    // 858 obf: bootstrap.cag._xu
    method_33(): number {
        return this.type;
    }

    // 858 obf: bootstrap.cag._bgk
    getDifficulty(): number {
        return this.difficulty;
    }

    // 858 obf: bootstrap.cag._bgm
    getMembers(): boolean {
        return this.members;
    }

    // 858 obf: bootstrap.cag._bgn
    getQuestPoints(): number {
        return this.questPoints;
    }

    // 858 obf: bootstrap.cag._bgp
    getStartLocations(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 858 obf: bootstrap.cag._bgr
    method_2821(): number {
        return this.field_2437;
    }

    // 858 obf: bootstrap.cag._bgt
    getQuestRequirements(): number[] {
        return this.questRequirements;
    }

    // 858 obf: bootstrap.cag._bgv
    getRequiredSkills(): number[] {
        return this.requiredSkills;
    }

    // 858 obf: bootstrap.cag._bgw
    getRequiredSkillLevels(): number[] {
        return this.requiredSkillLevels;
    }

    // 858 obf: bootstrap.cag._bgx
    getQuestPointsRequired(): number {
        return this.questPointsRequired;
    }

    // 858 obf: bootstrap.cag._bgy
    getVarpRequirements(): number[] {
        return this.varpRequirements;
    }

    // 858 obf: bootstrap.cag._bgz
    getVarpMinValues(): number[] {
        return this.varpMinValues;
    }

    // 858 obf: bootstrap.cag._bha
    getVarpMaxValues(): number[] {
        return this.varpMaxValues;
    }

    // 858 obf: bootstrap.cag._bhc
    getVarpRequirementNames(): string[] {
        return this.varpRequirementNames;
    }

    // 858 obf: bootstrap.cag._bhd
    getVarbitRequirements(): number[] {
        return this.varbitRequirements;
    }

    // 858 obf: bootstrap.cag._bhf
    getVarbitMinValues(): number[] {
        return this.varbitMinValues;
    }

    // 858 obf: bootstrap.cag._bhh
    getVarbitMaxValues(): number[] {
        return this.varbitMaxValues;
    }

    // 858 obf: bootstrap.cag._bhi
    getVarbitRequirementNames(): string[] {
        return this.varbitRequirementNames;
    }

    // 858 obf: bootstrap.cag._bhj
    getParams(): (string | number)[] {
        return this.params;
    }

    // 858 obf: bootstrap.cag._bhk
    getIcon(): number {
        return this.icon;
    }

    // 858 obf: bootstrap.cag.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('889 ' + this.myID + '889 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.decodeNext(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 858 obf: bootstrap.cag._yh
    decodeNext(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.gjstr(true);
        } else if (arg1 === 2) {
            this.sortName = arg0.gjstr(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.g2();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.g2();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_2435 = arg0.g2();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.difficulty = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.questPoints = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_2436 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_2436[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_2437 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.g2();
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
            this.questPointsRequired = arg0.g2();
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
                this.varpRequirementNames[var10] = arg0.gjstr();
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
                this.varbitRequirementNames[var11] = arg0.gjstr();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.gjstr();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 858 obf: bootstrap.cag._biz
    postDecode(): void {
        if (this.sortName === undefined) {
            this.sortName = this.name;
        }
    }

    // 858 obf: bootstrap.cag.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.cag._bjb
    startedQuest(arg0: {
        // 858 obf: bootstrap._loi
        getVarValue: (arg0: unknown) => number;

        // 858 obf: bootstrap._lop
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.getVarTypeProvider() as { getVarType: (arg0: unknown, arg1: number) => unknown } & {
                        getVarBitType: (arg0: number) => unknown;
                    }
                ).getVarBitType(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 858 obf: bootstrap.cag._bjc
    finishedQuest(arg0: {
        // 858 obf: bootstrap._loi
        getVarValue: (arg0: unknown) => number;

        // 858 obf: bootstrap._lop
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.getVarTypeProvider() as { getVarType: (arg0: unknown, arg1: number) => unknown } & {
                        getVarBitType: (arg0: number) => unknown;
                    }
                ).getVarBitType(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 858 obf: bootstrap.cag._bje
    allRequirementsMet(
        arg0: { getTotalQuestPoints: () => number; getVarValue: (arg0: unknown) => number; getVarBitValue: (arg0: unknown) => number },
        arg1: PlayerStats
    ): boolean {
        if (arg0.getTotalQuestPoints() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.getStatBaseLevel(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.myList.list(this.questRequirements[var2]).finishedQuest(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.varpRequirements[var3]);
                const var5 = arg0.getVarValue(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.myList.getVarTypeProvider() as { getVarType: (arg0: unknown, arg1: number) => unknown } & {
                        getVarBitType: (arg0: number) => unknown;
                    }
                ).getVarBitType(this.varbitRequirements[var6]);
                const var8 = arg0.getVarBitValue(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 858 obf: bootstrap.cag._bjf
    pointsRequirementMet(arg0: { getTotalQuestPoints: () => number }): boolean {
        if (arg0.getTotalQuestPoints() < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.cag._bjg
    statRequirementMet(arg0: PlayerStats, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.getStatBaseLevel(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.cag._bji
    questRequirementMet(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.myList.list(this.questRequirements[arg1]).finishedQuest(arg0 as { getTotalQuestPoints: () => unknown; getVarValue: (arg0: unknown) => unknown; getVarBitValue: (arg0: unknown) => unknown; })) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.cag._bjk
    varpRequirementMet(arg0: { getVarValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.varpRequirements[arg1]);
        const var2 = arg0.getVarValue(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.cag._bjl
    varbitRequirementMet(arg0: { getVarBitValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.myList.getVarTypeProvider() as { getVarType: (arg0: unknown, arg1: number) => unknown } & {
                getVarBitType: (arg0: number) => unknown;
            }
        ).getVarBitType(this.varbitRequirements[arg1]);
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
