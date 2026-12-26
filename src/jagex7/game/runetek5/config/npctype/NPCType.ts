import type { class_23 } from '../../../../unidentified/class_23';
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

// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.bts.b
const field_5854 = true;
// 822 obf: bootstrap.bts.a
const field_5855 = 6;

// 822 obf: bootstrap.bts
export class NPCType {
    // 822 obf: bootstrap.bts._hg
    readonly myList: {
        method_2413: () => unknown;
        method_2414: () => unknown;
        method_2415: () => unknown;
        method_2416: () => { method_2417: (arg0: number) => unknown };
        list: (arg0: number) => NPCType | null;
        method_2418: () => {
            find: (arg0: number) => unknown;
            put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
        };
        method_2419: () => { find: (arg0: number) => unknown };
        method_2420: () => unknown;
        method_2421: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };
        method_1107: () => { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown };
    };
    // 822 obf: bootstrap.bts._he
    readonly myID: number;
    // 822 obf: bootstrap.bts._tyk
    readonly field_2931: (string | null)[] | null;
    // 822 obf: bootstrap.bts.name
    name: string;
    // 822 obf: bootstrap.bts._bfi
    readonly members: boolean;
    // 822 obf: bootstrap.bts._kvi
    groundCursors: number[] | null;
    // 822 obf: bootstrap.bts._tym
    private attackcursor: number;
    // 822 obf: bootstrap.bts._qt
    quest: number[] | null;
    // 822 obf: bootstrap.bts._tyo
    headicon_id: number[] | undefined;
    // 822 obf: bootstrap.bts._tyq
    headicon_subid: number[] | undefined;
    // 822 obf: bootstrap.bts.icon
    icon: number;
    // 822 obf: bootstrap.bts._ogk
    field_2932: number;
    // 822 obf: bootstrap.bts._tys
    private reprioritiseattackop: number;
    // 822 obf: bootstrap.bts._obu
    field_2933: number;
    // 822 obf: bootstrap.bts.params
    params: Record<number, string | number> | null;
    // 822 obf: bootstrap.bts._kvm
    field_2934: boolean;
    // 822 obf: bootstrap.bts._tyt
    private field_2935: number;
    // 822 obf: bootstrap.bts._tyv
    private field_2936: number;
    // 822 obf: bootstrap.bts._tyx
    private models: number[] | null;
    // 822 obf: bootstrap.bts._tyz
    private headmodel: number[] | null;
    // 822 obf: bootstrap.bts._tzb
    private field_2937: Float32Array[] | undefined;
    // 822 obf: bootstrap.bts._ixy
    recol_s: number[] | null;
    // 822 obf: bootstrap.bts._ggu
    recol_d: number[] | null;
    // 822 obf: bootstrap.bts._kvz
    recolourPalette: number[] | null;
    // 822 obf: bootstrap.bts._kwa
    recolindex: number[] | null;
    // 822 obf: bootstrap.bts._kwb
    retex_s: number[] | null;
    // 822 obf: bootstrap.bts._kwc
    retex_d: number[] | null;
    // 822 obf: bootstrap.bts._kwe
    retexindex: number[] | null;
    // 822 obf: bootstrap.bts._ucp
    field_2938: unknown;
    // 822 obf: bootstrap.bts._ucq
    field_2939: unknown;
    // 822 obf: bootstrap.bts._ucr
    field_2940: unknown;
    // 822 obf: bootstrap.bts._tzc
    field_2941: number;
    // 822 obf: bootstrap.bts.resize
    resize: Float32Array | null;
    // 822 obf: bootstrap.bts._kwi
    field_2942: number;
    // 822 obf: bootstrap.bts._kwk
    field_2943: number;
    // 822 obf: bootstrap.bts._tzd
    field_2944: boolean;
    // 822 obf: bootstrap.bts._tzf
    private field_2945: number;
    // 822 obf: bootstrap.bts._kwg
    field_2946: number;
    // 822 obf: bootstrap.bts._tzg
    field_2947: AABB | null;
    // 822 obf: bootstrap.bts._tzh
    private field_2948: number;
    // 822 obf: bootstrap.bts._bnf
    tileUnit: number;
    // 822 obf: bootstrap.bts._tzj
    private field_2949: boolean;
    // 822 obf: bootstrap.bts._tzl
    private field_2950: boolean;
    // 822 obf: bootstrap.bts._tzm
    private field_2951: boolean;
    // 822 obf: bootstrap.bts._tzo
    field_1668: number;
    // 822 obf: bootstrap.bts._hbc
    field_2106: boolean;
    // 822 obf: bootstrap.bts._tzp
    field_1692: boolean;
    // 822 obf: bootstrap.bts._ogl
    field_2952: boolean;
    // 822 obf: bootstrap.bts._tzq
    field_2953: number;
    // 822 obf: bootstrap.bts._tzs
    field_2954: number;
    // 822 obf: bootstrap.bts._tzt
    field_2955: number;
    // 822 obf: bootstrap.bts._tzv
    private field_2956: boolean;
    // 822 obf: bootstrap.bts._tzx
    field_2957: number;
    // 822 obf: bootstrap.bts._tzy
    private multinpc: number[] | null;
    // 822 obf: bootstrap.bts._tzz
    multivar: number;
    // 822 obf: bootstrap.bts._uab
    multivarbit: number;
    // 822 obf: bootstrap.bts._uac
    private bgsound_ready: number;
    // 822 obf: bootstrap.bts._uae
    private bgsound_crawl: number;
    // 822 obf: bootstrap.bts._uaf
    private bgsound_walk: number;
    // 822 obf: bootstrap.bts._uah
    private bgsound_run: number;
    // 822 obf: bootstrap.bts._uaj
    field_2958: number;
    // 822 obf: bootstrap.bts._uak
    field_2959: number;
    // 822 obf: bootstrap.bts._ual
    field_2960: number;
    // 822 obf: bootstrap.bts._uan
    private field_2961: boolean;
    // 822 obf: bootstrap.bts._uao
    field_2962: number;
    // 822 obf: bootstrap.bts._uaq
    field_2963: number;
    // 822 obf: bootstrap.bts._uar
    private field_2964: boolean;
    // 822 obf: bootstrap.bts._uco
    headmodel_count!: number;
    // 822 obf: bootstrap.bts._ogj
    field_2965!: number;

    // 822 obf: bootstrap.bts.<init>
    constructor(
        arg0: number,
        arg1: {
            // 822 obf: bootstrap._pu
            method_2413: () => unknown;

            // 822 obf: bootstrap._wov
            method_2414: () => unknown;

            // 822 obf: bootstrap._qa
            method_2415: () => unknown;

            // 822 obf: bootstrap._pw
            method_2416: () => { method_2417: (arg0: number) => unknown };

            // 822 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 822 obf: bootstrap._woq
            method_2418: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 822 obf: bootstrap._wor
            method_2419: () => { find: (arg0: number) => unknown };

            // 822 obf: bootstrap._wou
            method_2420: () => unknown;

            // 822 obf: bootstrap._wot
            method_2421: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 822 obf: bootstrap._qv
            method_1107: () => { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2: (string | null)[] | null
    );
    // 822 obf: bootstrap.bts.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 822 obf: bootstrap._pu
            method_2413: () => unknown;

            // 822 obf: bootstrap._wov
            method_2414: () => unknown;

            // 822 obf: bootstrap._qa
            method_2415: () => unknown;

            // 822 obf: bootstrap._pw
            method_2416: () => { method_2417: (arg0: number) => unknown };

            // 822 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 822 obf: bootstrap._woq
            method_2418: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 822 obf: bootstrap._wor
            method_2419: () => { find: (arg0: number) => unknown };

            // 822 obf: bootstrap._wou
            method_2420: () => unknown;

            // 822 obf: bootstrap._wot
            method_2421: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 822 obf: bootstrap._qv
            method_1107: () => { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2?: (string | null)[] | null
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1522 ');
        }
        this.field_2931 = arg2;
        this.myID = arg0;
        this.myList = arg1;
        this.name = 'null';
        this.members = false;
        this.groundCursors = null;
        this.attackcursor = -1;
        this.quest = null;
        this.headicon_id = undefined;
        this.headicon_subid = undefined;
        this.icon = -1;
        this.field_2932 = -1;
        this.reprioritiseattackop = -1;
        this.field_2933 = -1;
        this.params = null;
        this.field_2934 = true;
        this.field_2935 = -1;
        this.field_2936 = 0;
        this.models = null;
        this.headmodel = null;
        this.field_2937 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_2941 = 0;
        this.resize = null;
        this.field_2942 = 64;
        this.field_2943 = 0;
        this.field_2944 = true;
        this.field_2945 = 0;
        this.field_2946 = 0;
        this.field_2947 = null;
        this.field_2948 = -1;
        this.tileUnit = 1;
        this.field_2949 = false;
        this.field_2950 = false;
        this.field_2951 = false;
        this.field_1668 = 32;
        this.field_2106 = true;
        this.field_1692 = true;
        this.field_2952 = true;
        this.field_2953 = 0;
        this.field_2954 = Math.PI;
        this.field_2955 = MoveSpeed.field_1646;
        this.field_2956 = true;
        this.field_2957 = -1;
        this.multinpc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound_ready = -1;
        this.bgsound_crawl = -1;
        this.bgsound_walk = -1;
        this.bgsound_run = -1;
        this.field_2958 = 0;
        this.field_2959 = 0;
        this.field_2960 = 255;
        this.field_2961 = false;
        this.field_2962 = 256;
        this.field_2963 = 256;
        this.field_2964 = false;
    }

    // 822 obf: bootstrap.bts._hm
    method_681(): number {
        return this.myID;
    }

    // 822 obf: bootstrap.bts._uau
    method_2422(): (string | null)[] | null {
        return this.field_2931;
    }

    // 822 obf: bootstrap.bts.getName
    getName(): string {
        return this.name;
    }

    // 822 obf: bootstrap.bts._kxt
    method_2423(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 822 obf: bootstrap.bts._uaw
    method_2424(): number {
        return this.reprioritiseattackop;
    }

    // 822 obf: bootstrap.bts._oct
    method_2425(): number {
        return this.field_2933;
    }

    // 822 obf: bootstrap.bts._kxw
    method_2426(): number[] | null {
        return this.quest;
    }

    // 822 obf: bootstrap.bts._bgz
    method_2427(): number {
        return this.icon;
    }

    // 822 obf: bootstrap.bts._kyr
    method_2014(): boolean {
        return this.field_2934;
    }

    // 822 obf: bootstrap.bts._pks
    method_2331(): number {
        return this.field_2935;
    }

    // 822 obf: bootstrap.bts._pku
    method_2332(): number {
        return this.field_2936;
    }

    // 822 obf: bootstrap.bts._fyl
    method_1665(): number {
        return this.field_2932;
    }

    // 822 obf: bootstrap.bts._uax
    method_2408(): number[] | null {
        return this.models;
    }

    // 822 obf: bootstrap.bts._uay
    method_2428(): number[] | null {
        return this.headmodel;
    }

    // 822 obf: bootstrap.bts._uba
    method_2429(): number[] | undefined {
        return this.headicon_id;
    }

    // 822 obf: bootstrap.bts._ubc
    method_2430(): number[] | undefined {
        return this.headicon_subid;
    }

    // 822 obf: bootstrap.bts._ube
    method_2409(): number[] | null {
        return this.recol_s;
    }

    // 822 obf: bootstrap.bts._bfa
    method_1833(): number[] | null {
        return this.recol_d;
    }

    // 822 obf: bootstrap.bts._ubf
    method_2431(): number[] | null {
        return this.recolindex;
    }

    // 822 obf: bootstrap.bts._kfe
    method_1108(): number[] | null {
        return this.retex_s;
    }

    // 822 obf: bootstrap.bts._bfc
    method_1109(): number[] | null {
        return this.retex_d;
    }

    // 822 obf: bootstrap.bts._ubh
    method_2432(): number[] | null {
        return this.retexindex;
    }

    // 822 obf: bootstrap.bts._kds
    method_2410(): Float32Array | null {
        return this.resize;
    }

    // 822 obf: bootstrap.bts._ubj
    method_2411(): number {
        return this.field_2942;
    }

    // 822 obf: bootstrap.bts._ubk
    method_2433(): number {
        return this.field_2946;
    }

    // 822 obf: bootstrap.bts._ubl
    method_2008(): AABB | null {
        return this.field_2947;
    }

    // 822 obf: bootstrap.bts._ubn
    method_2434(): number {
        return this.field_2945;
    }

    // 822 obf: bootstrap.bts._ubo
    method_2435(): number {
        return this.field_2948;
    }

    // 822 obf: bootstrap.bts._ubq
    method_1749(): number {
        return this.tileUnit;
    }

    // 822 obf: bootstrap.bts._ubs
    method_2436(): number {
        return this.field_1668;
    }

    // 822 obf: bootstrap.bts._fbb
    method_2006(): boolean {
        return this.field_2106;
    }

    // 822 obf: bootstrap.bts._ubu
    method_2437(): boolean {
        return this.field_2951;
    }

    // 822 obf: bootstrap.bts._ubw
    method_2438(): boolean {
        return this.field_2949;
    }

    // 822 obf: bootstrap.bts._uby
    method_2439(): boolean {
        return this.field_2950;
    }

    // 822 obf: bootstrap.bts._tin
    method_2398(): boolean {
        return this.field_2956;
    }

    // 822 obf: bootstrap.bts._ubz
    method_2388(): number {
        return this.field_2957;
    }

    // 822 obf: bootstrap.bts._uca
    method_2440(): number {
        return this.bgsound_ready;
    }

    // 822 obf: bootstrap.bts._ucb
    method_2441(): number {
        return this.bgsound_crawl;
    }

    // 822 obf: bootstrap.bts._ucc
    method_2442(): number {
        return this.bgsound_walk;
    }

    // 822 obf: bootstrap.bts._ucd
    method_2443(): number {
        return this.bgsound_run;
    }

    // 822 obf: bootstrap.bts._uce
    method_2020(): number {
        return this.field_2958;
    }

    // 822 obf: bootstrap.bts._ucf
    method_2021(): number {
        return this.field_2959;
    }

    // 822 obf: bootstrap.bts._ucg
    method_2019(): number {
        return this.field_2960;
    }

    // 822 obf: bootstrap.bts._uci
    method_2444(): boolean {
        return this.field_2961;
    }

    // 822 obf: bootstrap.bts._uck
    method_2445(): number {
        return this.field_2962;
    }

    // 822 obf: bootstrap.bts._ucm
    method_2446(): number {
        return this.field_2963;
    }

    // 822 obf: bootstrap.bts.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.method_2447(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('1523 ' + this.myID + '1523 ' + var2 + '1523 ' + var1);
            }
            var1 = var2;
        }
    }

    // 822 obf: bootstrap.bts._ye
    method_2447(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_841();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2931![arg1 - 30] = arg0.method_841();
        } else if (arg1 === 39) {
            this.field_2943 = arg0.method_131() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.method_116();
                this.recol_d[var4] = arg0.method_116();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.retex_s = new Array<number>(var5);
            this.retex_d = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retex_s[var6] = arg0.method_572();
                this.retex_d[var6] = arg0.method_572();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.recolourPalette = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.recolourPalette[var8] = arg0.method_131();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.method_116();
            let var10 = 0;
            for (let var11 = var9; var11 > 0; var11 = var11 >> 1) {
                var10++;
            }
            this.recolindex = new Array<number>(var10);
            let var12 = 0;
            for (let var13 = 0; var13 < var10; var13++) {
                if ((var9 & (1 << var13)) > 0) {
                    this.recolindex[var13] = var12++;
                } else {
                    this.recolindex[var13] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var14 = arg0.method_116();
            let var15 = 0;
            for (let var16 = var14; var16 > 0; var16 = var16 >> 1) {
                var15++;
            }
            this.retexindex = new Array<number>(var15);
            let var17 = 0;
            for (let var18 = 0; var18 < var15; var18++) {
                if ((var14 & (1 << var18)) > 0) {
                    this.retexindex[var18] = var17++;
                } else {
                    this.retexindex[var18] = -1;
                }
            }
        } else if (arg1 === 60) {
            this.headmodel_count = arg0.g1();
            this.headmodel = new Array<number>(var1 as typeof var1 & number);
            for (let var19 = 0; var19 < this.headmodel_count; var19++) {
                this.headmodel[var19] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 93) {
            this.field_2956 = false;
        } else if (arg1 === 95) {
            this.field_2933 = arg0.method_116();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.method_116();
            } else {
                this.resize[1] = arg0.method_116();
            }
        } else if (arg1 === 99) {
            this.field_2949 = true;
        } else if (arg1 === 100) {
            this.field_2942 = arg0.method_131() + 64;
        } else if (arg1 === 101) {
            this.field_2943 = arg0.method_131() * 5;
        } else if (arg1 === 102) {
            const var20 = arg0.g1();
            let var21 = 0;
            let var22 = var20;
            while (var22 !== 0) {
                var21++;
                var22 >>= 1;
            }
            this.headicon_id = new Array<number>(var21);
            this.headicon_subid = new Array<number>(var21);
            for (let var23 = 0; var23 < var21; var23++) {
                if ((var20 & (1 << var23)) === 0) {
                    this.headicon_id[var23] = -1;
                    this.headicon_subid[var23] = -1;
                } else {
                    this.headicon_id[var23] = arg0.gSmart2or4null();
                    this.headicon_subid[var23] = arg0.method_835();
                }
            }
        } else if (arg1 === 103) {
            this.field_1668 = arg0.method_116();
        } else if (arg1 === 106 || arg1 === 118) {
            this.multivarbit = arg0.method_116();
            if (this.multivarbit === 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_116();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var24 = -1;
            if (arg1 === 118) {
                var24 = arg0.method_116();
                if (var24 === 65535) {
                    var24 = -1;
                }
            }
            const var25 = arg0.g1();
            this.multinpc = new Array<number>(var25 + 2);
            for (let var26 = 0; var26 <= var25; var26++) {
                this.multinpc[var26] = arg0.method_116();
                if (this.multinpc[var26] === 65535) {
                    this.multinpc[var26] = -1;
                }
            }
            this.multinpc[var25 + 1] = var24;
        } else if (arg1 === 107) {
            this.field_2106 = false;
        } else if (arg1 === 109) {
            this.field_1692 = false;
        } else if (arg1 === 111) {
            this.field_2952 = false;
        } else if (arg1 === 113) {
            arg0.method_116();
            arg0.method_116();
        } else if (arg1 === 114) {
            arg0.method_131();
            arg0.method_131();
        } else if (arg1 === 119) {
            this.field_2953 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_2937 = new Array<Float32Array>(this.models!.length);
            const var27 = arg0.g1();
            for (let var28 = 0; var28 < var27; var28++) {
                const var29 = arg0.g1();
                this.field_2937[var29] = vec3.create();
                this.field_2937[var29][0] = arg0.method_131();
                this.field_2937[var29][1] = arg0.method_131();
                this.field_2937[var29][2] = arg0.method_131();
            }
        } else if (arg1 === 123) {
            this.field_2932 = arg0.method_116();
        } else if (arg1 === 125) {
            this.field_2954 = arg0.method_131();
        } else if (arg1 === 127) {
            this.field_2948 = arg0.method_116();
        } else if (arg1 === 128) {
            this.field_2955 = arg0.g1();
        } else if (arg1 === 134) {
            this.bgsound_ready = arg0.method_116();
            if (this.bgsound_ready === 65535) {
                this.bgsound_ready = -1;
            }
            this.bgsound_crawl = arg0.method_116();
            if (this.bgsound_crawl === 65535) {
                this.bgsound_crawl = -1;
            }
            this.bgsound_walk = arg0.method_116();
            if (this.bgsound_walk === 65535) {
                this.bgsound_walk = -1;
            }
            this.bgsound_run = arg0.method_116();
            if (this.bgsound_run === 65535) {
                this.bgsound_run = -1;
            }
            this.field_2958 = arg0.g1();
        } else if (arg1 === 137) {
            this.attackcursor = arg0.method_116();
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_5855);
                for (let var30 = 0; var30 < field_5855; var30++) {
                    this.groundCursors[var30] = -1;
                }
            }
            this.groundCursors[1] = this.attackcursor;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_2965 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.field_2960 = arg0.g1();
        } else if (arg1 === 141) {
            this.field_2951 = true;
        } else if (arg1 === 142) {
            this.field_2957 = arg0.method_116();
        } else if (arg1 === 143) {
            this.field_2950 = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2931![arg1 - 150] = arg0.method_841();
            if (!this.myList.method_2413()) {
                this.field_2931![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.field_2938 = arg0.method_131();
            this.field_2939 = arg0.method_131();
            this.field_2940 = arg0.method_131();
            this.field_2941 = arg0.method_131();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Array<number>(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_116();
            }
        } else if (arg1 === 162) {
            this.field_2961 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.field_2962 = arg0.method_116();
            this.field_2963 = arg0.method_116();
        } else if (arg1 === 165) {
            this.field_2946 = arg0.g1();
        } else if (arg1 === 168) {
            this.field_2959 = arg0.g1();
        } else if (arg1 === 169) {
            this.field_2944 = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_5855);
                for (let var33 = 0; var33 < field_5855; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 170] = arg0.method_116();
        } else if (arg1 === 178) {
            this.field_2934 = false;
        } else if (arg1 === 179) {
            this.field_2947 = AABB({
                field_710: arg0
            });
        } else if (arg1 === 180) {
            this.field_2945 = (arg0.g1() * 1e3) / 50;
        } else if (arg1 === 181) {
            this.field_2935 = arg0.method_116();
            this.field_2936 = arg0.g1();
        } else if (arg1 === 182) {
            this.field_2964 = true;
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
        }
    }

    // 822 obf: bootstrap.bts._bif
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.myList.method_2414() === ModeGame.field_1394) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 822 obf: bootstrap.bts._ucv
    method_2448(): boolean {
        return this.multinpc !== null;
    }

    // 822 obf: bootstrap.bts._ucw
    method_2449(): boolean {
        return this.field_2964;
    }

    // 822 obf: bootstrap.bts._ucy
    method_2450(): NPCType | null | undefined {
        if (this.multinpc === null || this.myList.method_2415() === null) {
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

        if (var1 < 0 || var1 >= this.multinpc.length - 1) {
            const var4 = this.multinpc[this.multinpc.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.multinpc[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.multinpc[var1]);
    }

    // 822 obf: bootstrap.bts._uda
    method_2451(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 822 obf: bootstrap._ggo
            method_2412: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2412() * Math.pow(2, 16);
        }
        const var2 = this.myList.method_2418();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4: BuildNPCMain = this.myList.method_2419().find(var1) as BuildNPCMain;
            if (var4 === null) {
                if ((this.myList.method_2419() as { find: (arg0: number) => unknown } & { getRemaining: () => number }).getRemaining() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_1994(var4)) {
                        (
                            this.myList.method_2419() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildNPCMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.method_1420();
                if (!(var5 as { field_2024: unknown }).field_2024) {
                    return null;
                } else if (!(var5 as { field_2026: unknown }).field_2026) {
                    (this.myList.method_2419() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var1);
                    return null;
                } else {
                    const var6 = var4.method_1991();
                    let var7:
                        | {
                              // 822 obf: bootstrap._ns
                              sourceModel: Model;
                              // 822 obf: bootstrap._nk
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
                                  // 822 obf: bootstrap._ns
                                  sourceModel: Model;
                                  // 822 obf: bootstrap._nk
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
                    (this.myList.method_2419() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var1);
                    var4.method_1988();
                    if (var7 !== undefined) {
                        ((var7 as { renderModel: { method_169: unknown } }).renderModel.method_169 as () => void)();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 822 obf: bootstrap.bts._kfh
    method_1111(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._ggo
            method_2412: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_2450();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1111(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2451(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 822 obf: bootstrap.bts._odu
    method_1579(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 822 obf: bootstrap._hbq
            method_1994: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 822 obf: bootstrap._ggo
            method_2412: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_2450();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1579(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2451(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 822 obf: bootstrap.bts._kfk
    method_1113(arg0?: class_23): Model | null | undefined;

    // 822 obf: bootstrap.bts._kfk
    method_1113(arg0?: class_23) {
        if (this.multinpc !== null) {
            const var1 = this.method_2450();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1113(arg0);
        }
        if (this.headmodel === null && (arg0 === undefined || arg0.method_2010() === undefined)) {
            return undefined;
        }
        return this.method_916(
            this.myList.method_2420() as {
                // 822 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 822 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.headmodel,
            arg0
        );
    }

    // 822 obf: bootstrap.bts._ody
    method_1580(arg0: typeof RT7Core | undefined, arg1?: class_23): ModelRT7 | null | undefined;

    // 822 obf: bootstrap.bts._ody
    method_1580(arg0: typeof RT7Core | undefined, arg1?: class_23) {
        if (this.multinpc !== null) {
            const var1 = this.method_2450();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1580(arg0, arg1);
        }
        if (this.headmodel === null && (arg1 === undefined || arg1.method_2010() === undefined)) {
            return undefined;
        }
        return this.method_2452(
            arg0,
            this.myList.method_2421(),
            this.myList.method_2420() as {
                // 822 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 822 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.headmodel,
            arg1
        );
    }

    // 822 obf: bootstrap.bts._ccr
    method_916(
        arg0: {
            // 822 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 822 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: class_23
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_2412() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.method_2010() !== undefined) {
                var3 = arg2.method_2010() as number[] | null;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.myList.method_1107().method_581(Js5Archive.field_568, var3![var5], 0)) {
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
                            this.myList.method_1107() as { method_581: (arg0: unknown, arg1: number, arg2: number) => unknown } & {
                                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
                            }
                        ).getFile(Js5Archive.field_568, var3![var7], 0, Js5FetchPriority.field_191)
                    );
                    if (var6[var7].method_1093() < 13) {
                        var6[var7].method_1100(MapConstants.field_1134);
                    }
                    if (this.field_2937 !== undefined && this.field_2937[var7] !== undefined) {
                        var6[var7].translate(this.field_2937[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.method_1833() !== undefined) {
                    (var2 as { method_1102: (arg0: unknown[], arg1: unknown) => void }).method_1102(this.recol_s, arg2.method_1833());
                } else if (this.recolourPalette !== null) {
                    throw new Error('1524 ');
                } else if (this.recol_d !== null) {
                    (var2 as { method_1102: (arg0: unknown[], arg1: unknown[]) => void }).method_1102(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                if (arg2 !== undefined && arg2.method_1109() !== undefined) {
                    (var2 as { method_1104: (arg0: unknown[], arg1: unknown) => void }).method_1104(this.retex_s, arg2.method_1109());
                } else if (this.retex_d !== null) {
                    (var2 as { method_1104: (arg0: unknown[], arg1: unknown[]) => void }).method_1104(this.retex_s, this.retex_d);
                }
            }
            if (this.field_2942 !== undefined) {
                (var2 as { method_1105: (arg0: number) => void }).method_1105(this.field_2942);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 822 obf: bootstrap.bts._laa
    method_2452(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 822 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 822 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: class_23
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2412() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_916(arg2, arg3, arg4);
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

    // 822 obf: bootstrap.bts.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.bts._haw
    method_2453(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
