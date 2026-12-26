import type { class_160 } from '../../../../unidentified/class_160';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// Candidate method: _xl = decodeNext

// 789 obf: bootstrap.bxv
export class QuestType {
    // 789 obf: bootstrap.bxv._he
    readonly field_1624: {
        method_1869: () => { method_1829: (arg0: unknown, arg1: unknown) => unknown };
        list: (arg0: unknown) => {
            method_2400: (arg0: {
                method_2401: () => unknown;
                method_1643: (arg0: unknown) => unknown;
                method_1647: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 789 obf: bootstrap.bxv._hc
    readonly myID: string;
    // 789 obf: bootstrap.bxv.name
    name: string;
    // 789 obf: bootstrap.bxv._bgn
    field_2943!: string;
    // 789 obf: bootstrap.bxv._bgo
    progressVarps!: number[];
    // 789 obf: bootstrap.bxv._bgp
    varpStartStates!: number[];
    // 789 obf: bootstrap.bxv._bgq
    varpEndStates!: number[];
    // 789 obf: bootstrap.bxv._bgs
    progressVarbits!: number[];
    // 789 obf: bootstrap.bxv._bgt
    varbitStartStates!: number[];
    // 789 obf: bootstrap.bxv._bgv
    varbitEndStates!: number[];
    // 789 obf: bootstrap.bxv._bem
    private field_2944: number;
    // 789 obf: bootstrap.bxv.type
    type: number;
    // 789 obf: bootstrap.bxv._beo
    private field_2945: number;
    // 789 obf: bootstrap.bxv._bep
    members: boolean;
    // 789 obf: bootstrap.bxv._beq
    private field_2946: number;
    // 789 obf: bootstrap.bxv._bgw
    field_2947!: number[];
    // 789 obf: bootstrap.bxv._bgx
    field_2948!: number;
    // 789 obf: bootstrap.bxv._bgy
    questRequirements!: number[];
    // 789 obf: bootstrap.bxv._bha
    requiredSkills!: number[];
    // 789 obf: bootstrap.bxv._bhc
    requiredSkillLevels!: number[];
    // 789 obf: bootstrap.bxv._bhe
    questPointsRequired!: number;
    // 789 obf: bootstrap.bxv._bhf
    varpRequirements!: number[];
    // 789 obf: bootstrap.bxv._bhg
    varpMinValues!: number[];
    // 789 obf: bootstrap.bxv._bhh
    varpMaxValues!: number[];
    // 789 obf: bootstrap.bxv._bhj
    varpRequirementNames!: string[];
    // 789 obf: bootstrap.bxv._bhl
    varbitRequirements!: number[];
    // 789 obf: bootstrap.bxv._bhm
    varbitMinValues!: number[];
    // 789 obf: bootstrap.bxv._bhn
    varbitMaxValues!: number[];
    // 789 obf: bootstrap.bxv._bhp
    varbitRequirementNames!: string[];
    // 789 obf: bootstrap.bxv.params
    params!: (string | number)[];
    // 789 obf: bootstrap.bxv.icon
    icon: number;

    // 789 obf: bootstrap.bxv.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 789 obf: bootstrap._pv
            method_1869: () => { method_1829: (arg0: unknown, arg1: unknown) => unknown };

            // 789 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_2400: (arg0: {
                    method_2401: () => number | null | undefined;
                    method_1643: (arg0: unknown) => number;
                    method_1647: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 789 obf: bootstrap.bxv.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 789 obf: bootstrap._pv
            method_1869: () => { method_1829: (arg0: unknown, arg1: unknown) => unknown };

            // 789 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_2400: (arg0: {
                    method_2401: () => unknown;
                    method_1643: (arg0: unknown) => unknown;
                    method_1647: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('471 ');
        }
        this.myID = arg0;
        this.field_1624 = arg1;
        this.name = '';

        this.field_2944 = -1;
        this.type = 0;
        this.field_2945 = 0;
        this.members = false;
        this.field_2946 = 0;

        this.icon = -1;
    }

    // 789 obf: bootstrap.bxv._ber
    getID(): string {
        return this.myID;
    }

    // 789 obf: bootstrap.bxv.getName
    getName(): string {
        return this.name;
    }

    // 789 obf: bootstrap.bxv._bet
    method_2402(): string {
        return this.field_2943;
    }

    // 789 obf: bootstrap.bxv._bev
    method_2403(): number[] {
        return this.progressVarps;
    }

    // 789 obf: bootstrap.bxv._bex
    method_2404(): number[] {
        return this.varpStartStates;
    }

    // 789 obf: bootstrap.bxv._bez
    method_2405(): number[] {
        return this.varpEndStates;
    }

    // 789 obf: bootstrap.bxv._bfa
    method_2406(): number[] {
        return this.progressVarbits;
    }

    // 789 obf: bootstrap.bxv._bfc
    method_2407(): number[] {
        return this.varbitStartStates;
    }

    // 789 obf: bootstrap.bxv._bfd
    method_2408(): number[] {
        return this.varbitEndStates;
    }

    // 789 obf: bootstrap.bxv._bff
    method_2409(): number {
        return this.field_2944;
    }

    // 789 obf: bootstrap.bxv._bfh
    method_1072(): number {
        return this.type;
    }

    // 789 obf: bootstrap.bxv._bfi
    method_2410(): number {
        return this.field_2945;
    }

    // 789 obf: bootstrap.bxv._bfj
    method_2411(): boolean {
        return this.members;
    }

    // 789 obf: bootstrap.bxv._bfk
    method_2412(): number {
        return this.field_2946;
    }

    // 789 obf: bootstrap.bxv._bfm
    method_2413(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 789 obf: bootstrap.bxv._bfo
    method_2414(): number {
        return this.field_2948;
    }

    // 789 obf: bootstrap.bxv._bfq
    method_2415(): number[] {
        return this.questRequirements;
    }

    // 789 obf: bootstrap.bxv._bfr
    method_2416(): number[] {
        return this.requiredSkills;
    }

    // 789 obf: bootstrap.bxv._bfs
    method_2417(): number[] {
        return this.requiredSkillLevels;
    }

    // 789 obf: bootstrap.bxv._bft
    method_2418(): number {
        return this.questPointsRequired;
    }

    // 789 obf: bootstrap.bxv._bfv
    method_2419(): number[] {
        return this.varpRequirements;
    }

    // 789 obf: bootstrap.bxv._bfx
    method_2420(): number[] {
        return this.varpMinValues;
    }

    // 789 obf: bootstrap.bxv._bfz
    method_2421(): number[] {
        return this.varpMaxValues;
    }

    // 789 obf: bootstrap.bxv._bgb
    method_2422(): string[] {
        return this.varpRequirementNames;
    }

    // 789 obf: bootstrap.bxv._bgd
    method_2423(): number[] {
        return this.varbitRequirements;
    }

    // 789 obf: bootstrap.bxv._bgf
    method_2424(): number[] {
        return this.varbitMinValues;
    }

    // 789 obf: bootstrap.bxv._bgh
    method_2425(): number[] {
        return this.varbitMaxValues;
    }

    // 789 obf: bootstrap.bxv._bgj
    method_2426(): string[] {
        return this.varbitRequirementNames;
    }

    // 789 obf: bootstrap.bxv._bgk
    method_1884(): (string | number)[] {
        return this.params;
    }

    // 789 obf: bootstrap.bxv._bgm
    method_2427(): number {
        return this.icon;
    }

    // 789 obf: bootstrap.bxv.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('472 ' + this.myID + '472 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1887(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 789 obf: bootstrap.bxv._xl
    method_1887(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.method_305(true);
        } else if (arg1 === 2) {
            this.field_2943 = arg0.method_305(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.method_46();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.method_46();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_2944 = arg0.method_46();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.field_2945 = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.field_2946 = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_2947 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_2947[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_2948 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.method_46();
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
            this.questPointsRequired = arg0.method_46();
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
                this.varpRequirementNames[var10] = arg0.method_305();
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
                this.varbitRequirementNames[var11] = arg0.method_305();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.method_305();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 789 obf: bootstrap.bxv._bhq
    postDecode(): void {
        if (this.field_2943 === undefined) {
            this.field_2943 = this.name;
        }
    }

    // 789 obf: bootstrap.bxv.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.bxv._bhr
    method_2428(arg0: {
        // 789 obf: bootstrap._lff
        method_1643: (arg0: unknown) => number;

        // 789 obf: bootstrap._lfm
        method_1647: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.field_1624.method_1869().method_1829(VarDomainType.field_1665, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1643(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.field_1624.method_1869() as { method_1829: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1891: (arg0: unknown) => unknown;
                    }
                ).method_1891(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1647(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 789 obf: bootstrap.bxv._bhs
    method_2400(arg0: {
        // 789 obf: bootstrap._lff
        method_1643: (arg0: unknown) => number;

        // 789 obf: bootstrap._lfm
        method_1647: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.field_1624.method_1869().method_1829(VarDomainType.field_1665, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1643(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.field_1624.method_1869() as { method_1829: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1891: (arg0: unknown) => unknown;
                    }
                ).method_1891(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1647(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 789 obf: bootstrap.bxv._bht
    method_2429(
        arg0: { method_2401: () => number; method_1643: (arg0: unknown) => number; method_1647: (arg0: unknown) => number },
        arg1: class_160
    ): boolean {
        if (arg0.method_2401() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.method_2399(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.field_1624.list(this.questRequirements[var2]).method_2400(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.field_1624.method_1869().method_1829(VarDomainType.field_1665, this.varpRequirements[var3]);
                const var5 = arg0.method_1643(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.field_1624.method_1869() as { method_1829: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1891: (arg0: number) => unknown;
                    }
                ).method_1891(this.varbitRequirements[var6]);
                const var8 = arg0.method_1647(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 789 obf: bootstrap.bxv._bhv
    method_2430(arg0: PlayerVarDomain): boolean {
        if ((arg0.method_2401() as number) < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bxv._bhw
    method_2431(arg0: class_160, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.method_2399(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bxv._bhx
    method_2432(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.field_1624.list(this.questRequirements[arg1]).method_2400(arg0 as { method_2401: () => unknown; method_1643: (arg0: unknown) => unknown; method_1647: (arg0: unknown) => unknown })) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bxv._bhz
    method_2433(arg0: { method_1643: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.field_1624.method_1869().method_1829(VarDomainType.field_1665, this.varpRequirements[arg1]);
        const var2 = arg0.method_1643(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.bxv._bia
    method_2434(arg0: { method_1647: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.field_1624.method_1869() as { method_1829: (arg0: unknown, arg1: unknown) => unknown } & {
                method_1891: (arg0: number) => unknown;
            }
        ).method_1891(this.varbitRequirements[arg1]);
        const var2 = arg0.method_1647(var1);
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
