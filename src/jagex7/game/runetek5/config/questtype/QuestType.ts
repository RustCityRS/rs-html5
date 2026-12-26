import type { class_10 } from '../../../../unidentified/class_10';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// Candidate method: _xv = decodeNext

// 783 obf: bootstrap.bpp
export class QuestType {
    // 783 obf: bootstrap.bpp._hc
    readonly field_169: {
        method_1838: () => { method_1884: (arg0: unknown, arg1: unknown) => unknown };
        list: (arg0: unknown) => {
            method_3320: (arg0: {
                method_3321: () => unknown;
                method_1885: (arg0: unknown) => unknown;
                method_1883: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 783 obf: bootstrap.bpp._ha
    readonly myID: string;
    // 783 obf: bootstrap.bpp.name
    name: string;
    // 783 obf: bootstrap.bpp._bgp
    field_3630!: string;
    // 783 obf: bootstrap.bpp._bgq
    progressVarps!: number[];
    // 783 obf: bootstrap.bpp._bgr
    varpStartStates!: number[];
    // 783 obf: bootstrap.bpp._bgs
    varpEndStates!: number[];
    // 783 obf: bootstrap.bpp._bgt
    progressVarbits!: number[];
    // 783 obf: bootstrap.bpp._bgu
    varbitStartStates!: number[];
    // 783 obf: bootstrap.bpp._bgw
    varbitEndStates!: number[];
    // 783 obf: bootstrap.bpp._beq
    private field_3631: number;
    // 783 obf: bootstrap.bpp.type
    type: number;
    // 783 obf: bootstrap.bpp._ber
    private field_3632: number;
    // 783 obf: bootstrap.bpp._bet
    members: boolean;
    // 783 obf: bootstrap.bpp._beu
    private field_3633: number;
    // 783 obf: bootstrap.bpp._bgx
    field_3634!: number[];
    // 783 obf: bootstrap.bpp._bgz
    field_3635!: number;
    // 783 obf: bootstrap.bpp._bha
    questRequirements!: number[];
    // 783 obf: bootstrap.bpp._bhc
    requiredSkills!: number[];
    // 783 obf: bootstrap.bpp._bhd
    requiredSkillLevels!: number[];
    // 783 obf: bootstrap.bpp._bhf
    questPointsRequired!: number;
    // 783 obf: bootstrap.bpp._bhh
    varpRequirements!: number[];
    // 783 obf: bootstrap.bpp._bhi
    varpMinValues!: number[];
    // 783 obf: bootstrap.bpp._bhj
    varpMaxValues!: number[];
    // 783 obf: bootstrap.bpp._bhk
    varpRequirementNames!: string[];
    // 783 obf: bootstrap.bpp._bhl
    varbitRequirements!: number[];
    // 783 obf: bootstrap.bpp._bhm
    varbitMinValues!: number[];
    // 783 obf: bootstrap.bpp._bho
    varbitMaxValues!: number[];
    // 783 obf: bootstrap.bpp._bhp
    varbitRequirementNames!: string[];
    // 783 obf: bootstrap.bpp.params
    params!: (string | number)[];
    // 783 obf: bootstrap.bpp.icon
    icon: number;

    // 783 obf: bootstrap.bpp.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 783 obf: bootstrap._pw
            method_1838: () => { method_1884: (arg0: unknown, arg1: unknown) => unknown };

            // 783 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3320: (arg0: {
                    method_3321: () => number | null | undefined;
                    method_1885: (arg0: unknown) => number;
                    method_1883: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 783 obf: bootstrap.bpp.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 783 obf: bootstrap._pw
            method_1838: () => { method_1884: (arg0: unknown, arg1: unknown) => unknown };

            // 783 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3320: (arg0: {
                    method_3321: () => unknown;
                    method_1885: (arg0: unknown) => unknown;
                    method_1883: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('933 ');
        }
        this.myID = arg0;
        this.field_169 = arg1;
        this.name = '';

        this.field_3631 = -1;
        this.type = 0;
        this.field_3632 = 0;
        this.members = false;
        this.field_3633 = 0;

        this.icon = -1;
    }

    // 783 obf: bootstrap.bpp._bev
    getID(): string {
        return this.myID;
    }

    // 783 obf: bootstrap.bpp.getName
    getName(): string {
        return this.name;
    }

    // 783 obf: bootstrap.bpp._bex
    method_3322(): string {
        return this.field_3630;
    }

    // 783 obf: bootstrap.bpp._bey
    method_3323(): number[] {
        return this.progressVarps;
    }

    // 783 obf: bootstrap.bpp._bfa
    method_3324(): number[] {
        return this.varpStartStates;
    }

    // 783 obf: bootstrap.bpp._bfc
    method_3325(): number[] {
        return this.varpEndStates;
    }

    // 783 obf: bootstrap.bpp._bfe
    method_3326(): number[] {
        return this.progressVarbits;
    }

    // 783 obf: bootstrap.bpp._bff
    method_3327(): number[] {
        return this.varbitStartStates;
    }

    // 783 obf: bootstrap.bpp._bfg
    method_3328(): number[] {
        return this.varbitEndStates;
    }

    // 783 obf: bootstrap.bpp._bfi
    method_3329(): number {
        return this.field_3631;
    }

    // 783 obf: bootstrap.bpp._bfk
    method_199(): number {
        return this.type;
    }

    // 783 obf: bootstrap.bpp._bfm
    method_3330(): number {
        return this.field_3632;
    }

    // 783 obf: bootstrap.bpp._bfo
    method_3331(): boolean {
        return this.members;
    }

    // 783 obf: bootstrap.bpp._bfp
    method_3332(): number {
        return this.field_3633;
    }

    // 783 obf: bootstrap.bpp._bfq
    method_3333(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 783 obf: bootstrap.bpp._bfs
    method_3334(): number {
        return this.field_3635;
    }

    // 783 obf: bootstrap.bpp._bft
    method_3335(): number[] {
        return this.questRequirements;
    }

    // 783 obf: bootstrap.bpp._bfv
    method_3336(): number[] {
        return this.requiredSkills;
    }

    // 783 obf: bootstrap.bpp._bfx
    method_3337(): number[] {
        return this.requiredSkillLevels;
    }

    // 783 obf: bootstrap.bpp._bfy
    method_3338(): number {
        return this.questPointsRequired;
    }

    // 783 obf: bootstrap.bpp._bfz
    method_3339(): number[] {
        return this.varpRequirements;
    }

    // 783 obf: bootstrap.bpp._bga
    method_3340(): number[] {
        return this.varpMinValues;
    }

    // 783 obf: bootstrap.bpp._bgc
    method_3341(): number[] {
        return this.varpMaxValues;
    }

    // 783 obf: bootstrap.bpp._bge
    method_3342(): string[] {
        return this.varpRequirementNames;
    }

    // 783 obf: bootstrap.bpp._bgg
    method_3343(): number[] {
        return this.varbitRequirements;
    }

    // 783 obf: bootstrap.bpp._bgi
    method_3344(): number[] {
        return this.varbitMinValues;
    }

    // 783 obf: bootstrap.bpp._bgj
    method_3345(): number[] {
        return this.varbitMaxValues;
    }

    // 783 obf: bootstrap.bpp._bgl
    method_3346(): string[] {
        return this.varbitRequirementNames;
    }

    // 783 obf: bootstrap.bpp._bgn
    method_3277(): (string | number)[] {
        return this.params;
    }

    // 783 obf: bootstrap.bpp._bgo
    method_1850(): number {
        return this.icon;
    }

    // 783 obf: bootstrap.bpp.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('934 ' + this.myID + '934 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1880(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 783 obf: bootstrap.bpp._xv
    method_1880(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.method_190(true);
        } else if (arg1 === 2) {
            this.field_3630 = arg0.method_190(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.method_171();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.method_171();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_3631 = arg0.method_171();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.field_3632 = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.field_3633 = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_3634 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_3634[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_3635 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.method_171();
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
            this.questPointsRequired = arg0.method_171();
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
                this.varpRequirementNames[var10] = arg0.method_190();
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
                this.varbitRequirementNames[var11] = arg0.method_190();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.method_190();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 783 obf: bootstrap.bpp._bhr
    postDecode(): void {
        if (this.field_3630 === undefined) {
            this.field_3630 = this.name;
        }
    }

    // 783 obf: bootstrap.bpp.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.bpp._bhs
    method_3347(arg0: {
        // 783 obf: bootstrap._lao
        method_1885: (arg0: unknown) => number;

        // 783 obf: bootstrap._lav
        method_1883: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.field_169.method_1838().method_1884(VarDomainType.field_1812, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1885(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.field_169.method_1838() as { method_1884: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1839: (arg0: unknown) => unknown;
                    }
                ).method_1839(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1883(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bpp._bht
    method_3320(arg0: {
        // 783 obf: bootstrap._lao
        method_1885: (arg0: unknown) => number;

        // 783 obf: bootstrap._lav
        method_1883: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.field_169.method_1838().method_1884(VarDomainType.field_1812, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1885(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.field_169.method_1838() as { method_1884: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1839: (arg0: unknown) => unknown;
                    }
                ).method_1839(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1883(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 783 obf: bootstrap.bpp._bhv
    method_3348(
        arg0: { method_3321: () => number; method_1885: (arg0: unknown) => number; method_1883: (arg0: unknown) => number },
        arg1: class_10
    ): boolean {
        if (arg0.method_3321() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.method_2657(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.field_169.list(this.questRequirements[var2]).method_3320(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.field_169.method_1838().method_1884(VarDomainType.field_1812, this.varpRequirements[var3]);
                const var5 = arg0.method_1885(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.field_169.method_1838() as { method_1884: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_1839: (arg0: number) => unknown;
                    }
                ).method_1839(this.varbitRequirements[var6]);
                const var8 = arg0.method_1883(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 783 obf: bootstrap.bpp._bhx
    method_3349(arg0: PlayerVarDomain): boolean {
        if ((arg0.method_3321() as number) < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bpp._bhz
    method_3350(arg0: class_10, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.method_2657(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bpp._bib
    method_3351(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.field_169.list(this.questRequirements[arg1]).method_3320(arg0 as { method_3321: () => unknown; method_1885: (arg0: unknown) => unknown; method_1883: (arg0: unknown) => unknown })) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bpp._bic
    method_3352(arg0: { method_1885: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.field_169.method_1838().method_1884(VarDomainType.field_1812, this.varpRequirements[arg1]);
        const var2 = arg0.method_1885(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bpp._bie
    method_3353(arg0: { method_1883: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.field_169.method_1838() as { method_1884: (arg0: unknown, arg1: unknown) => unknown } & {
                method_1839: (arg0: number) => unknown;
            }
        ).method_1839(this.varbitRequirements[arg1]);
        const var2 = arg0.method_1883(var1);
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
