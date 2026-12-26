import type { class_30 } from '../../../../unidentified/class_30';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.ha
export class QuestType {
    // 855 obf: bootstrap.ha._hg
    readonly myList: {
        method_1977: () => { method_1999: (arg0: unknown, arg1: unknown) => unknown };
        list: (arg0: unknown) => {
            method_3780: (arg0: {
                method_3898: () => unknown;
                getVarValue: (arg0: unknown) => unknown;
                getVarBitValue: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 855 obf: bootstrap.ha._he
    readonly myID: string;
    // 855 obf: bootstrap.ha.name
    name: string;
    // 855 obf: bootstrap.ha._bgu
    field_3999!: string;
    // 855 obf: bootstrap.ha._bgv
    progressVarps!: number[];
    // 855 obf: bootstrap.ha._bgw
    varpStartStates!: number[];
    // 855 obf: bootstrap.ha._bgx
    varpEndStates!: number[];
    // 855 obf: bootstrap.ha._bgz
    progressVarbits!: number[];
    // 855 obf: bootstrap.ha._bha
    varbitStartStates!: number[];
    // 855 obf: bootstrap.ha._bhb
    varbitEndStates!: number[];
    // 855 obf: bootstrap.ha._bew
    private field_4000: number;
    // 855 obf: bootstrap.ha.type
    type: number;
    // 855 obf: bootstrap.ha._bey
    private field_4001: number;
    // 855 obf: bootstrap.ha._bfa
    members: boolean;
    // 855 obf: bootstrap.ha._bfb
    private field_4002: number;
    // 855 obf: bootstrap.ha._bhc
    field_4003!: number[];
    // 855 obf: bootstrap.ha._bhe
    field_4004!: number;
    // 855 obf: bootstrap.ha._bhf
    questRequirements!: number[];
    // 855 obf: bootstrap.ha._bhh
    requiredSkills!: number[];
    // 855 obf: bootstrap.ha._bhi
    requiredSkillLevels!: number[];
    // 855 obf: bootstrap.ha._bhj
    questPointsRequired!: number;
    // 855 obf: bootstrap.ha._bhk
    varpRequirements!: number[];
    // 855 obf: bootstrap.ha._bhl
    varpMinValues!: number[];
    // 855 obf: bootstrap.ha._bhm
    varpMaxValues!: number[];
    // 855 obf: bootstrap.ha._bho
    varpRequirementNames!: string[];
    // 855 obf: bootstrap.ha._bhp
    varbitRequirements!: number[];
    // 855 obf: bootstrap.ha._bhr
    varbitMinValues!: number[];
    // 855 obf: bootstrap.ha._bhs
    varbitMaxValues!: number[];
    // 855 obf: bootstrap.ha._bht
    varbitRequirementNames!: string[];
    // 855 obf: bootstrap.ha.params
    params!: (string | number)[];
    // 855 obf: bootstrap.ha.icon
    icon: number;

    // 855 obf: bootstrap.ha.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 855 obf: bootstrap._qe
            method_1977: () => { method_1999: (arg0: unknown, arg1: unknown) => unknown };

            // 855 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3780: (arg0: {
                    method_3898: () => number | null | undefined;
                    getVarValue: (arg0: unknown) => number;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 855 obf: bootstrap.ha.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 855 obf: bootstrap._qe
            method_1977: () => { method_1999: (arg0: unknown, arg1: unknown) => unknown };

            // 855 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3780: (arg0: {
                    method_3898: () => unknown;
                    getVarValue: (arg0: unknown) => unknown;
                    getVarBitValue: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('815 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.name = '';

        this.field_4000 = -1;
        this.type = 0;
        this.field_4001 = 0;
        this.members = false;
        this.field_4002 = 0;

        this.icon = -1;
    }

    // 855 obf: bootstrap.ha._bfd
    getID(): string {
        return this.myID;
    }

    // 855 obf: bootstrap.ha.getName
    getName(): string {
        return this.name;
    }

    // 855 obf: bootstrap.ha._bfe
    method_3761(): string {
        return this.field_3999;
    }

    // 855 obf: bootstrap.ha._bfg
    method_3899(): number[] {
        return this.progressVarps;
    }

    // 855 obf: bootstrap.ha._bfi
    method_3900(): number[] {
        return this.varpStartStates;
    }

    // 855 obf: bootstrap.ha._bfj
    method_3901(): number[] {
        return this.varpEndStates;
    }

    // 855 obf: bootstrap.ha._bfl
    method_3902(): number[] {
        return this.progressVarbits;
    }

    // 855 obf: bootstrap.ha._bfm
    method_3903(): number[] {
        return this.varbitStartStates;
    }

    // 855 obf: bootstrap.ha._bfn
    method_3904(): number[] {
        return this.varbitEndStates;
    }

    // 855 obf: bootstrap.ha._bfp
    method_3905(): number {
        return this.field_4000;
    }

    // 855 obf: bootstrap.ha._xs
    method_1145(): number {
        return this.type;
    }

    // 855 obf: bootstrap.ha._bfr
    method_3762(): number {
        return this.field_4001;
    }

    // 855 obf: bootstrap.ha._bft
    method_3763(): boolean {
        return this.members;
    }

    // 855 obf: bootstrap.ha._bfu
    method_3764(): number {
        return this.field_4002;
    }

    // 855 obf: bootstrap.ha._bfv
    method_3906(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 855 obf: bootstrap.ha._bfw
    method_3907(): number {
        return this.field_4004;
    }

    // 855 obf: bootstrap.ha._bfy
    method_3765(): number[] {
        return this.questRequirements;
    }

    // 855 obf: bootstrap.ha._bfz
    method_3769(): number[] {
        return this.requiredSkills;
    }

    // 855 obf: bootstrap.ha._bgb
    method_3770(): number[] {
        return this.requiredSkillLevels;
    }

    // 855 obf: bootstrap.ha._bgc
    method_3767(): number {
        return this.questPointsRequired;
    }

    // 855 obf: bootstrap.ha._bgd
    method_3772(): number[] {
        return this.varpRequirements;
    }

    // 855 obf: bootstrap.ha._bgf
    method_3908(): number[] {
        return this.varpMinValues;
    }

    // 855 obf: bootstrap.ha._bgh
    method_3909(): number[] {
        return this.varpMaxValues;
    }

    // 855 obf: bootstrap.ha._bgi
    method_3773(): string[] {
        return this.varpRequirementNames;
    }

    // 855 obf: bootstrap.ha._bgk
    method_3775(): number[] {
        return this.varbitRequirements;
    }

    // 855 obf: bootstrap.ha._bgm
    method_3910(): number[] {
        return this.varbitMinValues;
    }

    // 855 obf: bootstrap.ha._bgo
    method_3911(): number[] {
        return this.varbitMaxValues;
    }

    // 855 obf: bootstrap.ha._bgp
    method_3776(): string[] {
        return this.varbitRequirementNames;
    }

    // 855 obf: bootstrap.ha._bgq
    method_3435(): (string | number)[] {
        return this.params;
    }

    // 855 obf: bootstrap.ha._bgs
    method_1385(): number {
        return this.icon;
    }

    // 855 obf: bootstrap.ha.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('816 ' + this.myID + '816 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1997(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 855 obf: bootstrap.ha._yd
    method_1997(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.method_661(true);
        } else if (arg1 === 2) {
            this.field_3999 = arg0.method_661(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.method_142();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.method_142();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_4000 = arg0.method_142();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.field_4001 = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.field_4002 = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_4003 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_4003[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_4004 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.method_142();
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
            this.questPointsRequired = arg0.method_142();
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
                this.varpRequirementNames[var10] = arg0.method_661();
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
                this.varbitRequirementNames[var11] = arg0.method_661();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.method_661();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 855 obf: bootstrap.ha._bhu
    postDecode(): void {
        if (this.field_3999 === undefined) {
            this.field_3999 = this.name;
        }
    }

    // 855 obf: bootstrap.ha.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.ha._bhv
    method_3779(arg0: {
        // 855 obf: bootstrap._lop
        getVarValue: (arg0: unknown) => number;

        // 855 obf: bootstrap._lox
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_1977().method_1999(VarDomainType.field_1111, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_1977() as { method_1999: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1978: (arg0: unknown) => unknown;
                    }
                ).method_1978(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 855 obf: bootstrap.ha._bhw
    method_3780(arg0: {
        // 855 obf: bootstrap._lop
        getVarValue: (arg0: unknown) => number;

        // 855 obf: bootstrap._lox
        getVarBitValue: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_1977().method_1999(VarDomainType.field_1111, this.progressVarps[var1]);
                if (var2 !== null && arg0.getVarValue(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_1977() as { method_1999: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1978: (arg0: unknown) => unknown;
                    }
                ).method_1978(this.progressVarbits[var3]);
                if (var4 !== null && arg0.getVarBitValue(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 855 obf: bootstrap.ha._bhx
    method_3778(
        arg0: { method_3898: () => number; getVarValue: (arg0: unknown) => number; getVarBitValue: (arg0: unknown) => number },
        arg1: class_30
    ): boolean {
        if (arg0.method_3898() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.method_3552(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.myList.list(this.questRequirements[var2]).method_3780(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.myList.method_1977().method_1999(VarDomainType.field_1111, this.varpRequirements[var3]);
                const var5 = arg0.getVarValue(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.myList.method_1977() as { method_1999: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1978: (arg0: number) => unknown;
                    }
                ).method_1978(this.varbitRequirements[var6]);
                const var8 = arg0.getVarBitValue(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 855 obf: bootstrap.ha._bhz
    method_3768(arg0: PlayerVarDomain): boolean {
        if ((arg0.method_3898() as number) < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.ha._bib
    method_3771(arg0: class_30, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.method_3552(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.ha._bid
    method_3766(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.myList.list(this.questRequirements[arg1]).method_3780(arg0 as { method_3898: () => unknown; getVarValue: (arg0: unknown) => unknown; getVarBitValue: (arg0: unknown) => unknown; })) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.ha._bif
    method_3774(arg0: { getVarValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.myList.method_1977().method_1999(VarDomainType.field_1111, this.varpRequirements[arg1]);
        const var2 = arg0.getVarValue(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.ha._bih
    method_3777(arg0: { getVarBitValue: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.myList.method_1977() as { method_1999: (arg0: unknown, arg1: unknown) => unknown } & {
                method_1978: (arg0: number) => unknown;
            }
        ).method_1978(this.varbitRequirements[arg1]);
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
