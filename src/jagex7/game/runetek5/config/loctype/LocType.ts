import type { LinkMap } from '../../scene/LinkMap';
import type { LocTypeList } from './LocTypeList';
import type { class_62 } from '../../../../unidentified/class_62';
import type { Packet } from '../../../../bytepacking/Packet';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { AABB } from '../../../../math/primitives/AABB';
import { class_71 } from '../../../../unidentified/class_71';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocShape } from './LocShape';

// 780 obf: bootstrap.bek

// 780 obf: bootstrap.bek.a
const field_5393 = 6;
// 780 obf: bootstrap.bek.b
const field_5394 = 'null';

// 780 obf: bootstrap.bek
export class LocType {
    // 780 obf: bootstrap.bek._gx
    readonly field_2127: {
        method_1918: () => unknown;
        method_1919: () => unknown;
        method_1920: () => { method_1921: (arg0: number) => unknown };
        list: (arg0: number) => LocType | null;
        method_1922: () => { find: (arg0: number) => unknown };
        method_1923: () => { find: (arg0: number) => unknown };
    };
    // 780 obf: bootstrap.bek._gv
    readonly myID: number;
    // 780 obf: bootstrap.bek._syk
    readonly field_2589: (string | null)[] | null;
    // 780 obf: bootstrap.bek.name
    name: string;
    // 780 obf: bootstrap.bek._bff
    members: boolean;
    // 780 obf: bootstrap.bek._vvd
    private field_2590: boolean;
    // 780 obf: bootstrap.bek._knk
    field_2591: Int32Array | null;
    // 780 obf: bootstrap.bek._qq
    field_2592: Int32Array | null;
    // 780 obf: bootstrap.bek.params
    params: Record<number, string | number> | null;
    // 780 obf: bootstrap.bek._vve
    private field_2593: Int32Array | null;
    // 780 obf: bootstrap.bek._gas
    field_1474: Int32Array[] | null;
    // 780 obf: bootstrap.bek.resize
    resize: Int32Array | null;
    // 780 obf: bootstrap.bek.offset
    offset: Int32Array | null;
    // 780 obf: bootstrap.bek._vvg
    private field_2594: Float32Array | null;
    // 780 obf: bootstrap.bek._muz
    mirror: boolean;
    // 780 obf: bootstrap.bek._iqu
    recol_s: Uint32Array | null;
    // 780 obf: bootstrap.bek._gat
    recol_d: Uint32Array | null;
    // 780 obf: bootstrap.bek._kod
    field_2595: Int32Array | null;
    // 780 obf: bootstrap.bek._koe
    field_2596: Int32Array | null;
    // 780 obf: bootstrap.bek._kog
    field_2597: Int32Array | null;
    // 780 obf: bootstrap.bek._koi
    field_2598: Int32Array | null;
    // 780 obf: bootstrap.bek._kok
    field_2599: Int32Array | null;
    // 780 obf: bootstrap.bek._tbx
    field_2600: unknown;
    // 780 obf: bootstrap.bek._tby
    field_2601: unknown;
    // 780 obf: bootstrap.bek._tca
    field_2602: unknown;
    // 780 obf: bootstrap.bek._syt
    field_2603: number;
    // 780 obf: bootstrap.bek._syu
    field_2604: boolean;
    // 780 obf: bootstrap.bek._hma
    hillChangeMode: number;
    // 780 obf: bootstrap.bek._hmb
    hillChangeValue: number;
    // 780 obf: bootstrap.bek._kon
    field_2605: number;
    // 780 obf: bootstrap.bek._koo
    field_2606: number;
    // 780 obf: bootstrap.bek._vvi
    field_2607: boolean;
    // 780 obf: bootstrap.bek._vvk
    private field_2608: boolean;
    // 780 obf: bootstrap.bek._knp
    field_2609: boolean;
    // 780 obf: bootstrap.bek._vvl
    private field_2610: number;
    // 780 obf: bootstrap.bek._vvm
    private field_2611: number;
    // 780 obf: bootstrap.bek._syw
    field_2612: AABB | null;
    // 780 obf: bootstrap.bek._vvo
    private field_2613: Int32Array | number[] | null;
    // 780 obf: bootstrap.bek._vvp
    private field_2614: Int32Array | null;
    // 780 obf: bootstrap.bek._vvq
    field_2615: boolean;
    // 780 obf: bootstrap.bek._vvr
    field_2616: boolean;
    // 780 obf: bootstrap.bek._vlq
    field_2617: number;
    // 780 obf: bootstrap.bek._vlr
    field_2618: number;
    // 780 obf: bootstrap.bek._qm
    field_2619: number;
    // 780 obf: bootstrap.bek._qo
    field_2620: boolean;
    // 780 obf: bootstrap.bek._gvd
    field_2207: number;
    // 780 obf: bootstrap.bek._vvt
    private field_2621: number;
    // 780 obf: bootstrap.bek._vyn
    field_2622!: number;
    // 780 obf: bootstrap.bek._vvu
    field_2623: boolean;
    // 780 obf: bootstrap.bek._vvw
    private field_2624: number;
    // 780 obf: bootstrap.bek._vvy
    private field_2625: number;
    // 780 obf: bootstrap.bek._vvz
    private field_2626: number;
    // 780 obf: bootstrap.bek._szl
    field_2627: number;
    // 780 obf: bootstrap.bek._vwa
    private field_2628: number;
    // 780 obf: bootstrap.bek._vwc
    private field_2629: boolean;
    // 780 obf: bootstrap.bek._vwd
    private field_2630: number;
    // 780 obf: bootstrap.bek._vwe
    private field_2631: boolean;
    // 780 obf: bootstrap.bek._vwg
    private field_2632: Int32Array | null;
    // 780 obf: bootstrap.bek._szo
    field_2633: number;
    // 780 obf: bootstrap.bek._szp
    field_2634: number;
    // 780 obf: bootstrap.bek._vkp
    bgsound: number;
    // 780 obf: bootstrap.bek._szy
    field_2635: number;
    // 780 obf: bootstrap.bek._taa
    field_2636: number;
    // 780 obf: bootstrap.bek._tac
    field_2637: number;
    // 780 obf: bootstrap.bek._vwi
    private field_2638: boolean;
    // 780 obf: bootstrap.bek._tah
    field_2639: number;
    // 780 obf: bootstrap.bek._tai
    field_2640: number;
    // 780 obf: bootstrap.bek._vkq
    field_2641: number;
    // 780 obf: bootstrap.bek._vks
    field_2642: boolean | number;
    // 780 obf: bootstrap.bek._vkt
    field_2643: number;
    // 780 obf: bootstrap.bek._vkv
    field_2644: number;
    // 780 obf: bootstrap.bek._vkx
    field_2645: number;
    // 780 obf: bootstrap.bek._myj
    bgsound_mindelay: number;
    // 780 obf: bootstrap.bek._myl
    bgsound_maxdelay: number;
    // 780 obf: bootstrap.bek._myi
    bgsound_random: Int32Array | undefined;
    // 780 obf: bootstrap.bek._vky
    field_2646: number;
    // 780 obf: bootstrap.bek._vkz
    field_2647: boolean | number;
    // 780 obf: bootstrap.bek._vla
    field_2648: number;
    // 780 obf: bootstrap.bek._vlb
    field_2649: number;
    // 780 obf: bootstrap.bek._vld
    field_2650: number;
    // 780 obf: bootstrap.bek.<init>
    constructor(arg0: number, arg1: LocTypeList, arg2: (string | null)[] | null) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            throw new Error('1523 ');
        }
        this.field_2589 = arg2;
        this.myID = arg0;
        this.field_2127 = arg1;
        this.name = field_5394;
        this.members = false;
        this.field_2590 = false;
        this.field_2591 = null;
        this.field_2592 = null;
        this.params = null;
        this.field_2593 = null;
        this.field_1474 = null;
        this.resize = null;
        this.offset = null;
        this.field_2594 = null;
        this.mirror = false;
        this.recol_s = null;
        this.recol_d = null;
        this.field_2595 = null;
        this.field_2596 = null;
        this.field_2597 = null;
        this.field_2598 = null;
        this.field_2599 = null;

        this.field_2603 = 0;
        this.field_2604 = false;
        this.hillChangeMode = HillChange.field_1022;
        this.hillChangeValue = -1;
        this.field_2605 = 64;
        this.field_2606 = 0;
        this.field_2607 = false;
        this.field_2608 = true;
        this.field_2609 = true;
        this.field_2610 = -1;
        this.field_2611 = LocIndoorsOverride.field_543;
        this.field_2612 = null;
        this.field_2613 = null;
        this.field_2614 = null;
        this.field_2615 = true;
        this.field_2616 = false;
        this.field_2617 = 1;
        this.field_2618 = 1;
        this.field_2619 = 2;
        this.field_2620 = true;
        this.field_2207 = -1;
        this.field_2621 = 64;

        this.field_2623 = false;
        this.field_2624 = -1;
        this.field_2625 = 0;
        this.field_2626 = class_71.field_2319;
        this.field_2627 = -1;
        this.field_2628 = -1;
        this.field_2629 = false;
        this.field_2630 = 0;
        this.field_2631 = false;
        this.field_2632 = null;
        this.field_2633 = -1;
        this.field_2634 = -1;
        this.bgsound = -1;
        this.field_2635 = 0;
        this.field_2636 = 0;
        this.field_2637 = 255;
        this.field_2638 = false;
        this.field_2639 = 256;
        this.field_2640 = 256;
        this.field_2641 = 0;
        this.field_2642 = false;
        this.field_2643 = 3e3;
        this.field_2644 = 0;
        this.field_2645 = 1;
        this.bgsound_mindelay = 0;
        this.bgsound_maxdelay = 0;
        this.bgsound_random = undefined;
        this.field_2646 = 0;
        this.field_2647 = false;
        this.field_2648 = 3e3;
        this.field_2649 = 0;
        this.field_2650 = 1;
    }

    // 780 obf: bootstrap.bek._hc
    method_181(): number {
        return this.myID;
    }

    // 780 obf: bootstrap.bek._taj
    method_1924(): unknown {
        if (!this.field_2127.method_1918() && this.members) {
            return null;
        }
        return this.field_2589;
    }

    // 780 obf: bootstrap.bek.getName
    getName(): string {
        return this.name;
    }

    // 780 obf: bootstrap.bek._vwk
    method_1925(): boolean {
        return this.field_2590;
    }

    // 780 obf: bootstrap.bek._kpr
    method_1926(arg0: number): number {
        if (this.field_2591 === null) {
            return -1;
        } else {
            return this.field_2591[arg0];
        }
    }

    // 780 obf: bootstrap.bek._kpu
    method_1927(): Int32Array | null {
        return this.field_2592;
    }

    // 780 obf: bootstrap.bek._vwl
    method_1914(): Int32Array | null {
        return this.field_2593;
    }

    // 780 obf: bootstrap.bek._gaq
    method_1490(): Int32Array[] | null {
        return this.field_1474;
    }

    // 780 obf: bootstrap.bek._jwc
    method_1846(): Int32Array | null {
        return this.resize;
    }

    // 780 obf: bootstrap.bek._utr
    getOffset(): Int32Array | null {
        return this.offset;
    }

    // 780 obf: bootstrap.bek._vwm
    method_1915(): boolean {
        return this.mirror;
    }

    // 780 obf: bootstrap.bek._tar
    method_1844(): Uint32Array | null {
        return this.recol_s;
    }

    // 780 obf: bootstrap.bek._bev
    method_1491(): Uint32Array | null {
        return this.recol_d;
    }

    // 780 obf: bootstrap.bek._jxk
    method_1845(): Int32Array | null {
        return this.field_2597;
    }

    // 780 obf: bootstrap.bek._bex
    method_1492(): Int32Array | null {
        return this.field_2598;
    }

    // 780 obf: bootstrap.bek._vwo
    method_1928(): number {
        return this.hillChangeMode;
    }

    // 780 obf: bootstrap.bek._vwp
    method_1929(): number {
        return this.hillChangeValue;
    }

    // 780 obf: bootstrap.bek._tau
    method_1847(): number {
        return this.field_2605;
    }

    // 780 obf: bootstrap.bek._vwr
    method_1930(): number {
        return this.field_2610;
    }

    // 780 obf: bootstrap.bek._vwt
    method_1931(): number {
        return this.field_2611;
    }

    // 780 obf: bootstrap.bek._kql
    method_1932(arg0: number): boolean {
        if (!this.field_2609) {
            return false;
        }
        if (arg0 === LocShape.field_1533 && !this.field_2608) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.bek._tay
    method_1933(): AABB | null {
        return this.field_2612;
    }

    // 780 obf: bootstrap.bek._vwu
    method_1934(): Int32Array | number[] | null {
        return this.field_2613;
    }

    // 780 obf: bootstrap.bek._vww
    method_1935(): boolean {
        return this.field_2616;
    }

    // 780 obf: bootstrap.bek._vwx
    method_1916(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2617;
        } else {
            return this.field_2618;
        }
    }

    // 780 obf: bootstrap.bek._vwz
    method_1917(arg0?: number): number {
        if (arg0 === 0 || arg0 === 2) {
            return this.field_2618;
        } else {
            return this.field_2617;
        }
    }

    // 780 obf: bootstrap.bek._evz
    method_1936(): boolean {
        return this.field_2207 === 1;
    }

    // 780 obf: bootstrap.bek._vxb
    method_1937(): number {
        return this.field_2621;
    }

    // 780 obf: bootstrap.bek._vxd
    method_1938(arg0: number): number {
        if (arg0 === LocShape.field_1533) {
            return this.field_2625;
        } else {
            return 0;
        }
    }

    // 780 obf: bootstrap.bek._vxe
    method_1939(arg0: number, arg1: unknown): boolean {
        if (arg1) {
            return false;
        }
        return (LocShape.method_1507(arg0) && this.field_2624 === 1) || (arg0 === LocShape.field_1533 && this.field_2625 !== 0);
    }

    // 780 obf: bootstrap.bek._vxf
    method_1940(): number {
        return this.field_2626;
    }

    // 780 obf: bootstrap.bek._tbh
    method_1941(): number {
        return this.field_2627;
    }

    // 780 obf: bootstrap.bek._vxg
    method_1942(): number {
        return this.field_2628;
    }

    // 780 obf: bootstrap.bek._vxi
    method_1943(): boolean {
        return this.field_2629;
    }

    // 780 obf: bootstrap.bek._vxj
    method_1944(): number {
        return this.field_2630;
    }

    // 780 obf: bootstrap.bek._vxl
    method_1945(): boolean {
        return this.field_2631;
    }

    // 780 obf: bootstrap.bek._vxn
    method_1946(): number {
        return this.bgsound;
    }

    // 780 obf: bootstrap.bek._tbn
    method_1947(): number {
        return this.field_2635;
    }

    // 780 obf: bootstrap.bek._tbp
    method_1948(): number {
        return this.field_2636;
    }

    // 780 obf: bootstrap.bek._tbq
    method_1949(): number {
        return this.field_2637;
    }

    // 780 obf: bootstrap.bek._tbr
    method_1950(): boolean {
        return true;
    }

    // 780 obf: bootstrap.bek._vxp
    method_1951(): boolean {
        return this.field_2638;
    }

    // 780 obf: bootstrap.bek._tbs
    method_1952(): number {
        return this.field_2639;
    }

    // 780 obf: bootstrap.bek._tbu
    method_1953(): number {
        return this.field_2640;
    }

    // 780 obf: bootstrap.bek._vxr
    method_1954(): number {
        return this.field_2641;
    }

    // 780 obf: bootstrap.bek._vxt
    method_1955(): boolean | number {
        return this.field_2642;
    }

    // 780 obf: bootstrap.bek._vxu
    method_1956(): number {
        return this.field_2643;
    }

    // 780 obf: bootstrap.bek._vxv
    method_1957(): number {
        return this.field_2644;
    }

    // 780 obf: bootstrap.bek._vxx
    method_1958(): number {
        return this.field_2645;
    }

    // 780 obf: bootstrap.bek._vxz
    method_1959(): number {
        return this.bgsound_mindelay;
    }

    // 780 obf: bootstrap.bek._vya
    method_1960(): number {
        return this.bgsound_maxdelay;
    }

    // 780 obf: bootstrap.bek._vyc
    method_1961(): Int32Array | undefined {
        return this.bgsound_random;
    }

    // 780 obf: bootstrap.bek._vye
    method_1962(): number {
        return this.field_2646;
    }

    // 780 obf: bootstrap.bek._vyf
    method_1963(): boolean | number {
        return this.field_2647;
    }

    // 780 obf: bootstrap.bek._vyh
    method_1964(): number {
        return this.field_2648;
    }

    // 780 obf: bootstrap.bek._vyj
    method_1965(): number {
        return this.field_2649;
    }

    // 780 obf: bootstrap.bek._vyl
    method_1966(): number {
        return this.field_2650;
    }

    // 780 obf: bootstrap.bek.decode
    decode(arg0: Packet): void {
        let var1 = -1;
        while (true) {
            const var2 = arg0.g1();
            if (var2 === undefined) {
                throw new Error('1524 ' + var1);
                break;
            }
            if (var2 === 0) {
                break;
            }
            this.method_1802(arg0, var2, var1);
            var1 = var2;
        }
    }

    // 780 obf: bootstrap.bek._ye
    method_1802(arg0: Packet, arg1: number, arg2?: number): void {
        if (arg1 === 1) {
            const var1 = arg0.g1();
            this.field_2593 = new Int32Array(var1);
            this.field_1474 = new Array<Int32Array>(var1);
            for (let var2 = 0; var2 < var1; var2++) {
                this.field_2593[var2] = arg0.method_70();
                const var3 = arg0.g1();
                this.field_1474[var2] = new Int32Array(var3);
                for (let var4 = 0; var4 < var3; var4++) {
                    this.field_1474[var2][var4] = arg0.gSmart2or4null();
                }
            }
        } else if (arg1 === 2) {
            this.name = arg0.method_315();
        } else if (arg1 === 14) {
            this.field_2617 = arg0.g1();
        } else if (arg1 === 15) {
            this.field_2618 = arg0.g1();
        } else if (arg1 === 17) {
            this.field_2619 = 0;
            this.field_2620 = false;
        } else if (arg1 === 18) {
            this.field_2620 = false;
        } else if (arg1 === 19) {
            this.field_2207 = arg0.g1();
        } else if (arg1 === 21) {
            this.hillChangeMode = HillChange.field_1023;
        } else if (arg1 === 22) {
        } else if (arg1 === 23) {
        } else if (arg1 === 24) {
            const var5 = arg0.gSmart2or4null();
            if (var5 !== -1) {
                this.field_2613 = [var5];
            }
        } else if (arg1 === 27) {
            this.field_2619 = 1;
        } else if (arg1 === 28) {
            this.field_2621 = arg0.g1() << 2;
        } else if (arg1 === 29) {
            this.field_2605 = arg0.method_70() + 64;
        } else if (arg1 >= 30 && arg1 < 35) {
            this.field_2589![arg1 - 30] = arg0.method_315();
        } else if (arg1 === 39) {
            this.field_2606 = arg0.method_70() * 5;
        } else if (arg1 === 40) {
            const var6 = arg0.g1();
            this.recol_s = new Uint32Array(var6);
            this.recol_d = new Uint32Array(var6);
            for (let var7 = 0; var7 < var6; var7++) {
                this.recol_s[var7] = arg0.method_69();
                this.recol_d[var7] = arg0.method_69();
            }
        } else if (arg1 === 41) {
            const var8 = arg0.g1();
            this.field_2597 = new Int32Array(var8);
            this.field_2598 = new Int32Array(var8);
            for (let var9 = 0; var9 < var8; var9++) {
                this.field_2597[var9] = arg0.method_302();
                this.field_2598[var9] = arg0.method_302();
            }
        } else if (arg1 === 42) {
            const var10 = arg0.g1();
            this.field_2595 = new Int32Array(var10);
            for (let var11 = 0; var11 < var10; var11++) {
                this.field_2595[var11] = arg0.method_70();
            }
        } else if (arg1 === 44) {
            const var12 = arg0.method_69();
            let var13 = 0;
            for (let var14 = var12; var14 > 0; var14 = var14 >> 1) {
                var13++;
            }
            this.field_2596 = new Int32Array(var13);
            let var15 = 0;
            for (let var16 = 0; var16 < var13; var16++) {
                if ((var12 & (1 << var16)) > 0) {
                    this.field_2596[var16] = var15++;
                } else {
                    this.field_2596[var16] = -1;
                }
            }
        } else if (arg1 === 45) {
            const var17 = arg0.method_69();
            let var18 = 0;
            for (let var19 = var17; var19 > 0; var19 = var19 >> 1) {
                var18++;
            }
            this.field_2599 = new Int32Array(var18);
            let var20 = 0;
            for (let var21 = 0; var21 < var18; var21++) {
                if ((var17 & (1 << var21)) > 0) {
                    this.field_2599[var21] = var20++;
                } else {
                    this.field_2599[var21] = -1;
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
            this.resize[arg1 - 65] = arg0.method_69();
        } else if (arg1 === 69) {
            this.field_2622 = arg0.g1();
        } else if (arg1 === 70 || arg1 === 71 || arg1 === 72) {
            if (this.offset === null) {
                this.offset = new Int32Array(3);
            }
            if (arg1 === 71) {
                this.offset[arg1 - 70] = -(arg0.method_302() << 2);
            } else {
                this.offset[arg1 - 70] = arg0.method_302() << 2;
            }
        } else if (arg1 === 73) {
        } else if (arg1 === 74) {
            this.field_2623 = true;
        } else if (arg1 === 75) {
            this.field_2624 = arg0.g1();
        } else if (arg1 === 77 || arg1 === 92) {
            this.field_2634 = arg0.method_69();
            if (this.field_2634 == 65535) {
                this.field_2634 = -1;
            }
            this.field_2633 = arg0.method_69();
            if (this.field_2633 === 65535) {
                this.field_2633 = -1;
            }
            let var22 = -1;
            if (arg1 === 92) {
                var22 = arg0.gSmart2or4null();
            }
            const var23 = arg0.g1();
            this.field_2632 = new Int32Array(var23 + 2);
            for (let var24 = 0; var24 <= var23; var24++) {
                this.field_2632[var24] = arg0.gSmart2or4null();
            }
            this.field_2632[var23 + 1] = var22;
        } else if (arg1 === 78) {
            this.bgsound = arg0.method_69();
            this.field_2635 = arg0.g1();
        } else if (arg1 === 79) {
            this.bgsound_mindelay = arg0.method_69() * 10;
            this.bgsound_maxdelay = arg0.method_69() * 10;
            this.field_2635 = arg0.g1();
            const var25 = arg0.g1();
            this.bgsound_random = new Int32Array(var25);
            for (let var26 = 0; var26 < var25; var26++) {
                this.bgsound_random[var26] = arg0.method_69();
            }
        } else if (arg1 === 81) {
            this.hillChangeMode = HillChange.field_1024;
            this.hillChangeValue = arg0.g1() * 256;
        } else if (arg1 === 82) {
            this.field_2607 = true;
        } else if (arg1 === 88) {
            this.field_2608 = false;
        } else if (arg1 === 89) {
            this.field_2615 = false;
        } else if (arg1 === 91) {
            this.members = true;
        } else if (arg1 === 93) {
            this.hillChangeMode = HillChange.field_1025;
            this.hillChangeValue = arg0.method_69();
        } else if (arg1 === 94) {
            this.hillChangeMode = HillChange.field_1026;
        } else if (arg1 === 95) {
            this.hillChangeMode = HillChange.field_1027;
            this.hillChangeValue = arg0.method_302();
        } else if (arg1 === 97) {
            this.field_2629 = true;
        } else if (arg1 === 98) {
        } else if (arg1 === 101) {
            this.field_2630 = arg0.g1();
        } else if (arg1 === 102) {
            this.field_2628 = arg0.method_69();
        } else if (arg1 === 103) {
        } else if (arg1 === 104) {
            this.field_2637 = arg0.g1();
        } else if (arg1 === 105) {
            this.field_2631 = true;
        } else if (arg1 === 106) {
            const var27 = arg0.g1();
            let var28 = 0;
            this.field_2613 = new Int32Array(var27);
            this.field_2614 = new Int32Array(var27);
            for (let var29 = 0; var29 < var27; var29++) {
                this.field_2613[var29] = arg0.gSmart2or4null();
                var28 += this.field_2614[var29] = arg0.g1();
            }
            for (let var30 = 0; var30 < var27; var30++) {
                this.field_2614[var30] = (this.field_2614[var30] * 65535) / var28;
            }
        } else if (arg1 === 107) {
            this.field_2627 = arg0.method_69();
        } else if (arg1 >= 150 && arg1 < 155) {
            this.field_2589![arg1 - 150] = arg0.method_315();
        } else if (arg1 === 160) {
            const var31 = arg0.g1();
            this.field_2592 = new Int32Array(var31);
            for (let var32 = 0; var32 < var31; var32++) {
                this.field_2592[var32] = arg0.method_69();
            }
        } else if (arg1 === 162) {
            this.hillChangeMode = HillChange.field_1025;
            this.hillChangeValue = arg0.g4s();
        } else if (arg1 === 163) {
            this.field_2600 = arg0.method_70();
            this.field_2601 = arg0.method_70();
            this.field_2602 = arg0.method_70();
            this.field_2603 = arg0.method_70();
        } else if (arg1 === 164 || arg1 === 165 || arg1 === 166) {
            if (this.field_2594 === null) {
                this.field_2594 = vec3.create();
            }
            this.field_2594[arg1 - 164] = arg0.method_302();
        } else if (arg1 === 167) {
            this.field_2625 = arg0.method_69();
        } else if (arg1 === 168) {
        } else if (arg1 === 169) {
        } else if (arg1 === 170) {
            arg0.method_308();
        } else if (arg1 === 171) {
            arg0.method_308();
        } else if (arg1 === 173) {
            this.field_2639 = arg0.method_69();
            this.field_2640 = arg0.method_69();
        } else if (arg1 === 177) {
        } else if (arg1 === 178) {
            this.field_2636 = arg0.g1();
        } else if (arg1 === 179) {
            this.field_2638 = true;
        } else if (arg1 === 186) {
            this.field_2626 = arg0.g1();
        } else if (arg1 === 189) {
            this.field_2604 = true;
        } else if (arg1 >= 190 && arg1 < 196) {
            if (this.field_2591 === null) {
                this.field_2591 = new Int32Array(field_5393);
                for (let var33 = 0; var33 < field_5393; var33++) {
                    this.field_2591[var33] = -1;
                }
            }
            this.field_2591[arg1 - 190] = arg0.method_69();
        } else if (arg1 === 196) {
            this.field_2610 = arg0.g1();
        } else if (arg1 === 197) {
            this.field_2611 = arg0.g1();
        } else if (arg1 === 198) {
            this.field_2590 = true;
        } else if (arg1 === 199) {
            this.field_2609 = false;
        } else if (arg1 === 200) {
            this.field_2616 = true;
        } else if (arg1 === 201) {
            this.field_2612 = AABB({
                field_1126: arg0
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
                    this.params[var37] = arg0.method_315();
                } else {
                    this.params[var37] = arg0.g4s();
                }
            }
        } else if (arg1 === 250) {
            this.field_2641 = arg0.g1();
        } else if (arg1 === 251) {
            this.field_2642 = arg0.g1();
        } else if (arg1 === 252) {
            this.field_2643 = arg0.method_69();
            this.field_2644 = arg0.method_69();
            this.field_2645 = arg0.method_69() / 1e3;
        } else if (arg1 === 253) {
            this.field_2646 = arg0.g1();
        } else if (arg1 === 254) {
            this.field_2647 = arg0.g1();
        } else if (arg1 === 255) {
            this.field_2648 = arg0.method_69();
            this.field_2649 = arg0.method_69();
            this.field_2650 = arg0.method_69() / 1e3;
        }
    }

    // 780 obf: bootstrap.bek._bii
    postDecode(): void {
        if (this.field_2207 === -1) {
            this.field_2207 = 0;
            if (this.field_2593 !== null && this.field_2593.length === 1 && this.field_2593[0] === LocShape.field_1531) {
                this.field_2207 = 1;
            }
            for (let var1 = 0; var1 < 5; var1++) {
                if (this.field_2589![var1] !== null) {
                    this.field_2207 = 1;
                    break;
                }
            }
        }
        if (this.field_2624 === -1) {
            this.field_2624 = this.field_2619 !== 0 ? 1 : 0;
        }
    }

    // 780 obf: bootstrap.bek._vyr
    method_1967(
        arg0: LocType,
        arg1: number,
        arg2: {
            // 780 obf: bootstrap._gyr
            method_1521: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: boolean
    ): boolean {
        const var1 = arg4;
        const var2 = arg4 + arg0.method_1916(arg6);
        const var3 = arg5;
        const var4 = arg5 + arg0.method_1917(arg6);
        const var5 = arg2.method_1521(arg3, var1, var3, arg7);
        if (var5 === -1 || arg1 !== var5) {
            return false;
        }
        const var6 = arg2.method_1521(arg3, var2, var3, arg7);
        if (var6 === -1 || arg1 !== var6) {
            return false;
        }
        const var7 = arg2.method_1521(arg3, var2, var4, arg7);
        if (var7 === -1 || arg1 !== var7) {
            return false;
        }
        const var8 = arg2.method_1521(arg3, var1, var4, arg7);
        if (var8 === -1 || arg1 !== var8) {
            return false;
        }
        return true;
    }

    // 780 obf: bootstrap.bek._vys
    method_1968(
        arg0: LocType,
        arg1: {
            // 780 obf: bootstrap._gyr
            method_1521: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
        },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): number {
        let var1 = arg3 + arg0.method_1916(arg5) / 2;
        const var2 = Math.ceil(var1);
        var1 = Math.floor(var1);
        let var3 = arg4 + arg0.method_1917(arg5) / 2;
        const var4 = Math.ceil(var3);
        var3 = Math.floor(var3);
        const var5 = arg1.method_1521(arg2, var1, var3, arg6);
        if (var5 === -1) {
            return -1;
        }
        const var6 = arg1.method_1521(arg2, var2, var3, arg6);
        if (var6 === -1) {
            return -1;
        }
        const var7 = arg1.method_1521(arg2, var2, var4, arg6);
        if (var7 === -1) {
            return -1;
        }
        const var8 = arg1.method_1521(arg2, var1, var4, arg6);
        if (var8 === -1) {
            return -1;
        }
        return (var5 + var6 + var7 + var8) / 4;
    }

    // 780 obf: bootstrap.bek._vyu
    method_1969(
        arg0: LocType,
        arg1: { method_1521: (arg0: number, arg1: number, arg2: number, arg3: unknown) => number },
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: boolean
    ): { floorHeights?: Int32Array[]; ceilingHeights?: Int32Array[] } | undefined {
        const var1: {
            // 780 obf: bootstrap.bek._vkl
            floorHeights?: Int32Array[];
            // 780 obf: bootstrap.bek._vkm
            ceilingHeights?: Int32Array[];
        } = {};
        const var2 = arg0.method_1916(arg5);
        const var3 = arg0.method_1917(arg5);
        if (this.hillChangeMode === HillChange.field_1025 || this.hillChangeMode === HillChange.field_1023 || this.hillChangeMode === HillChange.field_1024 || this.hillChangeMode === HillChange.field_1027) {
            var1.floorHeights = new Array<Int32Array>(var2 + 1);
            for (let var4 = 0; var4 < var2 + 1; var4++) {
                var1.floorHeights[var4] = new Int32Array(var3 + 1);
                for (let var5 = 0; var5 < var3 + 1; var5++) {
                    var1.floorHeights[var4][var5] = arg1.method_1521(arg2, arg3 + var4, arg4 + var5, arg6);
                    if (var1.floorHeights[var4][var5] === -1) {
                        return undefined;
                    }
                }
            }
        }
        if (arg2 < MapConstants.field_389 - 1 && (this.hillChangeMode === HillChange.field_1026 || this.hillChangeMode === HillChange.field_1027)) {
            var1.ceilingHeights = new Array<Int32Array>(var2 + 1);
            for (let var6 = 0; var6 < var2 + 1; var6++) {
                var1.ceilingHeights[var6] = new Int32Array(var3 + 1);
                for (let var7 = 0; var7 < var3 + 1; var7++) {
                    if (arg6) {
                        var1.ceilingHeights[var6][var7] = arg1.method_1521(arg2 + 1, arg3 + var6, arg4 + var7, arg6);
                    } else {
                        var1.ceilingHeights[var6][var7] = arg1.method_1521(arg2, arg3 + var6, arg4 + var7, true);
                    }
                    if (var1.ceilingHeights[var6][var7] === -1) {
                        return undefined;
                    }
                }
            }
        }
        return var1;
    }

    // 780 obf: bootstrap.bek._hqt
    method_1970(arg0: LinkMap, arg1: number, arg2: number, arg3: number, arg4: number): number | undefined {
        for (let var1 = arg1 - 1; var1 >= 0; var1--) {
            const var2 = this.method_1916(arg4);
            const var3 = this.method_1917(arg4);
            for (let var4 = arg2 - 1; var4 < arg2 + var2 + 1; var4++) {
                for (let var5 = arg3 - 1; var5 < arg3 + var3 + 1; var5++) {
                    if (arg0.method_1971(var1, var4, var5)) {
                        if (arg0.method_1437(var4, var5)) {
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

    // 780 obf: bootstrap.bek._vyv
    method_1972(): boolean {
        return this.field_2632 !== null;
    }

    // 780 obf: bootstrap.bek._vyw
    method_1973(): LocType | null | undefined {
        if (this.field_2632 === null || this.field_2127.method_1919() === null) {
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

        if (var1 < 0 || var1 >= this.field_2632.length - 1) {
            const var4 = this.field_2632[this.field_2632.length - 1];
            if (var4 !== -1) {
                return this.field_2127.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_2632[var1] === -1) {
            return undefined;
        }
        return this.field_2127.list(this.field_2632[var1]);
    }

    // 780 obf: bootstrap.bek._vyy
    method_1977(
        arg0: { method_1978: (arg0: unknown) => boolean; method_1979: (arg0: BuildModelMain) => void },
        arg1: unknown,
        arg2: number,
        arg3: number,
        arg4: unknown,
        arg5: class_62 | undefined,
        arg6: boolean
    ): unknown {
        if (this.field_2593 === null) {
            return undefined;
        }
        if (arg2 === LocShape.field_1532) {
            arg2 = LocShape.field_1531;
        }
        if (LocShape.isWallDecor(arg2)) {
            arg2 = LocShape.field_1516;
        }
        let var1 = this.myID + (arg4 ? 1 : 0) * Math.pow(2, 20) + arg2 * Math.pow(2, 21) + arg3 * Math.pow(2, 26);
        if (arg5 !== undefined) {
            var1 += arg5.method_1489() * Math.pow(2, 29);
        }
        let var2 = this.field_2127.method_1922().find(var1);
        if (var2 === null || (arg6 && (var2 as typeof var2 & { sourceModel: unknown }).sourceModel === undefined)) {
            const var3 = var1 + (arg6 ? 1 : 0) * Math.pow(2, 28);
            let var4: BuildModelMain = this.field_2127.method_1923().find(var3) as BuildModelMain;
            if (var4 === null) {
                if (arg0.method_1978(arg1) && (this.field_2127.method_1923() as { find: (arg0: number) => unknown } & { method_282: () => number }).method_282() > 0) {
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
                    arg0.method_1979(var4);
                    if (!var4.method_1139()) {
                        (
                            this.field_2127.method_1923() as { find: (arg0: number) => unknown } & {
                                put: (arg0: BuildModelMain, arg1: number, arg2: number) => void;
                            }
                        ).put(var4, 1, var3);
                    }
                    return null;
                } else {
                    return null;
                }
            } else {
                if (!var4.method_1139()) {
                    return null;
                }
                if (!var4.method_1865()) {
                    (this.field_2127.method_1923() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(
                        var3
                    );
                    const var5 = var4.method_1792();
                    if (var5 === AssetJobResult.field_2531) {
                        return undefined;
                    } else {
                        return null;
                    }
                }
                var2 = var4.method_1864();
                (
                    this.field_2127.method_1922() as { find: (arg0: number) => unknown } & {
                        put: (arg0: unknown, arg1: number, arg2: number) => void;
                    }
                ).put(var2, 1, var1);
                (this.field_2127.method_1923() as { find: (arg0: number) => unknown } & { remove: (arg0: number) => void }).remove(var3);
                var4.method_1788();
                return var2;
            }
        } else {
            return var2;
        }
    }

    // 780 obf: bootstrap.bek._vza
    method_1980(arg0: number): number {
        if (arg0 === LocShape.field_1532) {
            arg0 = LocShape.field_1531;
        }
        if (LocShape.isWallDecor(arg0)) {
            arg0 = LocShape.field_1516;
        }
        let var1 = -1;
        for (let var2 = 0; var2 < this.field_2593!.length; var2++) {
            if (this.field_2593![var2] === arg0) {
                var1 = var2;
                break;
            }
        }
        if (var1 === -1) {
            return -1;
        }
        const var3 = this.field_1474![var1];
        let var4 = 0;
        for (let var5 = 0; var5 < var3.length; var5++) {
            var4 += var3[var5] * Math.pow(2, var5 * 20);
        }
        return var4;
    }

    // 780 obf: bootstrap.bek._mma
    method_1263(): number {
        if (this.field_2613 !== null) {
            if (this.field_2613.length > 1) {
                let var1 = Math.floor(Math.random() * 65535);
                for (let var2 = 0; var2 < this.field_2613.length; var2++) {
                    if (var1 <= this.field_2614![var2]) {
                        return this.field_2613[var2];
                    }
                    var1 -= this.field_2614![var2];
                }
            } else {
                return this.field_2613[0];
            }
        }
        return -1;
    }

    // 780 obf: bootstrap.bek._lok
    method_1981(): number {
        if (this.field_2613 !== null && this.field_2613.length === 1) {
            return this.field_2613[0];
        } else {
            return -1;
        }
    }

    // 780 obf: bootstrap.bek.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.bek._guv
    method_1805(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
