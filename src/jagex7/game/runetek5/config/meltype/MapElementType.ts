import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { MapElementHorizontalAlignment } from './MapElementHorizontalAlignment';
import { MapElementVerticalAlignment } from './MapElementVerticalAlignment';
import { Triangulate } from './Triangulate';

// Candidate method: _zb = decodeNext

// 831 obf: bootstrap.bwb.b
const field_5877 = false;

// 831 obf: bootstrap.bwb
export class MapElementType {
    // 831 obf: bootstrap.bwb._hf
    readonly myList: {
        method_1996: (arg0: number) => unknown;
        method_1583: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2000: (arg0: Texture2D, arg1: number) => void;
        method_1997: () => unknown;
        method_1998: () => { method_1999: (arg0: number) => unknown };
        list: (arg0: number) => unknown;
    };
    // 831 obf: bootstrap.bwb._he
    readonly myID: unknown;
    // 831 obf: bootstrap.bwb._kdk
    graphic: number;
    // 831 obf: bootstrap.bwb._tqh
    private field_2837: number;
    // 831 obf: bootstrap.bwb.text
    text: unknown;
    // 831 obf: bootstrap.bwb._tst
    field_2838!: number;
    // 831 obf: bootstrap.bwb._tqj
    private field_2839: number;
    // 831 obf: bootstrap.bwb._tqk
    private field_2840: number;
    // 831 obf: bootstrap.bwb._tql
    private field_2841: number;
    // 831 obf: bootstrap.bwb._tqm
    private field_2842: number;
    // 831 obf: bootstrap.bwb._tqn
    private field_2843: boolean;
    // 831 obf: bootstrap.bwb._tqo
    private field_2844: boolean;
    // 831 obf: bootstrap.bwb._tqq
    field_2845: boolean;
    // 831 obf: bootstrap.bwb._tqs
    private worldmapOp: string[] | undefined;
    // 831 obf: bootstrap.bwb._ttb
    private field_2846: unknown;
    // 831 obf: bootstrap.bwb._tqt
    field_2847: number;
    // 831 obf: bootstrap.bwb._tqu
    private field_2848: number;
    // 831 obf: bootstrap.bwb._tqw
    private field_2849: number;
    // 831 obf: bootstrap.bwb._tqy
    private field_2850: number;
    // 831 obf: bootstrap.bwb._tqz
    private field_2851: number;
    // 831 obf: bootstrap.bwb._ttd
    field_2852!: number;
    // 831 obf: bootstrap.bwb._ttf
    field_2853!: number;
    // 831 obf: bootstrap.bwb._trb
    private field_2854: number;
    // 831 obf: bootstrap.bwb._trc
    private field_2855: number;
    // 831 obf: bootstrap.bwb._trd
    private field_2856: number[] | undefined;
    // 831 obf: bootstrap.bwb._tre
    private readonly field_2857:
        | {
              field_2858: Int32Array;
              field_2859: number;
              field_2860: Uint32Array | undefined;
              field_2861: Int32Array | undefined;
              field_2862: unknown;
              field_2863: number;
              field_2864: number;
              field_2865: number;
              field_2866: number;
              field_2867: number;
              field_2868: number;
              field_2869: number;
          }
        | undefined;
    // 831 obf: bootstrap.bwb._trf
    private field_2870: number;
    // 831 obf: bootstrap.bwb._trh
    private field_2871: number;
    // 831 obf: bootstrap.bwb._qup
    field_2872: boolean;
    // 831 obf: bootstrap.bwb._lca
    field_2873: number;
    // 831 obf: bootstrap.bwb.params
    params: Record<number, string | number> | null;
    // 831 obf: bootstrap.bwb._trj
    private field_2874: number;
    // 831 obf: bootstrap.bwb._trl
    private field_2875: number;
    // 831 obf: bootstrap.bwb._trn
    private field_2876: number;
    // 831 obf: bootstrap.bwb._tro
    private field_2877: number;

    // 831 obf: bootstrap.bwb.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._he
        myID: unknown;
        // 831 obf: bootstrap._hf
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('744 ');
        }

        this.myID = arg0.myID;
        this.myList = arg0.myList as {
            method_1996: (arg0: number) => unknown;
            method_1583: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            method_2000: (arg0: Texture2D, arg1: number) => void;
            method_1997: () => unknown;
            method_1998: () => { method_1999: (arg0: number) => unknown };
            list: (arg0: number) => unknown;
        };

        this.graphic = -1;
        this.field_2837 = -1;

        this.field_2839 = -1;
        this.field_2840 = 0;
        this.field_2841 = 0;
        this.field_2842 = 0;
        this.field_2843 = true;
        this.field_2844 = false;
        this.field_2845 = true;
        this.worldmapOp = undefined;

        this.field_2847 = -1;
        this.field_2848 = -1;
        this.field_2849 = -1;
        this.field_2850 = -1;
        this.field_2851 = -1;

        this.field_2854 = -1;
        this.field_2855 = -1;
        this.field_2856 = undefined;
        this.field_2857 = undefined;
        this.field_2870 = 0;
        this.field_2871 = 0;
        this.field_2872 = true;
        this.field_2873 = -1;
        this.params = null;
        this.field_2874 = -1;
        this.field_2875 = -1;
        this.field_2876 = MapElementHorizontalAlignment.field_2831;
        this.field_2877 = MapElementVerticalAlignment.field_2835;
    }

    // 831 obf: bootstrap.bwb._hl
    method_658(): unknown {
        return this.myID;
    }

    // 831 obf: bootstrap.bwb._trq
    method_2393(): boolean {
        return this.field_2872;
    }

    // 831 obf: bootstrap.bwb._kex
    method_2394(): number {
        return this.graphic;
    }

    // 831 obf: bootstrap.bwb._trr
    method_2395(): number {
        return this.field_2837;
    }

    // 831 obf: bootstrap.bwb._exl
    method_1409(): unknown {
        return this.text;
    }

    // 831 obf: bootstrap.bwb._trs
    method_2396(): number {
        return this.field_2838;
    }

    // 831 obf: bootstrap.bwb._tru
    method_2397(): number {
        return this.field_2839;
    }

    // 831 obf: bootstrap.bwb._trw
    method_2398(): number {
        return this.field_2840;
    }

    // 831 obf: bootstrap.bwb._trx
    method_2399(): number {
        return this.field_2870;
    }

    // 831 obf: bootstrap.bwb._trz
    method_2400(): number {
        return this.field_2871;
    }

    // 831 obf: bootstrap.bwb._tsa
    method_2401(): number {
        return this.field_2841;
    }

    // 831 obf: bootstrap.bwb._tsb
    method_2402(): number {
        return this.field_2842;
    }

    // 831 obf: bootstrap.bwb._tsd
    method_2403(): boolean {
        return this.field_2844;
    }

    // 831 obf: bootstrap.bwb._tse
    method_2404(): boolean {
        return this.field_2843;
    }

    // 831 obf: bootstrap.bwb._lep
    method_2405(): number {
        return this.field_2873;
    }

    // 831 obf: bootstrap.bwb._tsg
    method_2406():
        | {
              field_2858: Int32Array;
              field_2859: number;
              field_2860: Uint32Array | undefined;
              field_2861: Int32Array | undefined;
              field_2862: unknown;
              field_2863: number;
              field_2864: number;
              field_2865: number;
              field_2866: number;
              field_2867: number;
              field_2868: number;
              field_2869: number;
          }
        | undefined {
        return this.field_2857;
    }

    // 831 obf: bootstrap.bwb._bhq
    method_2407(): Record<number, string | number> | null {
        return this.params;
    }

    // 831 obf: bootstrap.bwb._tsi
    method_2408(): string[] | undefined {
        return this.worldmapOp;
    }

    // 831 obf: bootstrap.bwb._tsk
    method_2409(): unknown {
        return this.field_2846;
    }

    // 831 obf: bootstrap.bwb._tsl
    method_2410(): number {
        return this.field_2874;
    }

    // 831 obf: bootstrap.bwb._tsm
    method_2411(): number {
        return this.field_2875;
    }

    // 831 obf: bootstrap.bwb._tso
    method_2412(): number {
        return this.field_2876;
    }

    // 831 obf: bootstrap.bwb._tsq
    method_2413(): number {
        return this.field_2877;
    }

    // 831 obf: bootstrap.bwb._tss
    method_2414(): boolean {
        return this.field_2856 !== undefined;
    }

    // 831 obf: bootstrap.bwb.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 831 obf: bootstrap.bwb.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('745 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1983(arg0, var1);
        }
    }

    // 831 obf: bootstrap.bwb._zb
    method_1983(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_2837 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.method_241();
        } else if (arg1 === 4) {
            this.field_2838 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_2839 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_2840 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_2843 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_2844 = true;
            }
        } else if (arg1 === 8) {
            this.field_2845 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_2850 = arg0.method_226();
            if (this.field_2850 === 65535) {
                this.field_2850 = -1;
            }
            this.field_2851 = arg0.method_226();
            if (this.field_2851 === 65535) {
                this.field_2851 = -1;
            }
            this.field_2848 = arg0.g4();
            this.field_2849 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.worldmapOp === undefined) {
                this.worldmapOp = new Array<string>(5);
            }
            this.worldmapOp[arg1 - 10] = arg0.method_241();
        } else if (arg1 === 15) {
            this.method_2415();
            const var2 = arg0.g1();
            this.field_2857!.field_2858 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_2857!.field_2858[var3] = arg0.method_227() * MapConstants.field_912;
            }
            let var4 = arg0.g4();
            this.field_2857!.field_2859 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_2857!.field_2860 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_2857!.field_2860[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_2857!.field_2861 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_2857!.field_2861[var7] = arg0.method_225();
            }
            if (this.field_2857!.field_2858[0] === this.field_2857!.field_2858[this.field_2857!.field_2858.length - 2] && this.field_2857!.field_2858[1] === this.field_2857!.field_2858[this.field_2857!.field_2858.length - 1]) {
                const var8 = new Int32Array(this.field_2857!.field_2858.length - 2);
                for (let var9 = 0; var9 < this.field_2857!.field_2858.length - 2; var9++) {
                    var8[var9] = this.field_2857!.field_2858[var9];
                }
                this.field_2857!.field_2858 = var8;
            }
            this.field_2857!.field_2862 = Triangulate.method_2392(this.field_2857!.field_2858);
        } else if (arg1 === 16) {
            this.field_2872 = false;
        } else if (arg1 === 17) {
            this.field_2846 = arg0.method_241();
        } else if (arg1 === 18) {
            this.field_2847 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.field_2873 = arg0.method_226();
        } else if (arg1 === 20) {
            this.field_2854 = arg0.method_226();
            if (this.field_2854 === 65535) {
                this.field_2854 = -1;
            }
            this.field_2855 = arg0.method_226();
            if (this.field_2855 === 65535) {
                this.field_2855 = -1;
            }
            this.field_2852 = arg0.g4();
            this.field_2853 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_2842 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_2841 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_2415();
            this.field_2857!.field_2863 = arg0.g1();
            this.field_2857!.field_2864 = arg0.g1();
            this.field_2857!.field_2865 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_2870 = arg0.method_227() * MapConstants.field_912;
            this.field_2871 = arg0.method_227() * MapConstants.field_912;
        } else if (arg1 === 25) {
            this.field_2874 = arg0.gSmart2or4null();
        } else if (arg1 === 26 || arg1 === 27) {
            this.field_2850 = arg0.method_226();
            if (this.field_2850 === 65535) {
                this.field_2850 = -1;
            }
            this.field_2851 = arg0.method_226();
            if (this.field_2851 === 65535) {
                this.field_2851 = -1;
            }
            let var12 = -1;
            if (arg1 === 27) {
                var12 = arg0.method_226();
                if (var12 === 65535) {
                    var12 = -1;
                }
            }
            const var13 = arg0.g1();
            this.field_2856 = new Array<number>(var13 + 2);
            for (let var14 = 0; var14 <= var13; var14++) {
                this.field_2856[var14] = arg0.method_226();
                if (this.field_2856[var14] === 65535) {
                    this.field_2856[var14] = -1;
                }
            }
            this.field_2856[var13 + 1] = var12;
        } else if (arg1 === 28) {
            this.field_2875 = arg0.g1();
        } else if (arg1 === 29) {
            this.field_2876 = arg0.g1();
        } else if (arg1 === 30) {
            this.field_2877 = arg0.g1();
        } else if (arg1 === 249) {
            const var15 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var16 = 0; var16 < var15; var16++) {
                const var17 = arg0.g1() === 1;
                const var18 = arg0.g3();
                if (var17) {
                    this.params[var18] = arg0.method_241();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }
    }

    // 831 obf: bootstrap.bwb._bjc
    postDecode(): void {
        if (this.field_2857 !== undefined) {
            for (let var1 = 0; var1 < this.field_2857.field_2858.length; var1 += 2) {
                const var2 = this.field_2857.field_2858[var1] / MapConstants.field_912;
                const var3 = this.field_2857.field_2858[var1 + 1] / MapConstants.field_912;
                if (var2 < this.field_2857.field_2866) {
                    this.field_2857.field_2866 = var2;
                } else if (var2 > this.field_2857.field_2867) {
                    this.field_2857.field_2867 = var2;
                }

                if (var3 < this.field_2857.field_2868) {
                    this.field_2857.field_2868 = var3;
                } else if (var3 > this.field_2857.field_2869) {
                    this.field_2857.field_2869 = var3;
                }
            }
        }
    }

    // 831 obf: bootstrap.bwb._ttq
    method_2415(): undefined {
        if (this.field_2857 !== undefined) {
            return;
        }
        (this.field_2857 as
            | {
                  field_2858: Int32Array;
                  field_2859: number;
                  field_2860: Uint32Array | undefined;
                  field_2861: Int32Array | undefined;
                  field_2862: unknown;
                  field_2863: number;
                  field_2864: number;
                  field_2865: number;
                  field_2866: number;
                  field_2867: number;
                  field_2868: number;
                  field_2869: number;
              }
            | {
                  field_2858: number[];
                  field_2866: number;
                  field_2868: number;
                  field_2867: number;
                  field_2869: number;
                  field_2878: undefined;
                  field_2863: number;
                  field_2864: number;
                  field_2865: number;
                  field_2860: undefined;
                  field_2861: undefined;
              }
            | undefined) = {
            field_2858: new Array<number>(0),
            field_2866: Number.MAX_VALUE,
            field_2868: Number.MAX_VALUE,
            field_2867: -Number.MAX_VALUE,
            field_2869: -Number.MAX_VALUE,
            field_2878: undefined,
            field_2863: -1,
            field_2864: -1,
            field_2865: -1,
            field_2860: undefined,
            field_2861: undefined
        };
    }

    // 831 obf: bootstrap.bwb._ebz
    method_2416(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_2837 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.myList.method_1996(var1);
        if (var2 === null) {
            const var3 = this.myList.method_1583();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.field_1050);
            if (var4 !== null) {
                const var5 = RAWDecoder.method_477(var4 as Packet);
                (var5[0] as { method_163: () => void }).method_163();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { method_446: () => void }).method_446();
                this.myList.method_2000(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 831 obf: bootstrap.bwb._ttu
    method_2417(): unknown {
        if (this.field_2856 === undefined || this.myList.method_1997() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_2850 !== -1) {
            const var2 = this.myList.method_1998().method_1999(this.field_2850);
            if (var2 !== null) {
                var1 = (this.myList.method_1997() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var2);
            }
        } else if (this.field_2851 !== -1) {
            const var3 = (
                this.myList.method_1998() as { method_1999: (arg0: number) => unknown } & {
                    method_1875: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1875(VarDomainType.field_295, this.field_2851);
            if (var3 !== null) {
                var1 = (this.myList.method_1997() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_2856.length - 1) {
            const var4 = this.field_2856[this.field_2856.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_2856[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.field_2856[var1]);
    }

    // 831 obf: bootstrap.bwb._ttw
    method_2418(): boolean | null {
        if (this.myList.method_1997() === null) {
            return false;
        }
        let var1 = -1;
        if (this.field_2851 !== -1) {
            const var2: unknown = (
                this.myList.method_1998() as { method_1999: (arg0: number) => unknown } & {
                    method_1875: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1875(VarDomainType.field_295, this.field_2851);
            if (var2 === null) {
                return null;
            }
            var1 = (this.myList.method_1997() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var2);
        } else if (this.field_2850 !== -1) {
            const var3: unknown = this.myList.method_1998().method_1999(this.field_2850);
            if (var3 === null) {
                return null;
            }
            var1 = (this.myList.method_1997() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var3);
        } else {
            return true;
        }

        if (this.field_2856 === undefined) {
            if (var1 < this.field_2848 || var1 > this.field_2849) {
                return false;
            }
        } else {
            if (var1 < 0 || var1 >= this.field_2856.length - 1) {
                if (this.field_2856[this.field_2856.length - 1] !== -1) {
                    if (this.field_2848 !== -1 && this.field_2849 !== -1 && (var1 < this.field_2848 || var1 > this.field_2849)) {
                        return false;
                    }
                } else {
                    return false;
                }
            }
            if (this.field_2856[var1] === -1) {
                return false;
            }
        }
        if (this.field_2855 !== -1) {
            const var4: unknown = (
                this.myList.method_1998() as { method_1999: (arg0: number) => unknown } & {
                    method_1875: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1875(VarDomainType.field_295, this.field_2855);
            if (var4 === null) {
                return null;
            }
            var1 = (this.myList.method_1997() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var4);
        } else if (this.field_2854 !== -1) {
            const var5: unknown = this.myList.method_1998().method_1999(this.field_2854);
            if (var5 === null) {
                return null;
            }
            var1 = (this.myList.method_1997() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var5);
        } else {
            return true;
        }

        if (var1 < this.field_2852 || var1 > this.field_2853) {
            return false;
        }
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
