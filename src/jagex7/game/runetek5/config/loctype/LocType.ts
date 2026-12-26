import type { LinkMap } from '../../scene/LinkMap';
import type { LocTypeList } from './LocTypeList';
import type { class_23 } from '../../../../unidentified/class_23';
import type { Packet } from '../../../../bytepacking/Packet';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { AABB } from '../../../../math/primitives/AABB';
import { class_7 } from '../../../../unidentified/class_7';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocShape } from './LocShape';

// 822 obf: bootstrap.zh

// 822 obf: bootstrap.zh.a
const field_6318 = 6;
// 822 obf: bootstrap.zh.b
const field_6319 = 'null';

// 822 obf: bootstrap.zh
export class LocType {
    // 822 obf: bootstrap.zh._hg
    readonly myList: {
        method_2413: () => unknown;
        method_2415: () => unknown;
        method_2416: () => { method_2417: (arg0: number) => unknown };
        list: (arg0: number) => LocType | null;
        method_3482: () => { find: (arg0: number) => unknown };
        method_3483: () => { find: (arg0: number) => unknown };
    };
    // 822 obf: bootstrap.zh._he
    readonly myID: number;
    // 822 obf: bootstrap.zh._tyk
    readonly field_2931: (string | null)[] | null;
    // 822 obf: bootstrap.zh.name
    name: string;
    // 822 obf: bootstrap.zh._bfi
    members: boolean;
    // 822 obf: bootstrap.zh._xbv
    private field_3563: boolean;
    // 822 obf: bootstrap.zh._kvi
    groundCursors: Int32Array | null;
    // 822 obf: bootstrap.zh._qt
    quest: Int32Array | null;
    // 822 obf: bootstrap.zh.params
    params: Record<number, string | number> | null;
    // 822 obf: bootstrap.zh._xbx
    private field_3564: Int32Array | null;
    // 822 obf: bootstrap.zh._ggs
    field_2987: Int32Array[] | null;
    // 822 obf: bootstrap.zh.resize
    resize: Int32Array | null;
    // 822 obf: bootstrap.zh.offset
    offset: Int32Array | null;
    // 822 obf: bootstrap.zh._xby
    private field_3565: Float32Array | null;
    // 822 obf: bootstrap.zh._njo
    mirror: boolean;
    // 822 obf: bootstrap.zh._ixy
    recol_s: Uint32Array | null;
    // 822 obf: bootstrap.zh._ggu
    recol_d: Uint32Array | null;
    // 822 obf: bootstrap.zh._kvz
    recolourPalette: Int32Array | null;
    // 822 obf: bootstrap.zh._kwa
    recolindex: Int32Array | null;
    // 822 obf: bootstrap.zh._kwb
    retex_s: Int32Array | null;
    // 822 obf: bootstrap.zh._kwc
    retex_d: Int32Array | null;
    // 822 obf: bootstrap.zh._kwe
    retexindex: Int32Array | null;
    // 822 obf: bootstrap.zh._ucp
    field_2938: unknown;
    // 822 obf: bootstrap.zh._ucq
    field_2939: unknown;
    // 822 obf: bootstrap.zh._ucr
    field_2940: unknown;
    // 822 obf: bootstrap.zh._tzc
    field_2941: number;
    // 822 obf: bootstrap.zh._tzd
    field_2944: boolean;
    // 822 obf: bootstrap.zh._hrx
    hillChangeMode: number;
    // 822 obf: bootstrap.zh._hry
    hillChangeValue: number;
    // 822 obf: bootstrap.zh._kwi
    field_2942: number;
    // 822 obf: bootstrap.zh._kwk
    field_2943: number;
    // 822 obf: bootstrap.zh._xca
    field_3566: boolean;
    // 822 obf: bootstrap.zh._xcb
    private field_3567: boolean;
    // 822 obf: bootstrap.zh._kvm
    field_2934: boolean;
    // 822 obf: bootstrap.zh._xcc
    private field_3568: number;
    // 822 obf: bootstrap.zh._xcd
    private field_3569: number;
    // 822 obf: bootstrap.zh._tzg
    field_2947: AABB | null;
    // 822 obf: bootstrap.zh._xcf
    private field_3570: Int32Array | number[] | null;
    // 822 obf: bootstrap.zh._xch
    private field_3571: Int32Array | null;
    // 822 obf: bootstrap.zh._xcj
    field_2048: boolean;
    // 822 obf: bootstrap.zh._xcl
    field_2047: boolean;
    // 822 obf: bootstrap.zh._wqv
    field_2155: number;
    // 822 obf: bootstrap.zh._wqw
    field_2156: number;
    // 822 obf: bootstrap.zh._qq
    field_3572: number;
    // 822 obf: bootstrap.zh._qr
    field_3573: boolean;
    // 822 obf: bootstrap.zh._hbc
    field_2106: number;
    // 822 obf: bootstrap.zh._xcm
    private field_3574: number;
    // 822 obf: bootstrap.zh._xez
    field_3575!: number;
    // 822 obf: bootstrap.zh._xcn
    field_3576: boolean;
    // 822 obf: bootstrap.zh._xco
    private field_3577: number;
    // 822 obf: bootstrap.zh._xcq
    private field_3578: number;
    // 822 obf: bootstrap.zh._xcr
    private field_3579: number;
    // 822 obf: bootstrap.zh._tzx
    field_2957: number;
    // 822 obf: bootstrap.zh._xct
    private field_3580: number;
    // 822 obf: bootstrap.zh._xcu
    private field_3581: boolean;
    // 822 obf: bootstrap.zh._xcv
    private field_3582: number;
    // 822 obf: bootstrap.zh._xcw
    private field_3583: boolean;
    // 822 obf: bootstrap.zh._xcy
    private field_3584: Int32Array | null;
    // 822 obf: bootstrap.zh._tzz
    multivar: number;
    // 822 obf: bootstrap.zh._uab
    multivarbit: number;
    // 822 obf: bootstrap.zh._wps
    bgsound: number;
    // 822 obf: bootstrap.zh._uaj
    field_2958: number;
    // 822 obf: bootstrap.zh._uak
    field_2959: number;
    // 822 obf: bootstrap.zh._ual
    field_2960: number;
    // 822 obf: bootstrap.zh._xda
    private field_3585: boolean;
    // 822 obf: bootstrap.zh._uao
    field_2962: number;
    // 822 obf: bootstrap.zh._uaq
    field_2963: number;
    // 822 obf: bootstrap.zh._wpu
    field_2134: number;
    // 822 obf: bootstrap.zh._wpw
    field_2135: boolean | number;
    // 822 obf: bootstrap.zh._wpx
    field_2136: number;
    // 822 obf: bootstrap.zh._wpy
    field_2137: number;
    // 822 obf: bootstrap.zh._wqa
    field_2138: number;
    // 822 obf: bootstrap.zh._nmz
    bgsound_mindelay: number;
    // 822 obf: bootstrap.zh._nnb
    bgsound_maxdelay: number;
    // 822 obf: bootstrap.zh._nmx
    bgsound_random: Int32Array | undefined;
    // 822 obf: bootstrap.zh._wqb
    field_2160: number;
    // 822 obf: bootstrap.zh._wqd
    field_2139: boolean | number;
    // 822 obf: bootstrap.zh._wqf
    field_2140: number;
    // 822 obf: bootstrap.zh._wqh
    field_2141: number;
    // 822 obf: bootstrap.zh._wqj
    field_2142: number;
    // 822 obf: bootstrap.zh.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1667 ');
        }
        this.field_2931 = arg2;
        this.myID = arg0;
        this.myList = arg1;
        this.name = field_6319;
        this.members = false;
        this.field_3563 = false;
        this.groundCursors = null;
        this.quest = null;
        this.params = null;
        this.field_3564 = null;
        this.field_2987 = null;
        this.resize = null;
        this.offset = null;
        this.field_3565 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_2941 = 0;
        this.field_2944 = false;
        this.hillChangeMode = HillChange.field_828;
        this.hillChangeValue = -1;
        this.field_2942 = 64;
        this.field_2943 = 0;
        this.field_3566 = false;
        this.field_3567 = true;
        this.field_2934 = true;
        this.field_3568 = -1;
        this.field_3569 = LocIndoorsOverride.field_1573;
        this.field_2947 = null;
        this.field_3570 = null;
        this.field_3571 = null;
        this.field_2048 = true;
        this.field_2047 = false;
        this.field_2155 = 1;
        this.field_2156 = 1;
        this.field_3572 = 2;
        this.field_3573 = true;
        this.field_2106 = -1;
        this.field_3574 = 64;

        this.field_3576 = false;
        this.field_3577 = -1;
        this.field_3578 = 0;
        this.field_3579 = class_7.field_3560;
        this.field_2957 = -1;
        this.field_3580 = -1;
        this.field_3581 = false;
        this.field_3582 = 0;
        this.field_3583 = false;
        this.field_3584 = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound = -1;
        this.field_2958 = 0;
        this.field_2959 = 0;
        this.field_2960 = 255;
        this.field_3585 = false;
        this.field_2962 = 256;
        this.field_2963 = 256;
        this.field_2134 = 0;
        this.field_2135 = false;
        this.field_2136 = 3e3;
        this.field_2137 = 0;
        this.field_2138 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_2160 = 0;
        this.field_2139 = false;
        this.field_2140 = 3e3;
        this.field_2141 = 0;
        this.field_2142 = 1;
    }

    // 822 obf: bootstrap.zh._hm
    method_681(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.zh._uau
    method_2422(): unknown {
        if (!this.myList.method_2413() && this.members) {
            return null;
        }
        return this.field_2931;
    }

    // 822 obf: bootstrap.zh.getName
    getName(): string {
        return this.name;
    }

    // 822 obf: bootstrap.zh._xdc
    method_2015(): boolean {
        return this.field_3563;
    }

    // 822 obf: bootstrap.zh._kxt
    method_2423(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 822 obf: bootstrap.zh._kxw
    method_2426(): Int32Array | null {
        return this.quest;
    }

    // 822 obf: bootstrap.zh._xdd
    method_3480(): Int32Array | null {
        return this.field_3564;
    }

    // 822 obf: bootstrap.zh._ggq
    method_2010(): Int32Array[] | null {
        return this.field_2987;
    }

    // 822 obf: bootstrap.zh._kds
    method_2410(): Int32Array | null {
        return this.resize;
    }

    // 822 obf: bootstrap.zh._vwm
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 822 obf: bootstrap.zh._xdf
    method_3481(): boolean {
        return this.mirror;
    }

    // 822 obf: bootstrap.zh._ube
    method_2409(): Uint32Array | null {
        return this.recol_s;
    }

    // 822 obf: bootstrap.zh._bfa
    method_1833(): Uint32Array | null {
        return this.recol_d;
    }

    // 822 obf: bootstrap.zh._kfe
    method_1108(): Int32Array | null {
        return this.retex_s;
    }

    // 822 obf: bootstrap.zh._bfc
    method_1109(): Int32Array | null {
        return this.retex_d;
    }

    // 822 obf: bootstrap.zh._xdg
    method_1992(): number {
        return this.hillChangeMode;
    }

    // 822 obf: bootstrap.zh._xdh
    method_1993(): number {
        return this.hillChangeValue;
    }

    // 822 obf: bootstrap.zh._ubj
    method_2411(): number {
        return this.field_2942;
    }

    // 822 obf: bootstrap.zh._xdi
    method_2113(): number {
        return this.field_3568;
    }

    // 822 obf: bootstrap.zh._xdk
    method_2114(): number {
        return this.field_3569;
    }

    // 822 obf: bootstrap.zh._kyr
    method_2014(arg0: number): boolean {
        if (!this.field_2934) {
            return false;
        }
        if (arg0 === LocShape.field_1900 && !this.field_3567) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.zh._ubl
    method_2008(): AABB | null {
        return this.field_2947;
    }

    // 822 obf: bootstrap.zh._xdl
    method_2076(): Int32Array | number[] | null {
        return this.field_3570;
    }

    // 822 obf: bootstrap.zh._xdn
    method_3484(): boolean {
        return this.field_2047;
    }

    // 822 obf: bootstrap.zh._xdp
    method_1970(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2155;
        } else {
            return this.field_2156;
        }
    }

    // 822 obf: bootstrap.zh._xdr
    method_1971(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2156;
        } else {
            return this.field_2155;
        }
    }

    // 822 obf: bootstrap.zh._fbb
    method_2006(): boolean {
        return this.field_2106 === 1;
    }

    // 822 obf: bootstrap.zh._xds
    method_3485(): number {
        return this.field_3574;
    }

    // 822 obf: bootstrap.zh._xdt
    method_2016(arg0: number): number {
        if (arg0 === LocShape.field_1900) {
            return this.field_3578;
        } else {
            return 0;
        }
    }

    // 822 obf: bootstrap.zh._xdu
    method_1969(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.method_1975(arg0) && this.field_3577 === 1) || (arg0 === LocShape.field_1900 && this.field_3578 !== 0);
    }

    // 822 obf: bootstrap.zh._xdw
    method_3486(): number {
        return this.field_3579;
    }

    // 822 obf: bootstrap.zh._ubz
    method_2388(): number {
        return this.field_2957;
    }

    // 822 obf: bootstrap.zh._xdx
    method_2389(): number {
        return this.field_3580;
    }

    // 822 obf: bootstrap.zh._xdy
    method_2390(): boolean {
        return this.field_3581;
    }

    // 822 obf: bootstrap.zh._xdz
    method_2391(): number {
        return this.field_3582;
    }

    // 822 obf: bootstrap.zh._xeb
    method_2393(): boolean {
        return this.field_3583;
    }

    // 822 obf: bootstrap.zh._xec
    method_2017(): number {
        return this.bgsound;
    }

    // 822 obf: bootstrap.zh._uce
    method_2020(): number {
        return this.field_2958;
    }

    // 822 obf: bootstrap.zh._ucf
    method_2021(): number {
        return this.field_2959;
    }

    // 822 obf: bootstrap.zh._ucg
    method_2019(): number {
        return this.field_2960;
    }

    // 822 obf: bootstrap.zh._uci
    method_2444(): boolean {
        return true;
    }

    // 822 obf: bootstrap.zh._xed
    method_3487(): boolean {
        return this.field_3585;
    }

    // 822 obf: bootstrap.zh._uck
    method_2445(): number {
        return this.field_2962;
    }

    // 822 obf: bootstrap.zh._ucm
    method_2446(): number {
        return this.field_2963;
    }

    // 822 obf: bootstrap.zh._xef
    method_2018(): number {
        return this.field_2134;
    }

    // 822 obf: bootstrap.zh._xeh
    method_2022(): boolean | number {
        return this.field_2135;
    }

    // 822 obf: bootstrap.zh._xej
    method_2023(): number {
        return this.field_2136;
    }

    // 822 obf: bootstrap.zh._xek
    method_2024(): number {
        return this.field_2137;
    }

    // 822 obf: bootstrap.zh._xem
    method_2025(): number {
        return this.field_2138;
    }

    // 822 obf: bootstrap.zh._xeo
    method_2032(): number {
        return this.bgsound_mindelay;
    }

    // 822 obf: bootstrap.zh._xep
    method_2033(): number {
        return this.bgsound_maxdelay;
    }

    // 822 obf: bootstrap.zh._xeq
    method_2026(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 822 obf: bootstrap.zh._xer
    method_2027(): number {
        return this.field_2160;
    }

    // 822 obf: bootstrap.zh._xet
    method_2028(): boolean | number {
        return this.field_2139;
    }

    // 822 obf: bootstrap.zh._xeu
    method_2029(): number {
        return this.field_2140;
    }

    // 822 obf: bootstrap.zh._xew
    method_2030(): number {
        return this.field_2141;
    }

    // 822 obf: bootstrap.zh._xex
    method_2031(): number {
        return this.field_2142;
    }

    // 822 obf: bootstrap.zh.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1668 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_2447(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 822 obf: bootstrap.zh._ye
    method_2447(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.field_3564 = new Int32Array(var1);
            this.field_2987 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3564[var2] = arg0.method_131();
                const var3 = arg0.g1();
                this.field_2987[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.field_2987[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_841();
        } else if (arg1 === 14) {
            this.field_2155 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_2156 = arg0.g1();
        } else if (arg1 === 17) {
            this.field_3572 = 0;
            this.field_3573 = false;
        } else if (arg1 === 18) {
            this.field_3573 = false;
        } else if (arg1 === 19) {
            this.field_2106 = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.field_829;
        } else if (arg1 === 22) {
        } else if (arg1 === 23) {
        } else if (arg1 === 24) {
            const var5 = arg0.gSmart2or4null();
            if (var5 !== -1) {
                this.field_3570 = [var5];
            }
        } else if (arg1 === 27) {
            this.field_3572 = 1;
        } else if (arg1 === 28) {
            this.field_3574 = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.field_2942 = arg0.method_131() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2931![arg1 - 30] = arg0.method_841();
        } else if (arg1 === 39) {
            this.field_2943 = arg0.method_131() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.method_116();
                this.recol_d[var7] = arg0.method_116();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.retex_s = new Int32Array(var8);
            this.retex_d = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.retex_s[var9] = arg0.method_572();
                this.retex_d[var9] = arg0.method_572();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.recolourPalette = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.recolourPalette[var11] = arg0.method_131();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.method_116();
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
            const var17 = arg0.method_116();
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
            this.resize[arg1 - 65] = arg0.method_116();
        } else if (arg1 === 69) {
            this.field_3575 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.method_572() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.method_572() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.field_3576 = true;
        } else if (arg1 === 75) {
            this.field_3577 = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.multivarbit = arg0.method_116();
            if (this.multivarbit == 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_116();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var22 = -1;
            if (arg1 === 92) {
                var22 = arg0.gSmart2or4null();
            }
            const var23 = arg0.g1();
            this.field_3584 = new Int32Array(var23 + 2);
            for (let var24 = 0; var24 <= var23; var24++) {
                this.field_3584[var24] = arg0.gSmart2or4null();
            }
            this.field_3584[var23 + 1] = var22;
        } else if (arg1 === 78) {
            this.bgsound = arg0.method_116();
            this.field_2958 = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.method_116() * 10;
            this.bgsound_maxdelay = arg0.method_116() * 10;
            this.field_2958 = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.method_116();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.field_830;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_3566 = true;
        } else if (arg1 === 88) {
            this.field_3567 = false;
        } else if (arg1 === 89) {
            this.field_2048 = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.field_831;
            this.hillChangeValue = arg0.method_116();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.field_832;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.field_833;
            this.hillChangeValue = arg0.method_572();
        } else if (arg1 === 97) {
            this.field_3581 = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.field_3582 = arg0.g1();
        } else if (arg1 === 102) {
            this.field_3580 = arg0.method_116();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.field_2960 = arg0.g1();
        } else if (arg1 === 105) {
            this.field_3583 = true;
        } else if (arg1 === 106) {
            const var27 = arg0.g1();
            let var28 = 0;
            this.field_3570 = new Int32Array(var27);
            this.field_3571 = new Int32Array(var27);
            for (let var29 = 0; var29 < var27; var29++) {
                this.field_3570[var29] = arg0.gSmart2or4null();
                var28 += this.field_3571[var29] = arg0.g1();
            }
            for (let var30 = 0; var30 < var27; var30++) {
                this.field_3571[var30] = (this.field_3571[var30] * 65535) / var28;
            }
        } else if (arg1 === 107) {
            this.field_2957 = arg0.method_116();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2931![arg1 - 150] = arg0.method_841();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_116();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.field_831;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.field_2938 = arg0.method_131();
            this.field_2939 = arg0.method_131();
            this.field_2940 = arg0.method_131();
            this.field_2941 = arg0.method_131();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_3565 === null) {
                this.field_3565 = vec3.create();
            }
            this.field_3565[arg1 - 164] = arg0.method_572();
        } else if (arg1 === 167) {
            this.field_3578 = arg0.method_116();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.method_640();
        } else if (arg1 === 171) {
            arg0.method_640();
        } else if (arg1 === 173) {
            this.field_2962 = arg0.method_116();
            this.field_2963 = arg0.method_116();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.field_2959 = arg0.g1();
        } else if (arg1 === 179) {
            this.field_3585 = true;
        } else if (arg1 === 186) {
            this.field_3579 = arg0.g1();
        } else if (arg1 === 189) {
            this.field_2944 = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.groundCursors === null) {
                this.groundCursors = new Int32Array(field_6318);
                for (let var33 = 0; var33 < field_6318; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 190] = arg0.method_116();
        } else if (arg1 === 196) {
            this.field_3568 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_3569 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_3563 = true;
        } else if (arg1 === 199) {
            this.field_2934 = false;
        } else if (arg1 === 200) {
            this.field_2047 = true;
        } else if (arg1 === 201) {
            this.field_2947 = AABB({
                field_710: arg0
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
                    this.params[var37] = arg0.method_841();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        } else if (arg1 === 250) {
            this.field_2134 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_2135 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_2136 = arg0.method_116();
            this.field_2137 = arg0.method_116();
            this.field_2138 = arg0.method_116() / 1e3;
        } else if (arg1 === 253) {
            this.field_2160 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_2139 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_2140 = arg0.method_116();
            this.field_2141 = arg0.method_116();
            this.field_2142 = arg0.method_116() / 1e3;
        }
    }

    // 822 obf: bootstrap.zh._bif
    postDecode(): void {
        if (this.field_2106 === -1) {
            this.field_2106 = 0;
            if (this.field_3564 !== null && this.field_3564.length === 1 && this.field_3564[0] === LocShape.field_1898) {
                this.field_2106 = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.field_2931![var1] !== null) {
                    this.field_2106 = 1;
                    break;
                }
            }
        }
        if (this.field_3577 === -1) {
            this.field_3577 = this.field_3572 !== 0 ? 1 : 0;
        }
    }

    // 822 obf: bootstrap.zh._xfd
    method_2012(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 822 obf: bootstrap._hem
            method_2498: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.method_1970(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.method_1971(arg6);
        const var5 = arg2.method_2498(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_2498(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_2498(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_2498(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 822 obf: bootstrap.zh._xff
    method_2007(
        arg0: LocType,
        arg1: {
            // 822 obf: bootstrap._hem
            method_2498: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.method_1970(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.method_1971(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_2498(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_2498(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_2498(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_2498(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 822 obf: bootstrap.zh._xfh
    method_2013(
        arg0: LocType,
        arg1: { method_2498: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 822 obf: bootstrap.zh._wpo
            floorHeights?: Int32Array[];
            // 822 obf: bootstrap.zh._wpp
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.method_1970(arg5);
        const var3 = arg0.method_1971(arg5);
        if (this.hillChangeMode === HillChange.field_831 || this.hillChangeMode === HillChange.field_829 || this.hillChangeMode === HillChange.field_830 || this.hillChangeMode === HillChange.field_833) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_2498(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.field_387 - 1 && (this.hillChangeMode === HillChange.field_832 || this.hillChangeMode === HillChange.field_833)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_2498(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_2498(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.zh._hxe
    method_2009(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.method_1970(arg4);
            const var3 = this.method_1971(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.method_3488(var1, var4, var5)) {
                        if (arg0.method_1673(var4, var5)) {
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

    // 822 obf: bootstrap.zh._xfi
    method_2004(): boolean {
        return this.field_3584 !== null;
    }

    // 822 obf: bootstrap.zh._xfj
    method_2005(): LocType | null | undefined {
        if (this.field_3584 === null || this.myList.method_2415() === null) {
            return this;
        }
        let var1 = -1;
        if (this.multivarbit !== -1) {
            const var2 = this.myList.method_2416().method_2417(this.multivarbit);
            if (var2 !== null) {
                var1 = (this.myList.method_2415() as { method_1702: (arg0: {} | undefined) => number }).method_1702(var2);
            }
        } else if (this.multivar !== -1) {
            const var3 = (
                this.myList.method_2416() as { method_2417: (arg0: number) => unknown } & {
                    method_1858: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1858(VarDomainType.field_1548, this.multivar);
            if (var3 !== null) {
                var1 = (this.myList.method_2415() as { method_1698: (arg0: unknown) => number }).method_1698(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_3584.length - 1) {
            const var4 = this.field_3584[this.field_3584.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_3584[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.field_3584[var1]);
    }

    // 822 obf: bootstrap.zh._xfk
    method_2011(
        arg0: { method_2115: (arg0: unknown) => boolean; method_2116: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_23 | undefined,
        arg6: boolean
    ): unknown {
        if (this.field_3564 === null) {
            return undefined;
        }
        if (arg2 === LocShape.field_1899) {
            arg2 = LocShape.field_1898;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.field_1883;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_2412() * Math.pow(2, 29);
        }
        let var2 = this.myList.method_3482().find(var1);
        if (var2 === null || (arg6 && (var2 as typeof var2 & { sourceModel: unknown }).sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4: BuildModelMain = this.myList.method_3483().find(var3) as BuildModelMain;
            if (var4 === null) {
                if (arg0.method_2115(arg1) && (this.myList.method_3483() as { find: (arg0: number) => unknown } & { getRemaining: () => number }).getRemaining() > 0) {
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
                    arg0.method_2116(var4);
                    if (!var4.method_1044()) {
                        (
                            this.myList.method_3483() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildModelMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_1044()) {
                    return null;
                }
                if (!var4.method_2047()) {
                    (this.myList.method_3483() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                    const var5 = var4.method_1991();
                    if (var5 === AssetJobResult.field_1860) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_2046();
                (
                    this.myList.method_3482() as { find: (arg0: number) => unknown } & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var2, 1, var1);
                (this.myList.method_3483() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                var4.method_1988();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 822 obf: bootstrap.zh._xfm
    method_3489(arg0: number): number {
        if (arg0 === LocShape.field_1899) {
            arg0 = LocShape.field_1898;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.field_1883;
        }
        let var1 = -1;
        for (let var2 = 0; var2 < this.field_3564!.length; var2++) {
            if (this.field_3564![var2] === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === -1) {
            return -1;
        }
        const var3 = this.field_2987![var1];
        let var4 = 0;
        for (let var5 = 0; var5 < var3.length; var5++) {
            var4 += var3[var5] * Math.pow(2, var5 * 20);
        }
        return var4;
    }

    // 822 obf: bootstrap.zh._mvr
    method_1242(): number {
        if (this.field_3570 !== null) {
            if (this.field_3570.length > 1) {
                let var1 = Math.floor(Math.random() * 65535);
                for (let var2 = 0; var2 < this.field_3570.length; var2++) {
                    if (var1 <= this.field_3571![var2]) {
                        return this.field_3570[var2];
                    }
                    var1 -= this.field_3571![var2];
                }
            } else {
                return this.field_3570[0];
            }
        }
        return -1;
    }

    // 822 obf: bootstrap.zh._lyf
    method_1537(): number {
        if (this.field_3570 !== null && this.field_3570.length === 1) {
            return this.field_3570[0];
        } else {
            return -1;
        }
    }

    // 822 obf: bootstrap.zh.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.zh._haw
    method_2453(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
