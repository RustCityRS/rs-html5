import type { class_62 } from '../../../../unidentified/class_62';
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

// 780 obf: bootstrap.blm.b
const field_5409 = true;
// 780 obf: bootstrap.blm.a
const field_5410 = 6;

// 780 obf: bootstrap.blm
export class NPCType {
    // 780 obf: bootstrap.blm._gx
    readonly field_2127: {
        method_1918: () => unknown;
        method_2166: () => unknown;
        method_1919: () => unknown;
        method_1920: () => { method_1921: (arg0: number) => unknown };
        list: (arg0: number) => NPCType | null;
        method_2167: () => {
            find: (arg0: number) => unknown;
            put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
        };
        method_2168: () => { find: (arg0: number) => unknown };
        method_2169: () => unknown;
        method_2170: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };
        method_1983: () => { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown };
    };
    // 780 obf: bootstrap.blm._gv
    readonly myID: number;
    // 780 obf: bootstrap.blm._syk
    readonly field_2589: (string | null)[] | null;
    // 780 obf: bootstrap.blm.name
    name: string;
    // 780 obf: bootstrap.blm._bff
    readonly members: boolean;
    // 780 obf: bootstrap.blm._knk
    field_2591: number[] | null;
    // 780 obf: bootstrap.blm._syl
    private field_2790: number;
    // 780 obf: bootstrap.blm._qq
    field_2592: number[] | null;
    // 780 obf: bootstrap.blm._syn
    private field_2791: number;
    // 780 obf: bootstrap.blm.icon
    icon: number;
    // 780 obf: bootstrap.blm._nre
    field_2792: number;
    // 780 obf: bootstrap.blm._syo
    private reprioritiseattackop: number;
    // 780 obf: bootstrap.blm._nmy
    field_2793: number;
    // 780 obf: bootstrap.blm.params
    params: Record<number, string | number> | null;
    // 780 obf: bootstrap.blm._knp
    field_2609: boolean;
    // 780 obf: bootstrap.blm._syq
    private models: number[] | null;
    // 780 obf: bootstrap.blm._syr
    private field_2794: number[] | null;
    // 780 obf: bootstrap.blm._sys
    private field_2795: Float32Array[] | undefined;
    // 780 obf: bootstrap.blm._iqu
    recol_s: number[] | null;
    // 780 obf: bootstrap.blm._gat
    recol_d: number[] | null;
    // 780 obf: bootstrap.blm._kod
    field_2595: number[] | null;
    // 780 obf: bootstrap.blm._koe
    field_2596: number[] | null;
    // 780 obf: bootstrap.blm._kog
    field_2597: number[] | null;
    // 780 obf: bootstrap.blm._koi
    field_2598: number[] | null;
    // 780 obf: bootstrap.blm._kok
    field_2599: number[] | null;
    // 780 obf: bootstrap.blm._tbx
    field_2600: unknown;
    // 780 obf: bootstrap.blm._tby
    field_2601: unknown;
    // 780 obf: bootstrap.blm._tca
    field_2602: unknown;
    // 780 obf: bootstrap.blm._syt
    field_2603: number;
    // 780 obf: bootstrap.blm.resize
    resize: Float32Array | null;
    // 780 obf: bootstrap.blm._kon
    field_2605: number;
    // 780 obf: bootstrap.blm._koo
    field_2606: number;
    // 780 obf: bootstrap.blm._syu
    field_2604: boolean;
    // 780 obf: bootstrap.blm._kom
    field_2703: number;
    // 780 obf: bootstrap.blm._syw
    field_2612: AABB | null;
    // 780 obf: bootstrap.blm._syx
    private field_2796: number;
    // 780 obf: bootstrap.blm._bnk
    tileUnit: number;
    // 780 obf: bootstrap.blm._syz
    private field_2797: boolean;
    // 780 obf: bootstrap.blm._sza
    private field_2798: boolean;
    // 780 obf: bootstrap.blm._szb
    private field_2799: boolean;
    // 780 obf: bootstrap.blm._szd
    field_2800: number;
    // 780 obf: bootstrap.blm._gvd
    field_2207: boolean;
    // 780 obf: bootstrap.blm._szf
    field_2801: boolean;
    // 780 obf: bootstrap.blm._nrf
    field_2802: boolean;
    // 780 obf: bootstrap.blm._szg
    field_2803: number;
    // 780 obf: bootstrap.blm._szh
    field_2804: number;
    // 780 obf: bootstrap.blm._szj
    field_2805: number;
    // 780 obf: bootstrap.blm._szk
    private field_2806: boolean;
    // 780 obf: bootstrap.blm._szl
    field_2627: number;
    // 780 obf: bootstrap.blm._szn
    private field_2807: number[] | null;
    // 780 obf: bootstrap.blm._szo
    field_2633: number;
    // 780 obf: bootstrap.blm._szp
    field_2634: number;
    // 780 obf: bootstrap.blm._szr
    private field_2808: number;
    // 780 obf: bootstrap.blm._szs
    private field_2809: number;
    // 780 obf: bootstrap.blm._szu
    private field_2810: number;
    // 780 obf: bootstrap.blm._szw
    private field_2811: number;
    // 780 obf: bootstrap.blm._szy
    field_2635: number;
    // 780 obf: bootstrap.blm._taa
    field_2636: number;
    // 780 obf: bootstrap.blm._tac
    field_2637: number;
    // 780 obf: bootstrap.blm._tae
    private field_2812: boolean;
    // 780 obf: bootstrap.blm._tah
    field_2639: number;
    // 780 obf: bootstrap.blm._tai
    field_2640: number;
    // 780 obf: bootstrap.blm._tbw
    field_2813!: number;
    // 780 obf: bootstrap.blm._nrd
    field_2814!: number;

    // 780 obf: bootstrap.blm.<init>
    constructor(
        arg0: number,
        arg1: {
            // 780 obf: bootstrap._pu
            method_1918: () => unknown;

            // 780 obf: bootstrap._vjs
            method_2166: () => unknown;

            // 780 obf: bootstrap._pz
            method_1919: () => unknown;

            // 780 obf: bootstrap._pw
            method_1920: () => { method_1921: (arg0: number) => unknown };

            // 780 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 780 obf: bootstrap._vjm
            method_2167: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 780 obf: bootstrap._vjn
            method_2168: () => { find: (arg0: number) => unknown };

            // 780 obf: bootstrap._vjq
            method_2169: () => unknown;

            // 780 obf: bootstrap._vjo
            method_2170: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 780 obf: bootstrap._qt
            method_1983: () => { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2: (string | null)[] | null
    );
    // 780 obf: bootstrap.blm.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 780 obf: bootstrap._pu
            method_1918: () => unknown;

            // 780 obf: bootstrap._vjs
            method_2166: () => unknown;

            // 780 obf: bootstrap._pz
            method_1919: () => unknown;

            // 780 obf: bootstrap._pw
            method_1920: () => { method_1921: (arg0: number) => unknown };

            // 780 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 780 obf: bootstrap._vjm
            method_2167: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 780 obf: bootstrap._vjn
            method_2168: () => { find: (arg0: number) => unknown };

            // 780 obf: bootstrap._vjq
            method_2169: () => unknown;

            // 780 obf: bootstrap._vjo
            method_2170: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 780 obf: bootstrap._qt
            method_1983: () => { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2?: (string | null)[] | null
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1379 ');
        }
        this.field_2589 = arg2;
        this.myID = arg0;
        this.field_2127 = arg1;
        this.name = 'null';
        this.members = false;
        this.field_2591 = null;
        this.field_2790 = -1;
        this.field_2592 = null;
        this.field_2791 = -1;
        this.icon = -1;
        this.field_2792 = -1;
        this.reprioritiseattackop = -1;
        this.field_2793 = -1;
        this.params = null;
        this.field_2609 = true;
        this.models = null;
        this.field_2794 = null;
        this.field_2795 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.field_2595 = null;
        this.field_2596 = null;
        this.field_2597 = null;
        this.field_2598 = null;
        this.field_2599 = null;

        this.field_2603 = 0;
        this.resize = null;
        this.field_2605 = 64;
        this.field_2606 = 0;
        this.field_2604 = true;
        this.field_2703 = 0;
        this.field_2612 = null;
        this.field_2796 = -1;
        this.tileUnit = 1;
        this.field_2797 = false;
        this.field_2798 = false;
        this.field_2799 = false;
        this.field_2800 = 32;
        this.field_2207 = true;
        this.field_2801 = true;
        this.field_2802 = true;
        this.field_2803 = 0;
        this.field_2804 = Math.PI;
        this.field_2805 = MoveSpeed.field_1504;
        this.field_2806 = true;
        this.field_2627 = -1;
        this.field_2807 = null;
        this.field_2633 = -1;
        this.field_2634 = -1;
        this.field_2808 = -1;
        this.field_2809 = -1;
        this.field_2810 = -1;
        this.field_2811 = -1;
        this.field_2635 = 0;
        this.field_2636 = 0;
        this.field_2637 = 255;
        this.field_2812 = false;
        this.field_2639 = 256;
        this.field_2640 = 256;
    }

    // 780 obf: bootstrap.blm._hc
    method_181(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.blm._taj
    method_1924(): (string | null)[] | null {
        return this.field_2589;
    }

    // 780 obf: bootstrap.blm.getName
    getName(): string {
        return this.name;
    }

    // 780 obf: bootstrap.blm._kpr
    method_1926(arg0: number): number {
        if (this.field_2591 === null) {
            return -1;
        } else {
            return this.field_2591[arg0];
        }
    }

    // 780 obf: bootstrap.blm._tak
    method_2171(): number {
        return this.reprioritiseattackop;
    }

    // 780 obf: bootstrap.blm._nnr
    method_2172(): number {
        return this.field_2793;
    }

    // 780 obf: bootstrap.blm._kpu
    method_1927(): number[] | null {
        return this.field_2592;
    }

    // 780 obf: bootstrap.blm._bhb
    method_2125(): number {
        return this.icon;
    }

    // 780 obf: bootstrap.blm._kql
    method_1932(): boolean {
        return this.field_2609;
    }

    // 780 obf: bootstrap.blm._fsx
    method_1429(): number {
        return this.field_2792;
    }

    // 780 obf: bootstrap.blm._tal
    method_1843(): number[] | null {
        return this.models;
    }

    // 780 obf: bootstrap.blm._tao
    method_2173(): number[] | null {
        return this.field_2794;
    }

    // 780 obf: bootstrap.blm._tap
    method_2174(): number {
        return this.field_2791;
    }

    // 780 obf: bootstrap.blm._tar
    method_1844(): number[] | null {
        return this.recol_s;
    }

    // 780 obf: bootstrap.blm._bev
    method_1491(): number[] | null {
        return this.recol_d;
    }

    // 780 obf: bootstrap.blm._tas
    method_2175(): number[] | null {
        return this.field_2596;
    }

    // 780 obf: bootstrap.blm._jxk
    method_1845(): number[] | null {
        return this.field_2597;
    }

    // 780 obf: bootstrap.blm._bex
    method_1492(): number[] | null {
        return this.field_2598;
    }

    // 780 obf: bootstrap.blm._tat
    method_2176(): number[] | null {
        return this.field_2599;
    }

    // 780 obf: bootstrap.blm._jwc
    method_1846(): Float32Array | null {
        return this.resize;
    }

    // 780 obf: bootstrap.blm._tau
    method_1847(): number {
        return this.field_2605;
    }

    // 780 obf: bootstrap.blm._taw
    method_2177(): number {
        return this.field_2703;
    }

    // 780 obf: bootstrap.blm._tay
    method_1933(): AABB | null {
        return this.field_2612;
    }

    // 780 obf: bootstrap.blm._tba
    method_2178(): number {
        return this.field_2796;
    }

    // 780 obf: bootstrap.blm._tbc
    method_2179(): number {
        return this.tileUnit;
    }

    // 780 obf: bootstrap.blm._tbd
    method_2180(): number {
        return this.field_2800;
    }

    // 780 obf: bootstrap.blm._evz
    method_1936(): boolean {
        return this.field_2207;
    }

    // 780 obf: bootstrap.blm._tbe
    method_2181(): boolean {
        return this.field_2799;
    }

    // 780 obf: bootstrap.blm._tbf
    method_2182(): boolean {
        return this.field_2797;
    }

    // 780 obf: bootstrap.blm._tbg
    method_2183(): boolean {
        return this.field_2798;
    }

    // 780 obf: bootstrap.blm._sle
    method_2158(): boolean {
        return this.field_2806;
    }

    // 780 obf: bootstrap.blm._tbh
    method_1941(): number {
        return this.field_2627;
    }

    // 780 obf: bootstrap.blm._tbi
    method_2184(): number {
        return this.field_2808;
    }

    // 780 obf: bootstrap.blm._tbk
    method_2185(): number {
        return this.field_2809;
    }

    // 780 obf: bootstrap.blm._tbl
    method_2186(): number {
        return this.field_2810;
    }

    // 780 obf: bootstrap.blm._tbm
    method_2187(): number {
        return this.field_2811;
    }

    // 780 obf: bootstrap.blm._tbn
    method_1947(): number {
        return this.field_2635;
    }

    // 780 obf: bootstrap.blm._tbp
    method_1948(): number {
        return this.field_2636;
    }

    // 780 obf: bootstrap.blm._tbq
    method_1949(): number {
        return this.field_2637;
    }

    // 780 obf: bootstrap.blm._tbr
    method_1950(): boolean {
        return this.field_2812;
    }

    // 780 obf: bootstrap.blm._tbs
    method_1952(): number {
        return this.field_2639;
    }

    // 780 obf: bootstrap.blm._tbu
    method_1953(): number {
        return this.field_2640;
    }

    // 780 obf: bootstrap.blm.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.method_1802(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('1380 ' + this.myID + '1380 ' + var2 + '1380 ' + var1);
            }
            var1 = var2;
        }
    }

    // 780 obf: bootstrap.blm._ye
    method_1802(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_315();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2589![arg1 - 30] = arg0.method_315();
        } else if (arg1 === 39) {
            this.field_2606 = arg0.method_70() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.method_69();
                this.recol_d[var4] = arg0.method_69();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.field_2597 = new Array<number>(var5);
            this.field_2598 = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.field_2597[var6] = arg0.method_302();
                this.field_2598[var6] = arg0.method_302();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.field_2595 = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.field_2595[var8] = arg0.method_70();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.method_69();
            let var10 = 0;
            for (let var11 = var9; var11 > 0; var11 = var11 >> 1) {
                var10++;
            }
            this.field_2596 = new Array<number>(var10);
            let var12 = 0;
            for (let var13 = 0; var13 < var10; var13++) {
                if ((var9 & (1 << var13)) > 0) {
                    this.field_2596[var13] = var12++;
                } else {
                    this.field_2596[var13] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var14 = arg0.method_69();
            let var15 = 0;
            for (let var16 = var14; var16 > 0; var16 = var16 >> 1) {
                var15++;
            }
            this.field_2599 = new Array<number>(var15);
            let var17 = 0;
            for (let var18 = 0; var18 < var15; var18++) {
                if ((var14 & (1 << var18)) > 0) {
                    this.field_2599[var18] = var17++;
                } else {
                    this.field_2599[var18] = -1;
                }
            }
        } else if (arg1 === 60) {
            this.field_2813 = arg0.g1();
            this.field_2794 = new Array<number>(var1 as typeof var1 & number);
            for (let var19 = 0; var19 < this.field_2813; var19++) {
                this.field_2794[var19] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 93) {
            this.field_2806 = false;
        } else if (arg1 === 95) {
            this.field_2793 = arg0.method_69();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.method_69();
            } else {
                this.resize[1] = arg0.method_69();
            }
        } else if (arg1 === 99) {
            this.field_2797 = true;
        } else if (arg1 === 100) {
            this.field_2605 = arg0.method_70() + 64;
        } else if (arg1 === 101) {
            this.field_2606 = arg0.method_70() * 5;
        } else if (arg1 === 102) {
            this.field_2791 = arg0.method_69();
        } else if (arg1 === 103) {
            this.field_2800 = arg0.method_69();
        } else if (arg1 === 106 || arg1 === 118) {
            this.field_2634 = arg0.method_69();
            if (this.field_2634 === 65535) {
                this.field_2634 = -1;
            }
            this.field_2633 = arg0.method_69();
            if (this.field_2633 === 65535) {
                this.field_2633 = -1;
            }
            let var20 = -1;
            if (arg1 === 118) {
                var20 = arg0.method_69();
                if (var20 === 65535) {
                    var20 = -1;
                }
            }
            const var21 = arg0.g1();
            this.field_2807 = new Array<number>(var21 + 2);
            for (let var22 = 0; var22 <= var21; var22++) {
                this.field_2807[var22] = arg0.method_69();
                if (this.field_2807[var22] === 65535) {
                    this.field_2807[var22] = -1;
                }
            }
            this.field_2807[var21 + 1] = var20;
        } else if (arg1 === 107) {
            this.field_2207 = false;
        } else if (arg1 === 109) {
            this.field_2801 = false;
        } else if (arg1 === 111) {
            this.field_2802 = false;
        } else if (arg1 === 113) {
            arg0.method_69();
            arg0.method_69();
        } else if (arg1 === 114) {
            arg0.method_70();
            arg0.method_70();
        } else if (arg1 === 119) {
            this.field_2803 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_2795 = new Array<Float32Array>(this.models!.length);
            const var23 = arg0.g1();
            for (let var24 = 0; var24 < var23; var24++) {
                const var25 = arg0.g1();
                this.field_2795[var25] = vec3.create();
                this.field_2795[var25][0] = arg0.method_70();
                this.field_2795[var25][1] = arg0.method_70();
                this.field_2795[var25][2] = arg0.method_70();
            }
        } else if (arg1 === 123) {
            this.field_2792 = arg0.method_69();
        } else if (arg1 === 125) {
            this.field_2804 = arg0.method_70();
        } else if (arg1 === 127) {
            this.field_2796 = arg0.method_69();
        } else if (arg1 === 128) {
            this.field_2805 = arg0.g1();
        } else if (arg1 === 134) {
            this.field_2808 = arg0.method_69();
            if (this.field_2808 === 65535) {
                this.field_2808 = -1;
            }
            this.field_2809 = arg0.method_69();
            if (this.field_2809 === 65535) {
                this.field_2809 = -1;
            }
            this.field_2810 = arg0.method_69();
            if (this.field_2810 === 65535) {
                this.field_2810 = -1;
            }
            this.field_2811 = arg0.method_69();
            if (this.field_2811 === 65535) {
                this.field_2811 = -1;
            }
            this.field_2635 = arg0.g1();
        } else if (arg1 === 137) {
            this.field_2790 = arg0.method_69();
            if (this.field_2591 === null) {
                this.field_2591 = new Array<number>(field_5410);
                for (let var26 = 0; var26 < field_5410; var26++) {
                    this.field_2591[var26] = -1;
                }
            }
            this.field_2591[1] = this.field_2790;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_2814 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.field_2637 = arg0.g1();
        } else if (arg1 === 141) {
            this.field_2799 = true;
        } else if (arg1 === 142) {
            this.field_2627 = arg0.method_69();
        } else if (arg1 === 143) {
            this.field_2798 = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2589![arg1 - 150] = arg0.method_315();
            if (!this.field_2127.method_1918()) {
                this.field_2589![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.field_2600 = arg0.method_70();
            this.field_2601 = arg0.method_70();
            this.field_2602 = arg0.method_70();
            this.field_2603 = arg0.method_70();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var27 = arg0.g1();
            this.field_2592 = new Array<number>(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                this.field_2592[var28] = arg0.method_69();
            }
        } else if (arg1 === 162) {
            this.field_2812 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.field_2639 = arg0.method_69();
            this.field_2640 = arg0.method_69();
        } else if (arg1 === 165) {
            this.field_2703 = arg0.g1();
        } else if (arg1 === 168) {
            this.field_2636 = arg0.g1();
        } else if (arg1 === 169) {
            this.field_2604 = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.field_2591 === null) {
                this.field_2591 = new Array<number>(field_5410);
                for (let var29 = 0; var29 < field_5410; var29++) {
                    this.field_2591[var29] = -1;
                }
            }
            this.field_2591[arg1 - 170] = arg0.method_69();
        } else if (arg1 === 178) {
            this.field_2609 = false;
        } else if (arg1 === 179) {
            this.field_2612 = AABB({
                field_1126: arg0
            });
        } else if (arg1 === 249) {
            const var30 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var31 = 0; var31 < var30; var31++) {
                const var32 = arg0.g1() === 1;
                const var33 = arg0.g3();
                if (var32) {
                    this.params[var33] = arg0.method_315();
                } else {
                    this.params[var33] = arg0.g4s();
                }
            }
        }
    }

    // 780 obf: bootstrap.blm._bii
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.field_2127.method_2166() === ModeGame.field_707) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 780 obf: bootstrap.blm._tcd
    method_2188(): boolean {
        return this.field_2807 !== null;
    }

    // 780 obf: bootstrap.blm._tce
    method_2189(): NPCType | null | undefined {
        if (this.field_2807 === null || this.field_2127.method_1919() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_2634 !== -1) {
            const var2 = this.field_2127.method_1920().method_1921(this.field_2634);
            if (var2 !== null) {
                var1 = (this.field_2127.method_1919() as { method_1974: (arg0: {} | undefined) => number }).method_1974(var2);
            }
        } else if (this.field_2633 !== -1) {
            const var3 = (
                this.field_2127.method_1920() as { method_1921: (arg0: number) => unknown } & {
                    method_1975: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1975(VarDomainType.field_1440, this.field_2633);
            if (var3 !== null) {
                var1 = (this.field_2127.method_1919() as { method_1976: (arg0: unknown) => number }).method_1976(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_2807.length - 1) {
            const var4 = this.field_2807[this.field_2807.length - 1];
            if (var4 !== -1) {
                return this.field_2127.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_2807[var1] === -1) {
            return undefined;
        }
        return this.field_2127.list(this.field_2807[var1]);
    }

    // 780 obf: bootstrap.blm._tcg
    method_2190(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 780 obf: bootstrap._gap
            method_1489: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_1489() * Math.pow(2, 16);
        }
        const var2 = this.field_2127.method_2167();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4: BuildNPCMain = this.field_2127.method_2168().find(var1) as BuildNPCMain;
            if (var4 === null) {
                if ((this.field_2127.method_2168() as { find: (arg0: number) => unknown } & { method_282: () => number }).method_282() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_1778(var4)) {
                        (
                            this.field_2127.method_2168() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildNPCMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.method_1771();
                if (!(var5 as { field_2181: unknown }).field_2181) {
                    return null;
                } else if (!(var5 as { field_2185: unknown }).field_2185) {
                    (this.field_2127.method_2168() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(
                        var1
                    );
                    return null;
                } else {
                    const var6 = var4.method_1792();
                    let var7:
                        | {
                              // 780 obf: bootstrap._nc
                              sourceModel: Model;
                              // 780 obf: bootstrap._mz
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
                                  // 780 obf: bootstrap._nc
                                  sourceModel: Model;
                                  // 780 obf: bootstrap._mz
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
                    (this.field_2127.method_2168() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(
                        var1
                    );
                    var4.method_1788();
                    if (var7 !== undefined) {
                        ((var7 as { renderModel: { method_617: unknown } }).renderModel.method_617 as () => void)();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 780 obf: bootstrap.blm._jxo
    method_2038(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._gap
            method_1489: () => number;
        }
    ): null | undefined {
        if (this.field_2807 !== null) {
            const var1 = this.method_2189();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2038(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2190(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 780 obf: bootstrap.blm._nos
    method_2064(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 780 obf: bootstrap._gvr
            method_1778: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 780 obf: bootstrap._gap
            method_1489: () => number;
        }
    ): null | undefined {
        if (this.field_2807 !== null) {
            const var1 = this.method_2189();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2064(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2190(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 780 obf: bootstrap.blm._jxr
    method_2040(arg0?: class_62): Model | null | undefined;

    // 780 obf: bootstrap.blm._jxr
    method_2040(arg0?: class_62) {
        if (this.field_2807 !== null) {
            const var1 = this.method_2189();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2040(arg0);
        }
        if (this.field_2794 === null && (arg0 === undefined || arg0.method_1490() === undefined)) {
            return undefined;
        }
        return this.method_887(
            this.field_2127.method_2169() as {
                // 780 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 780 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.field_2794,
            arg0
        );
    }

    // 780 obf: bootstrap.blm._nou
    method_2065(arg0: typeof RT7Core | undefined, arg1?: class_62): ModelRT7 | null | undefined;

    // 780 obf: bootstrap.blm._nou
    method_2065(arg0: typeof RT7Core | undefined, arg1?: class_62) {
        if (this.field_2807 !== null) {
            const var1 = this.method_2189();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2065(arg0, arg1);
        }
        if (this.field_2794 === null && (arg1 === undefined || arg1.method_1490() === undefined)) {
            return undefined;
        }
        return this.method_1483(
            arg0,
            this.field_2127.method_2170(),
            this.field_2127.method_2169() as {
                // 780 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 780 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.field_2794,
            arg1
        );
    }

    // 780 obf: bootstrap.blm._ccz
    method_887(
        arg0: {
            // 780 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 780 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: class_62
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_1489() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.method_1490() !== undefined) {
                var3 = arg2.method_1490() as number[] | null;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.field_2127.method_1983().method_539(Js5Archive.field_876, var3![var5], 0)) {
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
                            this.field_2127.method_1983() as { method_539: (arg0: unknown, arg1: number, arg2: number) => unknown } & {
                                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
                            }
                        ).getFile(Js5Archive.field_876, var3![var7], 0, Js5FetchPriority.field_574)
                    );
                    if (var6[var7].method_1900() < 13) {
                        var6[var7].method_1904(MapConstants.field_938);
                    }
                    if (this.field_2795 !== undefined && this.field_2795[var7] !== undefined) {
                        var6[var7].translate(this.field_2795[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.method_1491() !== undefined) {
                    (var2 as { method_1906: (arg0: unknown[], arg1: unknown) => void }).method_1906(this.recol_s, arg2.method_1491());
                } else if (this.field_2595 !== null) {
                    throw new Error('1381 ');
                } else if (this.recol_d !== null) {
                    (var2 as { method_1906: (arg0: unknown[], arg1: unknown[]) => void }).method_1906(this.recol_s, this.recol_d);
                }
            }
            if (this.field_2597 !== null) {
                if (arg2 !== undefined && arg2.method_1492() !== undefined) {
                    (var2 as { method_1908: (arg0: unknown[], arg1: unknown) => void }).method_1908(this.field_2597, arg2.method_1492());
                } else if (this.field_2598 !== null) {
                    (var2 as { method_1908: (arg0: unknown[], arg1: unknown[]) => void }).method_1908(this.field_2597, this.field_2598);
                }
            }
            if (this.field_2605 !== undefined) {
                (var2 as { method_1909: (arg0: number) => void }).method_1909(this.field_2605);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 780 obf: bootstrap.blm._krl
    method_1483(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 780 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 780 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: class_62
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_1489() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_887(arg2, arg3, arg4);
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

    // 780 obf: bootstrap.blm.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.blm._guv
    method_1805(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
