import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { NPCTypeList } from './NPCTypeList';
import type { class_15 } from '../../../../unidentified/class_15';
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

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.bgm.b
const field_6135 = true;
// 855 obf: bootstrap.bgm.a
const field_6136 = 6;

// 855 obf: bootstrap.bgm
export class NPCType {
    // 855 obf: bootstrap.bgm._hg
    readonly myList: NPCTypeList;
    // 855 obf: bootstrap.bgm._he
    readonly myID: number;
    // 855 obf: bootstrap.bgm._ulq
    readonly field_2259: (string | null)[] | null;
    // 855 obf: bootstrap.bgm.name
    name: string;
    // 855 obf: bootstrap.bgm._bfa
    readonly members: boolean;
    // 855 obf: bootstrap.bgm._lad
    groundCursors: number[] | null;
    // 855 obf: bootstrap.bgm._ulr
    private attackcursor: number;
    // 855 obf: bootstrap.bgm._qv
    quest: number[] | null;
    // 855 obf: bootstrap.bgm._ult
    headicon_id: number[] | undefined;
    // 855 obf: bootstrap.bgm._ulu
    headicon_subid: number[] | undefined;
    // 855 obf: bootstrap.bgm.icon
    icon: number;
    // 855 obf: bootstrap.bgm._omo
    field_3484: number;
    // 855 obf: bootstrap.bgm._ulv
    private reprioritiseattackop: number;
    // 855 obf: bootstrap.bgm._ohv
    field_3485: number;
    // 855 obf: bootstrap.bgm.params
    params: Record<number, string | number> | null;
    // 855 obf: bootstrap.bgm._lak
    field_2271: boolean;
    // 855 obf: bootstrap.bgm._ulw
    private field_3486: number;
    // 855 obf: bootstrap.bgm._ulx
    private field_3487: number;
    // 855 obf: bootstrap.bgm._ulz
    private models: number[] | null;
    // 855 obf: bootstrap.bgm._uma
    private headmodel: number[] | null;
    // 855 obf: bootstrap.bgm._umc
    private field_3488: Float32Array[] | undefined;
    // 855 obf: bootstrap.bgm._jbp
    recol_s: number[] | null;
    // 855 obf: bootstrap.bgm._gfo
    recol_d: number[] | null;
    // 855 obf: bootstrap.bgm._lav
    recolourPalette: number[] | null;
    // 855 obf: bootstrap.bgm._lax
    recolindex: number[] | null;
    // 855 obf: bootstrap.bgm._laz
    retex_s: number[] | null;
    // 855 obf: bootstrap.bgm._lba
    retex_d: number[] | null;
    // 855 obf: bootstrap.bgm._lbc
    retexindex: number[] | null;
    // 855 obf: bootstrap.bgm._upr
    field_2262: unknown;
    // 855 obf: bootstrap.bgm._ups
    field_2263: unknown;
    // 855 obf: bootstrap.bgm._upu
    field_2264: unknown;
    // 855 obf: bootstrap.bgm._ume
    field_2265: number;
    // 855 obf: bootstrap.bgm.resize
    resize: Float32Array | null;
    // 855 obf: bootstrap.bgm._lbf
    field_2267: number;
    // 855 obf: bootstrap.bgm._lbh
    field_2268: number;
    // 855 obf: bootstrap.bgm._umg
    field_2266: boolean;
    // 855 obf: bootstrap.bgm._umh
    private field_3489: number;
    // 855 obf: bootstrap.bgm._lbe
    field_3490: number;
    // 855 obf: bootstrap.bgm._umi
    field_2274: AABB | null;
    // 855 obf: bootstrap.bgm._umj
    private field_3491: number;
    // 855 obf: bootstrap.bgm._bne
    tileUnit: number;
    // 855 obf: bootstrap.bgm._uml
    private field_3492: boolean;
    // 855 obf: bootstrap.bgm._umm
    private field_3493: boolean;
    // 855 obf: bootstrap.bgm._umn
    private field_3494: boolean;
    // 855 obf: bootstrap.bgm._ump
    field_3270: number;
    // 855 obf: bootstrap.bgm._hbq
    field_2278: boolean;
    // 855 obf: bootstrap.bgm._umq
    walksmoothing: boolean;
    // 855 obf: bootstrap.bgm._omq
    field_3495: boolean;
    // 855 obf: bootstrap.bgm._umr
    field_3496: number;
    // 855 obf: bootstrap.bgm._ums
    field_3497: number;
    // 855 obf: bootstrap.bgm._umu
    field_3498: number;
    // 855 obf: bootstrap.bgm._umv
    private field_3499: boolean;
    // 855 obf: bootstrap.bgm._umw
    field_2284: number;
    // 855 obf: bootstrap.bgm._umy
    private multinpc: number[] | null;
    // 855 obf: bootstrap.bgm._umz
    multivar: number;
    // 855 obf: bootstrap.bgm._una
    multivarbit: number;
    // 855 obf: bootstrap.bgm._unc
    private bgsound_ready: number;
    // 855 obf: bootstrap.bgm._une
    private bgsound_crawl: number;
    // 855 obf: bootstrap.bgm._ung
    private bgsound_walk: number;
    // 855 obf: bootstrap.bgm._uni
    private bgsound_run: number;
    // 855 obf: bootstrap.bgm._unj
    field_2289: number;
    // 855 obf: bootstrap.bgm._unl
    field_2290: number;
    // 855 obf: bootstrap.bgm._unm
    field_2291: number;
    // 855 obf: bootstrap.bgm._uno
    private field_3500: boolean;
    // 855 obf: bootstrap.bgm._unq
    field_2293: number;
    // 855 obf: bootstrap.bgm._uns
    field_2294: number;
    // 855 obf: bootstrap.bgm._unu
    private field_3501: boolean;
    // 855 obf: bootstrap.bgm._upp
    headmodel_count!: number;
    // 855 obf: bootstrap.bgm._omm
    field_3502!: number;
    // 855 obf: bootstrap.bgm.<init>
    constructor(arg0: number, arg1: NPCTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1592 ');
        }
        this.field_2259 = arg2;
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
        this.field_3484 = -1;
        this.reprioritiseattackop = -1;
        this.field_3485 = -1;
        this.params = null;
        this.field_2271 = true;
        this.field_3486 = -1;
        this.field_3487 = 0;
        this.models = null;
        this.headmodel = null;
        this.field_3488 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_2265 = 0;
        this.resize = null;
        this.field_2267 = 64;
        this.field_2268 = 0;
        this.field_2266 = true;
        this.field_3489 = 0;
        this.field_3490 = 0;
        this.field_2274 = null;
        this.field_3491 = -1;
        this.tileUnit = 1;
        this.field_3492 = false;
        this.field_3493 = false;
        this.field_3494 = false;
        this.field_3270 = 32;
        this.field_2278 = true;
        this.walksmoothing = true;
        this.field_3495 = true;
        this.field_3496 = 0;
        this.field_3497 = Math.PI;
        this.field_3498 = MoveSpeed.field_1360;
        this.field_3499 = true;
        this.field_2284 = -1;
        this.multinpc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound_ready = -1;
        this.bgsound_crawl = -1;
        this.bgsound_walk = -1;
        this.bgsound_run = -1;
        this.field_2289 = 0;
        this.field_2290 = 0;
        this.field_2291 = 255;
        this.field_3500 = false;
        this.field_2293 = 256;
        this.field_2294 = 256;
        this.field_3501 = false;
    }

    // 855 obf: bootstrap.bgm._hm
    method_358(): number {
        return this.myID;
    }

    // 855 obf: bootstrap.bgm._unv
    method_1348(): (string | null)[] | null {
        return this.field_2259;
    }

    // 855 obf: bootstrap.bgm.getName
    getName(): string {
        return this.name;
    }

    // 855 obf: bootstrap.bgm._lcr
    method_1349(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 855 obf: bootstrap.bgm._unx
    method_1350(): number {
        return this.reprioritiseattackop;
    }

    // 855 obf: bootstrap.bgm._ois
    method_1344(): number {
        return this.field_3485;
    }

    // 855 obf: bootstrap.bgm._lcu
    method_1333(): number[] | null {
        return this.quest;
    }

    // 855 obf: bootstrap.bgm._bgs
    method_1385(): number {
        return this.icon;
    }

    // 855 obf: bootstrap.bgm._ldo
    method_1878(): boolean {
        return this.field_2271;
    }

    // 855 obf: bootstrap.bgm._ptb
    method_3375(): number {
        return this.field_3486;
    }

    // 855 obf: bootstrap.bgm._ptd
    method_3376(): number {
        return this.field_3487;
    }

    // 855 obf: bootstrap.bgm._fwv
    method_1845(): number {
        return this.field_3484;
    }

    // 855 obf: bootstrap.bgm._unz
    method_3185(): number[] | null {
        return this.models;
    }

    // 855 obf: bootstrap.bgm._uob
    method_3186(): number[] | null {
        return this.headmodel;
    }

    // 855 obf: bootstrap.bgm._uod
    method_3377(): number[] | undefined {
        return this.headicon_id;
    }

    // 855 obf: bootstrap.bgm._uof
    method_3378(): number[] | undefined {
        return this.headicon_subid;
    }

    // 855 obf: bootstrap.bgm._uoh
    method_1970(): number[] | null {
        return this.recol_s;
    }

    // 855 obf: bootstrap.bgm._beq
    method_1967(): number[] | null {
        return this.recol_d;
    }

    // 855 obf: bootstrap.bgm._uoi
    method_3379(): number[] | null {
        return this.recolindex;
    }

    // 855 obf: bootstrap.bgm._kji
    method_1971(): number[] | null {
        return this.retex_s;
    }

    // 855 obf: bootstrap.bgm._bes
    method_1968(): number[] | null {
        return this.retex_d;
    }

    // 855 obf: bootstrap.bgm._uok
    method_3380(): number[] | null {
        return this.retexindex;
    }

    // 855 obf: bootstrap.bgm._khs
    method_1972(): Float32Array | null {
        return this.resize;
    }

    // 855 obf: bootstrap.bgm._uol
    method_1973(): number {
        return this.field_2267;
    }

    // 855 obf: bootstrap.bgm._uon
    method_3381(): number {
        return this.field_3490;
    }

    // 855 obf: bootstrap.bgm._uoo
    method_1872(): AABB | null {
        return this.field_2274;
    }

    // 855 obf: bootstrap.bgm._uoq
    method_3382(): number {
        return this.field_3489;
    }

    // 855 obf: bootstrap.bgm._uos
    method_3383(): number {
        return this.field_3491;
    }

    // 855 obf: bootstrap.bgm._uot
    method_1318(): number {
        return this.tileUnit;
    }

    // 855 obf: bootstrap.bgm._uov
    method_3384(): number {
        return this.field_3270;
    }

    // 855 obf: bootstrap.bgm._exi
    method_1347(): boolean {
        return this.field_2278;
    }

    // 855 obf: bootstrap.bgm._uow
    method_3385(): boolean {
        return this.field_3494;
    }

    // 855 obf: bootstrap.bgm._uoy
    method_3386(): boolean {
        return this.field_3492;
    }

    // 855 obf: bootstrap.bgm._upa
    method_3387(): boolean {
        return this.field_3493;
    }

    // 855 obf: bootstrap.bgm._ttv
    method_3210(): boolean {
        return this.field_3499;
    }

    // 855 obf: bootstrap.bgm._upb
    method_1988(): number {
        return this.field_2284;
    }

    // 855 obf: bootstrap.bgm._upc
    method_3388(): number {
        return this.bgsound_ready;
    }

    // 855 obf: bootstrap.bgm._upe
    method_3389(): number {
        return this.bgsound_crawl;
    }

    // 855 obf: bootstrap.bgm._upf
    method_3390(): number {
        return this.bgsound_walk;
    }

    // 855 obf: bootstrap.bgm._upg
    method_3391(): number {
        return this.bgsound_run;
    }

    // 855 obf: bootstrap.bgm._upi
    method_1884(): number {
        return this.field_2289;
    }

    // 855 obf: bootstrap.bgm._upj
    method_1885(): number {
        return this.field_2290;
    }

    // 855 obf: bootstrap.bgm._upk
    method_1883(): number {
        return this.field_2291;
    }

    // 855 obf: bootstrap.bgm._upl
    method_1993(): boolean {
        return this.field_3500;
    }

    // 855 obf: bootstrap.bgm._upn
    method_1995(): number {
        return this.field_2293;
    }

    // 855 obf: bootstrap.bgm._upo
    method_1996(): number {
        return this.field_2294;
    }

    // 855 obf: bootstrap.bgm.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.method_1997(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('1593 ' + this.myID + '1593 ' + var2 + '1593 ' + var1);
            }
            var1 = var2;
        }
    }

    // 855 obf: bootstrap.bgm._yd
    method_1997(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_661();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2259![arg1 - 30] = arg0.method_661();
        } else if (arg1 === 39) {
            this.field_2268 = arg0.method_145() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.method_142();
                this.recol_d[var4] = arg0.method_142();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.retex_s = new Array<number>(var5);
            this.retex_d = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.retex_s[var6] = arg0.method_647();
                this.retex_d[var6] = arg0.method_647();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.recolourPalette = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.recolourPalette[var8] = arg0.method_145();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.method_142();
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
            const var14 = arg0.method_142();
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
            this.field_3499 = false;
        } else if (arg1 === 95) {
            this.field_3485 = arg0.method_142();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.method_142();
            } else {
                this.resize[1] = arg0.method_142();
            }
        } else if (arg1 === 99) {
            this.field_3492 = true;
        } else if (arg1 === 100) {
            this.field_2267 = arg0.method_145() + 64;
        } else if (arg1 === 101) {
            this.field_2268 = arg0.method_145() * 5;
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
                    this.headicon_subid[var23] = arg0.method_655();
                }
            }
        } else if (arg1 === 103) {
            this.field_3270 = arg0.method_142();
        } else if (arg1 === 106 || arg1 === 118) {
            this.multivarbit = arg0.method_142();
            if (this.multivarbit === 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_142();
            if (this.multivar === 65535) {
                this.multivar = -1;
            }
            let var24 = -1;
            if (arg1 === 118) {
                var24 = arg0.method_142();
                if (var24 === 65535) {
                    var24 = -1;
                }
            }
            const var25 = arg0.g1();
            this.multinpc = new Array<number>(var25 + 2);
            for (let var26 = 0; var26 <= var25; var26++) {
                this.multinpc[var26] = arg0.method_142();
                if (this.multinpc[var26] === 65535) {
                    this.multinpc[var26] = -1;
                }
            }
            this.multinpc[var25 + 1] = var24;
        } else if (arg1 === 107) {
            this.field_2278 = false;
        } else if (arg1 === 109) {
            this.walksmoothing = false;
        } else if (arg1 === 111) {
            this.field_3495 = false;
        } else if (arg1 === 113) {
            arg0.method_142();
            arg0.method_142();
        } else if (arg1 === 114) {
            arg0.method_145();
            arg0.method_145();
        } else if (arg1 === 119) {
            this.field_3496 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_3488 = new Array<Float32Array>(this.models!.length);
            const var27 = arg0.g1();
            for (let var28 = 0; var28 < var27; var28++) {
                const var29 = arg0.g1();
                this.field_3488[var29] = vec3.create();
                this.field_3488[var29][0] = arg0.method_145();
                this.field_3488[var29][1] = arg0.method_145();
                this.field_3488[var29][2] = arg0.method_145();
            }
        } else if (arg1 === 123) {
            this.field_3484 = arg0.method_142();
        } else if (arg1 === 125) {
            this.field_3497 = arg0.method_145();
        } else if (arg1 === 127) {
            this.field_3491 = arg0.method_142();
        } else if (arg1 === 128) {
            this.field_3498 = arg0.g1();
        } else if (arg1 === 134) {
            this.bgsound_ready = arg0.method_142();
            if (this.bgsound_ready === 65535) {
                this.bgsound_ready = -1;
            }
            this.bgsound_crawl = arg0.method_142();
            if (this.bgsound_crawl === 65535) {
                this.bgsound_crawl = -1;
            }
            this.bgsound_walk = arg0.method_142();
            if (this.bgsound_walk === 65535) {
                this.bgsound_walk = -1;
            }
            this.bgsound_run = arg0.method_142();
            if (this.bgsound_run === 65535) {
                this.bgsound_run = -1;
            }
            this.field_2289 = arg0.g1();
        } else if (arg1 === 137) {
            this.attackcursor = arg0.method_142();
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6136);
                for (let var30 = 0; var30 < field_6136; var30++) {
                    this.groundCursors[var30] = -1;
                }
            }
            this.groundCursors[1] = this.attackcursor;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_3502 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.field_2291 = arg0.g1();
        } else if (arg1 === 141) {
            this.field_3494 = true;
        } else if (arg1 === 142) {
            this.field_2284 = arg0.method_142();
        } else if (arg1 === 143) {
            this.field_3493 = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2259![arg1 - 150] = arg0.method_661();
            if (!this.myList.method_1975()) {
                this.field_2259![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.field_2262 = arg0.method_145();
            this.field_2263 = arg0.method_145();
            this.field_2264 = arg0.method_145();
            this.field_2265 = arg0.method_145();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Array<number>(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_142();
            }
        } else if (arg1 === 162) {
            this.field_3500 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.field_2293 = arg0.method_142();
            this.field_2294 = arg0.method_142();
        } else if (arg1 === 165) {
            this.field_3490 = arg0.g1();
        } else if (arg1 === 168) {
            this.field_2290 = arg0.g1();
        } else if (arg1 === 169) {
            this.field_2266 = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.groundCursors === null) {
                this.groundCursors = new Array<number>(field_6136);
                for (let var33 = 0; var33 < field_6136; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 170] = arg0.method_142();
        } else if (arg1 === 178) {
            this.field_2271 = false;
        } else if (arg1 === 179) {
            this.field_2274 = AABB({
                field_1001: arg0
            });
        } else if (arg1 === 180) {
            this.field_3489 = (arg0.g1() * 1e3) / 50;
        } else if (arg1 === 181) {
            this.field_3486 = arg0.method_142();
            this.field_3487 = arg0.g1();
        } else if (arg1 === 182) {
            this.field_3501 = true;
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
        }
    }

    // 855 obf: bootstrap.bgm._bhu
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.myList.method_3370() === ModeGame.field_1710) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 855 obf: bootstrap.bgm._upw
    method_3392(): boolean {
        return this.multinpc !== null;
    }

    // 855 obf: bootstrap.bgm._uqa
    method_1343(): boolean {
        return this.field_3501;
    }

    // 855 obf: bootstrap.bgm._uqc
    method_3393(): NPCType | null | undefined {
        if (this.multinpc === null || this.myList.method_1976() === null) {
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

    // 855 obf: bootstrap.bgm._uqd
    method_3394(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 855 obf: bootstrap._gfi
            method_1245: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_1245() * Math.pow(2, 16);
        }
        const var2 = this.myList.method_3371();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4 = this.myList.method_3372().find(var1);
            if (var4 === null) {
                if (this.myList.method_3372().getRemaining() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_1851(var4)) {
                        this.myList.method_3372().put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.method_1507();
                if (!(var5 as { field_2071: unknown }).field_2071) {
                    return null;
                } else if (!(var5 as { field_2075: unknown }).field_2075) {
                    this.myList.method_3372().remove(var1);
                    return null;
                } else {
                    const var6 = var4.method_1806();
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
                    this.myList.method_3372().remove(var1);
                    var4.method_1795();
                    if (var7 !== undefined) {
                        var7.renderModel.method_105();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 855 obf: bootstrap.bgm._kjm
    method_2478(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._gfi
            method_1245: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_3393();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2478(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_3394(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 855 obf: bootstrap.bgm._oke
    method_2847(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 855 obf: bootstrap._hce
            method_1851: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 855 obf: bootstrap._gfi
            method_1245: () => number;
        }
    ): null | undefined {
        if (this.multinpc !== null) {
            const var1 = this.method_3393();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2847(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_3394(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 855 obf: bootstrap.bgm._kjp
    method_2480(arg0?: class_15): Model | null | undefined;

    // 855 obf: bootstrap.bgm._kjp
    method_2480(arg0?: class_15) {
        if (this.multinpc !== null) {
            const var1 = this.method_3393();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2480(arg0);
        }
        if (this.headmodel === null && (arg0 === undefined || arg0.method_1874() === undefined)) {
            return undefined;
        }
        return this.method_751(this.myList.method_3373(), this.headmodel, arg0);
    }

    // 855 obf: bootstrap.bgm._oki
    method_2844(arg0: typeof RT7Core | undefined, arg1?: class_15): ModelRT7 | null | undefined;

    // 855 obf: bootstrap.bgm._oki
    method_2844(arg0: typeof RT7Core | undefined, arg1?: class_15) {
        if (this.multinpc !== null) {
            const var1 = this.method_3393();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_2844(arg0, arg1);
        }
        if (this.headmodel === null && (arg1 === undefined || arg1.method_1874() === undefined)) {
            return undefined;
        }
        return this.method_2270(arg0, this.myList.method_3374(), this.myList.method_3373(), this.headmodel, arg1);
    }

    // 855 obf: bootstrap.bgm._ccs
    method_751(
        arg0: {
            // 855 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 855 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: class_15
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_1245() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.method_1874() !== undefined) {
                var3 = arg2.method_1874() as number[] | null;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.myList.method_247().method_778(Js5Archive.field_394, var3![var5], 0)) {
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
                        this.myList.method_247().getFile(Js5Archive.field_394, var3![var7], 0, Js5FetchPriority.field_324)
                    );
                    if (var6[var7].method_1939() < 13) {
                        var6[var7].method_1942(MapConstants.field_1419);
                    }
                    if (this.field_3488 !== undefined && this.field_3488[var7] !== undefined) {
                        var6[var7].translate(this.field_3488[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.method_1967() !== undefined) {
                    (var2 as { method_1944: (arg0: unknown[], arg1: unknown) => void }).method_1944(this.recol_s, arg2.method_1967());
                } else if (this.recolourPalette !== null) {
                    throw new Error('1594 ');
                } else if (this.recol_d !== null) {
                    (var2 as { method_1944: (arg0: unknown[], arg1: unknown[]) => void }).method_1944(this.recol_s, this.recol_d);
                }
            }
            if (this.retex_s !== null) {
                if (arg2 !== undefined && arg2.method_1968() !== undefined) {
                    (var2 as { method_1946: (arg0: unknown[], arg1: unknown) => void }).method_1946(this.retex_s, arg2.method_1968());
                } else if (this.retex_d !== null) {
                    (var2 as { method_1946: (arg0: unknown[], arg1: unknown[]) => void }).method_1946(this.retex_s, this.retex_d);
                }
            }
            if (this.field_2267 !== undefined) {
                (var2 as { method_1948: (arg0: number) => void }).method_1948(this.field_2267);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 855 obf: bootstrap.bgm._lfc
    method_2270(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 855 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 855 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: class_15
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_1245() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_751(arg2, arg3, arg4);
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

    // 855 obf: bootstrap.bgm.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.bgm._hbh
    method_2003(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
