import type { class_7 } from '../../../../unidentified/class_7';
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

// 783 obf: bootstrap.pu.b
const field_5189 = true;
// 783 obf: bootstrap.pu.a
const field_5190 = 6;

// 783 obf: bootstrap.pu
export class NPCType {
    // 783 obf: bootstrap.pu._hc
    readonly field_169: {
        method_1835: () => unknown;
        method_1836: () => unknown;
        method_1837: () => unknown;
        method_1838: () => { method_1839: (arg0: number) => unknown };
        list: (arg0: number) => NPCType | null;
        method_1840: () => {
            find: (arg0: number) => unknown;
            put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
        };
        method_1841: () => { find: (arg0: number) => unknown };
        method_1842: () => unknown;
        method_1843: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };
        method_1844: () => { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown };
    };
    // 783 obf: bootstrap.pu._ha
    readonly myID: number;
    // 783 obf: bootstrap.pu._szg
    readonly field_1824: (string | null)[] | null;
    // 783 obf: bootstrap.pu.name
    name: string;
    // 783 obf: bootstrap.pu._bet
    readonly members: boolean;
    // 783 obf: bootstrap.pu._knf
    field_1825: number[] | null;
    // 783 obf: bootstrap.pu._szi
    private field_1826: number;
    // 783 obf: bootstrap.pu._qr
    field_1827: number[] | null;
    // 783 obf: bootstrap.pu._szj
    private field_1828: number;
    // 783 obf: bootstrap.pu.icon
    icon: number;
    // 783 obf: bootstrap.pu._nrg
    field_1829: number;
    // 783 obf: bootstrap.pu._szl
    private reprioritiseattackop: number;
    // 783 obf: bootstrap.pu._nmo
    field_1830: number;
    // 783 obf: bootstrap.pu.params
    params: Record<number, string | number> | null;
    // 783 obf: bootstrap.pu._knk
    field_1831: boolean;
    // 783 obf: bootstrap.pu._szn
    private field_1832: number;
    // 783 obf: bootstrap.pu._szp
    private field_1833: number;
    // 783 obf: bootstrap.pu._szr
    private models: number[] | null;
    // 783 obf: bootstrap.pu._szs
    private field_1834: number[] | null;
    // 783 obf: bootstrap.pu._szu
    private field_1835: Float32Array[] | undefined;
    // 783 obf: bootstrap.pu._iqn
    recol_s: number[] | null;
    // 783 obf: bootstrap.pu._gan
    recol_d: number[] | null;
    // 783 obf: bootstrap.pu._koa
    field_1836: number[] | null;
    // 783 obf: bootstrap.pu._koc
    field_1837: number[] | null;
    // 783 obf: bootstrap.pu._kod
    field_1838: number[] | null;
    // 783 obf: bootstrap.pu._kof
    field_1839: number[] | null;
    // 783 obf: bootstrap.pu._kog
    field_1840: number[] | null;
    // 783 obf: bootstrap.pu._tdg
    field_1841: unknown;
    // 783 obf: bootstrap.pu._tdh
    field_1842: unknown;
    // 783 obf: bootstrap.pu._tdj
    field_1843: unknown;
    // 783 obf: bootstrap.pu._szv
    field_1844: number;
    // 783 obf: bootstrap.pu.resize
    resize: Float32Array | null;
    // 783 obf: bootstrap.pu._koj
    field_1845: number;
    // 783 obf: bootstrap.pu._kol
    field_1846: number;
    // 783 obf: bootstrap.pu._szx
    field_1847: boolean;
    // 783 obf: bootstrap.pu._szz
    private field_1848: number;
    // 783 obf: bootstrap.pu._koi
    field_1849: number;
    // 783 obf: bootstrap.pu._tac
    field_1850: AABB | null;
    // 783 obf: bootstrap.pu._tae
    private field_1851: number;
    // 783 obf: bootstrap.pu._bmz
    tileUnit: number;
    // 783 obf: bootstrap.pu._tai
    private field_1852: boolean;
    // 783 obf: bootstrap.pu._taj
    private field_1853: boolean;
    // 783 obf: bootstrap.pu._tal
    private field_1854: boolean;
    // 783 obf: bootstrap.pu._tao
    field_1855: number;
    // 783 obf: bootstrap.pu._guu
    field_1856: boolean;
    // 783 obf: bootstrap.pu._tap
    field_1857: boolean;
    // 783 obf: bootstrap.pu._nri
    field_1858: boolean;
    // 783 obf: bootstrap.pu._tar
    field_1859: number;
    // 783 obf: bootstrap.pu._tas
    field_1860: number;
    // 783 obf: bootstrap.pu._tau
    field_1861: number;
    // 783 obf: bootstrap.pu._tav
    private field_1862: boolean;
    // 783 obf: bootstrap.pu._taw
    field_1863: number;
    // 783 obf: bootstrap.pu._tay
    private field_1864: number[] | null;
    // 783 obf: bootstrap.pu._taz
    field_1865: number;
    // 783 obf: bootstrap.pu._tba
    field_1866: number;
    // 783 obf: bootstrap.pu._tbb
    private field_1867: number;
    // 783 obf: bootstrap.pu._tbc
    private field_1868: number;
    // 783 obf: bootstrap.pu._tbe
    private field_1869: number;
    // 783 obf: bootstrap.pu._tbg
    private field_1870: number;
    // 783 obf: bootstrap.pu._tbh
    field_1871: number;
    // 783 obf: bootstrap.pu._tbi
    field_1872: number;
    // 783 obf: bootstrap.pu._tbk
    field_1873: number;
    // 783 obf: bootstrap.pu._tbl
    private field_1874: boolean;
    // 783 obf: bootstrap.pu._tbn
    field_1875: number;
    // 783 obf: bootstrap.pu._tbo
    field_1876: number;
    // 783 obf: bootstrap.pu._tdf
    field_1877!: number;
    // 783 obf: bootstrap.pu._nrf
    field_1878!: number;

    // 783 obf: bootstrap.pu.<init>
    constructor(
        arg0: number,
        arg1: {
            // 783 obf: bootstrap._pr
            method_1835: () => unknown;

            // 783 obf: bootstrap._vkz
            method_1836: () => unknown;

            // 783 obf: bootstrap._pz
            method_1837: () => unknown;

            // 783 obf: bootstrap._pw
            method_1838: () => { method_1839: (arg0: number) => unknown };

            // 783 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 783 obf: bootstrap._vkr
            method_1840: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 783 obf: bootstrap._vkt
            method_1841: () => { find: (arg0: number) => unknown };

            // 783 obf: bootstrap._vkx
            method_1842: () => unknown;

            // 783 obf: bootstrap._vkv
            method_1843: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 783 obf: bootstrap._qu
            method_1844: () => { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2: (string | null)[] | null
    );
    // 783 obf: bootstrap.pu.<init>
    constructor(
        arg0?: number,
        arg1?: {
            // 783 obf: bootstrap._pr
            method_1835: () => unknown;

            // 783 obf: bootstrap._vkz
            method_1836: () => unknown;

            // 783 obf: bootstrap._pz
            method_1837: () => unknown;

            // 783 obf: bootstrap._pw
            method_1838: () => { method_1839: (arg0: number) => unknown };

            // 783 obf: bootstrap.list
            list: (arg0: number) => NPCType | null;

            // 783 obf: bootstrap._vkr
            method_1840: () => {
                find: (arg0: number) => unknown;
                put: (arg0: { sourceModel: Model; renderModel: ModelRT7 } | undefined, arg1: number, arg2: number) => void;
            };

            // 783 obf: bootstrap._vkt
            method_1841: () => { find: (arg0: number) => unknown };

            // 783 obf: bootstrap._vkx
            method_1842: () => unknown;

            // 783 obf: bootstrap._vkv
            method_1843: () => { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void };

            // 783 obf: bootstrap._qu
            method_1844: () => { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown };
        },
        arg2?: (string | null)[] | null
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1664 ');
        }
        this.field_1824 = arg2;
        this.myID = arg0;
        this.field_169 = arg1;
        this.name = 'null';
        this.members = false;
        this.field_1825 = null;
        this.field_1826 = -1;
        this.field_1827 = null;
        this.field_1828 = -1;
        this.icon = -1;
        this.field_1829 = -1;
        this.reprioritiseattackop = -1;
        this.field_1830 = -1;
        this.params = null;
        this.field_1831 = true;
        this.field_1832 = -1;
        this.field_1833 = 0;
        this.models = null;
        this.field_1834 = null;
        this.field_1835 = undefined;
        this.recol_s = null;
        this.recol_d = null;
        this.field_1836 = null;
        this.field_1837 = null;
        this.field_1838 = null;
        this.field_1839 = null;
        this.field_1840 = null;

        this.field_1844 = 0;
        this.resize = null;
        this.field_1845 = 64;
        this.field_1846 = 0;
        this.field_1847 = true;
        this.field_1848 = 0;
        this.field_1849 = 0;
        this.field_1850 = null;
        this.field_1851 = -1;
        this.tileUnit = 1;
        this.field_1852 = false;
        this.field_1853 = false;
        this.field_1854 = false;
        this.field_1855 = 32;
        this.field_1856 = true;
        this.field_1857 = true;
        this.field_1858 = true;
        this.field_1859 = 0;
        this.field_1860 = Math.PI;
        this.field_1861 = MoveSpeed.field_1740;
        this.field_1862 = true;
        this.field_1863 = -1;
        this.field_1864 = null;
        this.field_1865 = -1;
        this.field_1866 = -1;
        this.field_1867 = -1;
        this.field_1868 = -1;
        this.field_1869 = -1;
        this.field_1870 = -1;
        this.field_1871 = 0;
        this.field_1872 = 0;
        this.field_1873 = 255;
        this.field_1874 = false;
        this.field_1875 = 256;
        this.field_1876 = 256;
    }

    // 783 obf: bootstrap.pu._hg
    method_1154(): number {
        return this.myID;
    }

    // 783 obf: bootstrap.pu._tbq
    method_1845(): (string | null)[] | null {
        return this.field_1824;
    }

    // 783 obf: bootstrap.pu.getName
    getName(): string {
        return this.name;
    }

    // 783 obf: bootstrap.pu._kpo
    method_1846(arg0: number): number {
        if (this.field_1825 === null) {
            return -1;
        } else {
            return this.field_1825[arg0];
        }
    }

    // 783 obf: bootstrap.pu._tbs
    method_1847(): number {
        return this.reprioritiseattackop;
    }

    // 783 obf: bootstrap.pu._nno
    method_1848(): number {
        return this.field_1830;
    }

    // 783 obf: bootstrap.pu._kpr
    method_1849(): number[] | null {
        return this.field_1827;
    }

    // 783 obf: bootstrap.pu._bgo
    method_1850(): number {
        return this.icon;
    }

    // 783 obf: bootstrap.pu._kqi
    method_1851(): boolean {
        return this.field_1831;
    }

    // 783 obf: bootstrap.pu._ovo
    method_1852(): number {
        return this.field_1832;
    }

    // 783 obf: bootstrap.pu._ovp
    method_1853(): number {
        return this.field_1833;
    }

    // 783 obf: bootstrap.pu._fsm
    method_1663(): number {
        return this.field_1829;
    }

    // 783 obf: bootstrap.pu._tbt
    method_1788(): number[] | null {
        return this.models;
    }

    // 783 obf: bootstrap.pu._tbu
    method_1854(): number[] | null {
        return this.field_1834;
    }

    // 783 obf: bootstrap.pu._tbv
    method_1855(): number {
        return this.field_1828;
    }

    // 783 obf: bootstrap.pu._tbx
    method_1789(): number[] | null {
        return this.recol_s;
    }

    // 783 obf: bootstrap.pu._bem
    method_1783(): number[] | null {
        return this.recol_d;
    }

    // 783 obf: bootstrap.pu._tby
    method_1856(): number[] | null {
        return this.field_1837;
    }

    // 783 obf: bootstrap.pu._jxy
    method_1790(): number[] | null {
        return this.field_1838;
    }

    // 783 obf: bootstrap.pu._beo
    method_1784(): number[] | null {
        return this.field_1839;
    }

    // 783 obf: bootstrap.pu._tca
    method_1857(): number[] | null {
        return this.field_1840;
    }

    // 783 obf: bootstrap.pu._jwo
    method_1791(): Float32Array | null {
        return this.resize;
    }

    // 783 obf: bootstrap.pu._tcc
    method_1792(): number {
        return this.field_1845;
    }

    // 783 obf: bootstrap.pu._tce
    method_1858(): number {
        return this.field_1849;
    }

    // 783 obf: bootstrap.pu._tcf
    method_1859(): AABB | null {
        return this.field_1850;
    }

    // 783 obf: bootstrap.pu._tcg
    method_1860(): number {
        return this.field_1848;
    }

    // 783 obf: bootstrap.pu._tch
    method_1861(): number {
        return this.field_1851;
    }

    // 783 obf: bootstrap.pu._tcj
    method_1862(): number {
        return this.tileUnit;
    }

    // 783 obf: bootstrap.pu._tck
    method_1863(): number {
        return this.field_1855;
    }

    // 783 obf: bootstrap.pu._evl
    method_1864(): boolean {
        return this.field_1856;
    }

    // 783 obf: bootstrap.pu._tcl
    method_1865(): boolean {
        return this.field_1854;
    }

    // 783 obf: bootstrap.pu._tcm
    method_1866(): boolean {
        return this.field_1852;
    }

    // 783 obf: bootstrap.pu._tcn
    method_1867(): boolean {
        return this.field_1853;
    }

    // 783 obf: bootstrap.pu._slo
    method_1868(): boolean {
        return this.field_1862;
    }

    // 783 obf: bootstrap.pu._tcp
    method_1869(): number {
        return this.field_1863;
    }

    // 783 obf: bootstrap.pu._tcq
    method_1870(): number {
        return this.field_1867;
    }

    // 783 obf: bootstrap.pu._tcr
    method_1871(): number {
        return this.field_1868;
    }

    // 783 obf: bootstrap.pu._tcs
    method_1872(): number {
        return this.field_1869;
    }

    // 783 obf: bootstrap.pu._tct
    method_1873(): number {
        return this.field_1870;
    }

    // 783 obf: bootstrap.pu._tcv
    method_1874(): number {
        return this.field_1871;
    }

    // 783 obf: bootstrap.pu._tcx
    method_1875(): number {
        return this.field_1872;
    }

    // 783 obf: bootstrap.pu._tcy
    method_1876(): number {
        return this.field_1873;
    }

    // 783 obf: bootstrap.pu._tda
    method_1877(): boolean {
        return this.field_1874;
    }

    // 783 obf: bootstrap.pu._tdc
    method_1878(): number {
        return this.field_1875;
    }

    // 783 obf: bootstrap.pu._tde
    method_1879(): number {
        return this.field_1876;
    }

    // 783 obf: bootstrap.pu.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === 0) {
                break;
            }
            this.method_1880(arg0, var2, var1);
            if (arg0.getPos() > arg0.getSize()) {
                throw new Error('1665 ' + this.myID + '1665 ' + var2 + '1665 ' + var1);
            }
            var1 = var2;
        }
    }

    // 783 obf: bootstrap.pu._xv
    method_1880(arg0: Packet, arg1: number, arg2?: number): void {
        let var1: number | undefined = undefined;

        if (arg1 === 1) {
            var1 = arg0.g1();
            this.models = new Array<number>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.models[var2] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_190();
        } else if (arg1 === 12) {
            this.tileUnit = arg0.g1();
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_1824![arg1 - 30] = arg0.method_190();
        } else if (arg1 === 39) {
            this.field_1846 = arg0.method_189() * 5;
        } else if (arg1 === 40) {
            const var3 = arg0.g1();
            this.recol_s = new Array<number>(var3);
            this.recol_d = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.recol_s[var4] = arg0.method_171();
                this.recol_d[var4] = arg0.method_171();
            }
        } else if (arg1 === 41) {
            const var5 = arg0.g1();
            this.field_1838 = new Array<number>(var5);
            this.field_1839 = new Array<number>(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                this.field_1838[var6] = arg0.method_188();
                this.field_1839[var6] = arg0.method_188();
            }
        } else if (arg1 === 42) {
            const var7 = arg0.g1();
            this.field_1836 = new Array<number>(var7);
            for (let var8 = 0; var8 < var7; var8++) {
                this.field_1836[var8] = arg0.method_189();
            }
        } else if (arg1 === 44) {
            const var9 = arg0.method_171();
            let var10 = 0;
            for (let var11 = var9; var11 > 0; var11 = var11 >> 1) {
                var10++;
            }
            this.field_1837 = new Array<number>(var10);
            let var12 = 0;
            for (let var13 = 0; var13 < var10; var13++) {
                if ((var9 & (1 << var13)) > 0) {
                    this.field_1837[var13] = var12++;
                } else {
                    this.field_1837[var13] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var14 = arg0.method_171();
            let var15 = 0;
            for (let var16 = var14; var16 > 0; var16 = var16 >> 1) {
                var15++;
            }
            this.field_1840 = new Array<number>(var15);
            let var17 = 0;
            for (let var18 = 0; var18 < var15; var18++) {
                if ((var14 & (1 << var18)) > 0) {
                    this.field_1840[var18] = var17++;
                } else {
                    this.field_1840[var18] = -1;
                }
            }
        } else if (arg1 === 60) {
            this.field_1877 = arg0.g1();
            this.field_1834 = new Array<number>(var1 as typeof var1 & number);
            for (let var19 = 0; var19 < this.field_1877; var19++) {
                this.field_1834[var19] = arg0.gSmart2or4null();
            }
        } else if (arg1 === 93) {
            this.field_1862 = false;
        } else if (arg1 === 95) {
            this.field_1830 = arg0.method_171();
        } else if (arg1 === 97 || arg1 === 98) {
            if (this.resize === null) {
                this.resize = vec3.create();
                this.resize[0] = this.resize[1] = this.resize[2] = 128;
            }
            if (arg1 === 97) {
                this.resize[0] = this.resize[2] = arg0.method_171();
            } else {
                this.resize[1] = arg0.method_171();
            }
        } else if (arg1 === 99) {
            this.field_1852 = true;
        } else if (arg1 === 100) {
            this.field_1845 = arg0.method_189() + 64;
        } else if (arg1 === 101) {
            this.field_1846 = arg0.method_189() * 5;
        } else if (arg1 === 102) {
            this.field_1828 = arg0.method_171();
        } else if (arg1 === 103) {
            this.field_1855 = arg0.method_171();
        } else if (arg1 === 106 || arg1 === 118) {
            this.field_1866 = arg0.method_171();
            if (this.field_1866 === 65535) {
                this.field_1866 = -1;
            }
            this.field_1865 = arg0.method_171();
            if (this.field_1865 === 65535) {
                this.field_1865 = -1;
            }
            let var20 = -1;
            if (arg1 === 118) {
                var20 = arg0.method_171();
                if (var20 === 65535) {
                    var20 = -1;
                }
            }
            const var21 = arg0.g1();
            this.field_1864 = new Array<number>(var21 + 2);
            for (let var22 = 0; var22 <= var21; var22++) {
                this.field_1864[var22] = arg0.method_171();
                if (this.field_1864[var22] === 65535) {
                    this.field_1864[var22] = -1;
                }
            }
            this.field_1864[var21 + 1] = var20;
        } else if (arg1 === 107) {
            this.field_1856 = false;
        } else if (arg1 === 109) {
            this.field_1857 = false;
        } else if (arg1 === 111) {
            this.field_1858 = false;
        } else if (arg1 === 113) {
            arg0.method_171();
            arg0.method_171();
        } else if (arg1 === 114) {
            arg0.method_189();
            arg0.method_189();
        } else if (arg1 === 119) {
            this.field_1859 = arg0.g1();
        } else if (arg1 === 121) {
            this.field_1835 = new Array<Float32Array>(this.models!.length);
            const var23 = arg0.g1();
            for (let var24 = 0; var24 < var23; var24++) {
                const var25 = arg0.g1();
                this.field_1835[var25] = vec3.create();
                this.field_1835[var25][0] = arg0.method_189();
                this.field_1835[var25][1] = arg0.method_189();
                this.field_1835[var25][2] = arg0.method_189();
            }
        } else if (arg1 === 123) {
            this.field_1829 = arg0.method_171();
        } else if (arg1 === 125) {
            this.field_1860 = arg0.method_189();
        } else if (arg1 === 127) {
            this.field_1851 = arg0.method_171();
        } else if (arg1 === 128) {
            this.field_1861 = arg0.g1();
        } else if (arg1 === 134) {
            this.field_1867 = arg0.method_171();
            if (this.field_1867 === 65535) {
                this.field_1867 = -1;
            }
            this.field_1868 = arg0.method_171();
            if (this.field_1868 === 65535) {
                this.field_1868 = -1;
            }
            this.field_1869 = arg0.method_171();
            if (this.field_1869 === 65535) {
                this.field_1869 = -1;
            }
            this.field_1870 = arg0.method_171();
            if (this.field_1870 === 65535) {
                this.field_1870 = -1;
            }
            this.field_1871 = arg0.g1();
        } else if (arg1 === 137) {
            this.field_1826 = arg0.method_171();
            if (this.field_1825 === null) {
                this.field_1825 = new Array<number>(field_5190);
                for (let var26 = 0; var26 < field_5190; var26++) {
                    this.field_1825[var26] = -1;
                }
            }
            this.field_1825[1] = this.field_1826;
        } else if (arg1 === 138) {
            this.icon = arg0.gSmart2or4null();
        } else if (arg1 === 139) {
            this.field_1878 = arg0.gSmart2or4null();
        } else if (arg1 === 140) {
            this.field_1873 = arg0.g1();
        } else if (arg1 === 141) {
            this.field_1854 = true;
        } else if (arg1 === 142) {
            this.field_1863 = arg0.method_171();
        } else if (arg1 === 143) {
            this.field_1853 = true;
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_1824![arg1 - 150] = arg0.method_190();
            if (!this.field_169.method_1835()) {
                this.field_1824![arg1 - 150] = null;
            }
        } else if (arg1 === 155) {
            this.field_1841 = arg0.method_189();
            this.field_1842 = arg0.method_189();
            this.field_1843 = arg0.method_189();
            this.field_1844 = arg0.method_189();
        } else if (arg1 === 158) {
            this.reprioritiseattackop = 1;
        } else if (arg1 === 159) {
            this.reprioritiseattackop = 0;
        } else if (arg1 === 160) {
            const var27 = arg0.g1();
            this.field_1827 = new Array<number>(var27);
            for (let var28 = 0; var28 < var27; var28++) {
                this.field_1827[var28] = arg0.method_171();
            }
        } else if (arg1 === 162) {
            this.field_1874 = true;
        } else if (arg1 === 163) {
            arg0.g1();
        } else if (arg1 === 164) {
            this.field_1875 = arg0.method_171();
            this.field_1876 = arg0.method_171();
        } else if (arg1 === 165) {
            this.field_1849 = arg0.g1();
        } else if (arg1 === 168) {
            this.field_1872 = arg0.g1();
        } else if (arg1 === 169) {
            this.field_1847 = false;
        } else if (arg1 >= 170 && arg1 < 176) {
            if (this.field_1825 === null) {
                this.field_1825 = new Array<number>(field_5190);
                for (let var29 = 0; var29 < field_5190; var29++) {
                    this.field_1825[var29] = -1;
                }
            }
            this.field_1825[arg1 - 170] = arg0.method_171();
        } else if (arg1 === 178) {
            this.field_1831 = false;
        } else if (arg1 === 179) {
            this.field_1850 = AABB({
                field_1386: arg0
            });
        } else if (arg1 === 180) {
            this.field_1848 = (arg0.g1() * 1e3) / 50;
        } else if (arg1 === 181) {
            this.field_1832 = arg0.method_171();
            this.field_1833 = arg0.g1();
        } else if (arg1 === 249) {
            const var30 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var31 = 0; var31 < var30; var31++) {
                const var32 = arg0.g1() === 1;
                const var33 = arg0.g3();
                if (var32) {
                    this.params[var33] = arg0.method_190();
                } else {
                    this.params[var33] = arg0.g4s();
                }
            }
        }
    }

    // 783 obf: bootstrap.pu._bhr
    postDecode(): void {
        if (this.models === null) {
            this.models = new Array<number>(0);
        }
        if (this.reprioritiseattackop === -1) {
            if (this.field_169.method_1836() === ModeGame.field_573) {
                this.reprioritiseattackop = 1;
            } else {
                this.reprioritiseattackop = 0;
            }
        }
    }

    // 783 obf: bootstrap.pu._tdm
    method_1881(): boolean {
        return this.field_1864 !== null;
    }

    // 783 obf: bootstrap.pu._tdn
    method_1882(): NPCType | null | undefined {
        if (this.field_1864 === null || this.field_169.method_1837() === null) {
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

        if (var1 < 0 || var1 >= this.field_1864.length - 1) {
            const var4 = this.field_1864[this.field_1864.length - 1];
            if (var4 !== -1) {
                return this.field_169.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_1864[var1] === -1) {
            return undefined;
        }
        return this.field_169.list(this.field_1864[var1]);
    }

    // 783 obf: bootstrap.pu._tdo
    method_1886(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3?: number[] | null,
        arg4?: {
            // 783 obf: bootstrap._gaj
            method_198: () => number;
        }
    ): {} | null | undefined {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_198() * Math.pow(2, 16);
        }
        const var2 = this.field_169.method_1840();
        const var3 = var2.find(var1);
        if (var3 === null) {
            let var4: BuildNPCMain = this.field_169.method_1841().find(var1) as BuildNPCMain;
            if (var4 === null) {
                if ((this.field_169.method_1841() as { find: (arg0: number) => unknown } & { method_435: () => number }).method_435() > 0) {
                    var4 = new (
                        BuildNPCMain as (new (arg0: typeof arg2, arg1: NPCType, arg2_2: typeof arg4) => BuildNPCMain) & typeof BuildNPCMain
                    )(arg2, this, arg4);
                    if (arg1.method_1834(var4)) {
                        (
                            this.field_169.method_1841() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildNPCMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var1);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                const var5 = var4.method_1769();
                if (!(var5 as { field_1744: unknown }).field_1744) {
                    return null;
                } else if (!(var5 as { field_1748: unknown }).field_1748) {
                    (this.field_169.method_1841() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var1);
                    return null;
                } else {
                    const var6 = var4.method_1787();
                    let var7:
                        | {
                              // 783 obf: bootstrap._no
                              sourceModel: Model;
                              // 783 obf: bootstrap._nj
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
                                  // 783 obf: bootstrap._no
                                  sourceModel: Model;
                                  // 783 obf: bootstrap._nj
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
                    (this.field_169.method_1841() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var1);
                    var4.method_1778();
                    if (var7 !== undefined) {
                        ((var7 as { renderModel: { method_184: unknown } }).renderModel.method_184 as () => void)();
                    }
                    return var7;
                }
            }
        } else {
            return var3;
        }
    }

    // 783 obf: bootstrap.pu._jyb
    method_1887(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._gaj
            method_198: () => number;
        }
    ): null | undefined {
        if (this.field_1864 !== null) {
            const var1 = this.method_1882();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1887(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_1886(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { sourceModel: null | undefined }).sourceModel;
        } else {
            return null;
        }
    }

    // 783 obf: bootstrap.pu._nom
    method_1888(
        arg0: typeof RT7Core | undefined,
        arg1: {
            // 783 obf: bootstrap._gvg
            method_1834: (arg0: BuildNPCMain) => boolean;
        },
        arg2: unknown,
        arg3: {
            // 783 obf: bootstrap._gaj
            method_198: () => number;
        }
    ): null | undefined {
        if (this.field_1864 !== null) {
            const var1 = this.method_1882();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1888(arg0, arg1, arg2, arg3);
        }
        const var2 = this.method_1886(arg0, arg1, arg2, this.models, arg3);
        if (var2 === undefined) {
            return undefined;
        } else if (var2 !== null) {
            return (var2 as { renderModel: null | undefined }).renderModel;
        } else {
            return null;
        }
    }

    // 783 obf: bootstrap.pu._jye
    method_1889(arg0?: class_7): Model | null | undefined;

    // 783 obf: bootstrap.pu._jye
    method_1889(arg0?: class_7) {
        if (this.field_1864 !== null) {
            const var1 = this.method_1882();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1889(arg0);
        }
        if (this.field_1834 === null && (arg0 === undefined || arg0.method_1779() === undefined)) {
            return undefined;
        }
        return this.method_1138(
            this.field_169.method_1842() as {
                // 783 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 783 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.field_1834,
            arg0
        );
    }

    // 783 obf: bootstrap.pu._noo
    method_1890(arg0: typeof RT7Core | undefined, arg1?: class_7): ModelRT7 | null | undefined;

    // 783 obf: bootstrap.pu._noo
    method_1890(arg0: typeof RT7Core | undefined, arg1?: class_7) {
        if (this.field_1864 !== null) {
            const var1 = this.method_1882();
            if (var1 === undefined || var1 === null) {
                return null;
            }
            return var1.method_1890(arg0, arg1);
        }
        if (this.field_1834 === null && (arg1 === undefined || arg1.method_1779() === undefined)) {
            return undefined;
        }
        return this.method_1891(
            arg0,
            this.field_169.method_1843(),
            this.field_169.method_1842() as {
                // 783 obf: bootstrap.find
                find: (arg0: number) => unknown;

                // 783 obf: bootstrap.put
                put: (arg0: Model, arg1: number, arg2: number) => void;
            },
            this.field_1834,
            arg1
        );
    }

    // 783 obf: bootstrap.pu._cck
    method_1138(
        arg0: {
            // 783 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 783 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg1: number[] | null,
        arg2?: class_7
    ): unknown {
        let var1 = this.myID;
        if (arg2 !== undefined) {
            var1 += arg2.method_198() * Math.pow(2, 16);
        }
        let var2 = arg0.find(var1);
        if (var2 === null) {
            let var3 = arg1;
            if (arg2 !== undefined && arg2.method_1779() !== undefined) {
                var3 = arg2.method_1779() as number[] | null;
            }
            let var4 = true;
            for (let var5 = 0; var5 < var3!.length; var5++) {
                if (var3![var5] != -1) {
                    if (!this.field_169.method_1844().method_582(Js5Archive.field_996, var3![var5], 0)) {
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
                            this.field_169.method_1844() as { method_582: (arg0: unknown, arg1: number, arg2: number) => unknown } & {
                                getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown;
                            }
                        ).getFile(Js5Archive.field_996, var3![var7], 0, Js5FetchPriority.field_393)
                    );
                    if (var6[var7].method_1819() < 13) {
                        var6[var7].method_1823(MapConstants.field_1587);
                    }
                    if (this.field_1835 !== undefined && this.field_1835[var7] !== undefined) {
                        var6[var7].translate(this.field_1835[var7]);
                    }
                }
            }
            if (var3!.length === 1) {
                var2 = var6[0];
            } else {
                var2 = new Model(undefined, var6);
            }
            if (this.recol_s !== null) {
                if (arg2 !== undefined && arg2.method_1783() !== undefined) {
                    (var2 as { method_1825: (arg0: unknown[], arg1: unknown) => void }).method_1825(this.recol_s, arg2.method_1783());
                } else if (this.field_1836 !== null) {
                    throw new Error('1666 ');
                } else if (this.recol_d !== null) {
                    (var2 as { method_1825: (arg0: unknown[], arg1: unknown[]) => void }).method_1825(this.recol_s, this.recol_d);
                }
            }
            if (this.field_1838 !== null) {
                if (arg2 !== undefined && arg2.method_1784() !== undefined) {
                    (var2 as { method_1827: (arg0: unknown[], arg1: unknown) => void }).method_1827(this.field_1838, arg2.method_1784());
                } else if (this.field_1839 !== null) {
                    (var2 as { method_1827: (arg0: unknown[], arg1: unknown[]) => void }).method_1827(this.field_1838, this.field_1839);
                }
            }
            if (this.field_1845 !== undefined) {
                (var2 as { method_1828: (arg0: number) => void }).method_1828(this.field_1845);
            }
            arg0.put(var2 as Model, 1, var1);
        }
        return var2;
    }

    // 783 obf: bootstrap.pu._krm
    method_1891(
        arg0: typeof RT7Core | undefined,
        arg1: { find: (arg0: number) => unknown; put: (arg0: ModelRT7, arg1: number, arg2: number) => void },
        arg2: {
            // 783 obf: bootstrap.find
            find: (arg0: number) => unknown;

            // 783 obf: bootstrap.put
            put: (arg0: Model, arg1: number, arg2: number) => void;
        },
        arg3: number[] | null,
        arg4?: class_7
    ): unknown {
        let var1 = this.myID;
        if (arg4 !== undefined) {
            var1 += arg4.method_198() * Math.pow(2, 16);
        }
        let var2 = arg1.find(var1);
        if (var2 === null) {
            const var3 = this.method_1138(arg2, arg3, arg4);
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

    // 783 obf: bootstrap.pu.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.pu._gum
    method_1764(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
