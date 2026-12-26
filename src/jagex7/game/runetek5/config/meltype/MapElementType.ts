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

// Candidate method: _yk = decodeNext

// 854 obf: bootstrap.cu.b
const field_5869 = false;

// 854 obf: bootstrap.cu
export class MapElementType {
    // 854 obf: bootstrap.cu._hj
    readonly myList: {
        method_2438: (arg0: number) => unknown;
        method_2026: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2439: (arg0: Texture2D, arg1: number) => void;
        method_2019: () => unknown;
        method_2020: () => { method_2021: (arg0: number) => unknown };
        list: (arg0: number) => unknown;
    };
    // 854 obf: bootstrap.cu._hh
    readonly myID: unknown;
    // 854 obf: bootstrap.cu._kay
    graphic: number;
    // 854 obf: bootstrap.cu._tsl
    private field_3060: number;
    // 854 obf: bootstrap.cu.text
    text: unknown;
    // 854 obf: bootstrap.cu._tuu
    field_3061!: number;
    // 854 obf: bootstrap.cu._tsn
    private field_3062: number;
    // 854 obf: bootstrap.cu._tsp
    private field_3063: number;
    // 854 obf: bootstrap.cu._tsq
    private field_3064: number;
    // 854 obf: bootstrap.cu._tsr
    private field_3065: number;
    // 854 obf: bootstrap.cu._tst
    private field_3066: boolean;
    // 854 obf: bootstrap.cu._tsu
    private field_3067: boolean;
    // 854 obf: bootstrap.cu._tsw
    field_3068: boolean;
    // 854 obf: bootstrap.cu._tsx
    private worldmapOp: string[] | undefined;
    // 854 obf: bootstrap.cu._tvb
    private field_3069: unknown;
    // 854 obf: bootstrap.cu._tsy
    field_3070: number;
    // 854 obf: bootstrap.cu._tta
    private field_3071: number;
    // 854 obf: bootstrap.cu._ttb
    private field_3072: number;
    // 854 obf: bootstrap.cu._ttd
    private field_3073: number;
    // 854 obf: bootstrap.cu._tte
    private field_3074: number;
    // 854 obf: bootstrap.cu._tvc
    field_3075!: number;
    // 854 obf: bootstrap.cu._tve
    field_3076!: number;
    // 854 obf: bootstrap.cu._ttg
    private field_3077: number;
    // 854 obf: bootstrap.cu._tth
    private field_3078: number;
    // 854 obf: bootstrap.cu._tti
    private field_3079: number[] | undefined;
    // 854 obf: bootstrap.cu._ttj
    private readonly field_3080:
        | {
              field_3081: Int32Array;
              field_3082: number;
              field_3083: Uint32Array | undefined;
              field_3084: Int32Array | undefined;
              field_3085: unknown;
              field_3086: number;
              field_3087: number;
              field_3088: number;
              field_3089: number;
              field_3090: number;
              field_3091: number;
              field_3092: number;
          }
        | undefined;
    // 854 obf: bootstrap.cu._ttk
    private field_3093: number;
    // 854 obf: bootstrap.cu._ttm
    private field_3094: number;
    // 854 obf: bootstrap.cu._qvw
    field_3095: boolean;
    // 854 obf: bootstrap.cu._lam
    field_3096: number;
    // 854 obf: bootstrap.cu.params
    params: Record<number, string | number> | null;
    // 854 obf: bootstrap.cu._tto
    private field_3097: number;
    // 854 obf: bootstrap.cu._ttq
    private field_3098: number;
    // 854 obf: bootstrap.cu._tts
    private field_3099: number;
    // 854 obf: bootstrap.cu._ttu
    private field_3100: number;

    // 854 obf: bootstrap.cu.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._hh
        myID: unknown;
        // 854 obf: bootstrap._hj
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1749 ');
        }

        this.myID = arg0.myID;
        this.myList = arg0.myList as {
            method_2438: (arg0: number) => unknown;
            method_2026: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            method_2439: (arg0: Texture2D, arg1: number) => void;
            method_2019: () => unknown;
            method_2020: () => { method_2021: (arg0: number) => unknown };
            list: (arg0: number) => unknown;
        };

        this.graphic = -1;
        this.field_3060 = -1;

        this.field_3062 = -1;
        this.field_3063 = 0;
        this.field_3064 = 0;
        this.field_3065 = 0;
        this.field_3066 = true;
        this.field_3067 = false;
        this.field_3068 = true;
        this.worldmapOp = undefined;

        this.field_3070 = -1;
        this.field_3071 = -1;
        this.field_3072 = -1;
        this.field_3073 = -1;
        this.field_3074 = -1;

        this.field_3077 = -1;
        this.field_3078 = -1;
        this.field_3079 = undefined;
        this.field_3080 = undefined;
        this.field_3093 = 0;
        this.field_3094 = 0;
        this.field_3095 = true;
        this.field_3096 = -1;
        this.params = null;
        this.field_3097 = -1;
        this.field_3098 = -1;
        this.field_3099 = MapElementHorizontalAlignment.field_3058;
        this.field_3100 = MapElementVerticalAlignment.field_3054;
    }

    // 854 obf: bootstrap.cu._ho
    method_798(): unknown {
        return this.myID;
    }

    // 854 obf: bootstrap.cu._ttw
    method_2440(): boolean {
        return this.field_3095;
    }

    // 854 obf: bootstrap.cu._kch
    method_2441(): number {
        return this.graphic;
    }

    // 854 obf: bootstrap.cu._ttx
    method_2442(): number {
        return this.field_3060;
    }

    // 854 obf: bootstrap.cu._euk
    method_1339(): unknown {
        return this.text;
    }

    // 854 obf: bootstrap.cu._tty
    method_2443(): number {
        return this.field_3061;
    }

    // 854 obf: bootstrap.cu._ttz
    method_2444(): number {
        return this.field_3062;
    }

    // 854 obf: bootstrap.cu._tub
    method_2445(): number {
        return this.field_3063;
    }

    // 854 obf: bootstrap.cu._tuc
    method_2446(): number {
        return this.field_3093;
    }

    // 854 obf: bootstrap.cu._tue
    method_2447(): number {
        return this.field_3094;
    }

    // 854 obf: bootstrap.cu._tuf
    method_2448(): number {
        return this.field_3064;
    }

    // 854 obf: bootstrap.cu._tug
    method_2449(): number {
        return this.field_3065;
    }

    // 854 obf: bootstrap.cu._tui
    method_2048(): boolean {
        return this.field_3067;
    }

    // 854 obf: bootstrap.cu._tuj
    method_2450(): boolean {
        return this.field_3066;
    }

    // 854 obf: bootstrap.cu._ldf
    method_2236(): number {
        return this.field_3096;
    }

    // 854 obf: bootstrap.cu._tul
    method_2451():
        | {
              field_3081: Int32Array;
              field_3082: number;
              field_3083: Uint32Array | undefined;
              field_3084: Int32Array | undefined;
              field_3085: unknown;
              field_3086: number;
              field_3087: number;
              field_3088: number;
              field_3089: number;
              field_3090: number;
              field_3091: number;
              field_3092: number;
          }
        | undefined {
        return this.field_3080;
    }

    // 854 obf: bootstrap.cu._bgu
    method_2452(): Record<number, string | number> | null {
        return this.params;
    }

    // 854 obf: bootstrap.cu._tum
    method_2453(): string[] | undefined {
        return this.worldmapOp;
    }

    // 854 obf: bootstrap.cu._tun
    method_2454(): unknown {
        return this.field_3069;
    }

    // 854 obf: bootstrap.cu._tuo
    method_2455(): number {
        return this.field_3097;
    }

    // 854 obf: bootstrap.cu._tup
    method_2456(): number {
        return this.field_3098;
    }

    // 854 obf: bootstrap.cu._tuq
    method_2457(): number {
        return this.field_3099;
    }

    // 854 obf: bootstrap.cu._tur
    method_2458(): number {
        return this.field_3100;
    }

    // 854 obf: bootstrap.cu._tus
    method_2459(): boolean {
        return this.field_3079 !== undefined;
    }

    // 854 obf: bootstrap.cu.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 854 obf: bootstrap.cu.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1750 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2057(arg0, var1);
        }
    }

    // 854 obf: bootstrap.cu._yk
    method_2057(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_3060 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.method_111();
        } else if (arg1 === 4) {
            this.field_3061 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_3062 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_3063 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_3066 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_3067 = true;
            }
        } else if (arg1 === 8) {
            this.field_3068 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_3073 = arg0.method_112();
            if (this.field_3073 === 65535) {
                this.field_3073 = -1;
            }
            this.field_3074 = arg0.method_112();
            if (this.field_3074 === 65535) {
                this.field_3074 = -1;
            }
            this.field_3071 = arg0.g4();
            this.field_3072 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.worldmapOp === undefined) {
                this.worldmapOp = new Array<string>(5);
            }
            this.worldmapOp[arg1 - 10] = arg0.method_111();
        } else if (arg1 === 15) {
            this.method_2460();
            const var2 = arg0.g1();
            this.field_3080!.field_3081 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_3080!.field_3081[var3] = arg0.method_163() * MapConstants.field_982;
            }
            let var4 = arg0.g4();
            this.field_3080!.field_3082 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_3080!.field_3083 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_3080!.field_3083[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_3080!.field_3084 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_3080!.field_3084[var7] = arg0.method_113();
            }
            if (this.field_3080!.field_3081[0] === this.field_3080!.field_3081[this.field_3080!.field_3081.length - 2] && this.field_3080!.field_3081[1] === this.field_3080!.field_3081[this.field_3080!.field_3081.length - 1]) {
                const var8 = new Int32Array(this.field_3080!.field_3081.length - 2);
                for (let var9 = 0; var9 < this.field_3080!.field_3081.length - 2; var9++) {
                    var8[var9] = this.field_3080!.field_3081[var9];
                }
                this.field_3080!.field_3081 = var8;
            }
            this.field_3080!.field_3085 = Triangulate.method_2437(this.field_3080!.field_3081);
        } else if (arg1 === 16) {
            this.field_3095 = false;
        } else if (arg1 === 17) {
            this.field_3069 = arg0.method_111();
        } else if (arg1 === 18) {
            this.field_3070 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.field_3096 = arg0.method_112();
        } else if (arg1 === 20) {
            this.field_3077 = arg0.method_112();
            if (this.field_3077 === 65535) {
                this.field_3077 = -1;
            }
            this.field_3078 = arg0.method_112();
            if (this.field_3078 === 65535) {
                this.field_3078 = -1;
            }
            this.field_3075 = arg0.g4();
            this.field_3076 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_3065 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_3064 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_2460();
            this.field_3080!.field_3086 = arg0.g1();
            this.field_3080!.field_3087 = arg0.g1();
            this.field_3080!.field_3088 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_3093 = arg0.method_163() * MapConstants.field_982;
            this.field_3094 = arg0.method_163() * MapConstants.field_982;
        } else if (arg1 === 25) {
            this.field_3097 = arg0.gSmart2or4null();
        } else if (arg1 === 26 || arg1 === 27) {
            this.field_3073 = arg0.method_112();
            if (this.field_3073 === 65535) {
                this.field_3073 = -1;
            }
            this.field_3074 = arg0.method_112();
            if (this.field_3074 === 65535) {
                this.field_3074 = -1;
            }
            let var12 = -1;
            if (arg1 === 27) {
                var12 = arg0.method_112();
                if (var12 === 65535) {
                    var12 = -1;
                }
            }
            const var13 = arg0.g1();
            this.field_3079 = new Array<number>(var13 + 2);
            for (let var14 = 0; var14 <= var13; var14++) {
                this.field_3079[var14] = arg0.method_112();
                if (this.field_3079[var14] === 65535) {
                    this.field_3079[var14] = -1;
                }
            }
            this.field_3079[var13 + 1] = var12;
        } else if (arg1 === 28) {
            this.field_3098 = arg0.g1();
        } else if (arg1 === 29) {
            this.field_3099 = arg0.g1();
        } else if (arg1 === 30) {
            this.field_3100 = arg0.g1();
        } else if (arg1 === 249) {
            const var15 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var16 = 0; var16 < var15; var16++) {
                const var17 = arg0.g1() === 1;
                const var18 = arg0.g3();
                if (var17) {
                    this.params[var18] = arg0.method_111();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }
    }

    // 854 obf: bootstrap.cu._bif
    postDecode(): void {
        if (this.field_3080 !== undefined) {
            for (let var1 = 0; var1 < this.field_3080.field_3081.length; var1 += 2) {
                const var2 = this.field_3080.field_3081[var1] / MapConstants.field_982;
                const var3 = this.field_3080.field_3081[var1 + 1] / MapConstants.field_982;
                if (var2 < this.field_3080.field_3089) {
                    this.field_3080.field_3089 = var2;
                } else if (var2 > this.field_3080.field_3090) {
                    this.field_3080.field_3090 = var2;
                }

                if (var3 < this.field_3080.field_3091) {
                    this.field_3080.field_3091 = var3;
                } else if (var3 > this.field_3080.field_3092) {
                    this.field_3080.field_3092 = var3;
                }
            }
        }
    }

    // 854 obf: bootstrap.cu._tvq
    method_2460(): undefined {
        if (this.field_3080 !== undefined) {
            return;
        }
        (this.field_3080 as
            | {
                  field_3081: Int32Array;
                  field_3082: number;
                  field_3083: Uint32Array | undefined;
                  field_3084: Int32Array | undefined;
                  field_3085: unknown;
                  field_3086: number;
                  field_3087: number;
                  field_3088: number;
                  field_3089: number;
                  field_3090: number;
                  field_3091: number;
                  field_3092: number;
              }
            | {
                  field_3081: number[];
                  field_3089: number;
                  field_3091: number;
                  field_3090: number;
                  field_3092: number;
                  field_3101: undefined;
                  field_3086: number;
                  field_3087: number;
                  field_3088: number;
                  field_3083: undefined;
                  field_3084: undefined;
              }
            | undefined) = {
            field_3081: new Array<number>(0),
            field_3089: Number.MAX_VALUE,
            field_3091: Number.MAX_VALUE,
            field_3090: -Number.MAX_VALUE,
            field_3092: -Number.MAX_VALUE,
            field_3101: undefined,
            field_3086: -1,
            field_3087: -1,
            field_3088: -1,
            field_3083: undefined,
            field_3084: undefined
        };
    }

    // 854 obf: bootstrap.cu._dzd
    method_2145(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_3060 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.myList.method_2438(var1);
        if (var2 === null) {
            const var3 = this.myList.method_2026();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.field_463);
            if (var4 !== null) {
                const var5 = RAWDecoder.method_569(var4 as Packet);
                (var5[0] as { method_568: () => void }).method_568();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { method_315: () => void }).method_315();
                this.myList.method_2439(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 854 obf: bootstrap.cu._tvt
    method_2461(): unknown {
        if (this.field_3079 === undefined || this.myList.method_2019() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_3073 !== -1) {
            const var2 = this.myList.method_2020().method_2021(this.field_3073);
            if (var2 !== null) {
                var1 = (this.myList.method_2019() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var2);
            }
        } else if (this.field_3074 !== -1) {
            const var3 = (
                this.myList.method_2020() as { method_2021: (arg0: number) => unknown } & {
                    method_2061: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_2061(VarDomainType.field_1043, this.field_3074);
            if (var3 !== null) {
                var1 = (this.myList.method_2019() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_3079.length - 1) {
            const var4 = this.field_3079[this.field_3079.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_3079[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.field_3079[var1]);
    }

    // 854 obf: bootstrap.cu._tvv
    method_2462(): boolean | null {
        if (this.myList.method_2019() === null) {
            return false;
        }
        let var1 = -1;
        if (this.field_3074 !== -1) {
            const var2: unknown = (
                this.myList.method_2020() as { method_2021: (arg0: number) => unknown } & {
                    method_2061: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_2061(VarDomainType.field_1043, this.field_3074);
            if (var2 === null) {
                return null;
            }
            var1 = (this.myList.method_2019() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var2);
        } else if (this.field_3073 !== -1) {
            const var3: unknown = this.myList.method_2020().method_2021(this.field_3073);
            if (var3 === null) {
                return null;
            }
            var1 = (this.myList.method_2019() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var3);
        } else {
            return true;
        }

        if (this.field_3079 === undefined) {
            if (var1 < this.field_3071 || var1 > this.field_3072) {
                return false;
            }
        } else {
            if (var1 < 0 || var1 >= this.field_3079.length - 1) {
                if (this.field_3079[this.field_3079.length - 1] !== -1) {
                    if (this.field_3071 !== -1 && this.field_3072 !== -1 && (var1 < this.field_3071 || var1 > this.field_3072)) {
                        return false;
                    }
                } else {
                    return false;
                }
            }
            if (this.field_3079[var1] === -1) {
                return false;
            }
        }
        if (this.field_3078 !== -1) {
            const var4: unknown = (
                this.myList.method_2020() as { method_2021: (arg0: number) => unknown } & {
                    method_2061: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_2061(VarDomainType.field_1043, this.field_3078);
            if (var4 === null) {
                return null;
            }
            var1 = (this.myList.method_2019() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var4);
        } else if (this.field_3077 !== -1) {
            const var5: unknown = this.myList.method_2020().method_2021(this.field_3077);
            if (var5 === null) {
                return null;
            }
            var1 = (this.myList.method_2019() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var5);
        } else {
            return true;
        }

        if (var1 < this.field_3075 || var1 > this.field_3076) {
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
