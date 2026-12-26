import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { NPCTypeList } from './NPCTypeList';
import type { class_29 } from '../../../../unidentified/class_29';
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

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.bnf.b
const field_5715 = true;
// 854 obf: bootstrap.bnf.a
const field_5716 = 6;

// 854 obf: bootstrap.bnf
export class NPCType {
    // 854 obf: bootstrap.bnf._hj
    readonly myList: NPCTypeList;
    // 854 obf: bootstrap.bnf._hh
    readonly myID: number;
    // 854 obf: bootstrap.bnf._uln
    readonly field_2208: (string | null)[] | null;
    // 854 obf: bootstrap.bnf.name
    name: string;
    // 854 obf: bootstrap.bnf._bfb
    readonly members: boolean;
    // 854 obf: bootstrap.bnf._kzt
    groundCursors: number[] | null;
    // 854 obf: bootstrap.bnf._ulp
    private attackcursor: number;
    // 854 obf: bootstrap.bnf._re
    quest: number[] | null;
    // 854 obf: bootstrap.bnf._ulq
    headicon_id: number[] | undefined;
    // 854 obf: bootstrap.bnf._uls
    headicon_subid: number[] | undefined;
    // 854 obf: bootstrap.bnf.icon
    icon: number;
    // 854 obf: bootstrap.bnf._olo
    field_2209: number;
    // 854 obf: bootstrap.bnf._ult
    private reprioritiseattackop: number;
    // 854 obf: bootstrap.bnf._ohc
    field_2210: number;
    // 854 obf: bootstrap.bnf.params
    params: Record<number, string | number> | null;
    // 854 obf: bootstrap.bnf._kzz
    field_2211: boolean;
    // 854 obf: bootstrap.bnf._ulu
    private field_2212: number;
    // 854 obf: bootstrap.bnf._ulw
    private field_2213: number;
    // 854 obf: bootstrap.bnf._uly
    private models: number[] | null;
    // 854 obf: bootstrap.bnf._ulz
    private headmodel: number[] | null;
    // 854 obf: bootstrap.bnf._uma
    private field_2214: Float32Array[] | undefined;
    // 854 obf: bootstrap.bnf._jbq
    recol_s: number[] | null;
    // 854 obf: bootstrap.bnf._gfu
    recol_d: number[] | null;
    // 854 obf: bootstrap.bnf._lan
    recolourPalette: number[] | null;
    // 854 obf: bootstrap.bnf._lap
    recolindex: number[] | null;
    // 854 obf: bootstrap.bnf._laq
    retex_s: number[] | null;
    // 854 obf: bootstrap.bnf._las
    retex_d: number[] | null;
    // 854 obf: bootstrap.bnf._lat
    retexindex: number[] | null;
    // 854 obf: bootstrap.bnf._upp
    field_2215: unknown;
    // 854 obf: bootstrap.bnf._upq
    field_2216: unknown;
    // 854 obf: bootstrap.bnf._ups
    field_2217: unknown;
    // 854 obf: bootstrap.bnf._umc
    field_2218: number;
    // 854 obf: bootstrap.bnf.resize
    resize: Float32Array | null;
    // 854 obf: bootstrap.bnf._law
    field_2219: number;
    // 854 obf: bootstrap.bnf._lay
    field_2220: number;
    // 854 obf: bootstrap.bnf._umd
    field_2221: boolean;
    // 854 obf: bootstrap.bnf._ume
    private field_2222: number;
    // 854 obf: bootstrap.bnf._lau
    field_2223: number;
    // 854 obf: bootstrap.bnf._umg
    field_2224: AABB | null;
    // 854 obf: bootstrap.bnf._umi
    private field_2225: number;
    // 854 obf: bootstrap.bnf._bnn
    tileUnit: number;
    // 854 obf: bootstrap.bnf._umj
    private field_2226: boolean;
    // 854 obf: bootstrap.bnf._uml
    private field_2227: boolean;
    // 854 obf: bootstrap.bnf._umn
    private field_2228: boolean;
    // 854 obf: bootstrap.bnf._umo
    field_2229: number;
    // 854 obf: bootstrap.bnf._hbg
    field_1746: boolean;
    // 854 obf: bootstrap.bnf._umq
    walksmoothing: boolean;
    // 854 obf: bootstrap.bnf._olp
    field_2230: boolean;
    // 854 obf: bootstrap.bnf._umr
    field_2231: number;
    // 854 obf: bootstrap.bnf._ums
    field_2232: number;
    // 854 obf: bootstrap.bnf._umu
    field_2233: number;
    // 854 obf: bootstrap.bnf._umw
    private field_2234: boolean;
    // 854 obf: bootstrap.bnf._umy
    field_2235: number;
    // 854 obf: bootstrap.bnf._umz
    private multinpc: number[] | null;
    // 854 obf: bootstrap.bnf._una
    multivar: number;
    // 854 obf: bootstrap.bnf._unc
    multivarbit: number;
    // 854 obf: bootstrap.bnf._und
    private bgsound_ready: number;
    // 854 obf: bootstrap.bnf._une
    private bgsound_crawl: number;
    // 854 obf: bootstrap.bnf._ung
    private bgsound_walk: number;
    // 854 obf: bootstrap.bnf._uni
    private bgsound_run: number;
    // 854 obf: bootstrap.bnf._unk
    field_2236: number;
    // 854 obf: bootstrap.bnf._unm
    field_2237: number;
    // 854 obf: bootstrap.bnf._uno
    field_2238: number;
    // 854 obf: bootstrap.bnf._unp
    private field_2239: boolean;
    // 854 obf: bootstrap.bnf._unq
    field_2240: number;
    // 854 obf: bootstrap.bnf._uns
    field_2241: number;
    // 854 obf: bootstrap.bnf._unt
    private field_2242: boolean;
    // 854 obf: bootstrap.bnf._upo
    headmodel_count!: number;
    // 854 obf: bootstrap.bnf._oln
    field_2243!: number;
    // 854 obf: bootstrap.bnf.<init>
    constructor(arg0: number, arg1: NPCTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1801 ');
        }
        this.field_2208 = arg2;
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
        this.field_2209 = -1;
        this.reprioritiseattackop = -1;
        this.field_2210 = -1;
        this.params = null;
        this.field_2211 = true;
        this.field_2212 = -1;
        this.field_2213 = 0;
        this.models = null;
        this.headmodel = null;
        this.field_2214 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_2218 = 0;
        this.resize = null;
        this.field_2219 = 64;
        this.field_2220 = 0;
        this.field_2221 = true;
        this.field_2222 = 0;
        this.field_2223 = 0;
        this.field_2224 = null;
        this.field_2225 = -1;
        this.tileUnit = 1;
        this.field_2226 = false;
        this.field_2227 = false;
        this.field_2228 = false;
        this.field_2229 = 32;
        this.field_1746 = true;
        this.walksmoothing = true;
        this.field_2230 = true;
        this.field_2231 = 0;
        this.field_2232 = Math.PI;
        this.field_2233 = MoveSpeed.field_2204;
        this.field_2234 = true;
        this.field_2235 = -1;
        this.multinpc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound_ready = -1;
        this.bgsound_crawl = -1;
        this.bgsound_walk = -1;
        this.bgsound_run = -1;
        this.field_2236 = 0;
        this.field_2237 = 0;
        this.field_2238 = 255;
        this.field_2239 = false;
        this.field_2240 = 256;
        this.field_2241 = 256;
        this.field_2242 = false;
    }

    // 854 obf: bootstrap.bnf._ho
    method_798(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.bnf._unu
    method_2027(): (string | null)[] | null {
        return this.field_2208;
    }

    // 854 obf: bootstrap.bnf.getName
    getName(): string {
        return this.name;
    }

    // 854 obf: bootstrap.bnf._lch
    method_2028(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 854 obf: bootstrap.bnf._unv
    method_2029(): number {
        return this.reprioritiseattackop;
    }

    // 854 obf: bootstrap.bnf._ohv
    method_2030(): number {
        return this.field_2210;
    }

    // 854 obf: bootstrap.bnf._lck
    method_2031(): number[] | null {
        return this.quest;
    }

    // 854 obf: bootstrap.bnf._bgw
    method_2032(): number {
        return this.icon;
    }

    // 854 obf: bootstrap.bnf._ldg
    method_1684(): boolean {
        return this.field_2211;
    }

    // 854 obf: bootstrap.bnf._psj
    method_2033(): number {
        return this.field_2212;
    }

    // 854 obf: bootstrap.bnf._psk
    method_2034(): number {
        return this.field_2213;
    }

    // 854 obf: bootstrap.bnf._fwt
    method_1482(): number {
        return this.field_2209;
    }

    // 854 obf: bootstrap.bnf._unx
    method_2010(): number[] | null {
        return this.models;
    }

    // 854 obf: bootstrap.bnf._uny
    method_2035(): number[] | null {
        return this.headmodel;
    }

    // 854 obf: bootstrap.bnf._unz
    method_2036(): number[] | undefined {
        return this.headicon_id;
    }

    // 854 obf: bootstrap.bnf._uoa
    method_2037(): number[] | undefined {
        return this.headicon_subid;
    }

    // 854 obf: bootstrap.bnf._uoc
    method_2011(): number[] | null {
        return this.recol_s;
    }

    // 854 obf: bootstrap.bnf._beu
    method_2008(): number[] | null {
        return this.recol_d;
    }

    // 854 obf: bootstrap.bnf._uoe
    method_2038(): number[] | null {
        return this.recolindex;
    }

    // 854 obf: bootstrap.bnf._kip
    method_2012(): number[] | null {
        return this.retex_s;
    }

    // 854 obf: bootstrap.bnf._bev
    method_2009(): number[] | null {
        return this.retex_d;
    }

    // 854 obf: bootstrap.bnf._uog
    method_2039(): number[] | null {
        return this.retexindex;
    }

    // 854 obf: bootstrap.bnf._khf
    method_2013(): Float32Array | null {
        return this.resize;
    }

    // 854 obf: bootstrap.bnf._uoi
    method_2014(): number {
        return this.field_2219;
    }

    // 854 obf: bootstrap.bnf._uoj
    method_2040(): number {
        return this.field_2223;
    }

    // 854 obf: bootstrap.bnf._uok
    method_1678(): AABB | null {
        return this.field_2224;
    }

    // 854 obf: bootstrap.bnf._uom
    method_2041(): number {
        return this.field_2222;
    }

    // 854 obf: bootstrap.bnf._uon
    method_2042(): number {
        return this.field_2225;
    }

    // 854 obf: bootstrap.bnf._uop
    method_2043(): number {
        return this.tileUnit;
    }

    // 854 obf: bootstrap.bnf._uor
    method_2044(): number {
        return this.field_2229;
    }

    // 854 obf: bootstrap.bnf._eyf
    method_1557(): boolean {
        return this.field_1746;
    }

    // 854 obf: bootstrap.bnf._uot
    method_2045(): boolean {
        return this.field_2228;
    }

    // 854 obf: bootstrap.bnf._uov
    method_2046(): boolean {
        return this.field_2226;
    }

    // 854 obf: bootstrap.bnf._uox
    method_2047(): boolean {
        return this.field_2227;
    }

    // 854 obf: bootstrap.bnf._tui
    method_2048(): boolean {
        return this.field_2234;
    }

    // 854 obf: bootstrap.bnf._uoz
    method_2049(): number {
        return this.field_2235;
    }

    // 854 obf: bootstrap.bnf._upb
    method_2050(): number {
        return this.bgsound_ready;
    }

    // 854 obf: bootstrap.bnf._upc
    method_2051(): number {
        return this.bgsound_crawl;
    }

    // 854 obf: bootstrap.bnf._upd
    method_2052(): number {
        return this.bgsound_walk;
    }

    // 854 obf: bootstrap.bnf._upf
    method_2053(): number {
        return this.bgsound_run;
    }

    // 854 obf: bootstrap.bnf._upg
    method_1690(): number {
        return this.field_2236;
    }

    // 854 obf: bootstrap.bnf._upi
    method_1691(): number {
        return this.field_2237;
    }

    // 854 obf: bootstrap.bnf._upj
    method_1689(): number {
        return this.field_2238;
    }

    // 854 obf: bootstrap.bnf._upk
    method_2054(): boolean {
        return this.field_2239;
    }

    // 854 obf: bootstrap.bnf._upl
    method_2055(): number {
        return this.field_2240;
    }

    // 854 obf: bootstrap.bnf._upm
    method_2056(): number {
        return this.field_2241;
    }

    // 854 obf: bootstrap.bnf.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.method_2057(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('1802 ' + this.myID + '1802 ' + var2 + '1802 ' + var1);
            }
            var1 = var2;
        }
    }

    // 854 obf: bootstrap.bnf._yk
    method_2057(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_111();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2208![arg1 - 30] = arg0.method_111();
        } else if (arg1 === 39) {
            this.field_2220 = arg0.method_113() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.method_112();
                this.recol_d[var4] = arg0.method_112();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.retex_s = new Array<number>(var5);
            this.retex_d = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retex_s[var6] = arg0.method_163();
                this.retex_d[var6] = arg0.method_163();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.recolourPalette = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.recolourPalette[var8] = arg0.method_113();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.method_112();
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
            const var14 = arg0.method_112();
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
            this.field_2234 = false;
        } else if (arg1 === 95) {
            this.field_2210 = arg0.method_112();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.method_112();
            } else {
                this.resize[1] = arg0.method_112();
            }
        } else if (arg1 === 99) {
            this.field_2226 = true;
        } else if (arg1 === 100) {
            this.field_2219 = arg0.method_113() + 64;
        } else if (arg1 === 101) {
            this.field_2220 = arg0.method_113() * 5;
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
                    this.headicon_subid[var23] = arg0.method_169();
                }
            }
        } else if (arg1 === 103) {
            this.field_2229 = arg0.method_112();
        } else if (arg1 === 106 || arg1 === 118) {
            this.multivarbit = arg0.method_112();
            if (this.multivarbit === 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_112();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var24 = -1;
            if (arg1 === 118) {
                var24 = arg0.method_112();
                if (var24 === 65535) {
                    var24 = -1;
                }
            }
            const var25 = arg0.g1();
            this.multinpc = new Array<number>(var25 + 2);
            for (let var26 = 0; var26 <= var25; var26++) {
                this.multinpc[var26] = arg0.method_112();
                if (this.multinpc[var26] === 65535) {
                    this.multinpc[var26] = -1;
                }
            }
            this.multinpc[var25 + 1] = var24;
        } else if (arg1 === 107) {
            this.field_1746 = false;
        } else if (arg1 === 109) {
            this.walksmoothing = false;
        } else if (arg1 === 111) {
            this.field_2230 = false;
        } else if (arg1 === 113) {
            arg0.method_112();
            arg0.method_112();
        } else if (arg1 === 114) {
            arg0.method_113();
            arg0.method_113();
        } else if (arg1 === 119) {
            this.field_2231 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_2214 = new Array<Float32Array>(this.models!.length);
            const var27 = arg0.g1();
            for (let var28 = 0; var28 < var27; var28++) {
                const var29 = arg0.g1();
                this.field_2214[var29] = vec3.create();
                this.field_2214[var29][0] = arg0.method_113();
                this.field_2214[var29][1] = arg0.method_113();
                this.field_2214[var29][2] = arg0.method_113();
            }
        } else if (arg1 === 123) {
            this.field_2209 = arg0.method_112();
        } else if (arg1 === 125) {
            this.field_2232 = arg0.method_113();
        } else if (arg1 === 127) {
            this.field_2225 = arg0.method_112();
        } else if (arg1 === 128) {
            this.field_2233 = arg0.g1();
        } else if (arg1 === 134) {
            this.bgsound_ready = arg0.method_112();
            if (this.bgsound_ready === 65535) {
                this.bgsound_ready = -1;
            }
            this.bgsound_crawl = arg0.method_112();
            if (this.bgsound_crawl === 65535) {
                this.bgsound_crawl = -1;
            }
            this.bgsound_walk = arg0.method_112();
            if (this.bgsound_walk === 65535) {
                this.bgsound_walk = -1;
            }
            this.bgsound_run = arg0.method_112();
            if (this.bgsound_run === 65535) {
                this.bgsound_run = -1;
            }
            this.field_2236 = arg0.g1();
        } else if (arg1 === 137) {
            this.attackcursor = arg0.method_112();
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_5716);
                for (let var30 = 0; var30 < field_5716; var30++) {
                    this.groundCursors[var30] = -1;
                }
            }
            this.groundCursors[1] = this.attackcursor;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_2243 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.field_2238 = arg0.g1();
        } else if (arg1 === 141) {
            this.field_2228 = true;
        } else if (arg1 === 142) {
            this.field_2235 = arg0.method_112();
        } else if (arg1 === 143) {
            this.field_2227 = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2208![arg1 - 150] = arg0.method_111();
            if (!this.myList.method_2017()) {
                this.field_2208![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.field_2215 = arg0.method_113();
            this.field_2216 = arg0.method_113();
            this.field_2217 = arg0.method_113();
            this.field_2218 = arg0.method_113();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Array<number>(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_112();
            }
        } else if (arg1 === 162) {
            this.field_2239 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.field_2240 = arg0.method_112();
            this.field_2241 = arg0.method_112();
        } else if (arg1 === 165) {
            this.field_2223 = arg0.g1();
        } else if (arg1 === 168) {
            this.field_2237 = arg0.g1();
        } else if (arg1 === 169) {
            this.field_2221 = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_5716);
                for (let var33 = 0; var33 < field_5716; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 170] = arg0.method_112();
        } else if (arg1 === 178) {
            this.field_2211 = false;
        } else if (arg1 === 179) {
            this.field_2224 = AABB({
                field_50: arg0
            });
        } else if (arg1 === 180) {
            this.field_2222 = (arg0.g1() * 1e3) / 50;
        } else if (arg1 === 181) {
            this.field_2212 = arg0.method_112();
            this.field_2213 = arg0.g1();
        } else if (arg1 === 182) {
            this.field_2242 = true;
        } else if (arg1 === 249) {
            const var34 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var35 = 0; var35 < var34; var35++) {
                const var36 = arg0.g1() === 1;
                const var37 = arg0.g3();
                if (var36) {
                    this.params[var37] = arg0.method_111();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        }
    }

    // 854 obf: bootstrap.bnf._bif
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.myList.method_2018() === ModeGame.field_1080) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 854 obf: bootstrap.bnf._upw
    method_2058(): boolean {
        return this.multinpc !== null;
    }

    // 854 obf: bootstrap.bnf._uqb
    method_2059(): boolean {
        return this.field_2242;
    }

    // 854 obf: bootstrap.bnf._uqc
    method_2060(): NPCType | null | undefined {
        if (this.multinpc === null || this.myList.method_2019() === null) {
            return this;
        }
        let var1 = -1;
        if (this.multivarbit !== -1) {
            const var2 = this.myList.method_2020().method_2021(this.multivarbit);
            if (var2 !== null) {
                var1 = (this.myList.method_2019() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var2);
            }
        } else if (this.multivar !== -1) {
            const var3 = this.myList.method_2020().method_2061(VarDomainType.field_1043, this.multivar);
            if (var3 !== null) {
                var1 = (this.myList.method_2019() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3);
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

    // 854 obf: bootstrap.bnf._uqd
    method_2062(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 854 obf: bootstrap._gfq
            method_2016: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2016() * Math.pow(2, 16);
        }
        const var2 = this.myList.method_2022();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4 = this.myList.method_2023().find(var1);
            if (var4 === null) {
                if (this.myList.method_2023().getRemaining() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_1665(var4)) {
                        this.myList.method_2023().put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.method_974();
                if (!(var5 as { field_998: unknown }).field_998) {
                    return null;
                } else if (!(var5 as { field_1002: unknown }).field_1002) {
                    this.myList.method_2023().remove(var1);
                    return null;
                } else {
                    const var6 = var4.method_988();
                    let var7: BuildModelMainResult | undefined = undefined;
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
                        var7 = { renderModel: var8 };
                        if ((var6 as typeof var6 & { sourceModel: unknown }).sourceModel !== undefined) {
                            var7.sourceModel = new (
                                Model as (new (arg0: undefined, arg1: undefined, arg2: unknown) => Model) & typeof Model
                            )(undefined, undefined, (var6 as typeof var6 & { sourceModel: unknown }).sourceModel);
                        }
                        var2.put(var7, 1, var1);
                    }
                    this.myList.method_2023().remove(var1);
                    var4.method_984();
                    if (var7 !== undefined) {
                        var7.renderModel.method_315();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 854 obf: bootstrap.bnf._kis
    method_2063(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._gfq
            method_2016: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_2060();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2063(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2062(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 854 obf: bootstrap.bnf._ojb
    method_2064(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 854 obf: bootstrap._hbs
            method_1665: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 854 obf: bootstrap._gfq
            method_2016: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_2060();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2064(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2062(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 854 obf: bootstrap.bnf._kiw
    method_2065(arg0?: class_29): Model | null | undefined;

    // 854 obf: bootstrap.bnf._kiw
    method_2065(arg0?: class_29) {
        if (this.multinpc !== null) {
            const var1 = this.method_2060();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2065(arg0);
        }
        if (this.headmodel === null && (arg0 === undefined || arg0.method_1680() === undefined)) {
            return undefined;
        }
        return this.method_875(this.myList.method_2024(), this.headmodel, arg0);
    }

    // 854 obf: bootstrap.bnf._ojf
    method_2066(arg0: typeof RT7Core | undefined, arg1?: class_29): ModelRT7 | null | undefined;

    // 854 obf: bootstrap.bnf._ojf
    method_2066(arg0: typeof RT7Core | undefined, arg1?: class_29) {
        if (this.multinpc !== null) {
            const var1 = this.method_2060();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2066(arg0, arg1);
        }
        if (this.headmodel === null && (arg1 === undefined || arg1.method_1680() === undefined)) {
            return undefined;
        }
        return this.method_2067(arg0, this.myList.method_2025(), this.myList.method_2024(), this.headmodel, arg1);
    }

    // 854 obf: bootstrap.bnf._cde
    method_875(
        arg0: {
            // 854 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 854 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: class_29
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_2016() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.method_1680() !== undefined) {
                var3 = arg2.method_1680() as number[] | null;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.myList.method_2026().method_589(Js5Archive.field_655, var3![var5], 0)) {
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
                        this.myList.method_2026().getFile(Js5Archive.field_655, var3![var7], 0, Js5FetchPriority.field_463)
                    );
                    if (var6[var7].method_1742() < 13) {
                        var6[var7].method_1745(MapConstants.field_983);
                    }
                    if (this.field_2214 !== undefined && this.field_2214[var7] !== undefined) {
                        var6[var7].translate(this.field_2214[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.method_2008() !== undefined) {
                    (var2 as { method_1747: (arg0: unknown[], arg1: unknown) => void }).method_1747(this.recol_s, arg2.method_2008());
                } else if (this.recolourPalette !== null) {
                    throw new Error('1803 ');
                } else if (this.recol_d !== null) {
                    (var2 as { method_1747: (arg0: unknown[], arg1: unknown[]) => void }).method_1747(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                if (arg2 !== undefined && arg2.method_2009() !== undefined) {
                    (var2 as { method_1749: (arg0: unknown[], arg1: unknown) => void }).method_1749(this.retex_s, arg2.method_2009());
                } else if (this.retex_d !== null) {
                    (var2 as { method_1749: (arg0: unknown[], arg1: unknown[]) => void }).method_1749(this.retex_s, this.retex_d);
                }
            }
            if (this.field_2219 !== undefined) {
                (var2 as { method_1751: (arg0: number) => void }).method_1751(this.field_2219);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 854 obf: bootstrap.bnf._lem
    method_2067(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 854 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 854 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: class_29
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_2016() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_875(arg2, arg3, arg4);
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

    // 854 obf: bootstrap.bnf.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.bnf._hax
    method_2068(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
