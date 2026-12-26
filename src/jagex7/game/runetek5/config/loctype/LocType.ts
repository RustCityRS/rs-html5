import type { LinkMap } from '../../scene/LinkMap';
import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { LocTypeList } from './LocTypeList';
import type { class_15 } from '../../../../unidentified/class_15';
import type { Packet } from '../../../../bytepacking/Packet';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { AABB } from '../../../../math/primitives/AABB';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { LocFindability } from './LocFindability';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocShape } from './LocShape';

// 855 obf: bootstrap.brl

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.brl.a
const field_5681 = 6;
// 855 obf: bootstrap.brl.b
const field_5682 = 'null';

// 855 obf: bootstrap.brl
export class LocType {
    // 855 obf: bootstrap.brl._hg
    readonly myList: LocTypeList;
    // 855 obf: bootstrap.brl._he
    readonly myID: number;
    // 855 obf: bootstrap.brl._ulq
    readonly field_2259: (string | null)[] | null;
    // 855 obf: bootstrap.brl.name
    name: string;
    // 855 obf: bootstrap.brl._bfa
    members: boolean;
    // 855 obf: bootstrap.brl._xqq
    private field_2260: boolean;
    // 855 obf: bootstrap.brl._lad
    groundCursors: Int32Array | null;
    // 855 obf: bootstrap.brl._qv
    quest: Int32Array | null;
    // 855 obf: bootstrap.brl.params
    params: Record<number, string | number> | null;
    // 855 obf: bootstrap.brl._xqr
    private model_shape: Int32Array | null;
    // 855 obf: bootstrap.brl._gfm
    model$0: Int32Array[] | null;
    // 855 obf: bootstrap.brl.resize
    resize: Int32Array | null;
    // 855 obf: bootstrap.brl.offset
    offset: Int32Array | null;
    // 855 obf: bootstrap.brl._xqs
    private field_2261: Float32Array | null;
    // 855 obf: bootstrap.brl._nol
    mirror: boolean;
    // 855 obf: bootstrap.brl._jbp
    recol_s: Uint32Array | null;
    // 855 obf: bootstrap.brl._gfo
    recol_d: Uint32Array | null;
    // 855 obf: bootstrap.brl._lav
    recolourPalette: Int32Array | null;
    // 855 obf: bootstrap.brl._lax
    recolindex: Int32Array | null;
    // 855 obf: bootstrap.brl._laz
    retex_s: Int32Array | null;
    // 855 obf: bootstrap.brl._lba
    retex_d: Int32Array | null;
    // 855 obf: bootstrap.brl._lbc
    retexindex: Int32Array | null;
    // 855 obf: bootstrap.brl._upr
    field_2262: unknown;
    // 855 obf: bootstrap.brl._ups
    field_2263: unknown;
    // 855 obf: bootstrap.brl._upu
    field_2264: unknown;
    // 855 obf: bootstrap.brl._ume
    field_2265: number;
    // 855 obf: bootstrap.brl._umg
    field_2266: boolean;
    // 855 obf: bootstrap.brl._hwn
    hillChangeMode: number;
    // 855 obf: bootstrap.brl._hwp
    hillChangeValue: number;
    // 855 obf: bootstrap.brl._lbf
    field_2267: number;
    // 855 obf: bootstrap.brl._lbh
    field_2268: number;
    // 855 obf: bootstrap.brl._xqu
    field_2269: boolean;
    // 855 obf: bootstrap.brl._xqw
    private field_2270: boolean;
    // 855 obf: bootstrap.brl._lak
    field_2271: boolean;
    // 855 obf: bootstrap.brl._xqx
    private field_2272: number;
    // 855 obf: bootstrap.brl._xqz
    private field_2273: number;
    // 855 obf: bootstrap.brl._umi
    field_2274: AABB | null;
    // 855 obf: bootstrap.brl._xra
    private anim: Int32Array | number[] | null;
    // 855 obf: bootstrap.brl._xrc
    private anim_weight: Int32Array | null;
    // 855 obf: bootstrap.brl._xre
    randomanimframe: boolean;
    // 855 obf: bootstrap.brl._xrg
    field_2114: boolean;
    // 855 obf: bootstrap.brl._xfw
    field_2275: number;
    // 855 obf: bootstrap.brl._xfy
    field_2276: number;
    // 855 obf: bootstrap.brl._qt
    blockwalk: number;
    // 855 obf: bootstrap.brl._qu
    field_2277: boolean;
    // 855 obf: bootstrap.brl._hbq
    field_2278: number;
    // 855 obf: bootstrap.brl._xrh
    private field_2279: number;
    // 855 obf: bootstrap.brl._xtz
    field_2280!: number;
    // 855 obf: bootstrap.brl._xrj
    breakroutefinding: boolean;
    // 855 obf: bootstrap.brl._xrl
    private raiseobject: number;
    // 855 obf: bootstrap.brl._xrm
    private field_2281: number;
    // 855 obf: bootstrap.brl._xrn
    private field_2282: boolean;
    // 855 obf: bootstrap.brl._xrp
    private field_2283: number;
    // 855 obf: bootstrap.brl._umw
    field_2284: number;
    // 855 obf: bootstrap.brl._xrq
    private field_2285: number;
    // 855 obf: bootstrap.brl._xrs
    private field_2286: boolean;
    // 855 obf: bootstrap.brl._xrt
    private field_2287: number;
    // 855 obf: bootstrap.brl._xru
    private field_2288: boolean;
    // 855 obf: bootstrap.brl._xrv
    private multiloc: Int32Array | null;
    // 855 obf: bootstrap.brl._umz
    multivar: number;
    // 855 obf: bootstrap.brl._una
    multivarbit: number;
    // 855 obf: bootstrap.brl._xeu
    bgsound: number;
    // 855 obf: bootstrap.brl._unj
    field_2289: number;
    // 855 obf: bootstrap.brl._unl
    field_2290: number;
    // 855 obf: bootstrap.brl._unm
    field_2291: number;
    // 855 obf: bootstrap.brl._xrw
    private field_2292: boolean;
    // 855 obf: bootstrap.brl._unq
    field_2293: number;
    // 855 obf: bootstrap.brl._uns
    field_2294: number;
    // 855 obf: bootstrap.brl._xev
    field_2295: number;
    // 855 obf: bootstrap.brl._xew
    field_2296: boolean | number;
    // 855 obf: bootstrap.brl._xex
    field_2297: number;
    // 855 obf: bootstrap.brl._xez
    field_2298: number;
    // 855 obf: bootstrap.brl._xfa
    field_2299: number;
    // 855 obf: bootstrap.brl._nrz
    bgsound_mindelay: number;
    // 855 obf: bootstrap.brl._nsa
    bgsound_maxdelay: number;
    // 855 obf: bootstrap.brl._nrx
    bgsound_random: Int32Array | undefined;
    // 855 obf: bootstrap.brl._xfb
    field_2300: number;
    // 855 obf: bootstrap.brl._xfc
    field_2301: boolean | number;
    // 855 obf: bootstrap.brl._xfe
    field_2302: number;
    // 855 obf: bootstrap.brl._xff
    field_2303: number;
    // 855 obf: bootstrap.brl._xfh
    field_2304: number;
    // 855 obf: bootstrap.brl.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1737 ');
        }
        this.field_2259 = arg2;
        this.myID = arg0;
        this.myList = arg1;
        this.name = field_5682;
        this.members = false;
        this.field_2260 = false;
        this.groundCursors = null;
        this.quest = null;
        this.params = null;
        this.model_shape = null;
        this.model$0 = null;
        this.resize = null;
        this.offset = null;
        this.field_2261 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_2265 = 0;
        this.field_2266 = false;
        this.hillChangeMode = HillChange.field_843;
        this.hillChangeValue = -1;
        this.field_2267 = 64;
        this.field_2268 = 0;
        this.field_2269 = false;
        this.field_2270 = true;
        this.field_2271 = true;
        this.field_2272 = -1;
        this.field_2273 = LocIndoorsOverride.field_326;
        this.field_2274 = null;
        this.anim = null;
        this.anim_weight = null;
        this.randomanimframe = true;
        this.field_2114 = false;
        this.field_2275 = 1;
        this.field_2276 = 1;
        this.blockwalk = 2;
        this.field_2277 = true;
        this.field_2278 = -1;
        this.field_2279 = 64;

        this.breakroutefinding = false;
        this.raiseobject = -1;
        this.field_2281 = 0;
        this.field_2282 = false;
        this.field_2283 = LocFindability.field_2248;
        this.field_2284 = -1;
        this.field_2285 = -1;
        this.field_2286 = false;
        this.field_2287 = 0;
        this.field_2288 = false;
        this.multiloc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound = -1;
        this.field_2289 = 0;
        this.field_2290 = 0;
        this.field_2291 = 255;
        this.field_2292 = false;
        this.field_2293 = 256;
        this.field_2294 = 256;
        this.field_2295 = 0;
        this.field_2296 = false;
        this.field_2297 = 3e3;
        this.field_2298 = 0;
        this.field_2299 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_2300 = 0;
        this.field_2301 = false;
        this.field_2302 = 3e3;
        this.field_2303 = 0;
        this.field_2304 = 1;
    }

    // 855 obf: bootstrap.brl._hm
    method_358(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.brl._unv
    method_1348(): unknown {
        if (!this.myList.method_1975() && this.members) {
            return null;
        }
        return this.field_2259;
    }

    // 855 obf: bootstrap.brl.getName
    getName(): string {
        return this.name;
    }

    // 855 obf: bootstrap.brl._xrx
    method_1879(): boolean {
        return this.field_2260;
    }

    // 855 obf: bootstrap.brl._lcr
    method_1349(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 855 obf: bootstrap.brl._lcu
    method_1333(): Int32Array | null {
        return this.quest;
    }

    // 855 obf: bootstrap.brl._xrz
    method_1966(): Int32Array | null {
        return this.model_shape;
    }

    // 855 obf: bootstrap.brl._gfk
    method_1874(): Int32Array[] | null {
        return this.model$0;
    }

    // 855 obf: bootstrap.brl._khs
    method_1972(): Int32Array | null {
        return this.resize;
    }

    // 855 obf: bootstrap.brl._wjt
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 855 obf: bootstrap.brl._xsa
    method_1969(): boolean {
        return this.mirror;
    }

    // 855 obf: bootstrap.brl._uoh
    method_1970(): Uint32Array | null {
        return this.recol_s;
    }

    // 855 obf: bootstrap.brl._beq
    method_1967(): Uint32Array | null {
        return this.recol_d;
    }

    // 855 obf: bootstrap.brl._kji
    method_1971(): Int32Array | null {
        return this.retex_s;
    }

    // 855 obf: bootstrap.brl._bes
    method_1968(): Int32Array | null {
        return this.retex_d;
    }

    // 855 obf: bootstrap.brl._xsc
    method_1807(): number {
        return this.hillChangeMode;
    }

    // 855 obf: bootstrap.brl._xsd
    method_1808(): number {
        return this.hillChangeValue;
    }

    // 855 obf: bootstrap.brl._uol
    method_1973(): number {
        return this.field_2267;
    }

    // 855 obf: bootstrap.brl._xsf
    method_1981(): number {
        return this.field_2272;
    }

    // 855 obf: bootstrap.brl._xsh
    method_1982(): number {
        return this.field_2273;
    }

    // 855 obf: bootstrap.brl._ldo
    method_1878(arg0: number): boolean {
        if (!this.field_2271) {
            return false;
        }
        if (arg0 === LocShape.field_2061 && !this.field_2270) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.brl._uoo
    method_1872(): AABB | null {
        return this.field_2274;
    }

    // 855 obf: bootstrap.brl._xsi
    method_1983(): Int32Array | number[] | null {
        return this.anim;
    }

    // 855 obf: bootstrap.brl._xsk
    method_1984(): boolean {
        return this.field_2114;
    }

    // 855 obf: bootstrap.brl._xsm
    method_1802(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2275;
        } else {
            return this.field_2276;
        }
    }

    // 855 obf: bootstrap.brl._xso
    method_1803(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2276;
        } else {
            return this.field_2275;
        }
    }

    // 855 obf: bootstrap.brl._exi
    method_1347(): boolean {
        return this.field_2278 === 1;
    }

    // 855 obf: bootstrap.brl._xsq
    method_1985(): number {
        return this.field_2279;
    }

    // 855 obf: bootstrap.brl._xsr
    method_1880(arg0: number): number {
        if (arg0 === LocShape.field_2061) {
            return this.field_2281;
        } else {
            return 0;
        }
    }

    // 855 obf: bootstrap.brl._xss
    method_1871(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.method_1778(arg0) && this.raiseobject === 1) || (arg0 === LocShape.field_2061 && this.field_2281 !== 0);
    }

    // 855 obf: bootstrap.brl._xsu
    method_1986(): boolean {
        return this.field_2282;
    }

    // 855 obf: bootstrap.brl._xsw
    method_1987(): number {
        return this.field_2283;
    }

    // 855 obf: bootstrap.brl._upb
    method_1988(): number {
        return this.field_2284;
    }

    // 855 obf: bootstrap.brl._xsy
    method_1989(): number {
        return this.field_2285;
    }

    // 855 obf: bootstrap.brl._xta
    method_1990(): boolean {
        return this.field_2286;
    }

    // 855 obf: bootstrap.brl._xtc
    method_1991(): number {
        return this.field_2287;
    }

    // 855 obf: bootstrap.brl._xtd
    method_1992(): boolean {
        return this.field_2288;
    }

    // 855 obf: bootstrap.brl._xtf
    method_1881(): number {
        return this.bgsound;
    }

    // 855 obf: bootstrap.brl._upi
    method_1884(): number {
        return this.field_2289;
    }

    // 855 obf: bootstrap.brl._upj
    method_1885(): number {
        return this.field_2290;
    }

    // 855 obf: bootstrap.brl._upk
    method_1883(): number {
        return this.field_2291;
    }

    // 855 obf: bootstrap.brl._upl
    method_1993(): boolean {
        return true;
    }

    // 855 obf: bootstrap.brl._xtg
    method_1994(): boolean {
        return this.field_2292;
    }

    // 855 obf: bootstrap.brl._upn
    method_1995(): number {
        return this.field_2293;
    }

    // 855 obf: bootstrap.brl._upo
    method_1996(): number {
        return this.field_2294;
    }

    // 855 obf: bootstrap.brl._xth
    method_1882(): number {
        return this.field_2295;
    }

    // 855 obf: bootstrap.brl._xti
    method_1886(): boolean | number {
        return this.field_2296;
    }

    // 855 obf: bootstrap.brl._xtj
    method_1887(): number {
        return this.field_2297;
    }

    // 855 obf: bootstrap.brl._xtl
    method_1888(): number {
        return this.field_2298;
    }

    // 855 obf: bootstrap.brl._xtn
    method_1889(): number {
        return this.field_2299;
    }

    // 855 obf: bootstrap.brl._xto
    method_1896(): number {
        return this.bgsound_mindelay;
    }

    // 855 obf: bootstrap.brl._xtp
    method_1897(): number {
        return this.bgsound_maxdelay;
    }

    // 855 obf: bootstrap.brl._xtq
    method_1890(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 855 obf: bootstrap.brl._xts
    method_1891(): number {
        return this.field_2300;
    }

    // 855 obf: bootstrap.brl._xtt
    method_1892(): boolean | number {
        return this.field_2301;
    }

    // 855 obf: bootstrap.brl._xtv
    method_1893(): number {
        return this.field_2302;
    }

    // 855 obf: bootstrap.brl._xtw
    method_1894(): number {
        return this.field_2303;
    }

    // 855 obf: bootstrap.brl._xty
    method_1895(): number {
        return this.field_2304;
    }

    // 855 obf: bootstrap.brl.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1738 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1997(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 855 obf: bootstrap.brl._yd
    method_1997(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.model_shape = new Int32Array(var1);
            this.model$0 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.model_shape[var2] = arg0.method_145();
                const var3 = arg0.g1();
                this.model$0[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.model$0[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_661();
        } else if (arg1 === 14) {
            this.field_2275 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_2276 = arg0.g1();
        } else if (arg1 === 17) {
            this.blockwalk = 0;
            this.field_2277 = false;
        } else if (arg1 === 18) {
            this.field_2277 = false;
        } else if (arg1 === 19) {
            this.field_2278 = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.field_844;
        } else if (arg1 === 22) {
        } else if (arg1 === 23) {
        } else if (arg1 === 24) {
            const var5 = arg0.gSmart2or4null();
            if (var5 !== -1) {
                this.anim = [var5];
            }
        } else if (arg1 === 27) {
            this.blockwalk = 1;
        } else if (arg1 === 28) {
            this.field_2279 = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.field_2267 = arg0.method_145() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2259![arg1 - 30] = arg0.method_661();
        } else if (arg1 === 39) {
            this.field_2268 = arg0.method_145() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.method_142();
                this.recol_d[var7] = arg0.method_142();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.retex_s = new Int32Array(var8);
            this.retex_d = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.retex_s[var9] = arg0.method_647();
                this.retex_d[var9] = arg0.method_647();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.recolourPalette = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.recolourPalette[var11] = arg0.method_145();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.method_142();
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
            const var17 = arg0.method_142();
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
            this.resize[arg1 - 65] = arg0.method_142();
        } else if (arg1 === 69) {
            this.field_2280 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.method_647() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.method_647() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.breakroutefinding = true;
        } else if (arg1 === 75) {
            this.raiseobject = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.multivarbit = arg0.method_142();
            if (this.multivarbit == 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_142();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var22 = -1;
            if (arg1 === 92) {
                var22 = arg0.gSmart2or4null();
            }
            const var23 = arg0.g1();
            this.multiloc = new Int32Array(var23 + 2);
            for (let var24 = 0; var24 <= var23; var24++) {
                this.multiloc[var24] = arg0.gSmart2or4null();
            }
            this.multiloc[var23 + 1] = var22;
        } else if (arg1 === 78) {
            this.bgsound = arg0.method_142();
            this.field_2289 = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.method_142() * 10;
            this.bgsound_maxdelay = arg0.method_142() * 10;
            this.field_2289 = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.method_142();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.field_845;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_2269 = true;
        } else if (arg1 === 88) {
            this.field_2270 = false;
        } else if (arg1 === 89) {
            this.randomanimframe = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.field_846;
            this.hillChangeValue = arg0.method_142();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.field_847;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.field_848;
            this.hillChangeValue = arg0.method_647();
        } else if (arg1 === 97) {
            this.field_2286 = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.field_2287 = arg0.g1();
        } else if (arg1 === 102) {
            this.field_2285 = arg0.method_142();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.field_2291 = arg0.g1();
        } else if (arg1 === 105) {
            this.field_2288 = true;
        } else if (arg1 === 106) {
            const var27 = arg0.g1();
            let var28 = 0;
            this.anim = new Int32Array(var27);
            this.anim_weight = new Int32Array(var27);
            for (let var29 = 0; var29 < var27; var29++) {
                this.anim[var29] = arg0.gSmart2or4null();
                var28 += this.anim_weight[var29] = arg0.g1();
            }
            for (let var30 = 0; var30 < var27; var30++) {
                this.anim_weight[var30] = (this.anim_weight[var30] * 65535) / var28;
            }
        } else if (arg1 === 107) {
            this.field_2284 = arg0.method_142();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2259![arg1 - 150] = arg0.method_661();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_142();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.field_846;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.field_2262 = arg0.method_145();
            this.field_2263 = arg0.method_145();
            this.field_2264 = arg0.method_145();
            this.field_2265 = arg0.method_145();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_2261 === null) {
                this.field_2261 = vec3.create();
            }
            this.field_2261[arg1 - 164] = arg0.method_647();
        } else if (arg1 === 167) {
            this.field_2281 = arg0.method_142();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.method_654();
        } else if (arg1 === 171) {
            arg0.method_654();
        } else if (arg1 === 173) {
            this.field_2293 = arg0.method_142();
            this.field_2294 = arg0.method_142();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.field_2290 = arg0.g1();
        } else if (arg1 === 179) {
            this.field_2292 = true;
        } else if (arg1 === 186) {
            this.field_2283 = arg0.g1();
        } else if (arg1 === 188) {
            this.field_2282 = true;
        } else if (arg1 === 189) {
            this.field_2266 = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.groundCursors === null) {
                this.groundCursors = new Int32Array(field_5681);
                for (let var33 = 0; var33 < field_5681; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 190] = arg0.method_142();
        } else if (arg1 === 196) {
            this.field_2272 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_2273 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_2260 = true;
        } else if (arg1 === 199) {
            this.field_2271 = false;
        } else if (arg1 === 200) {
            this.field_2114 = true;
        } else if (arg1 === 201) {
            this.field_2274 = AABB({
                field_1001: arg0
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
                    this.params[var37] = arg0.method_661();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        } else if (arg1 === 250) {
            this.field_2295 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_2296 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_2297 = arg0.method_142();
            this.field_2298 = arg0.method_142();
            this.field_2299 = arg0.method_142() / 1e3;
        } else if (arg1 === 253) {
            this.field_2300 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_2301 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_2302 = arg0.method_142();
            this.field_2303 = arg0.method_142();
            this.field_2304 = arg0.method_142() / 1e3;
        }
    }

    // 855 obf: bootstrap.brl._bhu
    postDecode(): void {
        if (this.field_2278 === -1) {
            this.field_2278 = 0;
            if (this.model_shape !== null && this.model_shape.length === 1 && this.model_shape[0] === LocShape.field_2059) {
                this.field_2278 = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.field_2259![var1] !== null) {
                    this.field_2278 = 1;
                    break;
                }
            }
        }
        if (this.field_2278 > 0 || this.field_2283 === LocFindability.field_2247) {
            this.field_2282 = true;
        }
        if (this.raiseobject === -1) {
            this.raiseobject = this.blockwalk !== 0 ? 1 : 0;
        }
    }

    // 855 obf: bootstrap.brl._xud
    method_1876(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 855 obf: bootstrap._hfd
            method_1974: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.method_1802(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.method_1803(arg6);
        const var5 = arg2.method_1974(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_1974(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_1974(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_1974(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 855 obf: bootstrap.brl._xue
    method_1870(
        arg0: LocType,
        arg1: {
            // 855 obf: bootstrap._hfd
            method_1974: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.method_1802(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.method_1803(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_1974(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_1974(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_1974(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_1974(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 855 obf: bootstrap.brl._xuf
    method_1877(
        arg0: LocType,
        arg1: { method_1974: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 855 obf: bootstrap.brl._xep
            floorHeights?: Int32Array[];
            // 855 obf: bootstrap.brl._xer
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.method_1802(arg5);
        const var3 = arg0.method_1803(arg5);
        if (this.hillChangeMode === HillChange.field_846 || this.hillChangeMode === HillChange.field_844 || this.hillChangeMode === HillChange.field_845 || this.hillChangeMode === HillChange.field_848) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_1974(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.field_722 - 1 && (this.hillChangeMode === HillChange.field_847 || this.hillChangeMode === HillChange.field_848)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_1974(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_1974(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 855 obf: bootstrap.brl._iaw
    method_1873(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.method_1802(arg4);
            const var3 = this.method_1803(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.method_1998(var1, var4, var5)) {
                        if (arg0.method_1329(var4, var5)) {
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

    // 855 obf: bootstrap.brl._xug
    method_1868(): boolean {
        return this.multiloc !== null;
    }

    // 855 obf: bootstrap.brl._xui
    method_1869(): LocType | null | undefined {
        if (this.multiloc === null || this.myList.method_1976() === null) {
            return this;
        }
        let var1 = -1;
        if (this.multivarbit !== -1) {
            const var2 = this.myList.method_1977().method_1978(this.multivarbit);
            if (var2 !== null) {
                var1 = (this.myList.method_1976() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var2);
            }
        } else if (this.multivar !== -1) {
            const var3 = this.myList.method_1977().method_1999(VarDomainType.field_1111, this.multivar);
            if (var3 !== null) {
                var1 = (this.myList.method_1976() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3);
            }
        }

        if (var1 < 0 || var1 >= this.multiloc.length - 1) {
            const var4 = this.multiloc[this.multiloc.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.multiloc[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.multiloc[var1]);
    }

    // 855 obf: bootstrap.brl._xuj
    method_1875(
        arg0: { method_2000: (arg0: unknown) => boolean; method_2001: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_15 | undefined,
        arg6: boolean
    ): BuildModelMainResult | null | undefined {
        if (this.model_shape === null) {
            return undefined;
        }
        if (arg2 === LocShape.field_2060) {
            arg2 = LocShape.field_2059;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.field_2044;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_1245() * Math.pow(2, 29);
        }
        let var2 = this.myList.method_1979().find(var1);
        if (var2 === null || (arg6 && var2.sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4 = this.myList.method_1980().find(var3);
            if (var4 === null) {
                if (arg0.method_2000(arg1) && this.myList.method_1980().getRemaining() > 0) {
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
                    arg0.method_2001(var4);
                    if (!var4.method_1053()) {
                        this.myList.method_1980().put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_1053()) {
                    return null;
                }
                if (!var4.method_1959()) {
                    this.myList.method_1980().remove(var3);
                    const var5 = var4.method_1806();
                    if (var5 === AssetJobResult.field_2160) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_1958()!;
                this.myList.method_1979().put(var2, 1, var1);
                this.myList.method_1980().remove(var3);
                var4.method_1795();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 855 obf: bootstrap.brl._xul
    method_2002(arg0: number): number {
        if (arg0 === LocShape.field_2060) {
            arg0 = LocShape.field_2059;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.field_2044;
        }
        let var1 = -1;
        for (let var2 = 0; var2 < this.model_shape!.length; var2++) {
            if (this.model_shape![var2] === arg0) {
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

    // 855 obf: bootstrap.brl._nan
    method_1066(): number {
        if (this.anim !== null) {
            if (this.anim.length > 1) {
                let var1 = Math.floor(Math.random() * 65535);
                for (let var2 = 0; var2 < this.anim.length; var2++) {
                    if (var1 <= this.anim_weight![var2]) {
                        return this.anim[var2];
                    }
                    var1 -= this.anim_weight![var2];
                }
            } else {
                return this.anim[0];
            }
        }
        return -1;
    }

    // 855 obf: bootstrap.brl._mdg
    method_1749(): number {
        if (this.anim !== null && this.anim.length === 1) {
            return this.anim[0];
        } else {
            return -1;
        }
    }

    // 855 obf: bootstrap.brl.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.brl._hbh
    method_2003(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
