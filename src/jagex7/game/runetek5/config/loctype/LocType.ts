import type { LinkMap } from '../../scene/LinkMap';
import type { LocTypeList } from './LocTypeList';
import type { class_66 } from '../../../../unidentified/class_66';
import type { Packet } from '../../../../bytepacking/Packet';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { AABB } from '../../../../math/primitives/AABB';
import { class_181 } from '../../../../unidentified/class_181';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocShape } from './LocShape';

// 789 obf: bootstrap.cbs

// 789 obf: bootstrap.cbs.a
const field_5819 = 6;
// 789 obf: bootstrap.cbs.b
const field_5820 = 'null';

// 789 obf: bootstrap.cbs
export class LocType {
    // 789 obf: bootstrap.cbs._he
    readonly field_1624: {
        method_2436: () => unknown;
        method_1868: () => unknown;
        method_1869: () => { method_1891: (arg0: number) => unknown };
        list: (arg0: number) => LocType | null;
        method_2695: () => { find: (arg0: number) => unknown };
        method_2696: () => { find: (arg0: number) => unknown };
    };
    // 789 obf: bootstrap.cbs._hc
    readonly myID: number;
    // 789 obf: bootstrap.cbs._tju
    readonly field_3117: (string | null)[] | null;
    // 789 obf: bootstrap.cbs.name
    name: string;
    // 789 obf: bootstrap.cbs._bep
    members: boolean;
    // 789 obf: bootstrap.cbs._wjz
    private field_3118: boolean;
    // 789 obf: bootstrap.cbs._kqy
    groundCursors: Int32Array | null;
    // 789 obf: bootstrap.cbs._qo
    field_3119: Int32Array | null;
    // 789 obf: bootstrap.cbs.params
    params: Record<number, string | number> | null;
    // 789 obf: bootstrap.cbs._wkb
    private field_3120: Int32Array | null;
    // 789 obf: bootstrap.cbs._geb
    model$0: Int32Array[] | null;
    // 789 obf: bootstrap.cbs.resize
    resize: Int32Array | null;
    // 789 obf: bootstrap.cbs.offset
    offset: Int32Array | null;
    // 789 obf: bootstrap.cbs._wkd
    private field_3121: Float32Array | null;
    // 789 obf: bootstrap.cbs._ncb
    mirror: boolean;
    // 789 obf: bootstrap.cbs._isw
    recol_s: Uint32Array | null;
    // 789 obf: bootstrap.cbs._gec
    recol_d: Uint32Array | null;
    // 789 obf: bootstrap.cbs._krs
    recolourPalette: Int32Array | null;
    // 789 obf: bootstrap.cbs._krt
    field_3122: Int32Array | null;
    // 789 obf: bootstrap.cbs._kru
    retex_s: Int32Array | null;
    // 789 obf: bootstrap.cbs._krw
    retex_d: Int32Array | null;
    // 789 obf: bootstrap.cbs._kry
    field_3123: Int32Array | null;
    // 789 obf: bootstrap.cbs._tnv
    field_3124: unknown;
    // 789 obf: bootstrap.cbs._tnw
    field_3125: unknown;
    // 789 obf: bootstrap.cbs._tnx
    field_3126: unknown;
    // 789 obf: bootstrap.cbs._tki
    field_3127: number;
    // 789 obf: bootstrap.cbs._tkk
    field_3128: boolean;
    // 789 obf: bootstrap.cbs._hoe
    hillChangeMode: number;
    // 789 obf: bootstrap.cbs._hof
    hillChangeValue: number;
    // 789 obf: bootstrap.cbs._ksb
    field_3129: number;
    // 789 obf: bootstrap.cbs._ksc
    field_3130: number;
    // 789 obf: bootstrap.cbs._wkf
    field_3131: boolean;
    // 789 obf: bootstrap.cbs._wkh
    private field_3132: boolean;
    // 789 obf: bootstrap.cbs._kre
    field_3133: boolean;
    // 789 obf: bootstrap.cbs._wki
    private field_3134: number;
    // 789 obf: bootstrap.cbs._wkk
    private field_3135: number;
    // 789 obf: bootstrap.cbs._tko
    field_3136: AABB | null;
    // 789 obf: bootstrap.cbs._wkm
    private field_3137: Int32Array | number[] | null;
    // 789 obf: bootstrap.cbs._wko
    private field_3138: Int32Array | null;
    // 789 obf: bootstrap.cbs._wkq
    field_3139: boolean;
    // 789 obf: bootstrap.cbs._wks
    field_3140: boolean;
    // 789 obf: bootstrap.cbs._wan
    field_3141: number;
    // 789 obf: bootstrap.cbs._wap
    field_3142: number;
    // 789 obf: bootstrap.cbs._qk
    field_3143: number;
    // 789 obf: bootstrap.cbs._qm
    field_3144: boolean;
    // 789 obf: bootstrap.cbs._gww
    field_3145: number;
    // 789 obf: bootstrap.cbs._wkt
    private field_3146: number;
    // 789 obf: bootstrap.cbs._wnf
    field_3147!: number;
    // 789 obf: bootstrap.cbs._wku
    field_3148: boolean;
    // 789 obf: bootstrap.cbs._wkw
    private field_3149: number;
    // 789 obf: bootstrap.cbs._wkx
    private field_3150: number;
    // 789 obf: bootstrap.cbs._wky
    private field_3151: number;
    // 789 obf: bootstrap.cbs._tlg
    field_3152: number;
    // 789 obf: bootstrap.cbs._wkz
    private field_3153: number;
    // 789 obf: bootstrap.cbs._wlb
    private field_3154: boolean;
    // 789 obf: bootstrap.cbs._wlc
    private field_3155: number;
    // 789 obf: bootstrap.cbs._wld
    private field_3156: boolean;
    // 789 obf: bootstrap.cbs._wle
    private field_3157: Int32Array | null;
    // 789 obf: bootstrap.cbs._tlj
    field_3158: number;
    // 789 obf: bootstrap.cbs._tlk
    field_3159: number;
    // 789 obf: bootstrap.cbs._vzl
    bgsound: number;
    // 789 obf: bootstrap.cbs._tlr
    field_3160: number;
    // 789 obf: bootstrap.cbs._tls
    field_3161: number;
    // 789 obf: bootstrap.cbs._tlu
    field_3162: number;
    // 789 obf: bootstrap.cbs._wlg
    private field_3163: boolean;
    // 789 obf: bootstrap.cbs._tly
    field_3164: number;
    // 789 obf: bootstrap.cbs._tma
    field_3165: number;
    // 789 obf: bootstrap.cbs._vzn
    field_3166: number;
    // 789 obf: bootstrap.cbs._vzo
    field_3167: boolean | number;
    // 789 obf: bootstrap.cbs._vzq
    field_3168: number;
    // 789 obf: bootstrap.cbs._vzr
    field_3169: number;
    // 789 obf: bootstrap.cbs._vzt
    field_3170: number;
    // 789 obf: bootstrap.cbs._nfn
    bgsound_mindelay: number;
    // 789 obf: bootstrap.cbs._nfp
    bgsound_maxdelay: number;
    // 789 obf: bootstrap.cbs._nfl
    bgsound_random: Int32Array | undefined;
    // 789 obf: bootstrap.cbs._vzu
    field_3171: number;
    // 789 obf: bootstrap.cbs._vzv
    field_3172: boolean | number;
    // 789 obf: bootstrap.cbs._vzw
    field_3173: number;
    // 789 obf: bootstrap.cbs._vzy
    field_3174: number;
    // 789 obf: bootstrap.cbs._vzz
    field_3175: number;
    // 789 obf: bootstrap.cbs.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1349 ');
        }
        this.field_3117 = arg2;
        this.myID = arg0;
        this.field_1624 = arg1;
        this.name = field_5820;
        this.members = false;
        this.field_3118 = false;
        this.groundCursors = null;
        this.field_3119 = null;
        this.params = null;
        this.field_3120 = null;
        this.model$0 = null;
        this.resize = null;
        this.offset = null;
        this.field_3121 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.field_3122 = null;
        this.retex_s = null;
        this.retex_d = null;
        this.field_3123 = null;

        this.field_3127 = 0;
        this.field_3128 = false;
        this.hillChangeMode = HillChange.field_558;
        this.hillChangeValue = -1;
        this.field_3129 = 64;
        this.field_3130 = 0;
        this.field_3131 = false;
        this.field_3132 = true;
        this.field_3133 = true;
        this.field_3134 = -1;
        this.field_3135 = LocIndoorsOverride.field_1405;
        this.field_3136 = null;
        this.field_3137 = null;
        this.field_3138 = null;
        this.field_3139 = true;
        this.field_3140 = false;
        this.field_3141 = 1;
        this.field_3142 = 1;
        this.field_3143 = 2;
        this.field_3144 = true;
        this.field_3145 = -1;
        this.field_3146 = 64;

        this.field_3148 = false;
        this.field_3149 = -1;
        this.field_3150 = 0;
        this.field_3151 = class_181.field_3109;
        this.field_3152 = -1;
        this.field_3153 = -1;
        this.field_3154 = false;
        this.field_3155 = 0;
        this.field_3156 = false;
        this.field_3157 = null;
        this.field_3158 = -1;
        this.field_3159 = -1;
        this.bgsound = -1;
        this.field_3160 = 0;
        this.field_3161 = 0;
        this.field_3162 = 255;
        this.field_3163 = false;
        this.field_3164 = 256;
        this.field_3165 = 256;
        this.field_3166 = 0;
        this.field_3167 = false;
        this.field_3168 = 3e3;
        this.field_3169 = 0;
        this.field_3170 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_3171 = 0;
        this.field_3172 = false;
        this.field_3173 = 3e3;
        this.field_3174 = 0;
        this.field_3175 = 1;
    }

    // 789 obf: bootstrap.cbs._hj
    method_741(): number {
        return this.myID;
    }

    // 789 obf: bootstrap.cbs._tmc
    method_2697(): unknown {
        if (!this.field_1624.method_2436() && this.members) {
            return null;
        }
        return this.field_3117;
    }

    // 789 obf: bootstrap.cbs.getName
    getName(): string {
        return this.name;
    }

    // 789 obf: bootstrap.cbs._wlh
    method_2698(): boolean {
        return this.field_3118;
    }

    // 789 obf: bootstrap.cbs._ktl
    method_2699(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 789 obf: bootstrap.cbs._kto
    method_2700(): Int32Array | null {
        return this.field_3119;
    }

    // 789 obf: bootstrap.cbs._wli
    method_2691(): Int32Array | null {
        return this.field_3120;
    }

    // 789 obf: bootstrap.cbs._gea
    method_2286(): Int32Array[] | null {
        return this.model$0;
    }

    // 789 obf: bootstrap.cbs._jzd
    method_1897(): Int32Array | null {
        return this.resize;
    }

    // 789 obf: bootstrap.cbs._vhf
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 789 obf: bootstrap.cbs._wlk
    method_2692(): boolean {
        return this.mirror;
    }

    // 789 obf: bootstrap.cbs._tmk
    method_2693(): Uint32Array | null {
        return this.recol_s;
    }

    // 789 obf: bootstrap.cbs._beh
    method_1589(): Uint32Array | null {
        return this.recol_d;
    }

    // 789 obf: bootstrap.cbs._kap
    method_1592(): Int32Array | null {
        return this.retex_s;
    }

    // 789 obf: bootstrap.cbs._bej
    method_1590(): Int32Array | null {
        return this.retex_d;
    }

    // 789 obf: bootstrap.cbs._wlm
    method_2701(): number {
        return this.hillChangeMode;
    }

    // 789 obf: bootstrap.cbs._wlo
    method_2702(): number {
        return this.hillChangeValue;
    }

    // 789 obf: bootstrap.cbs._tmo
    method_2694(): number {
        return this.field_3129;
    }

    // 789 obf: bootstrap.cbs._wlq
    method_2703(): number {
        return this.field_3134;
    }

    // 789 obf: bootstrap.cbs._wls
    method_2704(): number {
        return this.field_3135;
    }

    // 789 obf: bootstrap.cbs._kug
    method_2705(arg0: number): boolean {
        if (!this.field_3133) {
            return false;
        }
        if (arg0 === LocShape.field_1963 && !this.field_3132) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.cbs._tms
    method_2706(): AABB | null {
        return this.field_3136;
    }

    // 789 obf: bootstrap.cbs._wlt
    method_2707(): Int32Array | number[] | null {
        return this.field_3137;
    }

    // 789 obf: bootstrap.cbs._wlu
    method_2708(): boolean {
        return this.field_3140;
    }

    // 789 obf: bootstrap.cbs._wlw
    method_1940(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_3141;
        } else {
            return this.field_3142;
        }
    }

    // 789 obf: bootstrap.cbs._wlx
    method_1941(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_3142;
        } else {
            return this.field_3141;
        }
    }

    // 789 obf: bootstrap.cbs._exj
    method_1942(): boolean {
        return this.field_3145 === 1;
    }

    // 789 obf: bootstrap.cbs._wly
    method_2709(): number {
        return this.field_3146;
    }

    // 789 obf: bootstrap.cbs._wlz
    method_2710(arg0: number): number {
        if (arg0 === LocShape.field_1963) {
            return this.field_3150;
        } else {
            return 0;
        }
    }

    // 789 obf: bootstrap.cbs._wma
    method_2711(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.method_1893(arg0) && this.field_3149 === 1) || (arg0 === LocShape.field_1963 && this.field_3150 !== 0);
    }

    // 789 obf: bootstrap.cbs._wmb
    method_2712(): number {
        return this.field_3151;
    }

    // 789 obf: bootstrap.cbs._tnd
    method_1943(): number {
        return this.field_3152;
    }

    // 789 obf: bootstrap.cbs._wmd
    method_1936(): number {
        return this.field_3153;
    }

    // 789 obf: bootstrap.cbs._wmf
    method_1937(): boolean {
        return this.field_3154;
    }

    // 789 obf: bootstrap.cbs._wmg
    method_1938(): number {
        return this.field_3155;
    }

    // 789 obf: bootstrap.cbs._wmi
    method_1939(): boolean {
        return this.field_3156;
    }

    // 789 obf: bootstrap.cbs._wmk
    method_2713(): number {
        return this.bgsound;
    }

    // 789 obf: bootstrap.cbs._tnl
    method_2714(): number {
        return this.field_3160;
    }

    // 789 obf: bootstrap.cbs._tnm
    method_2715(): number {
        return this.field_3161;
    }

    // 789 obf: bootstrap.cbs._tno
    method_2716(): number {
        return this.field_3162;
    }

    // 789 obf: bootstrap.cbs._tnp
    method_2717(): boolean {
        return true;
    }

    // 789 obf: bootstrap.cbs._wml
    method_2718(): boolean {
        return this.field_3163;
    }

    // 789 obf: bootstrap.cbs._tnr
    method_2719(): number {
        return this.field_3164;
    }

    // 789 obf: bootstrap.cbs._tnt
    method_2720(): number {
        return this.field_3165;
    }

    // 789 obf: bootstrap.cbs._wmm
    method_2721(): number {
        return this.field_3166;
    }

    // 789 obf: bootstrap.cbs._wmo
    method_2722(): boolean | number {
        return this.field_3167;
    }

    // 789 obf: bootstrap.cbs._wmp
    method_2723(): number {
        return this.field_3168;
    }

    // 789 obf: bootstrap.cbs._wmq
    method_2724(): number {
        return this.field_3169;
    }

    // 789 obf: bootstrap.cbs._wms
    method_2725(): number {
        return this.field_3170;
    }

    // 789 obf: bootstrap.cbs._wmu
    method_2726(): number {
        return this.bgsound_mindelay;
    }

    // 789 obf: bootstrap.cbs._wmw
    method_2727(): number {
        return this.bgsound_maxdelay;
    }

    // 789 obf: bootstrap.cbs._wmy
    method_2728(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 789 obf: bootstrap.cbs._wmz
    method_2729(): number {
        return this.field_3171;
    }

    // 789 obf: bootstrap.cbs._wna
    method_2730(): boolean | number {
        return this.field_3172;
    }

    // 789 obf: bootstrap.cbs._wnc
    method_2731(): number {
        return this.field_3173;
    }

    // 789 obf: bootstrap.cbs._wnd
    method_2732(): number {
        return this.field_3174;
    }

    // 789 obf: bootstrap.cbs._wne
    method_2733(): number {
        return this.field_3175;
    }

    // 789 obf: bootstrap.cbs.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1350 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1887(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 789 obf: bootstrap.cbs._xl
    method_1887(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.field_3120 = new Int32Array(var1);
            this.model$0 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3120[var2] = arg0.method_48();
                const var3 = arg0.g1();
                this.model$0[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.model$0[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_305();
        } else if (arg1 === 14) {
            this.field_3141 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_3142 = arg0.g1();
        } else if (arg1 === 17) {
            this.field_3143 = 0;
            this.field_3144 = false;
        } else if (arg1 === 18) {
            this.field_3144 = false;
        } else if (arg1 === 19) {
            this.field_3145 = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.field_559;
        } else if (arg1 === 22) {
        } else if (arg1 === 23) {
        } else if (arg1 === 24) {
            const var5 = arg0.gSmart2or4null();
            if (var5 !== -1) {
                this.field_3137 = [var5];
            }
        } else if (arg1 === 27) {
            this.field_3143 = 1;
        } else if (arg1 === 28) {
            this.field_3146 = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.field_3129 = arg0.method_48() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_3117![arg1 - 30] = arg0.method_305();
        } else if (arg1 === 39) {
            this.field_3130 = arg0.method_48() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.method_46();
                this.recol_d[var7] = arg0.method_46();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.retex_s = new Int32Array(var8);
            this.retex_d = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.retex_s[var9] = arg0.method_292();
                this.retex_d[var9] = arg0.method_292();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.recolourPalette = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.recolourPalette[var11] = arg0.method_48();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.method_46();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.field_3122 = new Int32Array(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.field_3122[var16] = var15++;
                } else {
                    this.field_3122[var16] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var17 = arg0.method_46();
            let var18 = 0;
            for (let var19 = var17; var19 > 0; var19 = var19 >> 1) {
                var18++;
            }
            this.field_3123 = new Int32Array(var18);
            let var20 = 0;
            for (let var21 = 0; var21 < var18; var21++) {
                if ((var17 & (1 << var21)) > 0) {
                    this.field_3123[var21] = var20++;
                } else {
                    this.field_3123[var21] = -1;
                }
            }
        } else if (arg1 === 62) {
            this.mirror = true;
        } else if (arg1 === 64) {
        } else if (arg1 === 65 || arg1 === 66 || arg1 === 67) {
            if (this.resize === null) {
                this.resize = new Int32Array(3);
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            this.resize[arg1 - 65] = arg0.method_46();
        } else if (arg1 === 69) {
            this.field_3147 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.method_292() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.method_292() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.field_3148 = true;
        } else if (arg1 === 75) {
            this.field_3149 = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.field_3159 = arg0.method_46();
            if (this.field_3159 == 65535) {
                this.field_3159 = -1;
            }
            this.field_3158 = arg0.method_46();
            if (this.field_3158 === 65535) {
                this.field_3158 = -1;
            }
            let var22 = -1;
            if (arg1 === 92) {
                var22 = arg0.gSmart2or4null();
            }
            const var23 = arg0.g1();
            this.field_3157 = new Int32Array(var23 + 2);
            for (let var24 = 0; var24 <= var23; var24++) {
                this.field_3157[var24] = arg0.gSmart2or4null();
            }
            this.field_3157[var23 + 1] = var22;
        } else if (arg1 === 78) {
            this.bgsound = arg0.method_46();
            this.field_3160 = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.method_46() * 10;
            this.bgsound_maxdelay = arg0.method_46() * 10;
            this.field_3160 = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.method_46();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.field_560;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_3131 = true;
        } else if (arg1 === 88) {
            this.field_3132 = false;
        } else if (arg1 === 89) {
            this.field_3139 = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.field_561;
            this.hillChangeValue = arg0.method_46();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.field_562;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.field_563;
            this.hillChangeValue = arg0.method_292();
        } else if (arg1 === 97) {
            this.field_3154 = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.field_3155 = arg0.g1();
        } else if (arg1 === 102) {
            this.field_3153 = arg0.method_46();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.field_3162 = arg0.g1();
        } else if (arg1 === 105) {
            this.field_3156 = true;
        } else if (arg1 === 106) {
            const var27 = arg0.g1();
            let var28 = 0;
            this.field_3137 = new Int32Array(var27);
            this.field_3138 = new Int32Array(var27);
            for (let var29 = 0; var29 < var27; var29++) {
                this.field_3137[var29] = arg0.gSmart2or4null();
                var28 += this.field_3138[var29] = arg0.g1();
            }
            for (let var30 = 0; var30 < var27; var30++) {
                this.field_3138[var30] = (this.field_3138[var30] * 65535) / var28;
            }
        } else if (arg1 === 107) {
            this.field_3152 = arg0.method_46();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_3117![arg1 - 150] = arg0.method_305();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.field_3119 = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.field_3119[var32] = arg0.method_46();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.field_561;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.field_3124 = arg0.method_48();
            this.field_3125 = arg0.method_48();
            this.field_3126 = arg0.method_48();
            this.field_3127 = arg0.method_48();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_3121 === null) {
                this.field_3121 = vec3.create();
            }
            this.field_3121[arg1 - 164] = arg0.method_292();
        } else if (arg1 === 167) {
            this.field_3150 = arg0.method_46();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.method_298();
        } else if (arg1 === 171) {
            arg0.method_298();
        } else if (arg1 === 173) {
            this.field_3164 = arg0.method_46();
            this.field_3165 = arg0.method_46();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.field_3161 = arg0.g1();
        } else if (arg1 === 179) {
            this.field_3163 = true;
        } else if (arg1 === 186) {
            this.field_3151 = arg0.g1();
        } else if (arg1 === 189) {
            this.field_3128 = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.groundCursors === null) {
                this.groundCursors = new Int32Array(field_5819);
                for (let var33 = 0; var33 < field_5819; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 190] = arg0.method_46();
        } else if (arg1 === 196) {
            this.field_3134 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_3135 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_3118 = true;
        } else if (arg1 === 199) {
            this.field_3133 = false;
        } else if (arg1 === 200) {
            this.field_3140 = true;
        } else if (arg1 === 201) {
            this.field_3136 = AABB({
                field_716: arg0
            });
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
        } else if (arg1 === 250) {
            this.field_3166 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_3167 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_3168 = arg0.method_46();
            this.field_3169 = arg0.method_46();
            this.field_3170 = arg0.method_46() / 1e3;
        } else if (arg1 === 253) {
            this.field_3171 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_3172 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_3173 = arg0.method_46();
            this.field_3174 = arg0.method_46();
            this.field_3175 = arg0.method_46() / 1e3;
        }
    }

    // 789 obf: bootstrap.cbs._bhq
    postDecode(): void {
        if (this.field_3145 === -1) {
            this.field_3145 = 0;
            if (this.field_3120 !== null && this.field_3120.length === 1 && this.field_3120[0] === LocShape.field_1961) {
                this.field_3145 = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.field_3117![var1] !== null) {
                    this.field_3145 = 1;
                    break;
                }
            }
        }
        if (this.field_3149 === -1) {
            this.field_3149 = this.field_3143 !== 0 ? 1 : 0;
        }
    }

    // 789 obf: bootstrap.cbs._wni
    method_2734(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 789 obf: bootstrap._har
            method_2305: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.method_1940(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.method_1941(arg6);
        const var5 = arg2.method_2305(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_2305(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_2305(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_2305(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 789 obf: bootstrap.cbs._wnj
    method_2735(
        arg0: LocType,
        arg1: {
            // 789 obf: bootstrap._har
            method_2305: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.method_1940(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.method_1941(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_2305(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_2305(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_2305(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_2305(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 789 obf: bootstrap.cbs._wnl
    method_2736(
        arg0: LocType,
        arg1: { method_2305: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 789 obf: bootstrap.cbs._vzf
            floorHeights?: Int32Array[];
            // 789 obf: bootstrap.cbs._vzh
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.method_1940(arg5);
        const var3 = arg0.method_1941(arg5);
        if (this.hillChangeMode === HillChange.field_561 || this.hillChangeMode === HillChange.field_559 || this.hillChangeMode === HillChange.field_560 || this.hillChangeMode === HillChange.field_563) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_2305(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.field_98 - 1 && (this.hillChangeMode === HillChange.field_562 || this.hillChangeMode === HillChange.field_563)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_2305(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_2305(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.cbs._hsr
    method_2737(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.method_1940(arg4);
            const var3 = this.method_1941(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.method_2738(var1, var4, var5)) {
                        if (arg0.method_1437(var4, var5)) {
                            return var1 + 1;
                        } else {
                            return var1;
                        }
                    }
                }
            }
        }
        return undefined;
    }

    // 789 obf: bootstrap.cbs._wnn
    method_2739(): boolean {
        return this.field_3157 !== null;
    }

    // 789 obf: bootstrap.cbs._wnp
    method_2740(): LocType | null | undefined {
        if (this.field_3157 === null || this.field_1624.method_1868() === null) {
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

        if (var1 < 0 || var1 >= this.field_3157.length - 1) {
            const var4 = this.field_3157[this.field_3157.length - 1];
            if (var4 !== -1) {
                return this.field_1624.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_3157[var1] === -1) {
            return undefined;
        }
        return this.field_1624.list(this.field_3157[var1]);
    }

    // 789 obf: bootstrap.cbs._wnq
    method_2741(
        arg0: { method_2742: (arg0: unknown) => boolean; method_2743: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_66 | undefined,
        arg6: boolean
    ): unknown {
        if (this.field_3120 === null) {
            return undefined;
        }
        if (arg2 === LocShape.field_1962) {
            arg2 = LocShape.field_1961;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.field_1946;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_2285() * Math.pow(2, 29);
        }
        let var2 = this.field_1624.method_2695().find(var1);
        if (var2 === null || (arg6 && (var2 as typeof var2 & { sourceModel: unknown }).sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4: BuildModelMain = this.field_1624.method_2696().find(var3) as BuildModelMain;
            if (var4 === null) {
                if (arg0.method_2742(arg1) && (this.field_1624.method_2696() as { find: (arg0: number) => unknown } & { method_275: () => number }).method_275() > 0) {
                    var4 = new (
                        BuildModelMain as (new (
                            arg0: typeof arg1,
                            arg1_2: LocType,
                            arg2: number,
                            arg3: number,
                            arg4_2: typeof arg4,
                            arg5_2: typeof arg5,
                            arg6: boolean
                        ) => BuildModelMain) &
                            typeof BuildModelMain
                    )(arg1, this, arg2, arg3, arg4, arg5, arg6);
                    arg0.method_2743(var4);
                    if (!var4.method_1237()) {
                        (
                            this.field_1624.method_2696() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildModelMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_1237()) {
                    return null;
                }
                if (!var4.method_2676()) {
                    (this.field_1624.method_2696() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(
                        var3
                    );
                    const var5 = var4.method_2674();
                    if (var5 === AssetJobResult.field_3099) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_2675();
                (
                    this.field_1624.method_2695() as { find: (arg0: number) => unknown } & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var2, 1, var1);
                (this.field_1624.method_2696() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                var4.method_2686();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 789 obf: bootstrap.cbs._wns
    method_2744(arg0: number): number {
        if (arg0 === LocShape.field_1962) {
            arg0 = LocShape.field_1961;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.field_1946;
        }
        let var1 = -1;
        for (let var2 = 0; var2 < this.field_3120!.length; var2++) {
            if (this.field_3120![var2] === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === -1) {
            return -1;
        }
        const var3 = this.model$0![var1];
        let var4 = 0;
        for (let var5 = 0; var5 < var3.length; var5++) {
            var4 += var3[var5] * Math.pow(2, var5 * 20);
        }
        return var4;
    }

    // 789 obf: bootstrap.cbs._mqn
    method_1262(): number {
        if (this.field_3137 !== null) {
            if (this.field_3137.length > 1) {
                let var1 = Math.floor(Math.random() * 65535);
                for (let var2 = 0; var2 < this.field_3137.length; var2++) {
                    if (var1 <= this.field_3138![var2]) {
                        return this.field_3137[var2];
                    }
                    var1 -= this.field_3138![var2];
                }
            } else {
                return this.field_3137[0];
            }
        }
        return -1;
    }

    // 789 obf: bootstrap.cbs._lsz
    method_1649(): number {
        if (this.field_3137 !== null && this.field_3137.length === 1) {
            return this.field_3137[0];
        } else {
            return -1;
        }
    }

    // 789 obf: bootstrap.cbs.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.cbs._gwq
    method_2390(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
