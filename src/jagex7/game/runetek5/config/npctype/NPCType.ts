import type { class_95 } from '../../../../unidentified/class_95';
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

// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.wh.b
const field_6001 = true;
// 831 obf: bootstrap.wh.a
const field_6002 = 6;

// 831 obf: bootstrap.wh
export class NPCType {
    // 831 obf: bootstrap.wh._hf
    readonly myList: {
        method_2619: () => unknown;
        method_2620: () => unknown;
        method_1997: () => unknown;
        method_1998: () => { method_1999: (arg0: number) => unknown };
        list: (arg0: number) => NPCType | null;
        method_2621: () => {
            find: (arg0: number) => unknown;
            put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
        };
        method_2622: () => { find: (arg0: number) => unknown };
        method_2623: () => unknown;
        method_2624: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };
        method_1583: () => { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown };
    };
    // 831 obf: bootstrap.wh._he
    readonly myID: number;
    // 831 obf: bootstrap.wh._uja
    readonly field_3073: (string | null)[] | null;
    // 831 obf: bootstrap.wh.name
    name: string;
    // 831 obf: bootstrap.wh._bfy
    readonly members: boolean;
    // 831 obf: bootstrap.wh._lbj
    groundCursors: number[] | null;
    // 831 obf: bootstrap.wh._ujc
    private attackcursor: number;
    // 831 obf: bootstrap.wh._rh
    quest: number[] | null;
    // 831 obf: bootstrap.wh._uje
    headicon_id: number[] | undefined;
    // 831 obf: bootstrap.wh._ujf
    headicon_subid: number[] | undefined;
    // 831 obf: bootstrap.wh.icon
    icon: number;
    // 831 obf: bootstrap.wh._omn
    field_3074: number;
    // 831 obf: bootstrap.wh._ujg
    private reprioritiseattackop: number;
    // 831 obf: bootstrap.wh._oho
    field_3075: number;
    // 831 obf: bootstrap.wh.params
    params: Record<number, string | number> | null;
    // 831 obf: bootstrap.wh._lbp
    field_3076: boolean;
    // 831 obf: bootstrap.wh._ujh
    private field_3077: number;
    // 831 obf: bootstrap.wh._uji
    private field_3078: number;
    // 831 obf: bootstrap.wh._ujk
    private models: number[] | null;
    // 831 obf: bootstrap.wh._ujl
    private headmodel: number[] | null;
    // 831 obf: bootstrap.wh._ujm
    private field_3079: Float32Array[] | undefined;
    // 831 obf: bootstrap.wh._jdv
    recol_s: number[] | null;
    // 831 obf: bootstrap.wh._ghu
    recol_d: number[] | null;
    // 831 obf: bootstrap.wh._lcc
    recolourPalette: number[] | null;
    // 831 obf: bootstrap.wh._lce
    recolindex: number[] | null;
    // 831 obf: bootstrap.wh._lcg
    retex_s: number[] | null;
    // 831 obf: bootstrap.wh._lch
    retex_d: number[] | null;
    // 831 obf: bootstrap.wh._lcj
    retexindex: number[] | null;
    // 831 obf: bootstrap.wh._umu
    field_3080: unknown;
    // 831 obf: bootstrap.wh._umw
    field_3081: unknown;
    // 831 obf: bootstrap.wh._umy
    field_3082: unknown;
    // 831 obf: bootstrap.wh._ujo
    field_3083: number;
    // 831 obf: bootstrap.wh.resize
    resize: Float32Array | null;
    // 831 obf: bootstrap.wh._lcm
    field_3084: number;
    // 831 obf: bootstrap.wh._lcn
    field_3085: number;
    // 831 obf: bootstrap.wh._ujp
    field_3086: boolean;
    // 831 obf: bootstrap.wh._ujr
    private field_3087: number;
    // 831 obf: bootstrap.wh._lck
    field_3088: number;
    // 831 obf: bootstrap.wh._ujs
    field_3089: AABB | null;
    // 831 obf: bootstrap.wh._uju
    private field_3090: number;
    // 831 obf: bootstrap.wh._bog
    tileUnit: number;
    // 831 obf: bootstrap.wh._ujv
    private field_3091: boolean;
    // 831 obf: bootstrap.wh._ujx
    private field_3092: boolean;
    // 831 obf: bootstrap.wh._ujy
    private field_3093: boolean;
    // 831 obf: bootstrap.wh._ujz
    field_2270: number;
    // 831 obf: bootstrap.wh._hdi
    field_2456: boolean;
    // 831 obf: bootstrap.wh._ukb
    field_2294: boolean;
    // 831 obf: bootstrap.wh._omp
    field_3094: boolean;
    // 831 obf: bootstrap.wh._ukc
    field_3095: number;
    // 831 obf: bootstrap.wh._uke
    field_3096: number;
    // 831 obf: bootstrap.wh._ukg
    field_3097: number;
    // 831 obf: bootstrap.wh._uki
    private field_3098: boolean;
    // 831 obf: bootstrap.wh._ukk
    field_3099: number;
    // 831 obf: bootstrap.wh._ukm
    private multinpc: number[] | null;
    // 831 obf: bootstrap.wh._uko
    multivar: number;
    // 831 obf: bootstrap.wh._ukq
    multivarbit: number;
    // 831 obf: bootstrap.wh._ukr
    private bgsound_ready: number;
    // 831 obf: bootstrap.wh._uks
    private bgsound_crawl: number;
    // 831 obf: bootstrap.wh._ukt
    private bgsound_walk: number;
    // 831 obf: bootstrap.wh._uku
    private bgsound_run: number;
    // 831 obf: bootstrap.wh._ukv
    field_3100: number;
    // 831 obf: bootstrap.wh._ukw
    field_3101: number;
    // 831 obf: bootstrap.wh._uky
    field_3102: number;
    // 831 obf: bootstrap.wh._ukz
    private field_3103: boolean;
    // 831 obf: bootstrap.wh._ula
    field_3104: number;
    // 831 obf: bootstrap.wh._ulc
    field_3105: number;
    // 831 obf: bootstrap.wh._uld
    private field_3106: boolean;
    // 831 obf: bootstrap.wh._ums
    headmodel_count!: number;
    // 831 obf: bootstrap.wh._omm
    field_3107!: number;

    // 831 obf: bootstrap.wh.<init>
    constructor(
        arg0: number,
        arg1: {
            // 831 obf: bootstrap._qj
            method_2619: () => unknown;

            // 831 obf: bootstrap._wzy
            method_2620: () => unknown;

            // 831 obf: bootstrap._qm
            method_1997: () => unknown;

            // 831 obf: bootstrap._ql
            method_1998: () => { method_1999: (arg0: number) => unknown };

            // 831 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 831 obf: bootstrap._wzs
            method_2621: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 831 obf: bootstrap._wzu
            method_2622: () => { find: (arg0: number) => unknown };

            // 831 obf: bootstrap._wzx
            method_2623: () => unknown;

            // 831 obf: bootstrap._wzw
            method_2624: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 831 obf: bootstrap._rj
            method_1583: () => { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2: (string | null)[] | null
    );
    // 831 obf: bootstrap.wh.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 831 obf: bootstrap._qj
            method_2619: () => unknown;

            // 831 obf: bootstrap._wzy
            method_2620: () => unknown;

            // 831 obf: bootstrap._qm
            method_1997: () => unknown;

            // 831 obf: bootstrap._ql
            method_1998: () => { method_1999: (arg0: number) => unknown };

            // 831 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 831 obf: bootstrap._wzs
            method_2621: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 831 obf: bootstrap._wzu
            method_2622: () => { find: (arg0: number) => unknown };

            // 831 obf: bootstrap._wzx
            method_2623: () => unknown;

            // 831 obf: bootstrap._wzw
            method_2624: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 831 obf: bootstrap._rj
            method_1583: () => { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2?: (string | null)[] | null
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('784 ');
        }
        this.field_3073 = arg2;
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
        this.field_3074 = -1;
        this.reprioritiseattackop = -1;
        this.field_3075 = -1;
        this.params = null;
        this.field_3076 = true;
        this.field_3077 = -1;
        this.field_3078 = 0;
        this.models = null;
        this.headmodel = null;
        this.field_3079 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_3083 = 0;
        this.resize = null;
        this.field_3084 = 64;
        this.field_3085 = 0;
        this.field_3086 = true;
        this.field_3087 = 0;
        this.field_3088 = 0;
        this.field_3089 = null;
        this.field_3090 = -1;
        this.tileUnit = 1;
        this.field_3091 = false;
        this.field_3092 = false;
        this.field_3093 = false;
        this.field_2270 = 32;
        this.field_2456 = true;
        this.field_2294 = true;
        this.field_3094 = true;
        this.field_3095 = 0;
        this.field_3096 = Math.PI;
        this.field_3097 = MoveSpeed.field_100;
        this.field_3098 = true;
        this.field_3099 = -1;
        this.multinpc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound_ready = -1;
        this.bgsound_crawl = -1;
        this.bgsound_walk = -1;
        this.bgsound_run = -1;
        this.field_3100 = 0;
        this.field_3101 = 0;
        this.field_3102 = 255;
        this.field_3103 = false;
        this.field_3104 = 256;
        this.field_3105 = 256;
        this.field_3106 = false;
    }

    // 831 obf: bootstrap.wh._hl
    method_658(): number {
        return this.myID;
    }

    // 831 obf: bootstrap.wh._ulf
    method_2625(): (string | null)[] | null {
        return this.field_3073;
    }

    // 831 obf: bootstrap.wh.getName
    getName(): string {
        return this.name;
    }

    // 831 obf: bootstrap.wh._lds
    method_2626(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 831 obf: bootstrap.wh._ulh
    method_2627(): number {
        return this.reprioritiseattackop;
    }

    // 831 obf: bootstrap.wh._oik
    method_2628(): number {
        return this.field_3075;
    }

    // 831 obf: bootstrap.wh._ldv
    method_2629(): number[] | null {
        return this.quest;
    }

    // 831 obf: bootstrap.wh._bhr
    method_2630(): number {
        return this.icon;
    }

    // 831 obf: bootstrap.wh._leq
    method_2484(): boolean {
        return this.field_3076;
    }

    // 831 obf: bootstrap.wh._prx
    method_2631(): number {
        return this.field_3077;
    }

    // 831 obf: bootstrap.wh._pry
    method_2632(): number {
        return this.field_3078;
    }

    // 831 obf: bootstrap.wh._fzj
    method_1672(): number {
        return this.field_3074;
    }

    // 831 obf: bootstrap.wh._uli
    method_2616(): number[] | null {
        return this.models;
    }

    // 831 obf: bootstrap.wh._ulj
    method_2633(): number[] | null {
        return this.headmodel;
    }

    // 831 obf: bootstrap.wh._ulk
    method_2634(): number[] | undefined {
        return this.headicon_id;
    }

    // 831 obf: bootstrap.wh._ull
    method_2635(): number[] | undefined {
        return this.headicon_subid;
    }

    // 831 obf: bootstrap.wh._ulm
    method_2617(): number[] | null {
        return this.recol_s;
    }

    // 831 obf: bootstrap.wh._bfs
    method_339(): number[] | null {
        return this.recol_d;
    }

    // 831 obf: bootstrap.wh._uln
    method_2636(): number[] | null {
        return this.recolindex;
    }

    // 831 obf: bootstrap.wh._klf
    method_1584(): number[] | null {
        return this.retex_s;
    }

    // 831 obf: bootstrap.wh._bft
    method_340(): number[] | null {
        return this.retex_d;
    }

    // 831 obf: bootstrap.wh._ulp
    method_2637(): number[] | null {
        return this.retexindex;
    }

    // 831 obf: bootstrap.wh._kju
    method_2423(): Float32Array | null {
        return this.resize;
    }

    // 831 obf: bootstrap.wh._ulr
    method_2618(): number {
        return this.field_3084;
    }

    // 831 obf: bootstrap.wh._uls
    method_2638(): number {
        return this.field_3088;
    }

    // 831 obf: bootstrap.wh._ulu
    method_2639(): AABB | null {
        return this.field_3089;
    }

    // 831 obf: bootstrap.wh._ulv
    method_2640(): number {
        return this.field_3087;
    }

    // 831 obf: bootstrap.wh._ulw
    method_2641(): number {
        return this.field_3090;
    }

    // 831 obf: bootstrap.wh._ulx
    method_1750(): number {
        return this.tileUnit;
    }

    // 831 obf: bootstrap.wh._uly
    method_2642(): number {
        return this.field_2270;
    }

    // 831 obf: bootstrap.wh._fbg
    method_2472(): boolean {
        return this.field_2456;
    }

    // 831 obf: bootstrap.wh._uma
    method_2643(): boolean {
        return this.field_3093;
    }

    // 831 obf: bootstrap.wh._umc
    method_2644(): boolean {
        return this.field_3091;
    }

    // 831 obf: bootstrap.wh._umd
    method_2645(): boolean {
        return this.field_3092;
    }

    // 831 obf: bootstrap.wh._tsd
    method_2403(): boolean {
        return this.field_3098;
    }

    // 831 obf: bootstrap.wh._ume
    method_2473(): number {
        return this.field_3099;
    }

    // 831 obf: bootstrap.wh._umf
    method_2646(): number {
        return this.bgsound_ready;
    }

    // 831 obf: bootstrap.wh._umg
    method_2647(): number {
        return this.bgsound_crawl;
    }

    // 831 obf: bootstrap.wh._umi
    method_2648(): number {
        return this.bgsound_walk;
    }

    // 831 obf: bootstrap.wh._umk
    method_2649(): number {
        return this.bgsound_run;
    }

    // 831 obf: bootstrap.wh._uml
    method_2650(): number {
        return this.field_3100;
    }

    // 831 obf: bootstrap.wh._umm
    method_2651(): number {
        return this.field_3101;
    }

    // 831 obf: bootstrap.wh._umn
    method_2652(): number {
        return this.field_3102;
    }

    // 831 obf: bootstrap.wh._umo
    method_2653(): boolean {
        return this.field_3103;
    }

    // 831 obf: bootstrap.wh._umq
    method_2654(): number {
        return this.field_3104;
    }

    // 831 obf: bootstrap.wh._umr
    method_2655(): number {
        return this.field_3105;
    }

    // 831 obf: bootstrap.wh.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.method_1983(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('785 ' + this.myID + '785 ' + var2 + '785 ' + var1);
            }
            var1 = var2;
        }
    }

    // 831 obf: bootstrap.wh._zb
    method_1983(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_241();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_3073![arg1 - 30] = arg0.method_241();
        } else if (arg1 === 39) {
            this.field_3085 = arg0.method_225() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.method_226();
                this.recol_d[var4] = arg0.method_226();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.retex_s = new Array<number>(var5);
            this.retex_d = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retex_s[var6] = arg0.method_227();
                this.retex_d[var6] = arg0.method_227();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.recolourPalette = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.recolourPalette[var8] = arg0.method_225();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.method_226();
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
            const var14 = arg0.method_226();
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
            this.field_3098 = false;
        } else if (arg1 === 95) {
            this.field_3075 = arg0.method_226();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.method_226();
            } else {
                this.resize[1] = arg0.method_226();
            }
        } else if (arg1 === 99) {
            this.field_3091 = true;
        } else if (arg1 === 100) {
            this.field_3084 = arg0.method_225() + 64;
        } else if (arg1 === 101) {
            this.field_3085 = arg0.method_225() * 5;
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
                    this.headicon_subid[var23] = arg0.method_235();
                }
            }
        } else if (arg1 === 103) {
            this.field_2270 = arg0.method_226();
        } else if (arg1 === 106 || arg1 === 118) {
            this.multivarbit = arg0.method_226();
            if (this.multivarbit === 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_226();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var24 = -1;
            if (arg1 === 118) {
                var24 = arg0.method_226();
                if (var24 === 65535) {
                    var24 = -1;
                }
            }
            const var25 = arg0.g1();
            this.multinpc = new Array<number>(var25 + 2);
            for (let var26 = 0; var26 <= var25; var26++) {
                this.multinpc[var26] = arg0.method_226();
                if (this.multinpc[var26] === 65535) {
                    this.multinpc[var26] = -1;
                }
            }
            this.multinpc[var25 + 1] = var24;
        } else if (arg1 === 107) {
            this.field_2456 = false;
        } else if (arg1 === 109) {
            this.field_2294 = false;
        } else if (arg1 === 111) {
            this.field_3094 = false;
        } else if (arg1 === 113) {
            arg0.method_226();
            arg0.method_226();
        } else if (arg1 === 114) {
            arg0.method_225();
            arg0.method_225();
        } else if (arg1 === 119) {
            this.field_3095 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3079 = new Array<Float32Array>(this.models!.length);
            const var27 = arg0.g1();
            for (let var28 = 0; var28 < var27; var28++) {
                const var29 = arg0.g1();
                this.field_3079[var29] = vec3.create();
                this.field_3079[var29][0] = arg0.method_225();
                this.field_3079[var29][1] = arg0.method_225();
                this.field_3079[var29][2] = arg0.method_225();
            }
        } else if (arg1 === 123) {
            this.field_3074 = arg0.method_226();
        } else if (arg1 === 125) {
            this.field_3096 = arg0.method_225();
        } else if (arg1 === 127) {
            this.field_3090 = arg0.method_226();
        } else if (arg1 === 128) {
            this.field_3097 = arg0.g1();
        } else if (arg1 === 134) {
            this.bgsound_ready = arg0.method_226();
            if (this.bgsound_ready === 65535) {
                this.bgsound_ready = -1;
            }
            this.bgsound_crawl = arg0.method_226();
            if (this.bgsound_crawl === 65535) {
                this.bgsound_crawl = -1;
            }
            this.bgsound_walk = arg0.method_226();
            if (this.bgsound_walk === 65535) {
                this.bgsound_walk = -1;
            }
            this.bgsound_run = arg0.method_226();
            if (this.bgsound_run === 65535) {
                this.bgsound_run = -1;
            }
            this.field_3100 = arg0.g1();
        } else if (arg1 === 137) {
            this.attackcursor = arg0.method_226();
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6002);
                for (let var30 = 0; var30 < field_6002; var30++) {
                    this.groundCursors[var30] = -1;
                }
            }
            this.groundCursors[1] = this.attackcursor;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_3107 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.field_3102 = arg0.g1();
        } else if (arg1 === 141) {
            this.field_3093 = true;
        } else if (arg1 === 142) {
            this.field_3099 = arg0.method_226();
        } else if (arg1 === 143) {
            this.field_3092 = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_3073![arg1 - 150] = arg0.method_241();
            if (!this.myList.method_2619()) {
                this.field_3073![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.field_3080 = arg0.method_225();
            this.field_3081 = arg0.method_225();
            this.field_3082 = arg0.method_225();
            this.field_3083 = arg0.method_225();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Array<number>(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_226();
            }
        } else if (arg1 === 162) {
            this.field_3103 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.field_3104 = arg0.method_226();
            this.field_3105 = arg0.method_226();
        } else if (arg1 === 165) {
            this.field_3088 = arg0.g1();
        } else if (arg1 === 168) {
            this.field_3101 = arg0.g1();
        } else if (arg1 === 169) {
            this.field_3086 = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6002);
                for (let var33 = 0; var33 < field_6002; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 170] = arg0.method_226();
        } else if (arg1 === 178) {
            this.field_3076 = false;
        } else if (arg1 === 179) {
            this.field_3089 = AABB({
                field_1498: arg0
            });
        } else if (arg1 === 180) {
            this.field_3087 = (arg0.g1() * 1e3) / 50;
        } else if (arg1 === 181) {
            this.field_3077 = arg0.method_226();
            this.field_3078 = arg0.g1();
        } else if (arg1 === 182) {
            this.field_3106 = true;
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
        }
    }

    // 831 obf: bootstrap.wh._bjc
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.myList.method_2620() === ModeGame.field_385) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 831 obf: bootstrap.wh._una
    method_2656(): boolean {
        return this.multinpc !== null;
    }

    // 831 obf: bootstrap.wh._unb
    method_2657(): boolean {
        return this.field_3106;
    }

    // 831 obf: bootstrap.wh._und
    method_2658(): NPCType | null | undefined {
        if (this.multinpc === null || this.myList.method_1997() === null) {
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

    // 831 obf: bootstrap.wh._unf
    method_2659(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 831 obf: bootstrap._ghq
            method_2233: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2233() * Math.pow(2, 16);
        }
        const var2 = this.myList.method_2621();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4: BuildNPCMain = this.myList.method_2622().find(var1) as BuildNPCMain;
            if (var4 === null) {
                if ((this.myList.method_2622() as { find: (arg0: number) => unknown } & { getRemaining: () => number }).getRemaining() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_1968(var4)) {
                        (
                            this.myList.method_2622() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildNPCMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.method_1202();
                if (!(var5 as { field_2441: unknown }).field_2441) {
                    return null;
                } else if (!(var5 as { field_2445: unknown }).field_2445) {
                    (this.myList.method_2622() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var1);
                    return null;
                } else {
                    const var6 = var4.method_1995();
                    let var7:
                        | {
                              // 831 obf: bootstrap._of
                              sourceModel: Model;
                              // 831 obf: bootstrap._oe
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
                                  // 831 obf: bootstrap._of
                                  sourceModel: Model;
                                  // 831 obf: bootstrap._oe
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
                    (this.myList.method_2622() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var1);
                    var4.method_1994();
                    if (var7 !== undefined) {
                        ((var7 as { renderModel: { method_446: unknown } }).renderModel.method_446 as () => void)();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 831 obf: bootstrap.wh._klj
    method_1586(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._ghq
            method_2233: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_2658();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1586(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2659(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 831 obf: bootstrap.wh._ojt
    method_1736(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 831 obf: bootstrap._hdv
            method_1968: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 831 obf: bootstrap._ghq
            method_2233: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_2658();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1736(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2659(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 831 obf: bootstrap.wh._kln
    method_1588(arg0?: class_95): Model | null | undefined;

    // 831 obf: bootstrap.wh._kln
    method_1588(arg0?: class_95) {
        if (this.multinpc !== null) {
            const var1 = this.method_2658();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1588(arg0);
        }
        if (this.headmodel === null && (arg0 === undefined || arg0.method_2612() === undefined)) {
            return undefined;
        }
        return this.method_1056(
            this.myList.method_2623() as {
                // 831 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 831 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.headmodel,
            arg0
        );
    }

    // 831 obf: bootstrap.wh._ojx
    method_1737(arg0: typeof RT7Core | undefined, arg1?: class_95): ModelRT7 | null | undefined;

    // 831 obf: bootstrap.wh._ojx
    method_1737(arg0: typeof RT7Core | undefined, arg1?: class_95) {
        if (this.multinpc !== null) {
            const var1 = this.method_2658();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1737(arg0, arg1);
        }
        if (this.headmodel === null && (arg1 === undefined || arg1.method_2612() === undefined)) {
            return undefined;
        }
        return this.method_2552(
            arg0,
            this.myList.method_2624(),
            this.myList.method_2623() as {
                // 831 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 831 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.headmodel,
            arg1
        );
    }

    // 831 obf: bootstrap.wh._cdx
    method_1056(
        arg0: {
            // 831 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 831 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: class_95
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_2233() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.method_2612() !== undefined) {
                var3 = arg2.method_2612() as number[] | null;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.myList.method_1583().method_834(Js5Archive.field_1063, var3![var5], 0)) {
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
                            this.myList.method_1583() as { method_834: (arg0: unknown, arg1: number, arg2: number) => unknown } & {
                                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
                            }
                        ).getFile(Js5Archive.field_1063, var3![var7], 0, Js5FetchPriority.field_1050)
                    );
                    if (var6[var7].method_1573() < 13) {
                        var6[var7].method_1576(MapConstants.field_913);
                    }
                    if (this.field_3079 !== undefined && this.field_3079[var7] !== undefined) {
                        var6[var7].translate(this.field_3079[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.method_339() !== undefined) {
                    (var2 as { method_1578: (arg0: unknown[], arg1: unknown) => void }).method_1578(this.recol_s, arg2.method_339());
                } else if (this.recolourPalette !== null) {
                    throw new Error('786 ');
                } else if (this.recol_d !== null) {
                    (var2 as { method_1578: (arg0: unknown[], arg1: unknown[]) => void }).method_1578(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                if (arg2 !== undefined && arg2.method_340() !== undefined) {
                    (var2 as { method_1580: (arg0: unknown[], arg1: unknown) => void }).method_1580(this.retex_s, arg2.method_340());
                } else if (this.retex_d !== null) {
                    (var2 as { method_1580: (arg0: unknown[], arg1: unknown[]) => void }).method_1580(this.retex_s, this.retex_d);
                }
            }
            if (this.field_3084 !== undefined) {
                (var2 as { method_1581: (arg0: number) => void }).method_1581(this.field_3084);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 831 obf: bootstrap.wh._lga
    method_2552(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 831 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 831 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: class_95
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2233() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_1056(arg2, arg3, arg4);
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

    // 831 obf: bootstrap.wh.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.wh._hcz
    method_2159(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
