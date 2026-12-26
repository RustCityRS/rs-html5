import type { LinkMap } from '../../scene/LinkMap';
import type { BuildModelMainResult } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { LocTypeList } from './LocTypeList';
import type { class_29 } from '../../../../unidentified/class_29';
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

// 854 obf: bootstrap.bol

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.bol.a
const field_6538 = 6;
// 854 obf: bootstrap.bol.b
const field_6539 = 'null';

// 854 obf: bootstrap.bol
export class LocType {
    // 854 obf: bootstrap.bol._hj
    readonly myList: LocTypeList;
    // 854 obf: bootstrap.bol._hh
    readonly myID: number;
    // 854 obf: bootstrap.bol._uln
    readonly field_2208: (string | null)[] | null;
    // 854 obf: bootstrap.bol.name
    name: string;
    // 854 obf: bootstrap.bol._bfb
    members: boolean;
    // 854 obf: bootstrap.bol._xqf
    private field_3907: boolean;
    // 854 obf: bootstrap.bol._kzt
    groundCursors: Int32Array | null;
    // 854 obf: bootstrap.bol._re
    quest: Int32Array | null;
    // 854 obf: bootstrap.bol.params
    params: Record<number, string | number> | null;
    // 854 obf: bootstrap.bol._xqg
    private model_shape: Int32Array | null;
    // 854 obf: bootstrap.bol._gfs
    model$0: Int32Array[] | null;
    // 854 obf: bootstrap.bol.resize
    resize: Int32Array | null;
    // 854 obf: bootstrap.bol.offset
    offset: Int32Array | null;
    // 854 obf: bootstrap.bol._xqh
    private field_3908: Float32Array | null;
    // 854 obf: bootstrap.bol._nom
    mirror: boolean;
    // 854 obf: bootstrap.bol._jbq
    recol_s: Uint32Array | null;
    // 854 obf: bootstrap.bol._gfu
    recol_d: Uint32Array | null;
    // 854 obf: bootstrap.bol._lan
    recolourPalette: Int32Array | null;
    // 854 obf: bootstrap.bol._lap
    recolindex: Int32Array | null;
    // 854 obf: bootstrap.bol._laq
    retex_s: Int32Array | null;
    // 854 obf: bootstrap.bol._las
    retex_d: Int32Array | null;
    // 854 obf: bootstrap.bol._lat
    retexindex: Int32Array | null;
    // 854 obf: bootstrap.bol._upp
    field_2215: unknown;
    // 854 obf: bootstrap.bol._upq
    field_2216: unknown;
    // 854 obf: bootstrap.bol._ups
    field_2217: unknown;
    // 854 obf: bootstrap.bol._umc
    field_2218: number;
    // 854 obf: bootstrap.bol._umd
    field_2221: boolean;
    // 854 obf: bootstrap.bol._hwh
    hillChangeMode: number;
    // 854 obf: bootstrap.bol._hwj
    hillChangeValue: number;
    // 854 obf: bootstrap.bol._law
    field_2219: number;
    // 854 obf: bootstrap.bol._lay
    field_2220: number;
    // 854 obf: bootstrap.bol._xqi
    field_3909: boolean;
    // 854 obf: bootstrap.bol._xqk
    private field_3910: boolean;
    // 854 obf: bootstrap.bol._kzz
    field_2211: boolean;
    // 854 obf: bootstrap.bol._xqm
    private field_3911: number;
    // 854 obf: bootstrap.bol._xqo
    private field_3912: number;
    // 854 obf: bootstrap.bol._umg
    field_2224: AABB | null;
    // 854 obf: bootstrap.bol._xqq
    private anim: Int32Array | number[] | null;
    // 854 obf: bootstrap.bol._xqr
    private anim_weight: Int32Array | null;
    // 854 obf: bootstrap.bol._xqs
    randomanimframe: boolean;
    // 854 obf: bootstrap.bol._xqt
    field_1697: boolean;
    // 854 obf: bootstrap.bol._xfy
    field_1794: number;
    // 854 obf: bootstrap.bol._xfz
    field_1795: number;
    // 854 obf: bootstrap.bol._rc
    blockwalk: number;
    // 854 obf: bootstrap.bol._rd
    field_3913: boolean;
    // 854 obf: bootstrap.bol._hbg
    field_1746: number;
    // 854 obf: bootstrap.bol._xqv
    private field_3914: number;
    // 854 obf: bootstrap.bol._xtn
    field_3915!: number;
    // 854 obf: bootstrap.bol._xqx
    breakroutefinding: boolean;
    // 854 obf: bootstrap.bol._xqz
    private raiseobject: number;
    // 854 obf: bootstrap.bol._xra
    private field_3916: number;
    // 854 obf: bootstrap.bol._xrc
    private field_3917: boolean;
    // 854 obf: bootstrap.bol._xre
    private field_3918: number;
    // 854 obf: bootstrap.bol._umy
    field_2235: number;
    // 854 obf: bootstrap.bol._xrf
    private field_3919: number;
    // 854 obf: bootstrap.bol._xrg
    private field_3920: boolean;
    // 854 obf: bootstrap.bol._xrh
    private field_3921: number;
    // 854 obf: bootstrap.bol._xrj
    private field_3922: boolean;
    // 854 obf: bootstrap.bol._xrl
    private multiloc: Int32Array | null;
    // 854 obf: bootstrap.bol._una
    multivar: number;
    // 854 obf: bootstrap.bol._unc
    multivarbit: number;
    // 854 obf: bootstrap.bol._xex
    bgsound: number;
    // 854 obf: bootstrap.bol._unk
    field_2236: number;
    // 854 obf: bootstrap.bol._unm
    field_2237: number;
    // 854 obf: bootstrap.bol._uno
    field_2238: number;
    // 854 obf: bootstrap.bol._xrm
    private field_3923: boolean;
    // 854 obf: bootstrap.bol._unq
    field_2240: number;
    // 854 obf: bootstrap.bol._uns
    field_2241: number;
    // 854 obf: bootstrap.bol._xez
    field_1773: number;
    // 854 obf: bootstrap.bol._xfa
    field_1774: boolean | number;
    // 854 obf: bootstrap.bol._xfb
    field_1775: number;
    // 854 obf: bootstrap.bol._xfd
    field_1776: number;
    // 854 obf: bootstrap.bol._xff
    field_1777: number;
    // 854 obf: bootstrap.bol._nrs
    bgsound_mindelay: number;
    // 854 obf: bootstrap.bol._nru
    bgsound_maxdelay: number;
    // 854 obf: bootstrap.bol._nrr
    bgsound_random: Int32Array | undefined;
    // 854 obf: bootstrap.bol._xfh
    field_1799: number;
    // 854 obf: bootstrap.bol._xfj
    field_1778: boolean | number;
    // 854 obf: bootstrap.bol._xfk
    field_1779: number;
    // 854 obf: bootstrap.bol._xfm
    field_1780: number;
    // 854 obf: bootstrap.bol._xfn
    field_1781: number;
    // 854 obf: bootstrap.bol.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1946 ');
        }
        this.field_2208 = arg2;
        this.myID = arg0;
        this.myList = arg1;
        this.name = field_6539;
        this.members = false;
        this.field_3907 = false;
        this.groundCursors = null;
        this.quest = null;
        this.params = null;
        this.model_shape = null;
        this.model$0 = null;
        this.resize = null;
        this.offset = null;
        this.field_3908 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.recolourPalette = null;
        this.recolindex = null;
        this.retex_s = null;
        this.retex_d = null;
        this.retexindex = null;

        this.field_2218 = 0;
        this.field_2221 = false;
        this.hillChangeMode = HillChange.field_882;
        this.hillChangeValue = -1;
        this.field_2219 = 64;
        this.field_2220 = 0;
        this.field_3909 = false;
        this.field_3910 = true;
        this.field_2211 = true;
        this.field_3911 = -1;
        this.field_3912 = LocIndoorsOverride.field_648;
        this.field_2224 = null;
        this.anim = null;
        this.anim_weight = null;
        this.randomanimframe = true;
        this.field_1697 = false;
        this.field_1794 = 1;
        this.field_1795 = 1;
        this.blockwalk = 2;
        this.field_3913 = true;
        this.field_1746 = -1;
        this.field_3914 = 64;

        this.breakroutefinding = false;
        this.raiseobject = -1;
        this.field_3916 = 0;
        this.field_3917 = false;
        this.field_3918 = LocFindability.field_3213;
        this.field_2235 = -1;
        this.field_3919 = -1;
        this.field_3920 = false;
        this.field_3921 = 0;
        this.field_3922 = false;
        this.multiloc = null;
        this.multivar = -1;
        this.multivarbit = -1;
        this.bgsound = -1;
        this.field_2236 = 0;
        this.field_2237 = 0;
        this.field_2238 = 255;
        this.field_3923 = false;
        this.field_2240 = 256;
        this.field_2241 = 256;
        this.field_1773 = 0;
        this.field_1774 = false;
        this.field_1775 = 3e3;
        this.field_1776 = 0;
        this.field_1777 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_1799 = 0;
        this.field_1778 = false;
        this.field_1779 = 3e3;
        this.field_1780 = 0;
        this.field_1781 = 1;
    }

    // 854 obf: bootstrap.bol._ho
    method_798(): number {
        return this.myID;
    }

    // 854 obf: bootstrap.bol._unu
    method_2027(): unknown {
        if (!this.myList.method_2017() && this.members) {
            return null;
        }
        return this.field_2208;
    }

    // 854 obf: bootstrap.bol.getName
    getName(): string {
        return this.name;
    }

    // 854 obf: bootstrap.bol._xro
    method_1685(): boolean {
        return this.field_3907;
    }

    // 854 obf: bootstrap.bol._lch
    method_2028(arg0: number): number {
        if (this.groundCursors === null) {
            return -1;
        } else {
            return this.groundCursors[arg0];
        }
    }

    // 854 obf: bootstrap.bol._lck
    method_2031(): Int32Array | null {
        return this.quest;
    }

    // 854 obf: bootstrap.bol._xrq
    method_3751(): Int32Array | null {
        return this.model_shape;
    }

    // 854 obf: bootstrap.bol._gfr
    method_1680(): Int32Array[] | null {
        return this.model$0;
    }

    // 854 obf: bootstrap.bol._khf
    method_2013(): Int32Array | null {
        return this.resize;
    }

    // 854 obf: bootstrap.bol._wkf
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 854 obf: bootstrap.bol._xrr
    method_3752(): boolean {
        return this.mirror;
    }

    // 854 obf: bootstrap.bol._uoc
    method_2011(): Uint32Array | null {
        return this.recol_s;
    }

    // 854 obf: bootstrap.bol._beu
    method_2008(): Uint32Array | null {
        return this.recol_d;
    }

    // 854 obf: bootstrap.bol._kip
    method_2012(): Int32Array | null {
        return this.retex_s;
    }

    // 854 obf: bootstrap.bol._bev
    method_2009(): Int32Array | null {
        return this.retex_d;
    }

    // 854 obf: bootstrap.bol._xrt
    method_1581(): number {
        return this.hillChangeMode;
    }

    // 854 obf: bootstrap.bol._xru
    method_1582(): number {
        return this.hillChangeValue;
    }

    // 854 obf: bootstrap.bol._uoi
    method_2014(): number {
        return this.field_2219;
    }

    // 854 obf: bootstrap.bol._xrw
    method_1797(): number {
        return this.field_3911;
    }

    // 854 obf: bootstrap.bol._xrx
    method_1798(): number {
        return this.field_3912;
    }

    // 854 obf: bootstrap.bol._ldg
    method_1684(arg0: number): boolean {
        if (!this.field_2211) {
            return false;
        }
        if (arg0 === LocShape.field_1609 && !this.field_3910) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bol._uok
    method_1678(): AABB | null {
        return this.field_2224;
    }

    // 854 obf: bootstrap.bol._xrz
    method_1794(): Int32Array | number[] | null {
        return this.anim;
    }

    // 854 obf: bootstrap.bol._xsb
    method_3780(): boolean {
        return this.field_1697;
    }

    // 854 obf: bootstrap.bol._xsd
    method_1555(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_1794;
        } else {
            return this.field_1795;
        }
    }

    // 854 obf: bootstrap.bol._xsf
    method_1556(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_1795;
        } else {
            return this.field_1794;
        }
    }

    // 854 obf: bootstrap.bol._eyf
    method_1557(): boolean {
        return this.field_1746 === 1;
    }

    // 854 obf: bootstrap.bol._xsh
    method_1856(): number {
        return this.field_3914;
    }

    // 854 obf: bootstrap.bol._xsi
    method_1686(arg0: number): number {
        if (arg0 === LocShape.field_1609) {
            return this.field_3916;
        } else {
            return 0;
        }
    }

    // 854 obf: bootstrap.bol._xsk
    method_1554(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.method_1564(arg0) && this.raiseobject === 1) || (arg0 === LocShape.field_1609 && this.field_3916 !== 0);
    }

    // 854 obf: bootstrap.bol._xsm
    method_1793(): boolean {
        return this.field_3917;
    }

    // 854 obf: bootstrap.bol._xso
    method_3781(): number {
        return this.field_3918;
    }

    // 854 obf: bootstrap.bol._uoz
    method_2049(): number {
        return this.field_2235;
    }

    // 854 obf: bootstrap.bol._xsq
    method_2496(): number {
        return this.field_3919;
    }

    // 854 obf: bootstrap.bol._xss
    method_2497(): boolean {
        return this.field_3920;
    }

    // 854 obf: bootstrap.bol._xst
    method_2498(): number {
        return this.field_3921;
    }

    // 854 obf: bootstrap.bol._xsu
    method_2499(): boolean {
        return this.field_3922;
    }

    // 854 obf: bootstrap.bol._xsv
    method_1687(): number {
        return this.bgsound;
    }

    // 854 obf: bootstrap.bol._upg
    method_1690(): number {
        return this.field_2236;
    }

    // 854 obf: bootstrap.bol._upi
    method_1691(): number {
        return this.field_2237;
    }

    // 854 obf: bootstrap.bol._upj
    method_1689(): number {
        return this.field_2238;
    }

    // 854 obf: bootstrap.bol._upk
    method_2054(): boolean {
        return true;
    }

    // 854 obf: bootstrap.bol._xsw
    method_3782(): boolean {
        return this.field_3923;
    }

    // 854 obf: bootstrap.bol._upl
    method_2055(): number {
        return this.field_2240;
    }

    // 854 obf: bootstrap.bol._upm
    method_2056(): number {
        return this.field_2241;
    }

    // 854 obf: bootstrap.bol._xsx
    method_1688(): number {
        return this.field_1773;
    }

    // 854 obf: bootstrap.bol._xsy
    method_1692(): boolean | number {
        return this.field_1774;
    }

    // 854 obf: bootstrap.bol._xsz
    method_1693(): number {
        return this.field_1775;
    }

    // 854 obf: bootstrap.bol._xta
    method_1694(): number {
        return this.field_1776;
    }

    // 854 obf: bootstrap.bol._xtb
    method_1695(): number {
        return this.field_1777;
    }

    // 854 obf: bootstrap.bol._xtc
    method_1702(): number {
        return this.bgsound_mindelay;
    }

    // 854 obf: bootstrap.bol._xte
    method_1703(): number {
        return this.bgsound_maxdelay;
    }

    // 854 obf: bootstrap.bol._xtf
    method_1696(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 854 obf: bootstrap.bol._xth
    method_1697(): number {
        return this.field_1799;
    }

    // 854 obf: bootstrap.bol._xti
    method_1698(): boolean | number {
        return this.field_1778;
    }

    // 854 obf: bootstrap.bol._xtk
    method_1699(): number {
        return this.field_1779;
    }

    // 854 obf: bootstrap.bol._xtl
    method_1700(): number {
        return this.field_1780;
    }

    // 854 obf: bootstrap.bol._xtm
    method_1701(): number {
        return this.field_1781;
    }

    // 854 obf: bootstrap.bol.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1947 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_2057(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 854 obf: bootstrap.bol._yk
    method_2057(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.model_shape = new Int32Array(var1);
            this.model$0 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.model_shape[var2] = arg0.method_113();
                const var3 = arg0.g1();
                this.model$0[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.model$0[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_111();
        } else if (arg1 === 14) {
            this.field_1794 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_1795 = arg0.g1();
        } else if (arg1 === 17) {
            this.blockwalk = 0;
            this.field_3913 = false;
        } else if (arg1 === 18) {
            this.field_3913 = false;
        } else if (arg1 === 19) {
            this.field_1746 = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.field_883;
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
            this.field_3914 = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.field_2219 = arg0.method_113() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2208![arg1 - 30] = arg0.method_111();
        } else if (arg1 === 39) {
            this.field_2220 = arg0.method_113() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.method_112();
                this.recol_d[var7] = arg0.method_112();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.retex_s = new Int32Array(var8);
            this.retex_d = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.retex_s[var9] = arg0.method_163();
                this.retex_d[var9] = arg0.method_163();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.recolourPalette = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.recolourPalette[var11] = arg0.method_113();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.method_112();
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
            const var17 = arg0.method_112();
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
            this.resize[arg1 - 65] = arg0.method_112();
        } else if (arg1 === 69) {
            this.field_3915 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.method_163() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.method_163() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.breakroutefinding = true;
        } else if (arg1 === 75) {
            this.raiseobject = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.multivarbit = arg0.method_112();
            if (this.multivarbit == 65535) {
                this.multivarbit = -1;
            }
            this.multivar = arg0.method_112();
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
            this.bgsound = arg0.method_112();
            this.field_2236 = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.method_112() * 10;
            this.bgsound_maxdelay = arg0.method_112() * 10;
            this.field_2236 = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.method_112();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.field_884;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_3909 = true;
        } else if (arg1 === 88) {
            this.field_3910 = false;
        } else if (arg1 === 89) {
            this.randomanimframe = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.field_885;
            this.hillChangeValue = arg0.method_112();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.field_886;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.field_887;
            this.hillChangeValue = arg0.method_163();
        } else if (arg1 === 97) {
            this.field_3920 = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.field_3921 = arg0.g1();
        } else if (arg1 === 102) {
            this.field_3919 = arg0.method_112();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.field_2238 = arg0.g1();
        } else if (arg1 === 105) {
            this.field_3922 = true;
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
            this.field_2235 = arg0.method_112();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2208![arg1 - 150] = arg0.method_111();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.quest = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.quest[var32] = arg0.method_112();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.field_885;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.field_2215 = arg0.method_113();
            this.field_2216 = arg0.method_113();
            this.field_2217 = arg0.method_113();
            this.field_2218 = arg0.method_113();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_3908 === null) {
                this.field_3908 = vec3.create();
            }
            this.field_3908[arg1 - 164] = arg0.method_163();
        } else if (arg1 === 167) {
            this.field_3916 = arg0.method_112();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.method_83();
        } else if (arg1 === 171) {
            arg0.method_83();
        } else if (arg1 === 173) {
            this.field_2240 = arg0.method_112();
            this.field_2241 = arg0.method_112();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.field_2237 = arg0.g1();
        } else if (arg1 === 179) {
            this.field_3923 = true;
        } else if (arg1 === 186) {
            this.field_3918 = arg0.g1();
        } else if (arg1 === 188) {
            this.field_3917 = true;
        } else if (arg1 === 189) {
            this.field_2221 = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.groundCursors === null) {
                this.groundCursors = new Int32Array(field_6538);
                for (let var33 = 0; var33 < field_6538; var33++) {
                    this.groundCursors[var33] = -1;
                }
            }
            this.groundCursors[arg1 - 190] = arg0.method_112();
        } else if (arg1 === 196) {
            this.field_3911 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_3912 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_3907 = true;
        } else if (arg1 === 199) {
            this.field_2211 = false;
        } else if (arg1 === 200) {
            this.field_1697 = true;
        } else if (arg1 === 201) {
            this.field_2224 = AABB({
                field_50: arg0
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
                    this.params[var37] = arg0.method_111();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        } else if (arg1 === 250) {
            this.field_1773 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_1774 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_1775 = arg0.method_112();
            this.field_1776 = arg0.method_112();
            this.field_1777 = arg0.method_112() / 1e3;
        } else if (arg1 === 253) {
            this.field_1799 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_1778 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_1779 = arg0.method_112();
            this.field_1780 = arg0.method_112();
            this.field_1781 = arg0.method_112() / 1e3;
        }
    }

    // 854 obf: bootstrap.bol._bif
    postDecode(): void {
        if (this.field_1746 === -1) {
            this.field_1746 = 0;
            if (this.model_shape !== null && this.model_shape.length === 1 && this.model_shape[0] === LocShape.field_1607) {
                this.field_1746 = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.field_2208![var1] !== null) {
                    this.field_1746 = 1;
                    break;
                }
            }
        }
        if (this.field_1746 > 0 || this.field_3918 === LocFindability.field_3212) {
            this.field_3917 = true;
        }
        if (this.raiseobject === -1) {
            this.raiseobject = this.blockwalk !== 0 ? 1 : 0;
        }
    }

    // 854 obf: bootstrap.bol._xtp
    method_1682(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 854 obf: bootstrap._her
            method_1954: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.method_1555(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.method_1556(arg6);
        const var5 = arg2.method_1954(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_1954(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_1954(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_1954(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bol._xtq
    method_1677(
        arg0: LocType,
        arg1: {
            // 854 obf: bootstrap._her
            method_1954: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.method_1555(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.method_1556(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_1954(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_1954(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_1954(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_1954(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 854 obf: bootstrap.bol._xtr
    method_1683(
        arg0: LocType,
        arg1: { method_1954: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 854 obf: bootstrap.bol._xes
            floorHeights?: Int32Array[];
            // 854 obf: bootstrap.bol._xeu
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.method_1555(arg5);
        const var3 = arg0.method_1556(arg5);
        if (this.hillChangeMode === HillChange.field_885 || this.hillChangeMode === HillChange.field_883 || this.hillChangeMode === HillChange.field_884 || this.hillChangeMode === HillChange.field_887) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_1954(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.field_91 - 1 && (this.hillChangeMode === HillChange.field_886 || this.hillChangeMode === HillChange.field_887)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_1954(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_1954(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.bol._ias
    method_1679(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.method_1555(arg4);
            const var3 = this.method_1556(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.method_2187(var1, var4, var5)) {
                        if (arg0.method_1490(var4, var5)) {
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

    // 854 obf: bootstrap.bol._xts
    method_1675(): boolean {
        return this.multiloc !== null;
    }

    // 854 obf: bootstrap.bol._xtt
    method_1676(): LocType | null | undefined {
        if (this.multiloc === null || this.myList.method_2019() === null) {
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

    // 854 obf: bootstrap.bol._xtv
    method_1681(
        arg0: { method_1799: (arg0: unknown) => boolean; method_1800: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_29 | undefined,
        arg6: boolean
    ): BuildModelMainResult | null | undefined {
        if (this.model_shape === null) {
            return undefined;
        }
        if (arg2 === LocShape.field_1608) {
            arg2 = LocShape.field_1607;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.field_1592;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_2016() * Math.pow(2, 29);
        }
        let var2 = this.myList.method_3778().find(var1);
        if (var2 === null || (arg6 && var2.sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4 = this.myList.method_3779().find(var3);
            if (var4 === null) {
                if (arg0.method_1799(arg1) && this.myList.method_3779().getRemaining() > 0) {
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
                    arg0.method_1800(var4);
                    if (!var4.method_789()) {
                        this.myList.method_3779().put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_789()) {
                    return null;
                }
                if (!var4.method_1533()) {
                    this.myList.method_3779().remove(var3);
                    const var5 = var4.method_988();
                    if (var5 === AssetJobResult.field_1571) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_1532()!;
                this.myList.method_3778().put(var2, 1, var1);
                this.myList.method_3779().remove(var3);
                var4.method_984();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 854 obf: bootstrap.bol._xtw
    method_3783(arg0: number): number {
        if (arg0 === LocShape.field_1608) {
            arg0 = LocShape.field_1607;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.field_1592;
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

    // 854 obf: bootstrap.bol._naq
    method_944(): number {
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

    // 854 obf: bootstrap.bol._mdh
    method_1637(): number {
        if (this.anim !== null && this.anim.length === 1) {
            return this.anim[0];
        } else {
            return -1;
        }
    }

    // 854 obf: bootstrap.bol.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.bol._hax
    method_2068(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
