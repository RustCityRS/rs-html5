import type { class_66 } from '../../../../unidentified/class_66';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { ModeGame } from '../../../../constants/ModeGame';
import { vec3 } from '../../../../glMatrix/vec3';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { AABB } from '../../../../math/primitives/AABB';
import { BuildNPCMain } from '../../assetbuilder/jobs/buildnpc/BuildNPCMain';
import { MoveSpeed } from '../../movement/MoveSpeed';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';

// 789 obf: bootstrap.bme.b
const field_6290 = true;
// 789 obf: bootstrap.bme.a
const field_6291 = 6;

// 789 obf: bootstrap.bme
export class NPCType {
    // 789 obf: bootstrap.bme._he
    readonly field_1624: {
        method_2436: () => unknown;
        method_3637: () => unknown;
        method_1868: () => unknown;
        method_1869: () => { method_1891: (arg0: number) => unknown };
        list: (arg0: number) => NPCType | null;
        method_3638: () => {
            find: (arg0: number) => unknown;
            put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
        };
        method_3639: () => { find: (arg0: number) => unknown };
        method_3640: () => unknown;
        method_3641: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };
        method_1591: () => { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown };
    };
    // 789 obf: bootstrap.bme._hc
    readonly myID: number;
    // 789 obf: bootstrap.bme._tju
    readonly field_3117: (string | null)[] | null;
    // 789 obf: bootstrap.bme.name
    name: string;
    // 789 obf: bootstrap.bme._bep
    readonly members: boolean;
    // 789 obf: bootstrap.bme._kqy
    groundCursors: number[] | null;
    // 789 obf: bootstrap.bme._tjv
    private field_3886: number;
    // 789 obf: bootstrap.bme._qo
    field_3119: number[] | null;
    // 789 obf: bootstrap.bme._tjw
    field_3887: number[] | undefined;
    // 789 obf: bootstrap.bme._tjx
    field_3888: number[] | undefined;
    // 789 obf: bootstrap.bme.icon
    icon: number;
    // 789 obf: bootstrap.bme._nyn
    field_3889: number;
    // 789 obf: bootstrap.bme._tjz
    private reprioritiseattackop: number;
    // 789 obf: bootstrap.bme._ntv
    field_3890: number;
    // 789 obf: bootstrap.bme.params
    params: Record<number, string | number> | null;
    // 789 obf: bootstrap.bme._kre
    field_3133: boolean;
    // 789 obf: bootstrap.bme._tkb
    private field_3891: number;
    // 789 obf: bootstrap.bme._tkc
    private field_3892: number;
    // 789 obf: bootstrap.bme._tke
    private models: number[] | null;
    // 789 obf: bootstrap.bme._tkf
    private field_3893: number[] | null;
    // 789 obf: bootstrap.bme._tkg
    private field_3894: Float32Array[] | undefined;
    // 789 obf: bootstrap.bme._isw
    recol_s: number[] | null;
    // 789 obf: bootstrap.bme._gec
    recol_d: number[] | null;
    // 789 obf: bootstrap.bme._krs
    recolourPalette: number[] | null;
    // 789 obf: bootstrap.bme._krt
    field_3122: number[] | null;
    // 789 obf: bootstrap.bme._kru
    retex_s: number[] | null;
    // 789 obf: bootstrap.bme._krw
    retex_d: number[] | null;
    // 789 obf: bootstrap.bme._kry
    field_3123: number[] | null;
    // 789 obf: bootstrap.bme._tnv
    field_3124: unknown;
    // 789 obf: bootstrap.bme._tnw
    field_3125: unknown;
    // 789 obf: bootstrap.bme._tnx
    field_3126: unknown;
    // 789 obf: bootstrap.bme._tki
    field_3127: number;
    // 789 obf: bootstrap.bme.resize
    resize: Float32Array | null;
    // 789 obf: bootstrap.bme._ksb
    field_3129: number;
    // 789 obf: bootstrap.bme._ksc
    field_3130: number;
    // 789 obf: bootstrap.bme._tkk
    field_3128: boolean;
    // 789 obf: bootstrap.bme._tkm
    private field_3895: number;
    // 789 obf: bootstrap.bme._krz
    field_3726: number;
    // 789 obf: bootstrap.bme._tko
    field_3136: AABB | null;
    // 789 obf: bootstrap.bme._tkp
    private field_3896: number;
    // 789 obf: bootstrap.bme._bna
    tileUnit: number;
    // 789 obf: bootstrap.bme._tkq
    private field_3897: boolean;
    // 789 obf: bootstrap.bme._tks
    private field_3898: boolean;
    // 789 obf: bootstrap.bme._tku
    private field_3899: boolean;
    // 789 obf: bootstrap.bme._tkw
    field_1721: number;
    // 789 obf: bootstrap.bme._gww
    field_3145: boolean;
    // 789 obf: bootstrap.bme._tkx
    field_1746: boolean;
    // 789 obf: bootstrap.bme._nyo
    field_3900: boolean;
    // 789 obf: bootstrap.bme._tkz
    field_3901: number;
    // 789 obf: bootstrap.bme._tlb
    field_3902: number;
    // 789 obf: bootstrap.bme._tld
    field_3903: number;
    // 789 obf: bootstrap.bme._tle
    private field_3904: boolean;
    // 789 obf: bootstrap.bme._tlg
    field_3152: number;
    // 789 obf: bootstrap.bme._tlh
    private field_3905: number[] | null;
    // 789 obf: bootstrap.bme._tlj
    field_3158: number;
    // 789 obf: bootstrap.bme._tlk
    field_3159: number;
    // 789 obf: bootstrap.bme._tlm
    private field_3906: number;
    // 789 obf: bootstrap.bme._tlo
    private field_3907: number;
    // 789 obf: bootstrap.bme._tlp
    private field_3908: number;
    // 789 obf: bootstrap.bme._tlq
    private field_3909: number;
    // 789 obf: bootstrap.bme._tlr
    field_3160: number;
    // 789 obf: bootstrap.bme._tls
    field_3161: number;
    // 789 obf: bootstrap.bme._tlu
    field_3162: number;
    // 789 obf: bootstrap.bme._tlw
    private field_3910: boolean;
    // 789 obf: bootstrap.bme._tly
    field_3164: number;
    // 789 obf: bootstrap.bme._tma
    field_3165: number;
    // 789 obf: bootstrap.bme._tnu
    field_3911!: number;
    // 789 obf: bootstrap.bme._nyl
    field_3912!: number;

    // 789 obf: bootstrap.bme.<init>
    constructor(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap._ps
            method_2436: () => unknown;

            // 789 obf: bootstrap._vym
            method_3637: () => unknown;

            // 789 obf: bootstrap._pw
            method_1868: () => unknown;

            // 789 obf: bootstrap._pv
            method_1869: () => { method_1891: (arg0: number) => unknown };

            // 789 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 789 obf: bootstrap._vyh
            method_3638: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 789 obf: bootstrap._vyj
            method_3639: () => { find: (arg0: number) => unknown };

            // 789 obf: bootstrap._vyl
            method_3640: () => unknown;

            // 789 obf: bootstrap._vyk
            method_3641: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 789 obf: bootstrap._qr
            method_1591: () => { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2: (string | null)[] | null
    );
    // 789 obf: bootstrap.bme.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 789 obf: bootstrap._ps
            method_2436: () => unknown;

            // 789 obf: bootstrap._vym
            method_3637: () => unknown;

            // 789 obf: bootstrap._pw
            method_1868: () => unknown;

            // 789 obf: bootstrap._pv
            method_1869: () => { method_1891: (arg0: number) => unknown };

            // 789 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 789 obf: bootstrap._vyh
            method_3638: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 789 obf: bootstrap._vyj
            method_3639: () => { find: (arg0: number) => unknown };

            // 789 obf: bootstrap._vyl
            method_3640: () => unknown;

            // 789 obf: bootstrap._vyk
            method_3641: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 789 obf: bootstrap._qr
            method_1591: () => { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2?: (string | null)[] | null
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1205 ');
        }
        this.field_3117 = arg2;
        this.myID = arg0;
        this.field_1624 = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.field_3886 = -1;
        this.field_3119 = null;
        this.field_3887 = undefined;
        this.field_3888 = undefined;
        this.icon = -1;
        this.field_3889 = -1;
        this.reprioritiseattackop = -1;
        this.field_3890 = -1;
        this.params = null;
        this.field_3133 = true;
        this.field_3891 = -1;
        this.field_3892 = 0;
        this.models = null;
        this.field_3893 = null;
        this.field_3894 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.field_3122 = null;
        this.retex_s = null;
        this.retex_d = null;
        this.field_3123 = null;

        this.field_3127 = 0;
        this.resize = null;
        this.field_3129 = 64;
        this.field_3130 = 0;
        this.field_3128 = true;
        this.field_3895 = 0;
        this.field_3726 = 0;
        this.field_3136 = null;
        this.field_3896 = -1;
        this.tileUnit = 1;
        this.field_3897 = false;
        this.field_3898 = false;
        this.field_3899 = false;
        this.field_1721 = 32;
        this.field_3145 = true;
        this.field_1746 = true;
        this.field_3900 = true;
        this.field_3901 = 0;
        this.field_3902 = Math.PI;
        this.field_3903 = MoveSpeed.field_1424;
        this.field_3904 = true;
        this.field_3152 = -1;
        this.field_3905 = null;
        this.field_3158 = -1;
        this.field_3159 = -1;
        this.field_3906 = -1;
        this.field_3907 = -1;
        this.field_3908 = -1;
        this.field_3909 = -1;
        this.field_3160 = 0;
        this.field_3161 = 0;
        this.field_3162 = 255;
        this.field_3910 = false;
        this.field_3164 = 256;
        this.field_3165 = 256;
    }

    // 789 obf: bootstrap.bme._hj
    method_741(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.bme._tmc
    method_2697(): (string | null)[] | null {
        return this.field_3117;
    }

    // 789 obf: bootstrap.bme.getName
    getName(): string {
        return this.name;
    }

    // 789 obf: bootstrap.bme._ktl
    method_2699(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 789 obf: bootstrap.bme._tmd
    method_3642(): number {
        return this.reprioritiseattackop;
    }

    // 789 obf: bootstrap.bme._nut
    method_3611(): number {
        return this.field_3890;
    }

    // 789 obf: bootstrap.bme._kto
    method_2700(): number[] | null {
        return this.field_3119;
    }

    // 789 obf: bootstrap.bme._bgm
    method_2427(): number {
        return this.icon;
    }

    // 789 obf: bootstrap.bme._kug
    method_2705(): boolean {
        return this.field_3133;
    }

    // 789 obf: bootstrap.bme._pcy
    method_2785(): number {
        return this.field_3891;
    }

    // 789 obf: bootstrap.bme._pcz
    method_2786(): number {
        return this.field_3892;
    }

    // 789 obf: bootstrap.bme._fvl
    method_1429(): number {
        return this.field_3889;
    }

    // 789 obf: bootstrap.bme._tme
    method_3393(): number[] | null {
        return this.models;
    }

    // 789 obf: bootstrap.bme._tmf
    method_3631(): number[] | null {
        return this.field_3893;
    }

    // 789 obf: bootstrap.bme._tmh
    method_3643(): number[] | undefined {
        return this.field_3887;
    }

    // 789 obf: bootstrap.bme._tmi
    method_3644(): number[] | undefined {
        return this.field_3888;
    }

    // 789 obf: bootstrap.bme._tmk
    method_2693(): number[] | null {
        return this.recol_s;
    }

    // 789 obf: bootstrap.bme._beh
    method_1589(): number[] | null {
        return this.recol_d;
    }

    // 789 obf: bootstrap.bme._tml
    method_3635(): number[] | null {
        return this.field_3122;
    }

    // 789 obf: bootstrap.bme._kap
    method_1592(): number[] | null {
        return this.retex_s;
    }

    // 789 obf: bootstrap.bme._bej
    method_1590(): number[] | null {
        return this.retex_d;
    }

    // 789 obf: bootstrap.bme._tmn
    method_3636(): number[] | null {
        return this.field_3123;
    }

    // 789 obf: bootstrap.bme._jzd
    method_1897(): Float32Array | null {
        return this.resize;
    }

    // 789 obf: bootstrap.bme._tmo
    method_2694(): number {
        return this.field_3129;
    }

    // 789 obf: bootstrap.bme._tmq
    method_3645(): number {
        return this.field_3726;
    }

    // 789 obf: bootstrap.bme._tms
    method_2706(): AABB | null {
        return this.field_3136;
    }

    // 789 obf: bootstrap.bme._tmt
    method_3646(): number {
        return this.field_3895;
    }

    // 789 obf: bootstrap.bme._tmv
    method_3647(): number {
        return this.field_3896;
    }

    // 789 obf: bootstrap.bme._tmx
    method_1724(): number {
        return this.tileUnit;
    }

    // 789 obf: bootstrap.bme._tmy
    method_3648(): number {
        return this.field_1721;
    }

    // 789 obf: bootstrap.bme._exj
    method_1942(): boolean {
        return this.field_3145;
    }

    // 789 obf: bootstrap.bme._tna
    method_3649(): boolean {
        return this.field_3899;
    }

    // 789 obf: bootstrap.bme._tnb
    method_3650(): boolean {
        return this.field_3897;
    }

    // 789 obf: bootstrap.bme._tnc
    method_3651(): boolean {
        return this.field_3898;
    }

    // 789 obf: bootstrap.bme._sve
    method_1880(): boolean {
        return this.field_3904;
    }

    // 789 obf: bootstrap.bme._tnd
    method_1943(): number {
        return this.field_3152;
    }

    // 789 obf: bootstrap.bme._tnf
    method_3652(): number {
        return this.field_3906;
    }

    // 789 obf: bootstrap.bme._tnh
    method_3653(): number {
        return this.field_3907;
    }

    // 789 obf: bootstrap.bme._tni
    method_3654(): number {
        return this.field_3908;
    }

    // 789 obf: bootstrap.bme._tnk
    method_3655(): number {
        return this.field_3909;
    }

    // 789 obf: bootstrap.bme._tnl
    method_2714(): number {
        return this.field_3160;
    }

    // 789 obf: bootstrap.bme._tnm
    method_2715(): number {
        return this.field_3161;
    }

    // 789 obf: bootstrap.bme._tno
    method_2716(): number {
        return this.field_3162;
    }

    // 789 obf: bootstrap.bme._tnp
    method_2717(): boolean {
        return this.field_3910;
    }

    // 789 obf: bootstrap.bme._tnr
    method_2719(): number {
        return this.field_3164;
    }

    // 789 obf: bootstrap.bme._tnt
    method_2720(): number {
        return this.field_3165;
    }

    // 789 obf: bootstrap.bme.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.method_1887(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('1206 ' + this.myID + '1206 ' + var2 + '1206 ' + var1);
            }
            var1 = var2;
        }
    }

    // 789 obf: bootstrap.bme._xl
    method_1887(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_305();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_3117![arg1 - 30] = arg0.method_305();
        } else if (arg1 === 39) {
            this.field_3130 = arg0.method_48() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.method_46();
                this.recol_d[var4] = arg0.method_46();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.retex_s = new Array<number>(var5);
            this.retex_d = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retex_s[var6] = arg0.method_292();
                this.retex_d[var6] = arg0.method_292();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.recolourPalette = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.recolourPalette[var8] = arg0.method_48();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.method_46();
            let var10 = 0;
            for (let var11 = var9; var11 > 0; var11 = var11 >> 1) {
                var10++;
            }
            this.field_3122 = new Array<number>(var10);
            let var12 = 0;
            for (let var13 = 0; var13 < var10; var13++) {
                if ((var9 & (1 << var13)) > 0) {
                    this.field_3122[var13] = var12++;
                } else {
                    this.field_3122[var13] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var14 = arg0.method_46();
            let var15 = 0;
            for (let var16 = var14; var16 > 0; var16 = var16 >> 1) {
                var15++;
            }
            this.field_3123 = new Array<number>(var15);
            let var17 = 0;
            for (let var18 = 0; var18 < var15; var18++) {
                if ((var14 & (1 << var18)) > 0) {
                    this.field_3123[var18] = var17++;
                } else {
                    this.field_3123[var18] = -1;
                }
            }
        } else if (arg1 === 60) {
            this.field_3911 = arg0.g1();
            this.field_3893 = new Array<number>(var1 as typeof var1 & number);
            for (let var19 = 0; var19 < this.field_3911; var19++) {
                this.field_3893[var19] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 93) {
            this.field_3904 = false;
        } else if (arg1 === 95) {
            this.field_3890 = arg0.method_46();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.method_46();
            } else {
                this.resize[1] = arg0.method_46();
            }
        } else if (arg1 === 99) {
            this.field_3897 = true;
        } else if (arg1 === 100) {
            this.field_3129 = arg0.method_48() + 64;
        } else if (arg1 === 101) {
            this.field_3130 = arg0.method_48() * 5;
        } else if (arg1 === 102) {
            const var20 = arg0.g1();
            let var21 = 0;
            let var22 = var20;
            while (var22 !== 0) {
                var21++;
                var22 >>= 1;
            }
            this.field_3887 = new Array<number>(var21);
            this.field_3888 = new Array<number>(var21);
            for (let var23 = 0; var23 < var21; var23++) {
                if ((var20 & (1 << var23)) === 0) {
                    this.field_3887[var23] = -1;
                    this.field_3888[var23] = -1;
                } else {
                    this.field_3887[var23] = arg0.gSmart2or4null();
                    this.field_3888[var23] = arg0.method_299();
                }
            }
        } else if (arg1 === 103) {
            this.field_1721 = arg0.method_46();
        } else if (arg1 === 106 || arg1 === 118) {
            this.field_3159 = arg0.method_46();
            if (this.field_3159 === 65535) {
                this.field_3159 = -1;
            }
            this.field_3158 = arg0.method_46();
            if (this.field_3158 === 65535) {
                this.field_3158 = -1;
            }
            let var24 = -1;
            if (arg1 === 118) {
                var24 = arg0.method_46();
                if (var24 === 65535) {
                    var24 = -1;
                }
            }
            const var25 = arg0.g1();
            this.field_3905 = new Array<number>(var25 + 2);
            for (let var26 = 0; var26 <= var25; var26++) {
                this.field_3905[var26] = arg0.method_46();
                if (this.field_3905[var26] === 65535) {
                    this.field_3905[var26] = -1;
                }
            }
            this.field_3905[var25 + 1] = var24;
        } else if (arg1 === 107) {
            this.field_3145 = false;
        } else if (arg1 === 109) {
            this.field_1746 = false;
        } else if (arg1 === 111) {
            this.field_3900 = false;
        } else if (arg1 === 113) {
            arg0.method_46();
            arg0.method_46();
        } else if (arg1 === 114) {
            arg0.method_48();
            arg0.method_48();
        } else if (arg1 === 119) {
            this.field_3901 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3894 = new Array<Float32Array>(this.models!.length);
            const var27 = arg0.g1();
            for (let var28 = 0; var28 < var27; var28++) {
                const var29 = arg0.g1();
                this.field_3894[var29] = vec3.create();
                this.field_3894[var29][0] = arg0.method_48();
                this.field_3894[var29][1] = arg0.method_48();
                this.field_3894[var29][2] = arg0.method_48();
            }
        } else if (arg1 === 123) {
            this.field_3889 = arg0.method_46();
        } else if (arg1 === 125) {
            this.field_3902 = arg0.method_48();
        } else if (arg1 === 127) {
            this.field_3896 = arg0.method_46();
        } else if (arg1 === 128) {
            this.field_3903 = arg0.g1();
        } else if (arg1 === 134) {
            this.field_3906 = arg0.method_46();
            if (this.field_3906 === 65535) {
                this.field_3906 = -1;
            }
            this.field_3907 = arg0.method_46();
            if (this.field_3907 === 65535) {
                this.field_3907 = -1;
            }
            this.field_3908 = arg0.method_46();
            if (this.field_3908 === 65535) {
                this.field_3908 = -1;
            }
            this.field_3909 = arg0.method_46();
            if (this.field_3909 === 65535) {
                this.field_3909 = -1;
            }
            this.field_3160 = arg0.g1();
        } else if (arg1 === 137) {
            this.field_3886 = arg0.method_46();
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6291);
                for (let var30 = 0; var30 < field_6291; var30++) {
                    this.groundCursors[var30] = -1;
                }
            }
            this.groundCursors[1] = this.field_3886;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_3912 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.field_3162 = arg0.g1();
        } else if (arg1 === 141) {
            this.field_3899 = true;
        } else if (arg1 === 142) {
            this.field_3152 = arg0.method_46();
        } else if (arg1 === 143) {
            this.field_3898 = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_3117![arg1 - 150] = arg0.method_305();
            if (!this.field_1624.method_2436()) {
                this.field_3117![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.field_3124 = arg0.method_48();
            this.field_3125 = arg0.method_48();
            this.field_3126 = arg0.method_48();
            this.field_3127 = arg0.method_48();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.field_3119 = new Array<number>(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.field_3119[var32] = arg0.method_46();
            }
        } else if (arg1 === 162) {
            this.field_3910 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.field_3164 = arg0.method_46();
            this.field_3165 = arg0.method_46();
        } else if (arg1 === 165) {
            this.field_3726 = arg0.g1();
        } else if (arg1 === 168) {
            this.field_3161 = arg0.g1();
        } else if (arg1 === 169) {
            this.field_3128 = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6291);
                for (let var33 = 0; var33 < field_6291; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 170] = arg0.method_46();
        } else if (arg1 === 178) {
            this.field_3133 = false;
        } else if (arg1 === 179) {
            this.field_3136 = AABB({
                field_716: arg0
            });
        } else if (arg1 === 180) {
            this.field_3895 = (arg0.g1() * 1e3) / 50;
        } else if (arg1 === 181) {
            this.field_3891 = arg0.method_46();
            this.field_3892 = arg0.g1();
        } else if (arg1 === 249) {
            const var34 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var35 = 0; var35 < var34; var35++) {
                const var36 = arg0.g1() === 1;
                const var37 = arg0.g3();
                if (var36) {
                    this.params[var37] = arg0.method_305();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        }
    }

    // 789 obf: bootstrap.bme._bhq
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.field_1624.method_3637() === ModeGame.field_1232) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 789 obf: bootstrap.bme._toa
    method_3656(): boolean {
        return this.field_3905 !== null;
    }

    // 789 obf: bootstrap.bme._toc
    method_3612(): NPCType | null | undefined {
        if (this.field_3905 === null || this.field_1624.method_1868() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_3159 !== -1) {
            const var2 = this.field_1624.method_1869().method_1891(this.field_3159);
            if (var2 !== null) {
                var1 = (this.field_1624.method_1868() as { method_1647: (arg0: {} | undefined) => number }).method_1647(var2);
            }
        } else if (this.field_3158 !== -1) {
            const var3 = (
                this.field_1624.method_1869() as { method_1891: (arg0: number) => unknown } & {
                    method_1829: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1829(VarDomainType.field_1665, this.field_3158);
            if (var3 !== null) {
                var1 = (this.field_1624.method_1868() as { method_1643: (arg0: unknown) => number }).method_1643(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_3905.length - 1) {
            const var4 = this.field_3905[this.field_3905.length - 1];
            if (var4 !== -1) {
                return this.field_1624.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_3905[var1] === -1) {
            return undefined;
        }
        return this.field_1624.list(this.field_3905[var1]);
    }

    // 789 obf: bootstrap.bme._toe
    method_3657(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 789 obf: bootstrap._gdz
            method_2285: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2285() * Math.pow(2, 16);
        }
        const var2 = this.field_1624.method_3638();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4: BuildNPCMain = this.field_1624.method_3639().find(var1) as BuildNPCMain;
            if (var4 === null) {
                if ((this.field_1624.method_3639() as { find: (arg0: number) => unknown } & { method_275: () => number }).method_275() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_3157(var4)) {
                        (
                            this.field_1624.method_3639() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildNPCMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.method_2213();
                if (!(var5 as { field_3280: unknown }).field_3280) {
                    return null;
                } else if (!(var5 as { field_3282: unknown }).field_3282) {
                    (this.field_1624.method_3639() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(
                        var1
                    );
                    return null;
                } else {
                    const var6 = var4.method_2674();
                    let var7:
                        | {
                              // 789 obf: bootstrap._no
                              sourceModel: Model;
                              // 789 obf: bootstrap._nj
                              renderModel: ModelRT7;
                          }
                        | undefined = undefined;
                    if (var6 !== null) {
                        const var8 = new (
                            ModelRT7 as (new (
                                arg0_2: undefined,
                                arg1: undefined,
                                arg2: typeof arg0,
                                arg3: undefined,
                                arg4: undefined,
                                arg5: undefined,
                                arg6: unknown
                            ) => ModelRT7) &
                                typeof ModelRT7
                        )(
                            undefined,
                            undefined,
                            arg0,
                            undefined,
                            undefined,
                            undefined,
                            (var6 as typeof var6 & { serializedModel: unknown }).serializedModel
                        );
                        (var7 as
                            | {
                                  // 789 obf: bootstrap._no
                                  sourceModel: Model;
                                  // 789 obf: bootstrap._nj
                                  renderModel: ModelRT7;
                              }
                            | { renderModel: ModelRT7 }
                            | undefined) = { renderModel: var8 };
                        if ((var6 as typeof var6 & { sourceModel: unknown }).sourceModel !== undefined) {
                            var7!.sourceModel = new (
                                Model as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof Model
                            )(undefined, undefined, (var6 as typeof var6 & { sourceModel: unknown }).sourceModel);
                        }
                        var2.put(var7, 1, var1);
                    }
                    (this.field_1624.method_3639() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(
                        var1
                    );
                    var4.method_2686();
                    if (var7 !== undefined) {
                        ((var7 as { renderModel: { method_182: unknown } }).renderModel.method_182 as () => void)();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 789 obf: bootstrap.bme._kas
    method_1558(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._gdz
            method_2285: () => number;
        }
    ): null | undefined {
        if (this.field_3905 !== null) {
            const var1 = this.method_3612();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1558(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_3657(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 789 obf: bootstrap.bme._nwa
    method_1559(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 789 obf: bootstrap._gxi
            method_3157: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 789 obf: bootstrap._gdz
            method_2285: () => number;
        }
    ): null | undefined {
        if (this.field_3905 !== null) {
            const var1 = this.method_3612();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1559(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_3657(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 789 obf: bootstrap.bme._kaw
    method_1560(arg0?: class_66): Model | null | undefined;

    // 789 obf: bootstrap.bme._kaw
    method_1560(arg0?: class_66) {
        if (this.field_3905 !== null) {
            const var1 = this.method_3612();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1560(arg0);
        }
        if (this.field_3893 === null && (arg0 === undefined || arg0.method_2286() === undefined)) {
            return undefined;
        }
        return this.method_411(
            this.field_1624.method_3640() as {
                // 789 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 789 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.field_3893,
            arg0
        );
    }

    // 789 obf: bootstrap.bme._nwc
    method_1561(arg0: typeof RT7Core | undefined, arg1?: class_66): ModelRT7 | null | undefined;

    // 789 obf: bootstrap.bme._nwc
    method_1561(arg0: typeof RT7Core | undefined, arg1?: class_66) {
        if (this.field_3905 !== null) {
            const var1 = this.method_3612();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1561(arg0, arg1);
        }
        if (this.field_3893 === null && (arg1 === undefined || arg1.method_2286() === undefined)) {
            return undefined;
        }
        return this.method_2847(
            arg0,
            this.field_1624.method_3641(),
            this.field_1624.method_3640() as {
                // 789 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 789 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.field_3893,
            arg1
        );
    }

    // 789 obf: bootstrap.bme._cdd
    method_411(
        arg0: {
            // 789 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 789 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: class_66
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_2285() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.method_2286() !== undefined) {
                var3 = arg2.method_2286() as number[] | null;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.field_1624.method_1591().method_858(Js5Archive.field_277, var3![var5], 0)) {
                        var4 = false;
                    }
                }
            }
            if (!var4) {
                return null;
            }
            const var6 = new Array<Model>(var3!.length);
            for (let var7 = 0; var7 < var3!.length; var7++) {
                if (var3![var7] != -1) {
                    var6[var7] = new (Model as (new (arg0: unknown) => Model) & typeof Model)(
                        (
                            this.field_1624.method_1591() as { method_858: (arg0: unknown, arg1: number, arg2: number) => unknown } & {
                                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
                            }
                        ).getFile(Js5Archive.field_277, var3![var7], 0, Js5FetchPriority.field_210)
                    );
                    if (var6[var7].method_1470() < 13) {
                        var6[var7].method_1474(MapConstants.field_102);
                    }
                    if (this.field_3894 !== undefined && this.field_3894[var7] !== undefined) {
                        var6[var7].translate(this.field_3894[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.method_1589() !== undefined) {
                    (var2 as { method_1476: (arg0: unknown[], arg1: unknown) => void }).method_1476(this.recol_s, arg2.method_1589());
                } else if (this.recolourPalette !== null) {
                    throw new Error('1207 ');
                } else if (this.recol_d !== null) {
                    (var2 as { method_1476: (arg0: unknown[], arg1: unknown[]) => void }).method_1476(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                if (arg2 !== undefined && arg2.method_1590() !== undefined) {
                    (var2 as { method_1478: (arg0: unknown[], arg1: unknown) => void }).method_1478(this.retex_s, arg2.method_1590());
                } else if (this.retex_d !== null) {
                    (var2 as { method_1478: (arg0: unknown[], arg1: unknown[]) => void }).method_1478(this.retex_s, this.retex_d);
                }
            }
            if (this.field_3129 !== undefined) {
                (var2 as { method_1479: (arg0: number) => void }).method_1479(this.field_3129);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 789 obf: bootstrap.bme._kvp
    method_2847(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 789 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 789 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: class_66
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2285() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_411(arg2, arg3, arg4);
            if (var3 === null) {
                return null;
            }
            var2 = new (ModelRT7 as (new (arg0_2: typeof var3, arg1: undefined, arg2: typeof arg0) => ModelRT7) & typeof ModelRT7)(
                var3,
                undefined,
                arg0
            );
            arg1.put(var2 as ModelRT7, 1, var1);
        }
        return var2;
    }

    // 789 obf: bootstrap.bme.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.bme._gwq
    method_2390(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
