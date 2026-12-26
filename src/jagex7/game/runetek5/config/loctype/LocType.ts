import type { LinkMap } from '../../scene/LinkMap';
import type { LocTypeList } from './LocTypeList';
import type { class_95 } from '../../../../unidentified/class_95';
import type { Packet } from '../../../../bytepacking/Packet';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { AABB } from '../../../../math/primitives/AABB';
import { class_64 } from '../../../../unidentified/class_64';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocShape } from './LocShape';

// 831 obf: bootstrap.bst

// 831 obf: bootstrap.bst.a
const field_6652 = 6;
// 831 obf: bootstrap.bst.b
const field_6653 = 'null';

// 831 obf: bootstrap.bst
export class LocType {
    // 831 obf: bootstrap.bst._hf
    readonly myList: {
        method_2619: () => unknown;
        method_1997: () => unknown;
        method_1998: () => { method_1999: (arg0: number) => unknown };
        list: (arg0: number) => LocType | null;
        method_3792: () => { find: (arg0: number) => unknown };
        method_3793: () => { find: (arg0: number) => unknown };
    };
    // 831 obf: bootstrap.bst._he
    readonly myID: number;
    // 831 obf: bootstrap.bst._uja
    readonly field_3073: (string | null)[] | null;
    // 831 obf: bootstrap.bst.name
    name: string;
    // 831 obf: bootstrap.bst._bfy
    members: boolean;
    // 831 obf: bootstrap.bst._xme
    private field_4095: boolean;
    // 831 obf: bootstrap.bst._lbj
    groundCursors: Int32Array | null;
    // 831 obf: bootstrap.bst._rh
    quest: Int32Array | null;
    // 831 obf: bootstrap.bst.params
    params: Record<number, string | number> | null;
    // 831 obf: bootstrap.bst._xmg
    private field_4096: Int32Array | null;
    // 831 obf: bootstrap.bst._ght
    field_3326: Int32Array[] | null;
    // 831 obf: bootstrap.bst.resize
    resize: Int32Array | null;
    // 831 obf: bootstrap.bst.offset
    offset: Int32Array | null;
    // 831 obf: bootstrap.bst._xmi
    private field_4097: Float32Array | null;
    // 831 obf: bootstrap.bst._npq
    mirror: boolean;
    // 831 obf: bootstrap.bst._jdv
    recol_s: Uint32Array | null;
    // 831 obf: bootstrap.bst._ghu
    recol_d: Uint32Array | null;
    // 831 obf: bootstrap.bst._lcc
    recolourPalette: Int32Array | null;
    // 831 obf: bootstrap.bst._lce
    recolindex: Int32Array | null;
    // 831 obf: bootstrap.bst._lcg
    retex_s: Int32Array | null;
    // 831 obf: bootstrap.bst._lch
    retex_d: Int32Array | null;
    // 831 obf: bootstrap.bst._lcj
    retexindex: Int32Array | null;
    // 831 obf: bootstrap.bst._umu
    field_3080: unknown;
    // 831 obf: bootstrap.bst._umw
    field_3081: unknown;
    // 831 obf: bootstrap.bst._umy
    field_3082: unknown;
    // 831 obf: bootstrap.bst._ujo
    field_3083: number;
    // 831 obf: bootstrap.bst._ujp
    field_3086: boolean;
    // 831 obf: bootstrap.bst._hxx
    hillChangeMode: number;
    // 831 obf: bootstrap.bst._hxz
    hillChangeValue: number;
    // 831 obf: bootstrap.bst._lcm
    field_3084: number;
    // 831 obf: bootstrap.bst._lcn
    field_3085: number;
    // 831 obf: bootstrap.bst._xmk
    field_4098: boolean;
    // 831 obf: bootstrap.bst._xmm
    private field_4099: boolean;
    // 831 obf: bootstrap.bst._lbp
    field_3076: boolean;
    // 831 obf: bootstrap.bst._xmn
    private field_4100: number;
    // 831 obf: bootstrap.bst._xmo
    private field_4101: number;
    // 831 obf: bootstrap.bst._ujs
    field_3089: AABB | null;
    // 831 obf: bootstrap.bst._xmq
    private field_4102: Int32Array | number[] | null;
    // 831 obf: bootstrap.bst._xmr
    private field_4103: Int32Array | null;
    // 831 obf: bootstrap.bst._xmt
    field_3542: boolean;
    // 831 obf: bootstrap.bst._xmv
    field_3541: boolean;
    // 831 obf: bootstrap.bst._xbz
    field_3044: number;
    // 831 obf: bootstrap.bst._xcb
    field_3045: number;
    // 831 obf: bootstrap.bst._rd
    field_4104: number;
    // 831 obf: bootstrap.bst._rf
    field_4105: boolean;
    // 831 obf: bootstrap.bst._hdi
    field_2456: number;
    // 831 obf: bootstrap.bst._xmw
    private field_4106: number;
    // 831 obf: bootstrap.bst._xpg
    field_4107!: number;
    // 831 obf: bootstrap.bst._xmy
    field_4108: boolean;
    // 831 obf: bootstrap.bst._xmz
    private field_4109: number;
    // 831 obf: bootstrap.bst._xnb
    private field_4110: number;
    // 831 obf: bootstrap.bst._xnc
    private field_4111: number;
    // 831 obf: bootstrap.bst._ukk
    field_3099: number;
    // 831 obf: bootstrap.bst._xnd
    private field_4112: number;
    // 831 obf: bootstrap.bst._xnf
    private field_4113: boolean;
    // 831 obf: bootstrap.bst._xng
    private field_4114: number;
    // 831 obf: bootstrap.bst._xnh
    private field_4115: boolean;
    // 831 obf: bootstrap.bst._xni
    private field_4116: Int32Array | null;
    // 831 obf: bootstrap.bst._uko
    multivar: number;
    // 831 obf: bootstrap.bst._ukq
    multivarbit: number;
    // 831 obf: bootstrap.bst._xav
    bgsound: number;
    // 831 obf: bootstrap.bst._ukv
    field_3100: number;
    // 831 obf: bootstrap.bst._ukw
    field_3101: number;
    // 831 obf: bootstrap.bst._uky
    field_3102: number;
    // 831 obf: bootstrap.bst._xnj
    private field_4117: boolean;
    // 831 obf: bootstrap.bst._ula
    field_3104: number;
    // 831 obf: bootstrap.bst._ulc
    field_3105: number;
    // 831 obf: bootstrap.bst._xax
    field_3765: number;
    // 831 obf: bootstrap.bst._xaz
    field_3766: boolean | number;
    // 831 obf: bootstrap.bst._xbb
    field_3767: number;
    // 831 obf: bootstrap.bst._xbc
    field_3768: number;
    // 831 obf: bootstrap.bst._xbd
    field_3769: number;
    // 831 obf: bootstrap.bst._ntb
    bgsound_mindelay: number;
    // 831 obf: bootstrap.bst._ntc
    bgsound_maxdelay: number;
    // 831 obf: bootstrap.bst._nsz
    bgsound_random: Int32Array | undefined;
    // 831 obf: bootstrap.bst._xbf
    field_3789: number;
    // 831 obf: bootstrap.bst._xbg
    field_3770: boolean | number;
    // 831 obf: bootstrap.bst._xbi
    field_3771: number;
    // 831 obf: bootstrap.bst._xbj
    field_3772: number;
    // 831 obf: bootstrap.bst._xbk
    field_3773: number;
    // 831 obf: bootstrap.bst.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('929 ');
        }
        this.field_3073 = arg2;
        this.myID = arg0;
        this.myList = arg1;
        this.name = field_6653;
        this.members = false;
        this.field_4095 = false;
        this.groundCursors = null;
        this.quest = null;
        this.params = null;
        this.field_4096 = null;
        this.field_3326 = null;
        this.resize = null;
        this.offset = null;
        this.field_4097 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_3083 = 0;
        this.field_3086 = false;
        this.hillChangeMode = HillChange.field_880;
        this.hillChangeValue = -1;
        this.field_3084 = 64;
        this.field_3085 = 0;
        this.field_4098 = false;
        this.field_4099 = true;
        this.field_3076 = true;
        this.field_4100 = -1;
        this.field_4101 = LocIndoorsOverride.field_288;
        this.field_3089 = null;
        this.field_4102 = null;
        this.field_4103 = null;
        this.field_3542 = true;
        this.field_3541 = false;
        this.field_3044 = 1;
        this.field_3045 = 1;
        this.field_4104 = 2;
        this.field_4105 = true;
        this.field_2456 = -1;
        this.field_4106 = 64;

        this.field_4108 = false;
        this.field_4109 = -1;
        this.field_4110 = 0;
        this.field_4111 = class_64.field_4092;
        this.field_3099 = -1;
        this.field_4112 = -1;
        this.field_4113 = false;
        this.field_4114 = 0;
        this.field_4115 = false;
        this.field_4116 = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound = -1;
        this.field_3100 = 0;
        this.field_3101 = 0;
        this.field_3102 = 255;
        this.field_4117 = false;
        this.field_3104 = 256;
        this.field_3105 = 256;
        this.field_3765 = 0;
        this.field_3766 = false;
        this.field_3767 = 3e3;
        this.field_3768 = 0;
        this.field_3769 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_3789 = 0;
        this.field_3770 = false;
        this.field_3771 = 3e3;
        this.field_3772 = 0;
        this.field_3773 = 1;
    }

    // 831 obf: bootstrap.bst._hl
    method_658(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.bst._ulf
    method_2625(): unknown {
        if (!this.myList.method_2619() && this.members) {
            return null;
        }
        return this.field_3073;
    }

    // 831 obf: bootstrap.bst.getName
    getName(): string {
        return this.name;
    }

    // 831 obf: bootstrap.bst._xnk
    method_3106(): boolean {
        return this.field_4095;
    }

    // 831 obf: bootstrap.bst._lds
    method_2626(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 831 obf: bootstrap.bst._ldv
    method_2629(): Int32Array | null {
        return this.quest;
    }

    // 831 obf: bootstrap.bst._xnl
    method_3790(): Int32Array | null {
        return this.field_4096;
    }

    // 831 obf: bootstrap.bst._ghr
    method_2612(): Int32Array[] | null {
        return this.field_3326;
    }

    // 831 obf: bootstrap.bst._kju
    method_2423(): Int32Array | null {
        return this.resize;
    }

    // 831 obf: bootstrap.bst._wgp
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 831 obf: bootstrap.bst._xnm
    method_3791(): boolean {
        return this.mirror;
    }

    // 831 obf: bootstrap.bst._ulm
    method_2617(): Uint32Array | null {
        return this.recol_s;
    }

    // 831 obf: bootstrap.bst._bfs
    method_339(): Uint32Array | null {
        return this.recol_d;
    }

    // 831 obf: bootstrap.bst._klf
    method_1584(): Int32Array | null {
        return this.retex_s;
    }

    // 831 obf: bootstrap.bst._bft
    method_340(): Int32Array | null {
        return this.retex_d;
    }

    // 831 obf: bootstrap.bst._xnn
    method_3084(): number {
        return this.hillChangeMode;
    }

    // 831 obf: bootstrap.bst._xnp
    method_3085(): number {
        return this.hillChangeValue;
    }

    // 831 obf: bootstrap.bst._ulr
    method_2618(): number {
        return this.field_3084;
    }

    // 831 obf: bootstrap.bst._xnr
    method_3414(): number {
        return this.field_4100;
    }

    // 831 obf: bootstrap.bst._xns
    method_3415(): number {
        return this.field_4101;
    }

    // 831 obf: bootstrap.bst._leq
    method_2484(arg0: number): boolean {
        if (!this.field_3076) {
            return false;
        }
        if (arg0 === LocShape.field_2410 && !this.field_4099) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.bst._ulu
    method_2639(): AABB | null {
        return this.field_3089;
    }

    // 831 obf: bootstrap.bst._xnt
    method_3395(): Int32Array | number[] | null {
        return this.field_4102;
    }

    // 831 obf: bootstrap.bst._xnu
    method_3794(): boolean {
        return this.field_3541;
    }

    // 831 obf: bootstrap.bst._xnw
    method_2470(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_3044;
        } else {
            return this.field_3045;
        }
    }

    // 831 obf: bootstrap.bst._xny
    method_2471(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_3045;
        } else {
            return this.field_3044;
        }
    }

    // 831 obf: bootstrap.bst._fbg
    method_2472(): boolean {
        return this.field_2456 === 1;
    }

    // 831 obf: bootstrap.bst._xoa
    method_3454(): number {
        return this.field_4106;
    }

    // 831 obf: bootstrap.bst._xoc
    method_3107(arg0: number): number {
        if (arg0 === LocShape.field_2410) {
            return this.field_4110;
        } else {
            return 0;
        }
    }

    // 831 obf: bootstrap.bst._xod
    method_3102(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.method_1957(arg0) && this.field_4109 === 1) || (arg0 === LocShape.field_2410 && this.field_4110 !== 0);
    }

    // 831 obf: bootstrap.bst._xof
    method_3795(): number {
        return this.field_4111;
    }

    // 831 obf: bootstrap.bst._ume
    method_2473(): number {
        return this.field_3099;
    }

    // 831 obf: bootstrap.bst._xog
    method_2466(): number {
        return this.field_4112;
    }

    // 831 obf: bootstrap.bst._xoh
    method_2467(): boolean {
        return this.field_4113;
    }

    // 831 obf: bootstrap.bst._xoi
    method_2468(): number {
        return this.field_4114;
    }

    // 831 obf: bootstrap.bst._xok
    method_2469(): boolean {
        return this.field_4115;
    }

    // 831 obf: bootstrap.bst._xom
    method_3108(): number {
        return this.bgsound;
    }

    // 831 obf: bootstrap.bst._uml
    method_2650(): number {
        return this.field_3100;
    }

    // 831 obf: bootstrap.bst._umm
    method_2651(): number {
        return this.field_3101;
    }

    // 831 obf: bootstrap.bst._umn
    method_2652(): number {
        return this.field_3102;
    }

    // 831 obf: bootstrap.bst._umo
    method_2653(): boolean {
        return true;
    }

    // 831 obf: bootstrap.bst._xon
    method_3796(): boolean {
        return this.field_4117;
    }

    // 831 obf: bootstrap.bst._umq
    method_2654(): number {
        return this.field_3104;
    }

    // 831 obf: bootstrap.bst._umr
    method_2655(): number {
        return this.field_3105;
    }

    // 831 obf: bootstrap.bst._xoo
    method_3109(): number {
        return this.field_3765;
    }

    // 831 obf: bootstrap.bst._xop
    method_3110(): boolean | number {
        return this.field_3766;
    }

    // 831 obf: bootstrap.bst._xor
    method_3111(): number {
        return this.field_3767;
    }

    // 831 obf: bootstrap.bst._xos
    method_3112(): number {
        return this.field_3768;
    }

    // 831 obf: bootstrap.bst._xot
    method_3113(): number {
        return this.field_3769;
    }

    // 831 obf: bootstrap.bst._xov
    method_3120(): number {
        return this.bgsound_mindelay;
    }

    // 831 obf: bootstrap.bst._xow
    method_3121(): number {
        return this.bgsound_maxdelay;
    }

    // 831 obf: bootstrap.bst._xoy
    method_3114(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 831 obf: bootstrap.bst._xpa
    method_3115(): number {
        return this.field_3789;
    }

    // 831 obf: bootstrap.bst._xpb
    method_3116(): boolean | number {
        return this.field_3770;
    }

    // 831 obf: bootstrap.bst._xpc
    method_3117(): number {
        return this.field_3771;
    }

    // 831 obf: bootstrap.bst._xpd
    method_3118(): number {
        return this.field_3772;
    }

    // 831 obf: bootstrap.bst._xpe
    method_3119(): number {
        return this.field_3773;
    }

    // 831 obf: bootstrap.bst.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('930 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1983(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 831 obf: bootstrap.bst._zb
    method_1983(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.field_4096 = new Int32Array(var1);
            this.field_3326 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_4096[var2] = arg0.method_225();
                const var3 = arg0.g1();
                this.field_3326[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.field_3326[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_241();
        } else if (arg1 === 14) {
            this.field_3044 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_3045 = arg0.g1();
        } else if (arg1 === 17) {
            this.field_4104 = 0;
            this.field_4105 = false;
        } else if (arg1 === 18) {
            this.field_4105 = false;
        } else if (arg1 === 19) {
            this.field_2456 = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.field_881;
        } else if (arg1 === 22) {
        } else if (arg1 === 23) {
        } else if (arg1 === 24) {
            const var5 = arg0.gSmart2or4null();
            if (var5 !== -1) {
                this.field_4102 = [var5];
            }
        } else if (arg1 === 27) {
            this.field_4104 = 1;
        } else if (arg1 === 28) {
            this.field_4106 = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.field_3084 = arg0.method_225() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_3073![arg1 - 30] = arg0.method_241();
        } else if (arg1 === 39) {
            this.field_3085 = arg0.method_225() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.method_226();
                this.recol_d[var7] = arg0.method_226();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.retex_s = new Int32Array(var8);
            this.retex_d = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.retex_s[var9] = arg0.method_227();
                this.retex_d[var9] = arg0.method_227();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.recolourPalette = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.recolourPalette[var11] = arg0.method_225();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.method_226();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.recolindex = new Int32Array(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.recolindex[var16] = var15++;
                } else {
                    this.recolindex[var16] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var17 = arg0.method_226();
            let var18 = 0;
            for (let var19 = var17; var19 > 0; var19 = var19 >> 1) {
                var18++;
            }
            this.retexindex = new Int32Array(var18);
            let var20 = 0;
            for (let var21 = 0; var21 < var18; var21++) {
                if ((var17 & (1 << var21)) > 0) {
                    this.retexindex[var21] = var20++;
                } else {
                    this.retexindex[var21] = -1;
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
            this.resize[arg1 - 65] = arg0.method_226();
        } else if (arg1 === 69) {
            this.field_4107 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.method_227() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.method_227() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.field_4108 = true;
        } else if (arg1 === 75) {
            this.field_4109 = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.multivarbit = arg0.method_226();
            if (this.multivarbit == 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_226();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var22 = -1;
            if (arg1 === 92) {
                var22 = arg0.gSmart2or4null();
            }
            const var23 = arg0.g1();
            this.field_4116 = new Int32Array(var23 + 2);
            for (let var24 = 0; var24 <= var23; var24++) {
                this.field_4116[var24] = arg0.gSmart2or4null();
            }
            this.field_4116[var23 + 1] = var22;
        } else if (arg1 === 78) {
            this.bgsound = arg0.method_226();
            this.field_3100 = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.method_226() * 10;
            this.bgsound_maxdelay = arg0.method_226() * 10;
            this.field_3100 = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.method_226();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.field_882;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_4098 = true;
        } else if (arg1 === 88) {
            this.field_4099 = false;
        } else if (arg1 === 89) {
            this.field_3542 = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.field_883;
            this.hillChangeValue = arg0.method_226();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.field_884;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.field_885;
            this.hillChangeValue = arg0.method_227();
        } else if (arg1 === 97) {
            this.field_4113 = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.field_4114 = arg0.g1();
        } else if (arg1 === 102) {
            this.field_4112 = arg0.method_226();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.field_3102 = arg0.g1();
        } else if (arg1 === 105) {
            this.field_4115 = true;
        } else if (arg1 === 106) {
            const var27 = arg0.g1();
            let var28 = 0;
            this.field_4102 = new Int32Array(var27);
            this.field_4103 = new Int32Array(var27);
            for (let var29 = 0; var29 < var27; var29++) {
                this.field_4102[var29] = arg0.gSmart2or4null();
                var28 += this.field_4103[var29] = arg0.g1();
            }
            for (let var30 = 0; var30 < var27; var30++) {
                this.field_4103[var30] = (this.field_4103[var30] * 65535) / var28;
            }
        } else if (arg1 === 107) {
            this.field_3099 = arg0.method_226();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_3073![arg1 - 150] = arg0.method_241();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_226();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.field_883;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.field_3080 = arg0.method_225();
            this.field_3081 = arg0.method_225();
            this.field_3082 = arg0.method_225();
            this.field_3083 = arg0.method_225();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_4097 === null) {
                this.field_4097 = vec3.create();
            }
            this.field_4097[arg1 - 164] = arg0.method_227();
        } else if (arg1 === 167) {
            this.field_4110 = arg0.method_226();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.method_234();
        } else if (arg1 === 171) {
            arg0.method_234();
        } else if (arg1 === 173) {
            this.field_3104 = arg0.method_226();
            this.field_3105 = arg0.method_226();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.field_3101 = arg0.g1();
        } else if (arg1 === 179) {
            this.field_4117 = true;
        } else if (arg1 === 186) {
            this.field_4111 = arg0.g1();
        } else if (arg1 === 189) {
            this.field_3086 = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.groundCursors === null) {
                this.groundCursors = new Int32Array(field_6652);
                for (let var33 = 0; var33 < field_6652; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 190] = arg0.method_226();
        } else if (arg1 === 196) {
            this.field_4100 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_4101 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_4095 = true;
        } else if (arg1 === 199) {
            this.field_3076 = false;
        } else if (arg1 === 200) {
            this.field_3541 = true;
        } else if (arg1 === 201) {
            this.field_3089 = AABB({
                field_1498: arg0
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
                    this.params[var37] = arg0.method_241();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        } else if (arg1 === 250) {
            this.field_3765 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_3766 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_3767 = arg0.method_226();
            this.field_3768 = arg0.method_226();
            this.field_3769 = arg0.method_226() / 1e3;
        } else if (arg1 === 253) {
            this.field_3789 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_3770 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_3771 = arg0.method_226();
            this.field_3772 = arg0.method_226();
            this.field_3773 = arg0.method_226() / 1e3;
        }
    }

    // 831 obf: bootstrap.bst._bjc
    postDecode(): void {
        if (this.field_2456 === -1) {
            this.field_2456 = 0;
            if (this.field_4096 !== null && this.field_4096.length === 1 && this.field_4096[0] === LocShape.field_2408) {
                this.field_2456 = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.field_3073![var1] !== null) {
                    this.field_2456 = 1;
                    break;
                }
            }
        }
        if (this.field_4109 === -1) {
            this.field_4109 = this.field_4104 !== 0 ? 1 : 0;
        }
    }

    // 831 obf: bootstrap.bst._xpj
    method_3104(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 831 obf: bootstrap._hgr
            method_2776: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.method_2470(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.method_2471(arg6);
        const var5 = arg2.method_2776(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_2776(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_2776(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_2776(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 831 obf: bootstrap.bst._xpk
    method_3101(
        arg0: LocType,
        arg1: {
            // 831 obf: bootstrap._hgr
            method_2776: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.method_2470(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.method_2471(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_2776(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_2776(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_2776(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_2776(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 831 obf: bootstrap.bst._xpl
    method_3105(
        arg0: LocType,
        arg1: { method_2776: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 831 obf: bootstrap.bst._xar
            floorHeights?: Int32Array[];
            // 831 obf: bootstrap.bst._xat
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.method_2470(arg5);
        const var3 = arg0.method_2471(arg5);
        if (this.hillChangeMode === HillChange.field_883 || this.hillChangeMode === HillChange.field_881 || this.hillChangeMode === HillChange.field_882 || this.hillChangeMode === HillChange.field_885) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_2776(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.field_649 - 1 && (this.hillChangeMode === HillChange.field_884 || this.hillChangeMode === HillChange.field_885)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_2776(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_2776(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.bst._icq
    method_2477(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.method_2470(arg4);
            const var3 = this.method_2471(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.method_2474(var1, var4, var5)) {
                        if (arg0.method_1680(var4, var5)) {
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

    // 831 obf: bootstrap.bst._xpn
    method_3099(): boolean {
        return this.field_4116 !== null;
    }

    // 831 obf: bootstrap.bst._xpo
    method_3100(): LocType | null | undefined {
        if (this.field_4116 === null || this.myList.method_1997() === null) {
            return this;
        }
        let var1 = -1;
        if (this.multivarbit !== -1) {
            const var2 = this.myList.method_1998().method_1999(this.multivarbit);
            if (var2 !== null) {
                var1 = (this.myList.method_1997() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var2);
            }
        } else if (this.multivar !== -1) {
            const var3 = (
                this.myList.method_1998() as { method_1999: (arg0: number) => unknown } & {
                    method_1875: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1875(VarDomainType.field_295, this.multivar);
            if (var3 !== null) {
                var1 = (this.myList.method_1997() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_4116.length - 1) {
            const var4 = this.field_4116[this.field_4116.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_4116[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.field_4116[var1]);
    }

    // 831 obf: bootstrap.bst._xpq
    method_3103(
        arg0: { method_2783: (arg0: unknown) => boolean; method_2700: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_95 | undefined,
        arg6: boolean
    ): unknown {
        if (this.field_4096 === null) {
            return undefined;
        }
        if (arg2 === LocShape.field_2409) {
            arg2 = LocShape.field_2408;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.field_2393;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_2233() * Math.pow(2, 29);
        }
        let var2 = this.myList.method_3792().find(var1);
        if (var2 === null || (arg6 && (var2 as typeof var2 & { sourceModel: unknown }).sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4: BuildModelMain = this.myList.method_3793().find(var3) as BuildModelMain;
            if (var4 === null) {
                if (arg0.method_2783(arg1) && (this.myList.method_3793() as { find: (arg0: number) => unknown } & { getRemaining: () => number }).getRemaining() > 0) {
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
                    arg0.method_2700(var4);
                    if (!var4.method_1083()) {
                        (
                            this.myList.method_3793() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildModelMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_1083()) {
                    return null;
                }
                if (!var4.method_3390()) {
                    (this.myList.method_3793() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                    const var5 = var4.method_1995();
                    if (var5 === AssetJobResult.field_3151) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_3389();
                (
                    this.myList.method_3792() as { find: (arg0: number) => unknown } & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var2, 1, var1);
                (this.myList.method_3793() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                var4.method_1994();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 831 obf: bootstrap.bst._xps
    method_3797(arg0: number): number {
        if (arg0 === LocShape.field_2409) {
            arg0 = LocShape.field_2408;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.field_2393;
        }
        let var1 = -1;
        for (let var2 = 0; var2 < this.field_4096!.length; var2++) {
            if (this.field_4096![var2] === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === -1) {
            return -1;
        }
        const var3 = this.field_3326![var1];
        let var4 = 0;
        for (let var5 = 0; var5 < var3.length; var5++) {
            var4 += var3[var5] * Math.pow(2, var5 * 20);
        }
        return var4;
    }

    // 831 obf: bootstrap.bst._nce
    method_1096(): number {
        if (this.field_4102 !== null) {
            if (this.field_4102.length > 1) {
                let var1 = Math.floor(Math.random() * 65535);
                for (let var2 = 0; var2 < this.field_4102.length; var2++) {
                    if (var1 <= this.field_4103![var2]) {
                        return this.field_4102[var2];
                    }
                    var1 -= this.field_4103![var2];
                }
            } else {
                return this.field_4102[0];
            }
        }
        return -1;
    }

    // 831 obf: bootstrap.bst._meo
    method_1516(): number {
        if (this.field_4102 !== null && this.field_4102.length === 1) {
            return this.field_4102[0];
        } else {
            return -1;
        }
    }

    // 831 obf: bootstrap.bst.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.bst._hcz
    method_2159(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
