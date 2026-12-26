import type { class_122 } from '../../../../unidentified/class_122';
import type { Packet } from '../../../../bytepacking/Packet';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.bjg
export class QuestType {
    // 822 obf: bootstrap.bjg._hg
    readonly myList: {
        method_2416: () => { method_1858: (arg0: unknown, arg1: unknown) => unknown };
        list: (arg0: unknown) => {
            method_3594: (arg0: {
                method_3595: () => unknown;
                method_1698: (arg0: unknown) => unknown;
                method_1702: (arg0: unknown) => unknown;
            }) => unknown;
        };
    };
    // 822 obf: bootstrap.bjg._he
    readonly myID: string;
    // 822 obf: bootstrap.bjg.name
    name: string;
    // 822 obf: bootstrap.bjg._bha
    field_3717!: string;
    // 822 obf: bootstrap.bjg._bhb
    progressVarps!: number[];
    // 822 obf: bootstrap.bjg._bhd
    varpStartStates!: number[];
    // 822 obf: bootstrap.bjg._bhe
    varpEndStates!: number[];
    // 822 obf: bootstrap.bjg._bhg
    progressVarbits!: number[];
    // 822 obf: bootstrap.bjg._bhi
    varbitStartStates!: number[];
    // 822 obf: bootstrap.bjg._bhk
    varbitEndStates!: number[];
    // 822 obf: bootstrap.bjg._bfe
    private field_3718: number;
    // 822 obf: bootstrap.bjg.type
    type: number;
    // 822 obf: bootstrap.bjg._bfg
    private field_3719: number;
    // 822 obf: bootstrap.bjg._bfi
    members: boolean;
    // 822 obf: bootstrap.bjg._bfk
    private field_3720: number;
    // 822 obf: bootstrap.bjg._bhl
    field_3721!: number[];
    // 822 obf: bootstrap.bjg._bhm
    field_3722!: number;
    // 822 obf: bootstrap.bjg._bho
    questRequirements!: number[];
    // 822 obf: bootstrap.bjg._bhp
    requiredSkills!: number[];
    // 822 obf: bootstrap.bjg._bhq
    requiredSkillLevels!: number[];
    // 822 obf: bootstrap.bjg._bhr
    questPointsRequired!: number;
    // 822 obf: bootstrap.bjg._bhs
    varpRequirements!: number[];
    // 822 obf: bootstrap.bjg._bhu
    varpMinValues!: number[];
    // 822 obf: bootstrap.bjg._bhw
    varpMaxValues!: number[];
    // 822 obf: bootstrap.bjg._bhy
    varpRequirementNames!: string[];
    // 822 obf: bootstrap.bjg._bia
    varbitRequirements!: number[];
    // 822 obf: bootstrap.bjg._bic
    varbitMinValues!: number[];
    // 822 obf: bootstrap.bjg._bid
    varbitMaxValues!: number[];
    // 822 obf: bootstrap.bjg._bie
    varbitRequirementNames!: string[];
    // 822 obf: bootstrap.bjg.params
    params!: (string | number)[];
    // 822 obf: bootstrap.bjg.icon
    icon: number;

    // 822 obf: bootstrap.bjg.<init>
    constructor(
        arg0?: unknown,
        arg1?: {
            // 822 obf: bootstrap._pw
            method_2416: () => { method_1858: (arg0: unknown, arg1: unknown) => unknown };

            // 822 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3594: (arg0: {
                    method_3595: () => number | null | undefined;
                    method_1698: (arg0: unknown) => number;
                    method_1702: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    );
    // 822 obf: bootstrap.bjg.<init>
    constructor(
        arg0?: string,
        arg1?: {
            // 822 obf: bootstrap._pw
            method_2416: () => { method_1858: (arg0: unknown, arg1: unknown) => unknown };

            // 822 obf: bootstrap.list
            list: (arg0: unknown) => {
                method_3594: (arg0: {
                    method_3595: () => unknown;
                    method_1698: (arg0: unknown) => unknown;
                    method_1702: (arg0: unknown) => unknown;
                }) => unknown;
            };
        }
    ) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('766 ');
        }
        this.myID = arg0;
        this.myList = arg1;
        this.name = '';

        this.field_3718 = -1;
        this.type = 0;
        this.field_3719 = 0;
        this.members = false;
        this.field_3720 = 0;

        this.icon = -1;
    }

    // 822 obf: bootstrap.bjg._bfm
    getID(): string {
        return this.myID;
    }

    // 822 obf: bootstrap.bjg.getName
    getName(): string {
        return this.name;
    }

    // 822 obf: bootstrap.bjg._bfn
    method_3596(): string {
        return this.field_3717;
    }

    // 822 obf: bootstrap.bjg._bfo
    method_3597(): number[] {
        return this.progressVarps;
    }

    // 822 obf: bootstrap.bjg._bfq
    method_3598(): number[] {
        return this.varpStartStates;
    }

    // 822 obf: bootstrap.bjg._bfr
    method_3599(): number[] {
        return this.varpEndStates;
    }

    // 822 obf: bootstrap.bjg._bft
    method_3600(): number[] {
        return this.progressVarbits;
    }

    // 822 obf: bootstrap.bjg._bfv
    method_3601(): number[] {
        return this.varbitStartStates;
    }

    // 822 obf: bootstrap.bjg._bfw
    method_3602(): number[] {
        return this.varbitEndStates;
    }

    // 822 obf: bootstrap.bjg._bfx
    method_3603(): number {
        return this.field_3718;
    }

    // 822 obf: bootstrap.bjg._xr
    method_24(): number {
        return this.type;
    }

    // 822 obf: bootstrap.bjg._bfy
    method_3604(): number {
        return this.field_3719;
    }

    // 822 obf: bootstrap.bjg._bfz
    method_3605(): boolean {
        return this.members;
    }

    // 822 obf: bootstrap.bjg._bgb
    method_3606(): number {
        return this.field_3720;
    }

    // 822 obf: bootstrap.bjg._bgd
    method_3607(this: QuestType): unknown {
        return (this as QuestType & { startlocations: unknown }).startlocations;
    }

    // 822 obf: bootstrap.bjg._bge
    method_3608(): number {
        return this.field_3722;
    }

    // 822 obf: bootstrap.bjg._bgf
    method_3609(): number[] {
        return this.questRequirements;
    }

    // 822 obf: bootstrap.bjg._bgh
    method_3610(): number[] {
        return this.requiredSkills;
    }

    // 822 obf: bootstrap.bjg._bgj
    method_3611(): number[] {
        return this.requiredSkillLevels;
    }

    // 822 obf: bootstrap.bjg._bgk
    method_3612(): number {
        return this.questPointsRequired;
    }

    // 822 obf: bootstrap.bjg._bgl
    method_3613(): number[] {
        return this.varpRequirements;
    }

    // 822 obf: bootstrap.bjg._bgm
    method_3614(): number[] {
        return this.varpMinValues;
    }

    // 822 obf: bootstrap.bjg._bgo
    method_3615(): number[] {
        return this.varpMaxValues;
    }

    // 822 obf: bootstrap.bjg._bgq
    method_3616(): string[] {
        return this.varpRequirementNames;
    }

    // 822 obf: bootstrap.bjg._bgr
    method_3617(): number[] {
        return this.varbitRequirements;
    }

    // 822 obf: bootstrap.bjg._bgs
    method_3618(): number[] {
        return this.varbitMinValues;
    }

    // 822 obf: bootstrap.bjg._bgu
    method_3619(): number[] {
        return this.varbitMaxValues;
    }

    // 822 obf: bootstrap.bjg._bgv
    method_3620(): string[] {
        return this.varbitRequirementNames;
    }

    // 822 obf: bootstrap.bjg._bgx
    method_3621(): (string | number)[] {
        return this.params;
    }

    // 822 obf: bootstrap.bjg._bgz
    method_2427(): number {
        return this.icon;
    }

    // 822 obf: bootstrap.bjg.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('767 ' + this.myID + '767 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_2447(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 822 obf: bootstrap.bjg._ye
    method_2447(arg0: Packet, arg1: number, arg2?: number): undefined {
        let var1: number | undefined = undefined;

        let var2: number | undefined = undefined;
        let var3: number | undefined = undefined;

        let var4: number | undefined = undefined;

        if (arg1 === 1) {
            this.name = arg0.method_841(true);
        } else if (arg1 === 2) {
            this.field_3717 = arg0.method_841(true);
        } else if (arg1 === 3) {
            var1 = arg0.g1();
            this.progressVarps = new Array<number>(var1);
            this.varpStartStates = new Array<number>(var1);
            this.varpEndStates = new Array<number>(var1);
            for (let var5 = 0; var5 < var1; var5++) {
                this.progressVarps[var5] = arg0.method_116();
                this.varpStartStates[var5] = arg0.g4();
                this.varpEndStates[var5] = arg0.g4();
            }
        } else if (arg1 === 4) {
            var2 = arg0.g1();
            this.progressVarbits = new Array<number>(var2);
            this.varbitStartStates = new Array<number>(var2);
            this.varbitEndStates = new Array<number>(var2);
            for (let var6 = 0; var6 < var2; var6++) {
                this.progressVarbits[var6] = arg0.method_116();
                this.varbitStartStates[var6] = arg0.g4();
                this.varbitEndStates[var6] = arg0.g4();
            }
        } else if (arg1 === 5) {
            this.field_3718 = arg0.method_116();
        } else if (arg1 === 6) {
            this.type = arg0.g1();
        } else if (arg1 === 7) {
            this.field_3719 = arg0.g1();
        } else if (arg1 === 8) {
            this.members = true;
        } else if (arg1 === 9) {
            this.field_3720 = arg0.g1();
        } else if (arg1 === 10) {
            var3 = arg0.g1();
            this.field_3721 = new Array<number>(var3);
            for (let var7 = 0; var7 < var3; var7++) {
                this.field_3721[var7] = arg0.g4();
            }
        } else if (arg1 === 12) {
            this.field_3722 = arg0.g4();
        } else if (arg1 === 13) {
            var3 = arg0.g1();
            this.questRequirements = new Array<number>(var3);
            for (let var8 = 0; var8 < var3; var8++) {
                this.questRequirements[var8] = arg0.method_116();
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
            this.questPointsRequired = arg0.method_116();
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
                this.varpRequirementNames[var10] = arg0.method_841();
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
                this.varbitRequirementNames[var11] = arg0.method_841();
            }
        } else if (arg1 === 249) {
            var4 = arg0.g1();
            this.params = [];
            for (let var12 = 0; var12 < var4; var12++) {
                const var13 = arg0.g1() === 1;
                const var14 = arg0.g3();
                if (var13) {
                    this.params[var14] = arg0.method_841();
                } else {
                    this.params[var14] = arg0.g4s();
                }
            }
        }
    }

    // 822 obf: bootstrap.bjg._bif
    postDecode(): void {
        if (this.field_3717 === undefined) {
            this.field_3717 = this.name;
        }
    }

    // 822 obf: bootstrap.bjg.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.bjg._bih
    method_3622(arg0: {
        // 822 obf: bootstrap._ljj
        method_1698: (arg0: unknown) => number;

        // 822 obf: bootstrap._ljp
        method_1702: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_2416().method_1858(VarDomainType.field_1548, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1698(var2) >= this.varpStartStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_2416() as { method_1858: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_2417: (arg0: unknown) => unknown;
                    }
                ).method_2417(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1702(var4) >= this.varbitStartStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bjg._bii
    method_3594(arg0: {
        // 822 obf: bootstrap._ljj
        method_1698: (arg0: unknown) => number;

        // 822 obf: bootstrap._ljp
        method_1702: (arg0: unknown) => number;
    }): boolean {
        if (this.progressVarps !== undefined) {
            for (let var1 = 0; var1 < this.progressVarps.length; var1++) {
                const var2 = this.myList.method_2416().method_1858(VarDomainType.field_1548, this.progressVarps[var1]);
                if (var2 !== null && arg0.method_1698(var2) >= this.varpEndStates[var1]) {
                    return true;
                }
            }
        }
        if (this.progressVarbits !== undefined) {
            for (let var3 = 0; var3 < this.progressVarbits.length; var3++) {
                const var4 = (
                    this.myList.method_2416() as { method_1858: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_2417: (arg0: unknown) => unknown;
                    }
                ).method_2417(this.progressVarbits[var3]);
                if (var4 !== null && arg0.method_1702(var4) >= this.varbitEndStates[var3]) {
                    return true;
                }
            }
        }
        return false;
    }

    // 822 obf: bootstrap.bjg._bij
    method_3623(
        arg0: { method_3595: () => number; method_1698: (arg0: unknown) => number; method_1702: (arg0: unknown) => number },
        arg1: class_122
    ): boolean {
        if (arg0.method_3595() < this.questPointsRequired) {
            return false;
        }
        if (this.requiredSkills !== undefined) {
            for (let var1 = 0; var1 < this.requiredSkills.length; var1++) {
                if (arg1.method_2323(this.requiredSkills[var1]) < this.requiredSkillLevels[var1]) {
                    return false;
                }
            }
        }
        if (this.questRequirements !== undefined) {
            for (let var2 = 0; var2 < this.questRequirements.length; var2++) {
                if (!this.myList.list(this.questRequirements[var2]).method_3594(arg0)) {
                    return false;
                }
            }
        }
        if (this.varpRequirements !== undefined) {
            for (let var3 = 0; var3 < this.varpRequirements.length; var3++) {
                const var4 = this.myList.method_2416().method_1858(VarDomainType.field_1548, this.varpRequirements[var3]);
                const var5 = arg0.method_1698(var4);
                if (var5 < this.varpMinValues[var3] || var5 > this.varpMaxValues[var3]) {
                    return false;
                }
            }
        }
        if (this.varbitRequirements !== undefined) {
            for (let var6 = 0; var6 < this.varbitRequirements.length; var6++) {
                const var7 = (
                    this.myList.method_2416() as { method_1858: (arg0: unknown, arg1: unknown) => unknown } & {
                        method_2417: (arg0: number) => unknown;
                    }
                ).method_2417(this.varbitRequirements[var6]);
                const var8 = arg0.method_1702(var7);
                if (var8 < this.varbitMinValues[var6] || var8 > this.varbitMaxValues[var6]) {
                    return false;
                }
            }
        }
        return true;
    }

    // 822 obf: bootstrap.bjg._bik
    method_3624(arg0: PlayerVarDomain): boolean {
        if ((arg0.method_3595() as number) < this.questPointsRequired) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bjg._bim
    method_3625(arg0: class_122, arg1: number): boolean {
        if (this.requiredSkills === undefined || arg1 < 0 || arg1 >= this.requiredSkills.length) {
            return false;
        }
        if (arg0.method_2323(this.requiredSkills[arg1]) < this.requiredSkillLevels[arg1]) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bjg._bio
    method_3626(arg0: PlayerVarDomain, arg1: number): boolean {
        if (this.questRequirements === undefined || arg1 < 0 || arg1 >= this.questRequirements.length) {
            return false;
        }
        if (!this.myList.list(this.questRequirements[arg1]).method_3594(arg0 as { method_3595: () => unknown; method_1698: (arg0: unknown) => unknown; method_1702: (arg0: unknown) => unknown })) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bjg._bip
    method_3627(arg0: { method_1698: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varpRequirements === undefined || arg1 < 0 || arg1 >= this.varpRequirements.length) {
            return false;
        }
        const var1 = this.myList.method_2416().method_1858(VarDomainType.field_1548, this.varpRequirements[arg1]);
        const var2 = arg0.method_1698(var1);
        if (var2 < this.varpMinValues[arg1] || var2 > this.varpMaxValues[arg1]) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.bjg._biq
    method_3628(arg0: { method_1702: (arg0: unknown) => number }, arg1: number): boolean {
        if (this.varbitRequirements === undefined || arg1 < 0 || arg1 >= this.varbitRequirements.length) {
            return false;
        }
        const var1 = (
            this.myList.method_2416() as { method_1858: (arg0: unknown, arg1: unknown) => unknown } & {
                method_2417: (arg0: number) => unknown;
            }
        ).method_2417(this.varbitRequirements[arg1]);
        const var2 = arg0.method_1702(var1);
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
