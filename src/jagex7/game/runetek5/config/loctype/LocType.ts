import type { LinkMap } from '../../scene/LinkMap';
import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { LocTypeList } from './LocTypeList';
import type { LocTypeCustomisation } from './LocTypeCustomisation';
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

// 858 obf: bootstrap.lt

// 858 obf: bootstrap.lt.a
const field_5102 = 6;
// 858 obf: bootstrap.lt.b
const field_5103 = 'null';

// 858 obf: bootstrap.lt
export class LocType {
    // 858 obf: bootstrap.lt._ha
    readonly myList: LocTypeList;
    // 858 obf: bootstrap.lt._gz
    readonly myID: number;
    // 858 obf: bootstrap.lt._ukd
    readonly op: (string | null)[];
    // 858 obf: bootstrap.lt.name
    name: string;
    // 858 obf: bootstrap.lt._bfs
    members: boolean;
    // 858 obf: bootstrap.lt._xpw
    private field_2438: boolean;
    // 858 obf: bootstrap.lt._kzq
    groundCursors: Int32Array | null;
    // 858 obf: bootstrap.lt._qs
    quest: Int32Array | null;
    // 858 obf: bootstrap.lt.params
    params: Record<number, string | number> | null;
    // 858 obf: bootstrap.lt._xpx
    private model_shape: Int32Array | null;
    // 858 obf: bootstrap.lt._gen
    model$0: Int32Array[] | null;
    // 858 obf: bootstrap.lt.resize
    resize: Int32Array | null;
    // 858 obf: bootstrap.lt.offset
    offset: Int32Array | null;
    // 858 obf: bootstrap.lt._xpy
    private field_2439: Float32Array | null;
    // 858 obf: bootstrap.lt._nob
    mirror: boolean;
    // 858 obf: bootstrap.lt._jbo
    recol_s: Uint32Array | null;
    // 858 obf: bootstrap.lt._geo
    recol_d: Uint32Array | null;
    // 858 obf: bootstrap.lt._lal
    recolourPalette: Int32Array | null;
    // 858 obf: bootstrap.lt._lam
    recolindex: Int32Array | null;
    // 858 obf: bootstrap.lt._lan
    retex_s: Int32Array | null;
    // 858 obf: bootstrap.lt._lap
    retex_d: Int32Array | null;
    // 858 obf: bootstrap.lt._lar
    retexindex: Int32Array | null;
    // 858 obf: bootstrap.lt._uog
    tint_hue!: number;
    // 858 obf: bootstrap.lt._uoi
    tint_saturation!: number;
    // 858 obf: bootstrap.lt._uok
    tint_lightness!: number;
    // 858 obf: bootstrap.lt._ukt
    tint_strength: number;
    // 858 obf: bootstrap.lt._ukv
    antimacro: boolean;
    // 858 obf: bootstrap.lt._hwc
    hillChangeMode: number;
    // 858 obf: bootstrap.lt._hwe
    hillChangeValue: number;
    // 858 obf: bootstrap.lt._lav
    ambient: number;
    // 858 obf: bootstrap.lt._lax
    contrast: number;
    // 858 obf: bootstrap.lt._xpz
    field_2440: boolean;
    // 858 obf: bootstrap.lt._xqb
    private hardshadow: boolean;
    // 858 obf: bootstrap.lt._kzx
    shadowed: boolean;
    // 858 obf: bootstrap.lt._xqc
    private field_2441: number;
    // 858 obf: bootstrap.lt._xqd
    private field_2442: number;
    // 858 obf: bootstrap.lt._ukz
    clickbox: AABB | null;
    // 858 obf: bootstrap.lt._xqf
    private anim: Int32Array | number[] | null;
    // 858 obf: bootstrap.lt._xqg
    private anim_weight: Int32Array | null;
    // 858 obf: bootstrap.lt._xqh
    randomanimframe: boolean;
    // 858 obf: bootstrap.lt._xqj
    field_1214: boolean;
    // 858 obf: bootstrap.lt._xfe
    field_1271: number;
    // 858 obf: bootstrap.lt._xfg
    field_1272: number;
    // 858 obf: bootstrap.lt._qq
    blockwalk: number;
    // 858 obf: bootstrap.lt._qr
    blockrange: boolean;
    // 858 obf: bootstrap.lt._haj
    active: number;
    // 858 obf: bootstrap.lt._xqk
    private wallwidth: number;
    // 858 obf: bootstrap.lt._xtk
    field_2443!: number;
    // 858 obf: bootstrap.lt._xqm
    breakroutefinding: boolean;
    // 858 obf: bootstrap.lt._xqn
    private raiseobject: number;
    // 858 obf: bootstrap.lt._xqp
    private field_2444: number;
    // 858 obf: bootstrap.lt._xqr
    private field_2445: boolean;
    // 858 obf: bootstrap.lt._xqt
    private field_2446: number;
    // 858 obf: bootstrap.lt._ulq
    mapelement: number;
    // 858 obf: bootstrap.lt._xqv
    private msi: number;
    // 858 obf: bootstrap.lt._xqx
    private msirotate: boolean;
    // 858 obf: bootstrap.lt._xqz
    private msiangle: number;
    // 858 obf: bootstrap.lt._xra
    private msimirror: boolean;
    // 858 obf: bootstrap.lt._xrc
    private multiloc: Int32Array | null;
    // 858 obf: bootstrap.lt._ult
    multivar: number;
    // 858 obf: bootstrap.lt._ulv
    multivarbit: number;
    // 858 obf: bootstrap.lt._xea
    bgsound: number;
    // 858 obf: bootstrap.lt._umb
    bgsound_range: number;
    // 858 obf: bootstrap.lt._umd
    bgsound_size: number;
    // 858 obf: bootstrap.lt._ume
    bgsound_volume: number;
    // 858 obf: bootstrap.lt._xre
    private field_2447: boolean;
    // 858 obf: bootstrap.lt._umh
    bgsound_minrate: number;
    // 858 obf: bootstrap.lt._umj
    bgsound_maxrate: number;
    // 858 obf: bootstrap.lt._xeb
    field_1241: number;
    // 858 obf: bootstrap.lt._xed
    field_1242: boolean | number;
    // 858 obf: bootstrap.lt._xef
    field_1243: number;
    // 858 obf: bootstrap.lt._xeh
    field_1244: number;
    // 858 obf: bootstrap.lt._xei
    field_1245: number;
    // 858 obf: bootstrap.lt._nrv
    bgsound_mindelay: number;
    // 858 obf: bootstrap.lt._nrx
    bgsound_maxdelay: number;
    // 858 obf: bootstrap.lt._nru
    bgsound_random: Int32Array | undefined;
    // 858 obf: bootstrap.lt._xej
    field_1276: number;
    // 858 obf: bootstrap.lt._xek
    field_1246: boolean | number;
    // 858 obf: bootstrap.lt._xem
    field_1247: number;
    // 858 obf: bootstrap.lt._xeo
    field_1248: number;
    // 858 obf: bootstrap.lt._xeq
    field_1249: number;
    // 858 obf: bootstrap.lt.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[]) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1812 ');
        }
        this.op = arg2;
        this.myID = arg0;
        this.myList = arg1;
        this.name = field_5103;
        this.members = false;
        this.field_2438 = false;
        this.groundCursors = null;
        this.quest = null;
        this.params = null;
        this.model_shape = null;
        this.model$0 = null;
        this.resize = null;
        this.offset = null;
        this.field_2439 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.tint_strength = 0;
        this.antimacro = false;
        this.hillChangeMode = HillChange.field_396;
        this.hillChangeValue = -1;
        this.ambient = 64;
        this.contrast = 0;
        this.field_2440 = false;
        this.hardshadow = true;
        this.shadowed = true;
        this.field_2441 = -1;
        this.field_2442 = LocIndoorsOverride.NONE;
        this.clickbox = null;
        this.anim = null;
        this.anim_weight = null;
        this.randomanimframe = true;
        this.field_1214 = false;
        this.field_1271 = 1;
        this.field_1272 = 1;
        this.blockwalk = 2;
        this.blockrange = true;
        this.active = -1;
        this.wallwidth = 64;

        this.breakroutefinding = false;
        this.raiseobject = -1;
        this.field_2444 = 0;
        this.field_2445 = false;
        this.field_2446 = LocFindability.DEFAULT;
        this.mapelement = -1;
        this.msi = -1;
        this.msirotate = false;
        this.msiangle = 0;
        this.msimirror = false;
        this.multiloc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound = -1;
        this.bgsound_range = 0;
        this.bgsound_size = 0;
        this.bgsound_volume = 255;
        this.field_2447 = false;
        this.bgsound_minrate = 256;
        this.bgsound_maxrate = 256;
        this.field_1241 = 0;
        this.field_1242 = false;
        this.field_1243 = 3e3;
        this.field_1244 = 0;
        this.field_1245 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_1276 = 0;
        this.field_1246 = false;
        this.field_1247 = 3e3;
        this.field_1248 = 0;
        this.field_1249 = 1;
    }

    // 858 obf: bootstrap.lt._he
    method_87(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.lt._umm
    getOps(): (string | null)[] | null {
        if (!this.myList.getAllowMembers() && this.members) {
            return null;
        }
        return this.op;
    }

    // 858 obf: bootstrap.lt.getName
    getName(): string {
        return this.name;
    }

    // 858 obf: bootstrap.lt._xrg
    method_1271(): boolean {
        return this.field_2438;
    }

    // 858 obf: bootstrap.lt._lcg
    getCursor(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 858 obf: bootstrap.lt._lck
    getQuests(): Int32Array | null {
        return this.quest;
    }

    // 858 obf: bootstrap.lt._xrh
    getModelShapes(): Int32Array | null {
        return this.model_shape;
    }

    // 858 obf: bootstrap.lt._gem
    getModels$0(): Int32Array[] | null {
        return this.model$0;
    }

    // 858 obf: bootstrap.lt._kht
    getResize(): Int32Array | null {
        return this.resize;
    }

    // 858 obf: bootstrap.lt._wjd
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 858 obf: bootstrap.lt._xrj
    getMirror(): boolean {
        return this.mirror;
    }

    // 858 obf: bootstrap.lt._umv
    getRecolS(): Uint32Array | null {
        return this.recol_s;
    }

    // 858 obf: bootstrap.lt._bfk
    getRecolD(): Uint32Array | null {
        return this.recol_d;
    }

    // 858 obf: bootstrap.lt._kjf
    getRetexS(): Int32Array | null {
        return this.retex_s;
    }

    // 858 obf: bootstrap.lt._bfm
    getRetexD(): Int32Array | null {
        return this.retex_d;
    }

    // 858 obf: bootstrap.lt._xrk
    getHillChangeMode(): number {
        return this.hillChangeMode;
    }

    // 858 obf: bootstrap.lt._xrl
    getHillChangeValue(): number {
        return this.hillChangeValue;
    }

    // 858 obf: bootstrap.lt._umz
    getAmbient(): number {
        return this.ambient;
    }

    // 858 obf: bootstrap.lt._xrn
    method_1310(): number {
        return this.field_2441;
    }

    // 858 obf: bootstrap.lt._xro
    method_1311(): number {
        return this.field_2442;
    }

    // 858 obf: bootstrap.lt._ldb
    isShadowed(arg0: number): boolean {
        if (!this.shadowed) {
            return false;
        }
        if (arg0 === LocShape.GROUNDDECOR && !this.hardshadow) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.lt._unc
    getClickbox(): AABB | null {
        return this.clickbox;
    }

    // 858 obf: bootstrap.lt._xrp
    getAnim(): Int32Array | number[] | null {
        return this.anim;
    }

    // 858 obf: bootstrap.lt._xrq
    method_2824(): boolean {
        return this.field_1214;
    }

    // 858 obf: bootstrap.lt._xrr
    getLocWidth(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_1271;
        } else {
            return this.field_1272;
        }
    }

    // 858 obf: bootstrap.lt._xrt
    getLocLength(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_1272;
        } else {
            return this.field_1271;
        }
    }

    // 858 obf: bootstrap.lt._exo
    getActive(): boolean {
        return this.active === 1;
    }

    // 858 obf: bootstrap.lt._xrv
    getWallWidth(): number {
        return this.wallwidth;
    }

    // 858 obf: bootstrap.lt._xrx
    method_1272(arg0: number): number {
        if (arg0 === LocShape.GROUNDDECOR) {
            return this.field_2444;
        } else {
            return 0;
        }
    }

    // 858 obf: bootstrap.lt._xrz
    method_1134(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.isCentrepiece(arg0) && this.raiseobject === 1) || (arg0 === LocShape.GROUNDDECOR && this.field_2444 !== 0);
    }

    // 858 obf: bootstrap.lt._xsb
    method_1287(): boolean {
        return this.field_2445;
    }

    // 858 obf: bootstrap.lt._xsd
    method_2825(): number {
        return this.field_2446;
    }

    // 858 obf: bootstrap.lt._unn
    getMapElement(): number {
        return this.mapelement;
    }

    // 858 obf: bootstrap.lt._xsf
    getMSI(): number {
        return this.msi;
    }

    // 858 obf: bootstrap.lt._xsh
    getMSIRotate(): boolean {
        return this.msirotate;
    }

    // 858 obf: bootstrap.lt._xsj
    getMSIAngle(): number {
        return this.msiangle;
    }

    // 858 obf: bootstrap.lt._xsk
    getMSIMirror(): boolean {
        return this.msimirror;
    }

    // 858 obf: bootstrap.lt._xsl
    getBackgroundSound(): number {
        return this.bgsound;
    }

    // 858 obf: bootstrap.lt._unu
    getBackgroundSoundRange(): number {
        return this.bgsound_range;
    }

    // 858 obf: bootstrap.lt._unw
    getBackgroundSoundSize(): number {
        return this.bgsound_size;
    }

    // 858 obf: bootstrap.lt._uny
    getBackgroundSoundVolume(): number {
        return this.bgsound_volume;
    }

    // 858 obf: bootstrap.lt._uoa
    method_2149(): boolean {
        return true;
    }

    // 858 obf: bootstrap.lt._xsn
    method_2826(): boolean {
        return this.field_2447;
    }

    // 858 obf: bootstrap.lt._uob
    getBackgroundSoundMinRate(): number {
        return this.bgsound_minrate;
    }

    // 858 obf: bootstrap.lt._uod
    getBackgroundSoundMaxRate(): number {
        return this.bgsound_maxrate;
    }

    // 858 obf: bootstrap.lt._xsp
    method_1083(): number {
        return this.field_1241;
    }

    // 858 obf: bootstrap.lt._xsr
    method_1088(): boolean | number {
        return this.field_1242;
    }

    // 858 obf: bootstrap.lt._xst
    method_1089(): number {
        return this.field_1243;
    }

    // 858 obf: bootstrap.lt._xsv
    method_1090(): number {
        return this.field_1244;
    }

    // 858 obf: bootstrap.lt._xsx
    method_1091(): number {
        return this.field_1245;
    }

    // 858 obf: bootstrap.lt._xsy
    getBackgroundSoundMinDelay(): number {
        return this.bgsound_mindelay;
    }

    // 858 obf: bootstrap.lt._xta
    getBackgroundSoundMaxDelay(): number {
        return this.bgsound_maxdelay;
    }

    // 858 obf: bootstrap.lt._xtc
    getBackgroundSoundRandom(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 858 obf: bootstrap.lt._xtd
    method_1082(): number {
        return this.field_1276;
    }

    // 858 obf: bootstrap.lt._xte
    method_1084(): boolean | number {
        return this.field_1246;
    }

    // 858 obf: bootstrap.lt._xtg
    method_1085(): number {
        return this.field_1247;
    }

    // 858 obf: bootstrap.lt._xth
    method_1086(): number {
        return this.field_1248;
    }

    // 858 obf: bootstrap.lt._xti
    method_1087(): number {
        return this.field_1249;
    }

    // 858 obf: bootstrap.lt.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1813 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.decodeNext(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 858 obf: bootstrap.lt._yh
    decodeNext(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.model_shape = new Int32Array(var1);
            this.model$0 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.model_shape[var2] = arg0.g1s();
                const var3 = arg0.g1();
                this.model$0[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.model$0[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.gjstr();
        } else if (arg1 === 14) {
            this.field_1271 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_1272 = arg0.g1();
        } else if (arg1 === 17) {
            this.blockwalk = 0;
            this.blockrange = false;
        } else if (arg1 === 18) {
            this.blockrange = false;
        } else if (arg1 === 19) {
            this.active = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.FLOOR_SKEW;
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
            this.wallwidth = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.ambient = arg0.g1s() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.op[arg1 - 30] = arg0.gjstr();
        } else if (arg1 === 39) {
            this.contrast = arg0.g1s() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.g2();
                this.recol_d[var7] = arg0.g2();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.retex_s = new Int32Array(var8);
            this.retex_d = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.retex_s[var9] = arg0.g2s();
                this.retex_d[var9] = arg0.g2s();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.recolourPalette = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.recolourPalette[var11] = arg0.g1s();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.g2();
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
            const var17 = arg0.g2();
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
            this.resize[arg1 - 65] = arg0.g2();
        } else if (arg1 === 69) {
            this.field_2443 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.g2s() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.g2s() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.breakroutefinding = true;
        } else if (arg1 === 75) {
            this.raiseobject = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.multivarbit = arg0.g2();
            if (this.multivarbit == 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.g2();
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
            this.bgsound = arg0.g2();
            this.bgsound_range = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.g2() * 10;
            this.bgsound_maxdelay = arg0.g2() * 10;
            this.bgsound_range = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.g2();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.TREE_SKEW;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_2440 = true;
        } else if (arg1 === 88) {
            this.hardshadow = false;
        } else if (arg1 === 89) {
            this.randomanimframe = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.ROTATE$1;
            this.hillChangeValue = arg0.g2();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.CEILING_SKEW;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.SKEW_TO_FIT;
            this.hillChangeValue = arg0.g2s();
        } else if (arg1 === 97) {
            this.msirotate = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.msiangle = arg0.g1();
        } else if (arg1 === 102) {
            this.msi = arg0.g2();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.bgsound_volume = arg0.g1();
        } else if (arg1 === 105) {
            this.msimirror = true;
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
            this.mapelement = arg0.g2();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.op[arg1 - 150] = arg0.gjstr();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.g2();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.ROTATE$1;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.tint_hue = arg0.g1s();
            this.tint_saturation = arg0.g1s();
            this.tint_lightness = arg0.g1s();
            this.tint_strength = arg0.g1s();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_2439 === null) {
                this.field_2439 = vec3.create();
            }
            this.field_2439[arg1 - 164] = arg0.g2s();
        } else if (arg1 === 167) {
            this.field_2444 = arg0.g2();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.gSmart1or2s();
        } else if (arg1 === 171) {
            arg0.gSmart1or2s();
        } else if (arg1 === 173) {
            this.bgsound_minrate = arg0.g2();
            this.bgsound_maxrate = arg0.g2();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.bgsound_size = arg0.g1();
        } else if (arg1 === 179) {
            this.field_2447 = true;
        } else if (arg1 === 186) {
            this.field_2446 = arg0.g1();
        } else if (arg1 === 188) {
            this.field_2445 = true;
        } else if (arg1 === 189) {
            this.antimacro = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.groundCursors === null) {
                this.groundCursors = new Int32Array(field_5102);
                for (let var33 = 0; var33 < field_5102; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 190] = arg0.g2();
        } else if (arg1 === 196) {
            this.field_2441 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_2442 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_2438 = true;
        } else if (arg1 === 199) {
            this.shadowed = false;
        } else if (arg1 === 200) {
            this.field_1214 = true;
        } else if (arg1 === 201) {
            this.clickbox = AABB({
                clickboxPacket: arg0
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
                    this.params[var37] = arg0.gjstr();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        } else if (arg1 === 250) {
            this.field_1241 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_1242 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_1243 = arg0.g2();
            this.field_1244 = arg0.g2();
            this.field_1245 = arg0.g2() / 1e3;
        } else if (arg1 === 253) {
            this.field_1276 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_1246 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_1247 = arg0.g2();
            this.field_1248 = arg0.g2();
            this.field_1249 = arg0.g2() / 1e3;
        }
    }

    // 858 obf: bootstrap.lt._biz
    postDecode(): void {
        if (this.active === -1) {
            this.active = 0;
            if (this.model_shape !== null && this.model_shape.length === 1 && this.model_shape[0] === LocShape.CENTREPIECE_STRAIGHT) {
                this.active = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.op[var1] !== null) {
                    this.active = 1;
                    break;
                }
            }
        }
        if (this.active > 0 || this.field_2446 === LocFindability.field_2195) {
            this.field_2445 = true;
        }
        if (this.raiseobject === -1) {
            this.raiseobject = this.blockwalk !== 0 ? 1 : 0;
        }
    }

    // 858 obf: bootstrap.lt._xtn
    method_1269(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 858 obf: bootstrap._hed
            method_1380: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.getLocWidth(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.getLocLength(arg6);
        const var5 = arg2.method_1380(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_1380(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_1380(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_1380(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 858 obf: bootstrap.lt._xtp
    method_1266(
        arg0: LocType,
        arg1: {
            // 858 obf: bootstrap._hed
            method_1380: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.getLocWidth(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.getLocLength(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_1380(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_1380(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_1380(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_1380(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 858 obf: bootstrap.lt._xtr
    method_1270(
        arg0: LocType,
        arg1: { method_1380: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 858 obf: bootstrap.lt._xdu
            floorHeights?: Int32Array[];
            // 858 obf: bootstrap.lt._xdw
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.getLocWidth(arg5);
        const var3 = arg0.getLocLength(arg5);
        if (this.hillChangeMode === HillChange.ROTATE$1 || this.hillChangeMode === HillChange.FLOOR_SKEW || this.hillChangeMode === HillChange.TREE_SKEW || this.hillChangeMode === HillChange.SKEW_TO_FIT) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_1380(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.LEVELS - 1 && (this.hillChangeMode === HillChange.CEILING_SKEW || this.hillChangeMode === HillChange.SKEW_TO_FIT)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_1380(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_1380(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 858 obf: bootstrap.lt._iat
    method_1267(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.getLocWidth(arg4);
            const var3 = this.getLocLength(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.isRemoveRoofs(var1, var4, var5)) {
                        if (arg0.isLinkBelow(var4, var5)) {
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

    // 858 obf: bootstrap.lt._xts
    method_1264(): boolean {
        return this.multiloc !== null;
    }

    // 858 obf: bootstrap.lt._xtu
    method_1265(): LocType | null | undefined {
        if (this.multiloc === null) {
            return this;
        }
        const var5 = this.myList.getVarValueProvider();
        if (var5 === null) {
            return this;
        }
        let var1 = -1;
        if (this.multivarbit !== -1) {
            const var2 = this.myList.getVarTypeProvider().getVarBitType(this.multivarbit);
            if (var2 !== null) {
                var1 = var5.getVarBitValue(var2);
            }
        } else if (this.multivar !== -1) {
            const var3 = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.multivar);
            if (var3 !== null) {
                var1 = var5.getVarValue(var3);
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

    // 858 obf: bootstrap.lt._xtw
    method_1268(
        arg0: { method_1312: (arg0: unknown) => boolean; method_1313: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: LocTypeCustomisation | undefined,
        arg6: boolean
    ): BuildModelMainResult | null | undefined {
        if (this.model_shape === null) {
            return undefined;
        }
        if (arg2 === LocShape.CENTREPIECE_DIAGONAL) {
            arg2 = LocShape.CENTREPIECE_STRAIGHT;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.WALLDECOR_STRAIGHT_NOOFFSET;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_1499() * Math.pow(2, 29);
        }
        let var2 = this.myList.method_2822().find(var1);
        if (var2 === null || (arg6 && var2.sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4 = this.myList.method_2823().find(var3);
            if (var4 === null) {
                if (arg0.method_1312(arg1) && this.myList.method_2823().getRemaining() > 0) {
                    var4 = new BuildModelMain(arg1, this, arg2, arg3, arg4, arg5, arg6);
                    arg0.method_1313(var4);
                    if (!var4.method_587()) {
                        this.myList.method_2823().put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_587()) {
                    return null;
                }
                if (!var4.method_1158()) {
                    this.myList.method_2823().remove(var3);
                    const var5 = var4.method_614();
                    if (var5 === AssetJobResult.field_1137) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_1157()!;
                this.myList.method_2822().put(var2, 1, var1);
                this.myList.method_2823().remove(var3);
                var4.method_603();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 858 obf: bootstrap.lt._xty
    method_2827(arg0: number): number {
        if (arg0 === LocShape.CENTREPIECE_DIAGONAL) {
            arg0 = LocShape.CENTREPIECE_STRAIGHT;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.WALLDECOR_STRAIGHT_NOOFFSET;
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

    // 858 obf: bootstrap.lt._nag
    method_610(): number {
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

    // 858 obf: bootstrap.lt._mdd
    method_1230(): number {
        if (this.anim !== null && this.anim.length === 1) {
            return this.anim[0];
        } else {
            return -1;
        }
    }

    // 858 obf: bootstrap.lt.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.lt._haa
    getConfigParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
