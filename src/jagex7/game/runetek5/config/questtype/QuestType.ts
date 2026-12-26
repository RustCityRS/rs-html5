import type { class_97 } from '../../../../unidentified/class_97';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// Candidate method: _ye = decodeNext

// 780 obf: bootstrap.mq
export class QuestType {
    // 780 obf: bootstrap.mq._gx
    readonly field_2127: {
        method_1920: () => { method_1975: (arg0: unknown, arg1: unknown) => unknown };
        list: (arg0: unknown) => {
            method_2098: (arg0: {
                method_2099: () => unknown;
                method_1976: (arg0: unknown) => unknown;
                method_1974: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 780 obf: bootstrap.mq._gv
    readonly myID: string;
    // 780 obf: bootstrap.mq.name
    name: string;
    // 780 obf: bootstrap.mq._bhc
    field_2736!: string;
    // 780 obf: bootstrap.mq._bhe
    progressVarps!: number[];
    // 780 obf: bootstrap.mq._bhf
    varpStartStates!: number[];
    // 780 obf: bootstrap.mq._bhh
    varpEndStates!: number[];
    // 780 obf: bootstrap.mq._bhi
    progressVarbits!: number[];
    // 780 obf: bootstrap.mq._bhj
    varbitStartStates!: number[];
    // 780 obf: bootstrap.mq._bhl
    varbitEndStates!: number[];
    // 780 obf: bootstrap.mq._bfb
    private field_2737: number;
    // 780 obf: bootstrap.mq.type
    type: number;
    // 780 obf: bootstrap.mq._bfd
    private field_2738: number;
    // 780 obf: bootstrap.mq._bff
    members: boolean;
    // 780 obf: bootstrap.mq._bfh
    private field_2739: number;
    // 780 obf: bootstrap.mq._bhn
    field_2740!: number[];
    // 780 obf: bootstrap.mq._bhp
    field_2741!: number;
    // 780 obf: bootstrap.mq._bhq
    questRequirements!: number[];
    // 780 obf: bootstrap.mq._bhr
    requiredSkills!: number[];
    // 780 obf: bootstrap.mq._bhs
    requiredSkillLevels!: number[];
    // 780 obf: bootstrap.mq._bht
    questPointsRequired!: number;
    // 780 obf: bootstrap.mq._bhv
    varpRequirements!: number[];
    // 780 obf: bootstrap.mq._bhw
    varpMinValues!: number[];
    // 780 obf: bootstrap.mq._bhx
    varpMaxValues!: number[];
    // 780 obf: bootstrap.mq._bhy
    varpRequirementNames!: string[];
    // 780 obf: bootstrap.mq._bia
    varbitRequirements!: number[];
    // 780 obf: bootstrap.mq._bic
    varbitMinValues!: number[];
    // 780 obf: bootstrap.mq._bie
    varbitMaxValues!: number[];
    // 780 obf: bootstrap.mq._bif
    varbitRequirementNames!: string[];
    // 780 obf: bootstrap.mq.params
    params!: (string | number)[];
    // 780 obf: bootstrap.mq.icon
    icon: number;

    // 780 obf: bootstrap.mq.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 780 obf: bootstrap._pw
            method_1920: () => { method_1975: (arg0: unknown, arg1: unknown) => unknown };

            // 780 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_2098: (arg0: {
                    method_2099: () => number | null | undefined;
                    method_1976: (arg0: unknown) => number;
                    method_1974: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 780 obf: bootstrap.mq.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 780 obf: bootstrap._pw
            method_1920: () => { method_1975: (arg0: unknown, arg1: unknown) => unknown };

            // 780 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_2098: (arg0: {
                    method_2099: () => unknown;
                    method_1976: (arg0: unknown) => unknown;
                    method_1974: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('657 ');
        }
        this.myID = arg0;
        this.field_2127 = arg1;
        this.name = '';

        this.field_2737 = -1;
        this.type = 0;
        this.field_2738 = 0;
        this.members = false;
        this.field_2739 = 0;

        this.icon = -1;
    }

    // 780 obf: bootstrap.mq._bfj
    getID(): string {
        return this.myID;
    }

    // 780 obf: bootstrap.mq.getName
    getName(): string {
        return this.name;
    }

    // 780 obf: bootstrap.mq._bfk
    method_2100(): string {
        return this.field_2736;
    }

    // 780 obf: bootstrap.mq._bfl
    method_2101(): number[] {
        return this.progressVarps;
    }

    // 780 obf: bootstrap.mq._bfn
    method_2102(): number[] {
        return this.varpStartStates;
    }

    // 780 obf: bootstrap.mq._bfp
    method_2103(): number[] {
        return this.varpEndStates;
    }

    // 780 obf: bootstrap.mq._bfq
    method_2104(): number[] {
        return this.progressVarbits;
    }

    // 780 obf: bootstrap.mq._bfs
    method_2105(): number[] {
        return this.varbitStartStates;
    }

    // 780 obf: bootstrap.mq._bft
    method_2106(): number[] {
        return this.varbitEndStates;
    }

    // 780 obf: bootstrap.mq._bfu
    method_2107(): number {
        return this.field_2737;
    }

    // 780 obf: bootstrap.mq._bfv
    method_1099(): number {
        return this.type;
    }

    // 780 obf: bootstrap.mq._bfw
    method_2108(): number {
        return this.field_2738;
    }

    // 780 obf: bootstrap.mq._bfy
    method_2109(): boolean {
        return this.members;
    }

    // 780 obf: bootstrap.mq._bga
    method_2110(): number {
        return this.field_2739;
    }

    // 780 obf: bootstrap.mq._bgb
    method_2111(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 780 obf: bootstrap.mq._bgd
    method_2112(): number {
        return this.field_2741;
    }

    // 780 obf: bootstrap.mq._bge
    method_2113(): number[] {
        return this.questRequirements;
    }

    // 780 obf: bootstrap.mq._bgg
    method_2114(): number[] {
        return this.requiredSkills;
    }

    // 780 obf: bootstrap.mq._bgi
    method_2115(): number[] {
        return this.requiredSkillLevels;
    }

    // 780 obf: bootstrap.mq._bgj
    method_2116(): number {
        return this.questPointsRequired;
    }

    // 780 obf: bootstrap.mq._bgl
    method_2117(): number[] {
        return this.varpRequirements;
    }

    // 780 obf: bootstrap.mq._bgn
    method_2118(): number[] {
        return this.varpMinValues;
    }

    // 780 obf: bootstrap.mq._bgo
    method_2119(): number[] {
        return this.varpMaxValues;
    }

    // 780 obf: bootstrap.mq._bgq
    method_2120(): string[] {
        return this.varpRequirementNames;
    }

    // 780 obf: bootstrap.mq._bgs
    method_2121(): number[] {
        return this.varbitRequirements;
    }

    // 780 obf: bootstrap.mq._bgu
    method_2122(): number[] {
        return this.varbitMinValues;
    }

    // 780 obf: bootstrap.mq._bgw
    method_2123(): number[] {
        return this.varbitMaxValues;
    }

    // 780 obf: bootstrap.mq._bgy
    method_2124(): string[] {
        return this.varbitRequirementNames;
    }

    // 780 obf: bootstrap.mq._bgz
    method_2017(): (string | number)[] {
        return this.params;
    }

    // 780 obf: bootstrap.mq._bhb
    method_2125(): number {
        return this.icon;
    }

    // 780 obf: bootstrap.mq.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('658 ' + this.myID + '658 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1802(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 780 obf: bootstrap.mq._ye
    method_1802(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.method_315(true);
        } else if (arg1 === 2) {
            this.field_2736 = arg0.method_315(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.method_69();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.method_69();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_2737 = arg0.method_69();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.field_2738 = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.field_2739 = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_2740 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_2740[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_2741 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.method_69();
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
            this.questPointsRequired = arg0.method_69();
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
                this.varpRequirementNames[var10] = arg0.method_315();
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
                this.varbitRequirementNames[var11] = arg0.method_315();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.method_315();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 780 obf: bootstrap.mq._bii
    postDecode(): void {
        if (this.field_2736 === undefined) {
            this.field_2736 = this.name;
        }
    }

    // 780 obf: bootstrap.mq.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.mq._bik
    method_2126(arg0: {
        // 780 obf: bootstrap._lax
        method_1976: (arg0: unknown) => number;

        // 780 obf: bootstrap._lbc
        method_1974: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.field_2127.method_1920().method_1975(VarDomainType.field_1440, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1976(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.field_2127.method_1920() as { method_1975: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1921: (arg0: unknown) => unknown;
                    }
                ).method_1921(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1974(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 780 obf: bootstrap.mq._bil
    method_2098(arg0: {
        // 780 obf: bootstrap._lax
        method_1976: (arg0: unknown) => number;

        // 780 obf: bootstrap._lbc
        method_1974: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.field_2127.method_1920().method_1975(VarDomainType.field_1440, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1976(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.field_2127.method_1920() as { method_1975: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1921: (arg0: unknown) => unknown;
                    }
                ).method_1921(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1974(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 780 obf: bootstrap.mq._bio
    method_2127(
        arg0: { method_2099: () => number; method_1976: (arg0: unknown) => number; method_1974: (arg0: unknown) => number },
        arg1: class_97
    ): boolean {
        if (arg0.method_2099() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.method_2097(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.field_2127.list(this.questRequirements[var2]).method_2098(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.field_2127.method_1920().method_1975(VarDomainType.field_1440, this.varpRequirements[var3]);
                const var5 = arg0.method_1976(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.field_2127.method_1920() as { method_1975: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1921: (arg0: number) => unknown;
                    }
                ).method_1921(this.varbitRequirements[var6]);
                const var8 = arg0.method_1974(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 780 obf: bootstrap.mq._biq
    method_2128(arg0: PlayerVarDomain): boolean {
        if ((arg0.method_2099() as number) < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.mq._bir
    method_2129(arg0: class_97, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.method_2097(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.mq._bis
    method_2130(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.field_2127.list(this.questRequirements[arg1]).method_2098(arg0 as { method_2099: () => unknown; method_1976: (arg0: unknown) => unknown; method_1974: (arg0: unknown) => unknown })) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.mq._biu
    method_2131(arg0: { method_1976: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.field_2127.method_1920().method_1975(VarDomainType.field_1440, this.varpRequirements[arg1]);
        const var2 = arg0.method_1976(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.mq._biv
    method_2132(arg0: { method_1974: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.field_2127.method_1920() as { method_1975: (arg0: unknown, arg1: unknown) => unknown } & {
                method_1921: (arg0: number) => unknown;
            }
        ).method_1921(this.varbitRequirements[arg1]);
        const var2 = arg0.method_1974(var1);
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
