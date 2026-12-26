import type { LinkMap } from '../../scene/LinkMap';
import type { LocTypeList } from './LocTypeList';
import type { class_7 } from '../../../../unidentified/class_7';
import type { Packet } from '../../../../bytepacking/Packet';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { AABB } from '../../../../math/primitives/AABB';
import { class_159 } from '../../../../unidentified/class_159';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocShape } from './LocShape';

// 783 obf: bootstrap.bbh

// 783 obf: bootstrap.bbh.a
const field_6264 = 6;
// 783 obf: bootstrap.bbh.b
const field_6265 = 'null';

// 783 obf: bootstrap.bbh
export class LocType {
    // 783 obf: bootstrap.bbh._hc
    readonly field_169: {
        method_1835: () => unknown;
        method_1837: () => unknown;
        method_1838: () => { method_1839: (arg0: number) => unknown };
        list: (arg0: number) => LocType | null;
        method_3731: () => { find: (arg0: number) => unknown };
        method_3732: () => { find: (arg0: number) => unknown };
    };
    // 783 obf: bootstrap.bbh._ha
    readonly myID: number;
    // 783 obf: bootstrap.bbh._szg
    readonly field_1824: (string | null)[] | null;
    // 783 obf: bootstrap.bbh.name
    name: string;
    // 783 obf: bootstrap.bbh._bet
    members: boolean;
    // 783 obf: bootstrap.bbh._vwb
    private field_3798: boolean;
    // 783 obf: bootstrap.bbh._knf
    field_1825: Int32Array | null;
    // 783 obf: bootstrap.bbh._qr
    field_1827: Int32Array | null;
    // 783 obf: bootstrap.bbh.params
    params: Record<number, string | number> | null;
    // 783 obf: bootstrap.bbh._vwc
    private field_3799: Int32Array | null;
    // 783 obf: bootstrap.bbh._gam
    field_3096: Int32Array[] | null;
    // 783 obf: bootstrap.bbh.resize
    resize: Int32Array | null;
    // 783 obf: bootstrap.bbh.offset
    offset: Int32Array | null;
    // 783 obf: bootstrap.bbh._vwd
    private field_3800: Float32Array | null;
    // 783 obf: bootstrap.bbh._mue
    mirror: boolean;
    // 783 obf: bootstrap.bbh._iqn
    recol_s: Uint32Array | null;
    // 783 obf: bootstrap.bbh._gan
    recol_d: Uint32Array | null;
    // 783 obf: bootstrap.bbh._koa
    field_1836: Int32Array | null;
    // 783 obf: bootstrap.bbh._koc
    field_1837: Int32Array | null;
    // 783 obf: bootstrap.bbh._kod
    field_1838: Int32Array | null;
    // 783 obf: bootstrap.bbh._kof
    field_1839: Int32Array | null;
    // 783 obf: bootstrap.bbh._kog
    field_1840: Int32Array | null;
    // 783 obf: bootstrap.bbh._tdg
    field_1841: unknown;
    // 783 obf: bootstrap.bbh._tdh
    field_1842: unknown;
    // 783 obf: bootstrap.bbh._tdj
    field_1843: unknown;
    // 783 obf: bootstrap.bbh._szv
    field_1844: number;
    // 783 obf: bootstrap.bbh._szx
    field_1847: boolean;
    // 783 obf: bootstrap.bbh._hlp
    hillChangeMode: number;
    // 783 obf: bootstrap.bbh._hlr
    hillChangeValue: number;
    // 783 obf: bootstrap.bbh._koj
    field_1845: number;
    // 783 obf: bootstrap.bbh._kol
    field_1846: number;
    // 783 obf: bootstrap.bbh._vwf
    field_3801: boolean;
    // 783 obf: bootstrap.bbh._vwg
    private field_3802: boolean;
    // 783 obf: bootstrap.bbh._knk
    field_1831: boolean;
    // 783 obf: bootstrap.bbh._vwi
    private field_3803: number;
    // 783 obf: bootstrap.bbh._vwk
    private field_3804: number;
    // 783 obf: bootstrap.bbh._tac
    field_1850: AABB | null;
    // 783 obf: bootstrap.bbh._vwm
    private field_3805: Int32Array | number[] | null;
    // 783 obf: bootstrap.bbh._vwo
    private field_3806: Int32Array | null;
    // 783 obf: bootstrap.bbh._vwp
    field_2563: boolean;
    // 783 obf: bootstrap.bbh._vwq
    field_2562: boolean;
    // 783 obf: bootstrap.bbh._vnd
    field_2621: number;
    // 783 obf: bootstrap.bbh._vnf
    field_2622: number;
    // 783 obf: bootstrap.bbh._qm
    field_3807: number;
    // 783 obf: bootstrap.bbh._qn
    field_3808: boolean;
    // 783 obf: bootstrap.bbh._guu
    field_1856: number;
    // 783 obf: bootstrap.bbh._vwr
    private field_3809: number;
    // 783 obf: bootstrap.bbh._vzg
    field_3810!: number;
    // 783 obf: bootstrap.bbh._vwt
    field_3811: boolean;
    // 783 obf: bootstrap.bbh._vwu
    private field_3812: number;
    // 783 obf: bootstrap.bbh._vwv
    private field_3813: number;
    // 783 obf: bootstrap.bbh._vww
    private field_3814: number;
    // 783 obf: bootstrap.bbh._taw
    field_1863: number;
    // 783 obf: bootstrap.bbh._vwy
    private field_3815: number;
    // 783 obf: bootstrap.bbh._vwz
    private field_3816: boolean;
    // 783 obf: bootstrap.bbh._vxa
    private field_3817: number;
    // 783 obf: bootstrap.bbh._vxb
    private field_3818: boolean;
    // 783 obf: bootstrap.bbh._vxd
    private field_3819: Int32Array | null;
    // 783 obf: bootstrap.bbh._taz
    field_1865: number;
    // 783 obf: bootstrap.bbh._tba
    field_1866: number;
    // 783 obf: bootstrap.bbh._vmc
    bgsound: number;
    // 783 obf: bootstrap.bbh._tbh
    field_1871: number;
    // 783 obf: bootstrap.bbh._tbi
    field_1872: number;
    // 783 obf: bootstrap.bbh._tbk
    field_1873: number;
    // 783 obf: bootstrap.bbh._vxf
    private field_3820: boolean;
    // 783 obf: bootstrap.bbh._tbn
    field_1875: number;
    // 783 obf: bootstrap.bbh._tbo
    field_1876: number;
    // 783 obf: bootstrap.bbh._vmd
    field_2600: number;
    // 783 obf: bootstrap.bbh._vme
    field_2601: boolean | number;
    // 783 obf: bootstrap.bbh._vmg
    field_2602: number;
    // 783 obf: bootstrap.bbh._vmi
    field_2603: number;
    // 783 obf: bootstrap.bbh._vmk
    field_2604: number;
    // 783 obf: bootstrap.bbh._mxq
    bgsound_mindelay: number;
    // 783 obf: bootstrap.bbh._mxs
    bgsound_maxdelay: number;
    // 783 obf: bootstrap.bbh._mxp
    bgsound_random: Int32Array | undefined;
    // 783 obf: bootstrap.bbh._vml
    field_2626: number;
    // 783 obf: bootstrap.bbh._vmm
    field_2605: boolean | number;
    // 783 obf: bootstrap.bbh._vmn
    field_2606: number;
    // 783 obf: bootstrap.bbh._vmp
    field_2607: number;
    // 783 obf: bootstrap.bbh._vmq
    field_2608: number;
    // 783 obf: bootstrap.bbh.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1808 ');
        }
        this.field_1824 = arg2;
        this.myID = arg0;
        this.field_169 = arg1;
        this.name = field_6265;
        this.members = false;
        this.field_3798 = false;
        this.field_1825 = null;
        this.field_1827 = null;
        this.params = null;
        this.field_3799 = null;
        this.field_3096 = null;
        this.resize = null;
        this.offset = null;
        this.field_3800 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.field_1836 = null;
        this.field_1837 = null;
        this.field_1838 = null;
        this.field_1839 = null;
        this.field_1840 = null;

        this.field_1844 = 0;
        this.field_1847 = false;
        this.hillChangeMode = HillChange.field_951;
        this.hillChangeValue = -1;
        this.field_1845 = 64;
        this.field_1846 = 0;
        this.field_3801 = false;
        this.field_3802 = true;
        this.field_1831 = true;
        this.field_3803 = -1;
        this.field_3804 = LocIndoorsOverride.field_1522;
        this.field_1850 = null;
        this.field_3805 = null;
        this.field_3806 = null;
        this.field_2563 = true;
        this.field_2562 = false;
        this.field_2621 = 1;
        this.field_2622 = 1;
        this.field_3807 = 2;
        this.field_3808 = true;
        this.field_1856 = -1;
        this.field_3809 = 64;

        this.field_3811 = false;
        this.field_3812 = -1;
        this.field_3813 = 0;
        this.field_3814 = class_159.field_3229;
        this.field_1863 = -1;
        this.field_3815 = -1;
        this.field_3816 = false;
        this.field_3817 = 0;
        this.field_3818 = false;
        this.field_3819 = null;
        this.field_1865 = -1;
        this.field_1866 = -1;
        this.bgsound = -1;
        this.field_1871 = 0;
        this.field_1872 = 0;
        this.field_1873 = 255;
        this.field_3820 = false;
        this.field_1875 = 256;
        this.field_1876 = 256;
        this.field_2600 = 0;
        this.field_2601 = false;
        this.field_2602 = 3e3;
        this.field_2603 = 0;
        this.field_2604 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_2626 = 0;
        this.field_2605 = false;
        this.field_2606 = 3e3;
        this.field_2607 = 0;
        this.field_2608 = 1;
    }

    // 783 obf: bootstrap.bbh._hg
    method_1154(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.bbh._tbq
    method_1845(): unknown {
        if (!this.field_169.method_1835() && this.members) {
            return null;
        }
        return this.field_1824;
    }

    // 783 obf: bootstrap.bbh.getName
    getName(): string {
        return this.name;
    }

    // 783 obf: bootstrap.bbh._vxg
    method_2100(): boolean {
        return this.field_3798;
    }

    // 783 obf: bootstrap.bbh._kpo
    method_1846(arg0: number): number {
        if (this.field_1825 === null) {
            return -1;
        } else {
            return this.field_1825[arg0];
        }
    }

    // 783 obf: bootstrap.bbh._kpr
    method_1849(): Int32Array | null {
        return this.field_1827;
    }

    // 783 obf: bootstrap.bbh._vxi
    method_3729(): Int32Array | null {
        return this.field_3799;
    }

    // 783 obf: bootstrap.bbh._gak
    method_1779(): Int32Array[] | null {
        return this.field_3096;
    }

    // 783 obf: bootstrap.bbh._jwo
    method_1791(): Int32Array | null {
        return this.resize;
    }

    // 783 obf: bootstrap.bbh._uus
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 783 obf: bootstrap.bbh._vxj
    method_3730(): boolean {
        return this.mirror;
    }

    // 783 obf: bootstrap.bbh._tbx
    method_1789(): Uint32Array | null {
        return this.recol_s;
    }

    // 783 obf: bootstrap.bbh._bem
    method_1783(): Uint32Array | null {
        return this.recol_d;
    }

    // 783 obf: bootstrap.bbh._jxy
    method_1790(): Int32Array | null {
        return this.field_1838;
    }

    // 783 obf: bootstrap.bbh._beo
    method_1784(): Int32Array | null {
        return this.field_1839;
    }

    // 783 obf: bootstrap.bbh._vxk
    method_2084(): number {
        return this.hillChangeMode;
    }

    // 783 obf: bootstrap.bbh._vxl
    method_2085(): number {
        return this.hillChangeValue;
    }

    // 783 obf: bootstrap.bbh._tcc
    method_1792(): number {
        return this.field_1845;
    }

    // 783 obf: bootstrap.bbh._vxn
    method_2199(): number {
        return this.field_3803;
    }

    // 783 obf: bootstrap.bbh._vxp
    method_2200(): number {
        return this.field_3804;
    }

    // 783 obf: bootstrap.bbh._kqi
    method_1851(arg0: number): boolean {
        if (!this.field_1831) {
            return false;
        }
        if (arg0 === LocShape.field_2558 && !this.field_3802) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bbh._tcf
    method_1859(): AABB | null {
        return this.field_1850;
    }

    // 783 obf: bootstrap.bbh._vxq
    method_2167(): Int32Array | number[] | null {
        return this.field_3805;
    }

    // 783 obf: bootstrap.bbh._vxs
    method_3733(): boolean {
        return this.field_2562;
    }

    // 783 obf: bootstrap.bbh._vxu
    method_1965(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2621;
        } else {
            return this.field_2622;
        }
    }

    // 783 obf: bootstrap.bbh._vxw
    method_1966(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2622;
        } else {
            return this.field_2621;
        }
    }

    // 783 obf: bootstrap.bbh._evl
    method_1864(): boolean {
        return this.field_1856 === 1;
    }

    // 783 obf: bootstrap.bbh._vxx
    method_3138(): number {
        return this.field_3809;
    }

    // 783 obf: bootstrap.bbh._vxy
    method_2101(arg0: number): number {
        if (arg0 === LocShape.field_2558) {
            return this.field_3813;
        } else {
            return 0;
        }
    }

    // 783 obf: bootstrap.bbh._vya
    method_1964(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.method_2081(arg0) && this.field_3812 === 1) || (arg0 === LocShape.field_2558 && this.field_3813 !== 0);
    }

    // 783 obf: bootstrap.bbh._vyb
    method_3734(): number {
        return this.field_3814;
    }

    // 783 obf: bootstrap.bbh._tcp
    method_1869(): number {
        return this.field_1863;
    }

    // 783 obf: bootstrap.bbh._vyc
    method_3394(): number {
        return this.field_3815;
    }

    // 783 obf: bootstrap.bbh._vye
    method_3395(): boolean {
        return this.field_3816;
    }

    // 783 obf: bootstrap.bbh._vyg
    method_3396(): number {
        return this.field_3817;
    }

    // 783 obf: bootstrap.bbh._vyi
    method_3397(): boolean {
        return this.field_3818;
    }

    // 783 obf: bootstrap.bbh._vyj
    method_2102(): number {
        return this.bgsound;
    }

    // 783 obf: bootstrap.bbh._tcv
    method_1874(): number {
        return this.field_1871;
    }

    // 783 obf: bootstrap.bbh._tcx
    method_1875(): number {
        return this.field_1872;
    }

    // 783 obf: bootstrap.bbh._tcy
    method_1876(): number {
        return this.field_1873;
    }

    // 783 obf: bootstrap.bbh._tda
    method_1877(): boolean {
        return true;
    }

    // 783 obf: bootstrap.bbh._vyk
    method_3735(): boolean {
        return this.field_3820;
    }

    // 783 obf: bootstrap.bbh._tdc
    method_1878(): number {
        return this.field_1875;
    }

    // 783 obf: bootstrap.bbh._tde
    method_1879(): number {
        return this.field_1876;
    }

    // 783 obf: bootstrap.bbh._vyl
    method_2103(): number {
        return this.field_2600;
    }

    // 783 obf: bootstrap.bbh._vym
    method_2104(): boolean | number {
        return this.field_2601;
    }

    // 783 obf: bootstrap.bbh._vyo
    method_2105(): number {
        return this.field_2602;
    }

    // 783 obf: bootstrap.bbh._vyp
    method_2106(): number {
        return this.field_2603;
    }

    // 783 obf: bootstrap.bbh._vyr
    method_2107(): number {
        return this.field_2604;
    }

    // 783 obf: bootstrap.bbh._vyt
    method_2114(): number {
        return this.bgsound_mindelay;
    }

    // 783 obf: bootstrap.bbh._vyv
    method_2115(): number {
        return this.bgsound_maxdelay;
    }

    // 783 obf: bootstrap.bbh._vyw
    method_2108(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 783 obf: bootstrap.bbh._vyy
    method_2109(): number {
        return this.field_2626;
    }

    // 783 obf: bootstrap.bbh._vza
    method_2110(): boolean | number {
        return this.field_2605;
    }

    // 783 obf: bootstrap.bbh._vzc
    method_2111(): number {
        return this.field_2606;
    }

    // 783 obf: bootstrap.bbh._vzd
    method_2112(): number {
        return this.field_2607;
    }

    // 783 obf: bootstrap.bbh._vzf
    method_2113(): number {
        return this.field_2608;
    }

    // 783 obf: bootstrap.bbh.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1809 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1880(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 783 obf: bootstrap.bbh._xv
    method_1880(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.field_3799 = new Int32Array(var1);
            this.field_3096 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_3799[var2] = arg0.method_189();
                const var3 = arg0.g1();
                this.field_3096[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.field_3096[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_190();
        } else if (arg1 === 14) {
            this.field_2621 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_2622 = arg0.g1();
        } else if (arg1 === 17) {
            this.field_3807 = 0;
            this.field_3808 = false;
        } else if (arg1 === 18) {
            this.field_3808 = false;
        } else if (arg1 === 19) {
            this.field_1856 = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.field_952;
        } else if (arg1 === 22) {
        } else if (arg1 === 23) {
        } else if (arg1 === 24) {
            const var5 = arg0.gSmart2or4null();
            if (var5 !== -1) {
                this.field_3805 = [var5];
            }
        } else if (arg1 === 27) {
            this.field_3807 = 1;
        } else if (arg1 === 28) {
            this.field_3809 = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.field_1845 = arg0.method_189() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_1824![arg1 - 30] = arg0.method_190();
        } else if (arg1 === 39) {
            this.field_1846 = arg0.method_189() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.method_171();
                this.recol_d[var7] = arg0.method_171();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.field_1838 = new Int32Array(var8);
            this.field_1839 = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_1838[var9] = arg0.method_188();
                this.field_1839[var9] = arg0.method_188();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.field_1836 = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.field_1836[var11] = arg0.method_189();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.method_171();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.field_1837 = new Int32Array(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.field_1837[var16] = var15++;
                } else {
                    this.field_1837[var16] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var17 = arg0.method_171();
            let var18 = 0;
            for (let var19 = var17; var19 > 0; var19 = var19 >> 1) {
                var18++;
            }
            this.field_1840 = new Int32Array(var18);
            let var20 = 0;
            for (let var21 = 0; var21 < var18; var21++) {
                if ((var17 & (1 << var21)) > 0) {
                    this.field_1840[var21] = var20++;
                } else {
                    this.field_1840[var21] = -1;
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
            this.resize[arg1 - 65] = arg0.method_171();
        } else if (arg1 === 69) {
            this.field_3810 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.method_188() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.method_188() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.field_3811 = true;
        } else if (arg1 === 75) {
            this.field_3812 = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.field_1866 = arg0.method_171();
            if (this.field_1866 == 65535) {
                this.field_1866 = -1;
            }
            this.field_1865 = arg0.method_171();
            if (this.field_1865 === 65535) {
                this.field_1865 = -1;
            }
            let var22 = -1;
            if (arg1 === 92) {
                var22 = arg0.gSmart2or4null();
            }
            const var23 = arg0.g1();
            this.field_3819 = new Int32Array(var23 + 2);
            for (let var24 = 0; var24 <= var23; var24++) {
                this.field_3819[var24] = arg0.gSmart2or4null();
            }
            this.field_3819[var23 + 1] = var22;
        } else if (arg1 === 78) {
            this.bgsound = arg0.method_171();
            this.field_1871 = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.method_171() * 10;
            this.bgsound_maxdelay = arg0.method_171() * 10;
            this.field_1871 = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.method_171();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.field_953;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_3801 = true;
        } else if (arg1 === 88) {
            this.field_3802 = false;
        } else if (arg1 === 89) {
            this.field_2563 = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.field_954;
            this.hillChangeValue = arg0.method_171();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.field_955;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.field_956;
            this.hillChangeValue = arg0.method_188();
        } else if (arg1 === 97) {
            this.field_3816 = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.field_3817 = arg0.g1();
        } else if (arg1 === 102) {
            this.field_3815 = arg0.method_171();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.field_1873 = arg0.g1();
        } else if (arg1 === 105) {
            this.field_3818 = true;
        } else if (arg1 === 106) {
            const var27 = arg0.g1();
            let var28 = 0;
            this.field_3805 = new Int32Array(var27);
            this.field_3806 = new Int32Array(var27);
            for (let var29 = 0; var29 < var27; var29++) {
                this.field_3805[var29] = arg0.gSmart2or4null();
                var28 += this.field_3806[var29] = arg0.g1();
            }
            for (let var30 = 0; var30 < var27; var30++) {
                this.field_3806[var30] = (this.field_3806[var30] * 65535) / var28;
            }
        } else if (arg1 === 107) {
            this.field_1863 = arg0.method_171();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_1824![arg1 - 150] = arg0.method_190();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.field_1827 = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.field_1827[var32] = arg0.method_171();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.field_954;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.field_1841 = arg0.method_189();
            this.field_1842 = arg0.method_189();
            this.field_1843 = arg0.method_189();
            this.field_1844 = arg0.method_189();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_3800 === null) {
                this.field_3800 = vec3.create();
            }
            this.field_3800[arg1 - 164] = arg0.method_188();
        } else if (arg1 === 167) {
            this.field_3813 = arg0.method_171();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.method_475();
        } else if (arg1 === 171) {
            arg0.method_475();
        } else if (arg1 === 173) {
            this.field_1875 = arg0.method_171();
            this.field_1876 = arg0.method_171();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.field_1872 = arg0.g1();
        } else if (arg1 === 179) {
            this.field_3820 = true;
        } else if (arg1 === 186) {
            this.field_3814 = arg0.g1();
        } else if (arg1 === 189) {
            this.field_1847 = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.field_1825 === null) {
                this.field_1825 = new Int32Array(field_6264);
                for (let var33 = 0; var33 < field_6264; var33++) {
                    this.field_1825[var33] = -1;
                }
            }
            this.field_1825[arg1 - 190] = arg0.method_171();
        } else if (arg1 === 196) {
            this.field_3803 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_3804 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_3798 = true;
        } else if (arg1 === 199) {
            this.field_1831 = false;
        } else if (arg1 === 200) {
            this.field_2562 = true;
        } else if (arg1 === 201) {
            this.field_1850 = AABB({
                field_1386: arg0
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
                    this.params[var37] = arg0.method_190();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        } else if (arg1 === 250) {
            this.field_2600 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_2601 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_2602 = arg0.method_171();
            this.field_2603 = arg0.method_171();
            this.field_2604 = arg0.method_171() / 1e3;
        } else if (arg1 === 253) {
            this.field_2626 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_2605 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_2606 = arg0.method_171();
            this.field_2607 = arg0.method_171();
            this.field_2608 = arg0.method_171() / 1e3;
        }
    }

    // 783 obf: bootstrap.bbh._bhr
    postDecode(): void {
        if (this.field_1856 === -1) {
            this.field_1856 = 0;
            if (this.field_3799 !== null && this.field_3799.length === 1 && this.field_3799[0] === LocShape.field_2556) {
                this.field_1856 = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.field_1824![var1] !== null) {
                    this.field_1856 = 1;
                    break;
                }
            }
        }
        if (this.field_3812 === -1) {
            this.field_3812 = this.field_3807 !== 0 ? 1 : 0;
        }
    }

    // 783 obf: bootstrap.bbh._vzj
    method_2098(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 783 obf: bootstrap._gyh
            method_3113: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.method_1965(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.method_1966(arg6);
        const var5 = arg2.method_3113(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_3113(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_3113(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_3113(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 783 obf: bootstrap.bbh._vzl
    method_2095(
        arg0: LocType,
        arg1: {
            // 783 obf: bootstrap._gyh
            method_3113: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.method_1965(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.method_1966(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_3113(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_3113(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_3113(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_3113(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 783 obf: bootstrap.bbh._vzm
    method_2099(
        arg0: LocType,
        arg1: { method_3113: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 783 obf: bootstrap.bbh._vlw
            floorHeights?: Int32Array[];
            // 783 obf: bootstrap.bbh._vly
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.method_1965(arg5);
        const var3 = arg0.method_1966(arg5);
        if (this.hillChangeMode === HillChange.field_954 || this.hillChangeMode === HillChange.field_952 || this.hillChangeMode === HillChange.field_953 || this.hillChangeMode === HillChange.field_956) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_3113(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.field_373 - 1 && (this.hillChangeMode === HillChange.field_955 || this.hillChangeMode === HillChange.field_956)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_3113(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_3113(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 783 obf: bootstrap.bbh._hqd
    method_2096(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.method_1965(arg4);
            const var3 = this.method_1966(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.method_3632(var1, var4, var5)) {
                        if (arg0.method_1670(var4, var5)) {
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

    // 783 obf: bootstrap.bbh._vzo
    method_2093(): boolean {
        return this.field_3819 !== null;
    }

    // 783 obf: bootstrap.bbh._vzp
    method_2094(): LocType | null | undefined {
        if (this.field_3819 === null || this.field_169.method_1837() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_1866 !== -1) {
            const var2 = this.field_169.method_1838().method_1839(this.field_1866);
            if (var2 !== null) {
                var1 = (this.field_169.method_1837() as { method_1883: (arg0: {} | undefined) => number }).method_1883(var2);
            }
        } else if (this.field_1865 !== -1) {
            const var3 = (
                this.field_169.method_1838() as { method_1839: (arg0: number) => unknown } & {
                    method_1884: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1884(VarDomainType.field_1812, this.field_1865);
            if (var3 !== null) {
                var1 = (this.field_169.method_1837() as { method_1885: (arg0: unknown) => number }).method_1885(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_3819.length - 1) {
            const var4 = this.field_3819[this.field_3819.length - 1];
            if (var4 !== -1) {
                return this.field_169.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_3819[var1] === -1) {
            return undefined;
        }
        return this.field_169.list(this.field_3819[var1]);
    }

    // 783 obf: bootstrap.bbh._vzq
    method_2097(
        arg0: { method_2201: (arg0: unknown) => boolean; method_2202: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_7 | undefined,
        arg6: boolean
    ): unknown {
        if (this.field_3799 === null) {
            return undefined;
        }
        if (arg2 === LocShape.field_2557) {
            arg2 = LocShape.field_2556;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.field_2541;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_198() * Math.pow(2, 29);
        }
        let var2 = this.field_169.method_3731().find(var1);
        if (var2 === null || (arg6 && (var2 as typeof var2 & { sourceModel: unknown }).sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4: BuildModelMain = this.field_169.method_3732().find(var3) as BuildModelMain;
            if (var4 === null) {
                if (arg0.method_2201(arg1) && (this.field_169.method_3732() as { find: (arg0: number) => unknown } & { method_435: () => number }).method_435() > 0) {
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
                    arg0.method_2202(var4);
                    if (!var4.method_1350()) {
                        (
                            this.field_169.method_3732() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildModelMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_1350()) {
                    return null;
                }
                if (!var4.method_2147()) {
                    (this.field_169.method_3732() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                    const var5 = var4.method_1787();
                    if (var5 === AssetJobResult.field_2589) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_2146();
                (
                    this.field_169.method_3731() as { find: (arg0: number) => unknown } & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var2, 1, var1);
                (this.field_169.method_3732() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                var4.method_1778();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 783 obf: bootstrap.bbh._vzs
    method_3736(arg0: number): number {
        if (arg0 === LocShape.field_2557) {
            arg0 = LocShape.field_2556;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.field_2541;
        }
        let var1 = -1;
        for (let var2 = 0; var2 < this.field_3799!.length; var2++) {
            if (this.field_3799![var2] === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === -1) {
            return -1;
        }
        const var3 = this.field_3096![var1];
        let var4 = 0;
        for (let var5 = 0; var5 < var3.length; var5++) {
            var4 += var3[var5] * Math.pow(2, var5 * 20);
        }
        return var4;
    }

    // 783 obf: bootstrap.bbh._mlk
    method_1539(): number {
        if (this.field_3805 !== null) {
            if (this.field_3805.length > 1) {
                let var1 = Math.floor(Math.random() * 65535);
                for (let var2 = 0; var2 < this.field_3805.length; var2++) {
                    if (var1 <= this.field_3806![var2]) {
                        return this.field_3805[var2];
                    }
                    var1 -= this.field_3806![var2];
                }
            } else {
                return this.field_3805[0];
            }
        }
        return -1;
    }

    // 783 obf: bootstrap.bbh._lnw
    method_2051(): number {
        if (this.field_3805 !== null && this.field_3805.length === 1) {
            return this.field_3805[0];
        } else {
            return -1;
        }
    }

    // 783 obf: bootstrap.bbh.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.bbh._gum
    method_1764(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
