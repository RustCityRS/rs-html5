import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { NPCTypeList } from './NPCTypeList';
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

// 858 obf: bootstrap.bmn.b
const field_4231 = true;
// 858 obf: bootstrap.bmn.a
const field_4232 = 6;

// 858 obf: bootstrap.bmn
export class NPCType {
    // 858 obf: bootstrap.bmn._ha
    readonly myList: NPCTypeList;
    // 858 obf: bootstrap.bmn._gz
    readonly myID: number;
    // 858 obf: bootstrap.bmn._ukd
    readonly op: (string | null)[] | null;
    // 858 obf: bootstrap.bmn.name
    name: string;
    // 858 obf: bootstrap.bmn._bfs
    readonly members: boolean;
    // 858 obf: bootstrap.bmn._kzq
    groundCursors: number[] | null;
    // 858 obf: bootstrap.bmn._ukf
    private attackcursor: number;
    // 858 obf: bootstrap.bmn._qs
    quest: number[] | null;
    // 858 obf: bootstrap.bmn._ukg
    headicon_id: number[] | undefined;
    // 858 obf: bootstrap.bmn._uki
    headicon_subid: number[] | undefined;
    // 858 obf: bootstrap.bmn.icon
    icon: number;
    // 858 obf: bootstrap.bmn._olk
    overlayheight: number;
    // 858 obf: bootstrap.bmn._ukk
    private reprioritiseattackop: number;
    // 858 obf: bootstrap.bmn._ogw
    vislevel: number;
    // 858 obf: bootstrap.bmn.params
    params: Record<number, string | number> | null;
    // 858 obf: bootstrap.bmn._kzx
    shadowed: boolean;
    // 858 obf: bootstrap.bmn._ukm
    private spotshadowtexture: number;
    // 858 obf: bootstrap.bmn._ukn
    private spotshadowtexturealpha: number;
    // 858 obf: bootstrap.bmn._ukp
    private models: number[] | null;
    // 858 obf: bootstrap.bmn._ukq
    private headmodel: number[] | null;
    // 858 obf: bootstrap.bmn._ukr
    private field_1854: Float32Array[] | undefined;
    // 858 obf: bootstrap.bmn._jbo
    recol_s: number[] | null;
    // 858 obf: bootstrap.bmn._geo
    recol_d: number[] | null;
    // 858 obf: bootstrap.bmn._lal
    recolourPalette: number[] | null;
    // 858 obf: bootstrap.bmn._lam
    recolindex: number[] | null;
    // 858 obf: bootstrap.bmn._lan
    retex_s: number[] | null;
    // 858 obf: bootstrap.bmn._lap
    retex_d: number[] | null;
    // 858 obf: bootstrap.bmn._lar
    retexindex: number[] | null;
    // 858 obf: bootstrap.bmn._uog
    tint_hue!: number;
    // 858 obf: bootstrap.bmn._uoi
    tint_saturation!: number;
    // 858 obf: bootstrap.bmn._uok
    tint_lightness!: number;
    // 858 obf: bootstrap.bmn._ukt
    tint_strength: number;
    // 858 obf: bootstrap.bmn.resize
    resize: Float32Array | null;
    // 858 obf: bootstrap.bmn._lav
    ambient: number;
    // 858 obf: bootstrap.bmn._lax
    contrast: number;
    // 858 obf: bootstrap.bmn._ukv
    antimacro: boolean;
    // 858 obf: bootstrap.bmn._ukx
    private field_1855: number;
    // 858 obf: bootstrap.bmn._lat
    picksizeshift: number;
    // 858 obf: bootstrap.bmn._ukz
    clickbox: AABB | null;
    // 858 obf: bootstrap.bmn._ulb
    private bas: number;
    // 858 obf: bootstrap.bmn._bny
    tileUnit: number;
    // 858 obf: bootstrap.bmn._ulc
    private drawabove: boolean;
    // 858 obf: bootstrap.bmn._ule
    private drawbelow: boolean;
    // 858 obf: bootstrap.bmn._ulf
    private follower: boolean;
    // 858 obf: bootstrap.bmn._ulg
    turnspeed: number;
    // 858 obf: bootstrap.bmn._haj
    active: boolean;
    // 858 obf: bootstrap.bmn._uli
    walksmoothing: boolean;
    // 858 obf: bootstrap.bmn._olm
    spotshadow: boolean;
    // 858 obf: bootstrap.bmn._ulk
    field_1856: number;
    // 858 obf: bootstrap.bmn._ull
    respawndir: number;
    // 858 obf: bootstrap.bmn._uln
    defaultmovemode: number;
    // 858 obf: bootstrap.bmn._ulo
    private minimap: boolean;
    // 858 obf: bootstrap.bmn._ulq
    mapelement: number;
    // 858 obf: bootstrap.bmn._uls
    private multinpc: number[] | null;
    // 858 obf: bootstrap.bmn._ult
    multivar: number;
    // 858 obf: bootstrap.bmn._ulv
    multivarbit: number;
    // 858 obf: bootstrap.bmn._ulw
    private bgsound_ready: number;
    // 858 obf: bootstrap.bmn._ulx
    private bgsound_crawl: number;
    // 858 obf: bootstrap.bmn._uly
    private bgsound_walk: number;
    // 858 obf: bootstrap.bmn._uma
    private bgsound_run: number;
    // 858 obf: bootstrap.bmn._umb
    bgsound_range: number;
    // 858 obf: bootstrap.bmn._umd
    bgsound_size: number;
    // 858 obf: bootstrap.bmn._ume
    bgsound_volume: number;
    // 858 obf: bootstrap.bmn._umf
    private field_1857: boolean;
    // 858 obf: bootstrap.bmn._umh
    bgsound_minrate: number;
    // 858 obf: bootstrap.bmn._umj
    bgsound_maxrate: number;
    // 858 obf: bootstrap.bmn._uml
    private field_1858: boolean;
    // 858 obf: bootstrap.bmn._uoe
    headmodel_count!: number;
    // 858 obf: bootstrap.bmn._olj
    field_1859!: number;
    // 858 obf: bootstrap.bmn.<init>
    constructor(arg0: number, arg1: NPCTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1665 ');
        }
        this.op = arg2;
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
        this.overlayheight = -1;
        this.reprioritiseattackop = -1;
        this.vislevel = -1;
        this.params = null;
        this.shadowed = true;
        this.spotshadowtexture = -1;
        this.spotshadowtexturealpha = 0;
        this.models = null;
        this.headmodel = null;
        this.field_1854 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.tint_strength = 0;
        this.resize = null;
        this.ambient = 64;
        this.contrast = 0;
        this.antimacro = true;
        this.field_1855 = 0;
        this.picksizeshift = 0;
        this.clickbox = null;
        this.bas = -1;
        this.tileUnit = 1;
        this.drawabove = false;
        this.drawbelow = false;
        this.follower = false;
        this.turnspeed = 32;
        this.active = true;
        this.walksmoothing = true;
        this.spotshadow = true;
        this.field_1856 = 0;
        this.respawndir = Math.PI;
        this.defaultmovemode = MoveSpeed.WALK;
        this.minimap = true;
        this.mapelement = -1;
        this.multinpc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound_ready = -1;
        this.bgsound_crawl = -1;
        this.bgsound_walk = -1;
        this.bgsound_run = -1;
        this.bgsound_range = 0;
        this.bgsound_size = 0;
        this.bgsound_volume = 255;
        this.field_1857 = false;
        this.bgsound_minrate = 256;
        this.bgsound_maxrate = 256;
        this.field_1858 = false;
    }

    // 858 obf: bootstrap.bmn._he
    method_87(): number {
        return this.myID;
    }

    // 858 obf: bootstrap.bmn._umm
    getOps(): (string | null)[] | null {
        return this.op;
    }

    // 858 obf: bootstrap.bmn.getName
    getName(): string {
        return this.name;
    }

    // 858 obf: bootstrap.bmn._lcg
    getCursor(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 858 obf: bootstrap.bmn._umo
    getReprioritiseAttackOp(): number {
        return this.reprioritiseattackop;
    }

    // 858 obf: bootstrap.bmn._oht
    getVisLevel(): number {
        return this.vislevel;
    }

    // 858 obf: bootstrap.bmn._lck
    getQuests(): number[] | null {
        return this.quest;
    }

    // 858 obf: bootstrap.bmn._bhk
    getIcon(): number {
        return this.icon;
    }

    // 858 obf: bootstrap.bmn._ldb
    isShadowed(): boolean {
        return this.shadowed;
    }

    // 858 obf: bootstrap.bmn._prs
    getSpotShadowTexture(): number {
        return this.spotshadowtexture;
    }

    // 858 obf: bootstrap.bmn._pru
    getSpotShadowTextureAlpha(): number {
        return this.spotshadowtexturealpha;
    }

    // 858 obf: bootstrap.bmn._fwc
    getOverlayHeight(): number {
        return this.overlayheight;
    }

    // 858 obf: bootstrap.bmn._ump
    getModels$1(): number[] | null {
        return this.models;
    }

    // 858 obf: bootstrap.bmn._umr
    getHeadModels(): number[] | null {
        return this.headmodel;
    }

    // 858 obf: bootstrap.bmn._ums
    getHeadIconIDs(): number[] | undefined {
        return this.headicon_id;
    }

    // 858 obf: bootstrap.bmn._umu
    getHeadIconSubIDs(): number[] | undefined {
        return this.headicon_subid;
    }

    // 858 obf: bootstrap.bmn._umv
    getRecolS(): number[] | null {
        return this.recol_s;
    }

    // 858 obf: bootstrap.bmn._bfk
    getRecolD(): number[] | null {
        return this.recol_d;
    }

    // 858 obf: bootstrap.bmn._umx
    getRecolIndices(): number[] | null {
        return this.recolindex;
    }

    // 858 obf: bootstrap.bmn._kjf
    getRetexS(): number[] | null {
        return this.retex_s;
    }

    // 858 obf: bootstrap.bmn._bfm
    getRetexD(): number[] | null {
        return this.retex_d;
    }

    // 858 obf: bootstrap.bmn._umy
    getRetexIndices(): number[] | null {
        return this.retexindex;
    }

    // 858 obf: bootstrap.bmn._kht
    getResize(): Float32Array | null {
        return this.resize;
    }

    // 858 obf: bootstrap.bmn._umz
    getAmbient(): number {
        return this.ambient;
    }

    // 858 obf: bootstrap.bmn._unb
    getPickSizeShift(): number {
        return this.picksizeshift;
    }

    // 858 obf: bootstrap.bmn._unc
    getClickbox(): AABB | null {
        return this.clickbox;
    }

    // 858 obf: bootstrap.bmn._und
    method_2148(): number {
        return this.field_1855;
    }

    // 858 obf: bootstrap.bmn._unf
    getBAS(): number {
        return this.bas;
    }

    // 858 obf: bootstrap.bmn._ung
    method_1868(): number {
        return this.tileUnit;
    }

    // 858 obf: bootstrap.bmn._uni
    getTurnSpeed(): number {
        return this.turnspeed;
    }

    // 858 obf: bootstrap.bmn._exo
    getActive(): boolean {
        return this.active;
    }

    // 858 obf: bootstrap.bmn._unk
    getFollower(): boolean {
        return this.follower;
    }

    // 858 obf: bootstrap.bmn._unl
    getDrawAbove(): boolean {
        return this.drawabove;
    }

    // 858 obf: bootstrap.bmn._unm
    getDrawBelow(): boolean {
        return this.drawbelow;
    }

    // 858 obf: bootstrap.bmn._tsx
    getMinimap(): boolean {
        return this.minimap;
    }

    // 858 obf: bootstrap.bmn._unn
    getMapElement(): number {
        return this.mapelement;
    }

    // 858 obf: bootstrap.bmn._uno
    getBackgroundSoundReady(): number {
        return this.bgsound_ready;
    }

    // 858 obf: bootstrap.bmn._unq
    getBackgroundSoundCrawl(): number {
        return this.bgsound_crawl;
    }

    // 858 obf: bootstrap.bmn._unr
    getBackgroundSoundWalk(): number {
        return this.bgsound_walk;
    }

    // 858 obf: bootstrap.bmn._unt
    getBackgroundSoundRun(): number {
        return this.bgsound_run;
    }

    // 858 obf: bootstrap.bmn._unu
    getBackgroundSoundRange(): number {
        return this.bgsound_range;
    }

    // 858 obf: bootstrap.bmn._unw
    getBackgroundSoundSize(): number {
        return this.bgsound_size;
    }

    // 858 obf: bootstrap.bmn._uny
    getBackgroundSoundVolume(): number {
        return this.bgsound_volume;
    }

    // 858 obf: bootstrap.bmn._uoa
    method_2149(): boolean {
        return this.field_1857;
    }

    // 858 obf: bootstrap.bmn._uob
    getBackgroundSoundMinRate(): number {
        return this.bgsound_minrate;
    }

    // 858 obf: bootstrap.bmn._uod
    getBackgroundSoundMaxRate(): number {
        return this.bgsound_maxrate;
    }

    // 858 obf: bootstrap.bmn.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.decodeNext(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('1666 ' + this.myID + '1666 ' + var2 + '1666 ' + var1);
            }
            var1 = var2;
        }
    }

    // 858 obf: bootstrap.bmn._yh
    decodeNext(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.gjstr();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.op![arg1 - 30] = arg0.gjstr();
        } else if (arg1 === 39) {
            this.contrast = arg0.g1s() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.g2();
                this.recol_d[var4] = arg0.g2();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.retex_s = new Array<number>(var5);
            this.retex_d = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retex_s[var6] = arg0.g2s();
                this.retex_d[var6] = arg0.g2s();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.recolourPalette = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.recolourPalette[var8] = arg0.g1s();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.g2();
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
            const var14 = arg0.g2();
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
            this.minimap = false;
        } else if (arg1 === 95) {
            this.vislevel = arg0.g2();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.g2();
            } else {
                this.resize[1] = arg0.g2();
            }
        } else if (arg1 === 99) {
            this.drawabove = true;
        } else if (arg1 === 100) {
            this.ambient = arg0.g1s() + 64;
        } else if (arg1 === 101) {
            this.contrast = arg0.g1s() * 5;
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
                    this.headicon_subid[var23] = arg0.gSmart1or2null();
                }
            }
        } else if (arg1 === 103) {
            this.turnspeed = arg0.g2();
        } else if (arg1 === 106 || arg1 === 118) {
            this.multivarbit = arg0.g2();
            if (this.multivarbit === 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.g2();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var24 = -1;
            if (arg1 === 118) {
                var24 = arg0.g2();
                if (var24 === 65535) {
                    var24 = -1;
                }
            }
            const var25 = arg0.g1();
            this.multinpc = new Array<number>(var25 + 2);
            for (let var26 = 0; var26 <= var25; var26++) {
                this.multinpc[var26] = arg0.g2();
                if (this.multinpc[var26] === 65535) {
                    this.multinpc[var26] = -1;
                }
            }
            this.multinpc[var25 + 1] = var24;
        } else if (arg1 === 107) {
            this.active = false;
        } else if (arg1 === 109) {
            this.walksmoothing = false;
        } else if (arg1 === 111) {
            this.spotshadow = false;
        } else if (arg1 === 113) {
            arg0.g2();
            arg0.g2();
        } else if (arg1 === 114) {
            arg0.g1s();
            arg0.g1s();
        } else if (arg1 === 119) {
            this.field_1856 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_1854 = new Array<Float32Array>(this.models!.length);
            const var27 = arg0.g1();
            for (let var28 = 0; var28 < var27; var28++) {
                const var29 = arg0.g1();
                this.field_1854[var29] = vec3.create();
                this.field_1854[var29][0] = arg0.g1s();
                this.field_1854[var29][1] = arg0.g1s();
                this.field_1854[var29][2] = arg0.g1s();
            }
        } else if (arg1 === 123) {
            this.overlayheight = arg0.g2();
        } else if (arg1 === 125) {
            this.respawndir = arg0.g1s();
        } else if (arg1 === 127) {
            this.bas = arg0.g2();
        } else if (arg1 === 128) {
            this.defaultmovemode = arg0.g1();
        } else if (arg1 === 134) {
            this.bgsound_ready = arg0.g2();
            if (this.bgsound_ready === 65535) {
                this.bgsound_ready = -1;
            }
            this.bgsound_crawl = arg0.g2();
            if (this.bgsound_crawl === 65535) {
                this.bgsound_crawl = -1;
            }
            this.bgsound_walk = arg0.g2();
            if (this.bgsound_walk === 65535) {
                this.bgsound_walk = -1;
            }
            this.bgsound_run = arg0.g2();
            if (this.bgsound_run === 65535) {
                this.bgsound_run = -1;
            }
            this.bgsound_range = arg0.g1();
        } else if (arg1 === 137) {
            this.attackcursor = arg0.g2();
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_4232);
                for (let var30 = 0; var30 < field_4232; var30++) {
                    this.groundCursors[var30] = -1;
                }
            }
            this.groundCursors[1] = this.attackcursor;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_1859 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.bgsound_volume = arg0.g1();
        } else if (arg1 === 141) {
            this.follower = true;
        } else if (arg1 === 142) {
            this.mapelement = arg0.g2();
        } else if (arg1 === 143) {
            this.drawbelow = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.op![arg1 - 150] = arg0.gjstr();
            if (!this.myList.getAllowMembers()) {
                this.op![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.tint_hue = arg0.g1s();
            this.tint_saturation = arg0.g1s();
            this.tint_lightness = arg0.g1s();
            this.tint_strength = arg0.g1s();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Array<number>(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.g2();
            }
        } else if (arg1 === 162) {
            this.field_1857 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.bgsound_minrate = arg0.g2();
            this.bgsound_maxrate = arg0.g2();
        } else if (arg1 === 165) {
            this.picksizeshift = arg0.g1();
        } else if (arg1 === 168) {
            this.bgsound_size = arg0.g1();
        } else if (arg1 === 169) {
            this.antimacro = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_4232);
                for (let var33 = 0; var33 < field_4232; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 170] = arg0.g2();
        } else if (arg1 === 178) {
            this.shadowed = false;
        } else if (arg1 === 179) {
            this.clickbox = AABB({
                clickboxPacket: arg0
            });
        } else if (arg1 === 180) {
            this.field_1855 = (arg0.g1() * 1e3) / 50;
        } else if (arg1 === 181) {
            this.spotshadowtexture = arg0.g2();
            this.spotshadowtexturealpha = arg0.g1();
        } else if (arg1 === 182) {
            this.field_1858 = true;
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
        }
    }

    // 858 obf: bootstrap.bmn._biz
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.myList.method_2143() === ModeGame.RUNESCAPE) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 858 obf: bootstrap.bmn._uoo
    isMultiNPC(): boolean {
        return this.multinpc !== null;
    }

    // 858 obf: bootstrap.bmn._uoq
    method_2150(): boolean {
        return this.field_1858;
    }

    // 858 obf: bootstrap.bmn._uor
    getMultiNPC(): NPCType | null | undefined {
        if (this.multinpc === null) {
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

    // 858 obf: bootstrap.bmn._uos
    method_2151(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 858 obf: bootstrap._gek
            method_1499: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_1499() * Math.pow(2, 16);
        }
        const var2 = this.myList.method_2144();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4 = this.myList.method_2145().find(var1);
            if (var4 === null) {
                if (this.myList.method_2145().getRemaining() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_636(var4)) {
                        this.myList.method_2145().put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.getStatus();
                if (!(var5 as { completed: unknown }).completed) {
                    return null;
                } else if (!(var5 as { successful: unknown }).successful) {
                    this.myList.method_2145().remove(var1);
                    return null;
                } else {
                    const var6 = var4.method_614();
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
                    this.myList.method_2145().remove(var1);
                    var4.method_603();
                    if (var7 !== undefined) {
                        var7.renderModel.uploadState();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 858 obf: bootstrap.bmn._kji
    getBodyModel(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._gek
            method_1499: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.getMultiNPC();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.getBodyModel(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2151(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 858 obf: bootstrap.bmn._oiz
    method_1710(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 858 obf: bootstrap._hav
            method_636: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 858 obf: bootstrap._gek
            method_1499: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.getMultiNPC();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1710(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_2151(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 858 obf: bootstrap.bmn._kjl
    getHeadModel(arg0?: {
        // 858 obf: bootstrap._gem
        getModels$0: () => number[];

        // 858 obf: bootstrap._gek
        method_1499: () => number;

        // 858 obf: bootstrap._bfk
        getRecolD: () => unknown;

        // 858 obf: bootstrap._bfm
        getRetexD: () => unknown;
    }): Model | null | undefined;

    // 858 obf: bootstrap.bmn._kjl
    getHeadModel(arg0?: {
        // 858 obf: bootstrap._gem
        getModels$0: () => number[];

        // 858 obf: bootstrap._gek
        method_1499: () => number;

        // 858 obf: bootstrap._bfk
        getRecolD: () => unknown;

        // 858 obf: bootstrap._bfm
        getRetexD: () => unknown;
    }) {
        if (this.multinpc !== null) {
            const var1 = this.getMultiNPC();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.getHeadModel(arg0);
        }
        if (this.headmodel === null && (arg0 === undefined || arg0.getModels$0() === undefined)) {
            return undefined;
        }
        return this.method_567(this.myList.method_2146(), this.headmodel, arg0);
    }

    // 858 obf: bootstrap.bmn._ojb
    method_1707(
        arg0: typeof RT7Core | undefined,
        arg1?: {
            // 858 obf: bootstrap._gem
            getModels$0: () => number[];

            // 858 obf: bootstrap._gek
            method_1499: () => number;

            // 858 obf: bootstrap._bfk
            getRecolD: () => unknown;

            // 858 obf: bootstrap._bfm
            getRetexD: () => unknown;
        }
    ): ModelRT7 | null | undefined;

    // 858 obf: bootstrap.bmn._ojb
    method_1707(
        arg0: typeof RT7Core | undefined,
        arg1?: {
            // 858 obf: bootstrap._gem
            getModels$0: () => number[];

            // 858 obf: bootstrap._gek
            method_1499: () => number;

            // 858 obf: bootstrap._bfk
            getRecolD: () => unknown;

            // 858 obf: bootstrap._bfm
            getRetexD: () => unknown;
        }
    ) {
        if (this.multinpc !== null) {
            const var1 = this.getMultiNPC();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1707(arg0, arg1);
        }
        if (this.headmodel === null && (arg1 === undefined || arg1.getModels$0() === undefined)) {
            return undefined;
        }
        return this.method_1600(arg0, this.myList.method_2147(), this.myList.method_2146(), this.headmodel, arg1);
    }

    // 858 obf: bootstrap.bmn._cdz
    method_567(
        arg0: {
            // 858 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 858 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: {
            // 858 obf: bootstrap._gem
            getModels$0: () => number[];

            // 858 obf: bootstrap._gek
            method_1499: () => number;

            // 858 obf: bootstrap._bfk
            getRecolD: () => unknown;

            // 858 obf: bootstrap._bfm
            getRetexD: () => unknown;
        }
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_1499() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.getModels$0() !== undefined) {
                var3 = arg2.getModels$0();
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.myList.getJs5ResourceProvider().fileReady(Js5Archive.JS5_MODELS, var3![var5], 0)) {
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
                        this.myList.getJs5ResourceProvider().getFile(Js5Archive.JS5_MODELS, var3![var7], 0, Js5FetchPriority.SHARED)
                    );
                    if (var6[var7].getModelVersion() < 13) {
                        var6[var7].scaleByPowerOfTwo(MapConstants.TILE_BITS_SCALE);
                    }
                    if (this.field_1854 !== undefined && this.field_1854[var7] !== undefined) {
                        var6[var7].translate(this.field_1854[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.getRecolD() !== undefined) {
                    (var2 as { recolour: (arg0: number[], arg1: unknown) => void }).recolour(this.recol_s, arg2.getRecolD());
                } else if (this.recolourPalette !== null) {
                    throw new Error('1667 ');
                } else if (this.recol_d !== null) {
                    (var2 as { recolour: (arg0: number[], arg1: number[]) => void }).recolour(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                if (arg2 !== undefined && arg2.getRetexD() !== undefined) {
                    (var2 as { retexture: (arg0: number[], arg1: unknown) => void }).retexture(this.retex_s, arg2.getRetexD());
                } else if (this.retex_d !== null) {
                    (var2 as { retexture: (arg0: number[], arg1: number[]) => void }).retexture(this.retex_s, this.retex_d);
                }
            }
            if (this.ambient !== undefined) {
                (var2 as { method_1200: (arg0: number) => void }).method_1200(this.ambient);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 858 obf: bootstrap.bmn._lel
    method_1600(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 858 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 858 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: {
            // 858 obf: bootstrap._gem
            getModels$0: () => number[];

            // 858 obf: bootstrap._gek
            method_1499: () => number;

            // 858 obf: bootstrap._bfk
            getRecolD: () => unknown;

            // 858 obf: bootstrap._bfm
            getRetexD: () => unknown;
        }
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_1499() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_567(arg2, arg3, arg4);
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

    // 858 obf: bootstrap.bmn.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.bmn._haa
    getConfigParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
