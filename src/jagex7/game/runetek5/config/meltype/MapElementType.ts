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

// 858 obf: bootstrap.btp.b
const field_4448 = false;

// 858 obf: bootstrap.btp
export class MapElementType {
    // 858 obf: bootstrap.btp._ha
    readonly myList: {
        getCachedSprite: (arg0: number) => unknown;
        getJs5ResourceProvider: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        cacheSprite: (arg0: Texture2D, arg1: number) => void;
        getVarValueProvider: () => unknown;
        getVarTypeProvider: () => { getVarBitType: (arg0: number) => unknown };
        list: (arg0: number) => unknown;
    };
    // 858 obf: bootstrap.btp._gz
    readonly myID: unknown;
    // 858 obf: bootstrap.btp._kbh
    graphic: number;
    // 858 obf: bootstrap.btp._trc
    private field_2016: number;
    // 858 obf: bootstrap.btp.text
    text!: string;
    // 858 obf: bootstrap.btp._ttk
    field_2017!: number;
    // 858 obf: bootstrap.btp._trd
    private field_2018: number;
    // 858 obf: bootstrap.btp._trf
    private field_2019: number;
    // 858 obf: bootstrap.btp._trg
    private field_2020: number;
    // 858 obf: bootstrap.btp._trh
    private field_2021: number;
    // 858 obf: bootstrap.btp._tri
    private field_2022: boolean;
    // 858 obf: bootstrap.btp._trj
    private field_2023: boolean;
    // 858 obf: bootstrap.btp._trk
    field_2024: boolean;
    // 858 obf: bootstrap.btp._trl
    private worldmapOp: string[] | undefined;
    // 858 obf: bootstrap.btp._ttr
    field_2025!: string;
    // 858 obf: bootstrap.btp._trn
    field_2026: number;
    // 858 obf: bootstrap.btp._trp
    private field_2027: number;
    // 858 obf: bootstrap.btp._trr
    private field_2028: number;
    // 858 obf: bootstrap.btp._trs
    private field_2029: number;
    // 858 obf: bootstrap.btp._trt
    private field_2030: number;
    // 858 obf: bootstrap.btp._ttt
    field_2031!: number;
    // 858 obf: bootstrap.btp._ttu
    field_2032!: number;
    // 858 obf: bootstrap.btp._tru
    private field_2033: number;
    // 858 obf: bootstrap.btp._trv
    private field_2034: number;
    // 858 obf: bootstrap.btp._trw
    private field_2035: number[] | undefined;
    // 858 obf: bootstrap.btp._trx
    private readonly field_2036:
        | {
              field_1985: Int32Array;
              field_1987: number;
              field_1988: Uint32Array | undefined;
              field_1989: Int32Array | undefined;
              field_1986: unknown;
              field_2037: number;
              field_2038: number;
              field_2039: number;
              field_1992: number;
              field_1991: number;
              field_2040: number;
              field_1993: number;
          }
        | undefined;
    // 858 obf: bootstrap.btp._trz
    private field_2041: number;
    // 858 obf: bootstrap.btp._tsb
    private field_2042: number;
    // 858 obf: bootstrap.btp._quw
    field_2043: boolean;
    // 858 obf: bootstrap.btp._laj
    category: number;
    // 858 obf: bootstrap.btp.params
    params: Record<number, string | number> | null;
    // 858 obf: bootstrap.btp._tsc
    private field_2044: number;
    // 858 obf: bootstrap.btp._tse
    private field_2045: number;
    // 858 obf: bootstrap.btp._tsg
    private field_2046: number;
    // 858 obf: bootstrap.btp._tsh
    private field_2047: number;

    // 858 obf: bootstrap.btp.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gz
        myID: unknown;
        // 858 obf: bootstrap._ha
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1613 ');
        }

        this.myID = arg0.myID;
        this.myList = arg0.myList as {
            getCachedSprite: (arg0: number) => unknown;
            getJs5ResourceProvider: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            cacheSprite: (arg0: Texture2D, arg1: number) => void;
            getVarValueProvider: () => unknown;
            getVarTypeProvider: () => { getVarBitType: (arg0: number) => unknown };
            list: (arg0: number) => unknown;
        };

        this.graphic = -1;
        this.field_2016 = -1;

        this.field_2018 = -1;
        this.field_2019 = 0;
        this.field_2020 = 0;
        this.field_2021 = 0;
        this.field_2022 = true;
        this.field_2023 = false;
        this.field_2024 = true;
        this.worldmapOp = undefined;

        this.field_2026 = -1;
        this.field_2027 = -1;
        this.field_2028 = -1;
        this.field_2029 = -1;
        this.field_2030 = -1;

        this.field_2033 = -1;
        this.field_2034 = -1;
        this.field_2035 = undefined;
        this.field_2036 = undefined;
        this.field_2041 = 0;
        this.field_2042 = 0;
        this.field_2043 = true;
        this.category = -1;
        this.params = null;
        this.field_2044 = -1;
        this.field_2045 = -1;
        this.field_2046 = MapElementHorizontalAlignment.field_1447;
        this.field_2047 = MapElementVerticalAlignment.field_1973;
    }

    // 858 obf: bootstrap.btp._he
    method_87(): unknown {
        return this.myID;
    }

    // 858 obf: bootstrap.btp._tsi
    method_2500(): boolean {
        return this.field_2043;
    }

    // 858 obf: bootstrap.btp._kcp
    getGraphic$0(): number {
        return this.graphic;
    }

    // 858 obf: bootstrap.btp._tsj
    method_2501(): number {
        return this.field_2016;
    }

    // 858 obf: bootstrap.btp._ets
    method_909(): string {
        return this.text;
    }

    // 858 obf: bootstrap.btp._tsk
    method_2502(): number {
        return this.field_2017;
    }

    // 858 obf: bootstrap.btp._tsm
    method_2503(): number {
        return this.field_2018;
    }

    // 858 obf: bootstrap.btp._tso
    method_2504(): number {
        return this.field_2019;
    }

    // 858 obf: bootstrap.btp._tsq
    method_2505(): number {
        return this.field_2041;
    }

    // 858 obf: bootstrap.btp._tss
    method_2506(): number {
        return this.field_2042;
    }

    // 858 obf: bootstrap.btp._tst
    method_2507(): number {
        return this.field_2020;
    }

    // 858 obf: bootstrap.btp._tsv
    method_2508(): number {
        return this.field_2021;
    }

    // 858 obf: bootstrap.btp._tsx
    getMinimap(): boolean {
        return this.field_2023;
    }

    // 858 obf: bootstrap.btp._tsy
    method_2509(): boolean {
        return this.field_2022;
    }

    // 858 obf: bootstrap.btp._lda
    getCategory(): number {
        return this.category;
    }

    // 858 obf: bootstrap.btp._tta
    method_2368():
        | {
              field_1985: Int32Array;
              field_1987: number;
              field_1988: Uint32Array | undefined;
              field_1989: Int32Array | undefined;
              field_1986: unknown;
              field_2037: number;
              field_2038: number;
              field_2039: number;
              field_1992: number;
              field_1991: number;
              field_2040: number;
              field_1993: number;
          }
        | undefined {
        return this.field_2036;
    }

    // 858 obf: bootstrap.btp._bhj
    getParams(): Record<number, string | number> | null {
        return this.params;
    }

    // 858 obf: bootstrap.btp._ttb
    method_2510(): string[] | undefined {
        return this.worldmapOp;
    }

    // 858 obf: bootstrap.btp._ttc
    method_2511(): string {
        return this.field_2025;
    }

    // 858 obf: bootstrap.btp._ttd
    method_2512(): number {
        return this.field_2044;
    }

    // 858 obf: bootstrap.btp._tte
    method_2372(): number {
        return this.field_2045;
    }

    // 858 obf: bootstrap.btp._ttf
    method_2373(): number {
        return this.field_2046;
    }

    // 858 obf: bootstrap.btp._tth
    method_2374(): number {
        return this.field_2047;
    }

    // 858 obf: bootstrap.btp._ttj
    method_2369(): boolean {
        return this.field_2035 !== undefined;
    }

    // 858 obf: bootstrap.btp.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 858 obf: bootstrap.btp.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1614 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.decodeNext(arg0, var1);
        }
    }

    // 858 obf: bootstrap.btp._yh
    decodeNext(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_2016 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.gjstr();
        } else if (arg1 === 4) {
            this.field_2017 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_2018 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_2019 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_2022 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_2023 = true;
            }
        } else if (arg1 === 8) {
            this.field_2024 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_2029 = arg0.g2();
            if (this.field_2029 === 65535) {
                this.field_2029 = -1;
            }
            this.field_2030 = arg0.g2();
            if (this.field_2030 === 65535) {
                this.field_2030 = -1;
            }
            this.field_2027 = arg0.g4();
            this.field_2028 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.worldmapOp === undefined) {
                this.worldmapOp = new Array<string>(5);
            }
            this.worldmapOp[arg1 - 10] = arg0.gjstr();
        } else if (arg1 === 15) {
            this.method_2513();
            const var2 = arg0.g1();
            this.field_2036!.field_1985 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_2036!.field_1985[var3] = arg0.g2s() * MapConstants.FINE_PER_TILE;
            }
            let var4 = arg0.g4();
            this.field_2036!.field_1987 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_2036!.field_1988 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_2036!.field_1988[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_2036!.field_1989 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_2036!.field_1989[var7] = arg0.g1s();
            }
            if (this.field_2036!.field_1985[0] === this.field_2036!.field_1985[this.field_2036!.field_1985.length - 2] && this.field_2036!.field_1985[1] === this.field_2036!.field_1985[this.field_2036!.field_1985.length - 1]) {
                const var8 = new Int32Array(this.field_2036!.field_1985.length - 2);
                for (let var9 = 0; var9 < this.field_2036!.field_1985.length - 2; var9++) {
                    var8[var9] = this.field_2036!.field_1985[var9];
                }
                this.field_2036!.field_1985 = var8;
            }
            this.field_2036!.field_1986 = Triangulate.method_2499(this.field_2036!.field_1985);
        } else if (arg1 === 16) {
            this.field_2043 = false;
        } else if (arg1 === 17) {
            this.field_2025 = arg0.gjstr();
        } else if (arg1 === 18) {
            this.field_2026 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.category = arg0.g2();
        } else if (arg1 === 20) {
            this.field_2033 = arg0.g2();
            if (this.field_2033 === 65535) {
                this.field_2033 = -1;
            }
            this.field_2034 = arg0.g2();
            if (this.field_2034 === 65535) {
                this.field_2034 = -1;
            }
            this.field_2031 = arg0.g4();
            this.field_2032 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_2021 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_2020 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_2513();
            this.field_2036!.field_2037 = arg0.g1();
            this.field_2036!.field_2038 = arg0.g1();
            this.field_2036!.field_2039 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_2041 = arg0.g2s() * MapConstants.FINE_PER_TILE;
            this.field_2042 = arg0.g2s() * MapConstants.FINE_PER_TILE;
        } else if (arg1 === 25) {
            this.field_2044 = arg0.gSmart2or4null();
        } else if (arg1 === 26 || arg1 === 27) {
            this.field_2029 = arg0.g2();
            if (this.field_2029 === 65535) {
                this.field_2029 = -1;
            }
            this.field_2030 = arg0.g2();
            if (this.field_2030 === 65535) {
                this.field_2030 = -1;
            }
            let var12 = -1;
            if (arg1 === 27) {
                var12 = arg0.g2();
                if (var12 === 65535) {
                    var12 = -1;
                }
            }
            const var13 = arg0.g1();
            this.field_2035 = new Array<number>(var13 + 2);
            for (let var14 = 0; var14 <= var13; var14++) {
                this.field_2035[var14] = arg0.g2();
                if (this.field_2035[var14] === 65535) {
                    this.field_2035[var14] = -1;
                }
            }
            this.field_2035[var13 + 1] = var12;
        } else if (arg1 === 28) {
            this.field_2045 = arg0.g1();
        } else if (arg1 === 29) {
            this.field_2046 = arg0.g1();
        } else if (arg1 === 30) {
            this.field_2047 = arg0.g1();
        } else if (arg1 === 249) {
            const var15 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var16 = 0; var16 < var15; var16++) {
                const var17 = arg0.g1() === 1;
                const var18 = arg0.g3();
                if (var17) {
                    this.params[var18] = arg0.gjstr();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }
    }

    // 858 obf: bootstrap.btp._biz
    postDecode(): void {
        if (this.field_2036 !== undefined) {
            for (let var1 = 0; var1 < this.field_2036.field_1985.length; var1 += 2) {
                const var2 = this.field_2036.field_1985[var1] / MapConstants.FINE_PER_TILE;
                const var3 = this.field_2036.field_1985[var1 + 1] / MapConstants.FINE_PER_TILE;
                if (var2 < this.field_2036.field_1992) {
                    this.field_2036.field_1992 = var2;
                } else if (var2 > this.field_2036.field_1991) {
                    this.field_2036.field_1991 = var2;
                }

                if (var3 < this.field_2036.field_2040) {
                    this.field_2036.field_2040 = var3;
                } else if (var3 > this.field_2036.field_1993) {
                    this.field_2036.field_1993 = var3;
                }
            }
        }
    }

    // 858 obf: bootstrap.btp._tue
    method_2513(): undefined {
        if (this.field_2036 !== undefined) {
            return;
        }
        (this.field_2036 as
            | {
                  field_1985: Int32Array;
                  field_1987: number;
                  field_1988: Uint32Array | undefined;
                  field_1989: Int32Array | undefined;
                  field_1986: unknown;
                  field_2037: number;
                  field_2038: number;
                  field_2039: number;
                  field_1992: number;
                  field_1991: number;
                  field_2040: number;
                  field_1993: number;
              }
            | {
                  field_1985: number[];
                  field_1992: number;
                  field_2040: number;
                  field_1991: number;
                  field_1993: number;
                  field_2048: undefined;
                  field_2037: number;
                  field_2038: number;
                  field_2039: number;
                  field_1988: undefined;
                  field_1989: undefined;
              }
            | undefined) = {
            field_1985: new Array<number>(0),
            field_1992: Number.MAX_VALUE,
            field_2040: Number.MAX_VALUE,
            field_1991: -Number.MAX_VALUE,
            field_1993: -Number.MAX_VALUE,
            field_2048: undefined,
            field_2037: -1,
            field_2038: -1,
            field_2039: -1,
            field_1988: undefined,
            field_1989: undefined
        };
    }

    // 858 obf: bootstrap.btp._dze
    getSprite(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_2016 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.myList.getCachedSprite(var1);
        if (var2 === null) {
            const var3 = this.myList.getJs5ResourceProvider();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.SHARED);
            if (var4 !== null) {
                const var5 = RAWDecoder.loadSpriteGroup(var4 as Packet);
                (var5[0] as { method_393: () => void }).method_393();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { uploadState: () => void }).uploadState();
                this.myList.cacheSprite(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 858 obf: bootstrap.btp._tui
    method_2370(): unknown {
        if (this.field_2035 === undefined || this.myList.getVarValueProvider() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_2029 !== -1) {
            const var2 = this.myList.getVarTypeProvider().getVarBitType(this.field_2029);
            if (var2 !== null) {
                var1 = (this.myList.getVarValueProvider() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var2);
            }
        } else if (this.field_2030 !== -1) {
            const var3 = (
                this.myList.getVarTypeProvider() as { getVarBitType: (arg0: number) => unknown } & {
                    getVarType: (arg0: unknown, arg1: number) => unknown;
                }
            ).getVarType(VarDomainType.PLAYER, this.field_2030);
            if (var3 !== null) {
                var1 = (this.myList.getVarValueProvider() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_2035.length - 1) {
            const var4 = this.field_2035[this.field_2035.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_2035[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.field_2035[var1]);
    }

    // 858 obf: bootstrap.btp._tuk
    method_2371(): boolean | null {
        if (this.myList.getVarValueProvider() === null) {
            return false;
        }
        let var1 = -1;
        if (this.field_2030 !== -1) {
            const var2: unknown = (
                this.myList.getVarTypeProvider() as { getVarBitType: (arg0: number) => unknown } & {
                    getVarType: (arg0: unknown, arg1: number) => unknown;
                }
            ).getVarType(VarDomainType.PLAYER, this.field_2030);
            if (var2 === null) {
                return null;
            }
            var1 = (this.myList.getVarValueProvider() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var2);
        } else if (this.field_2029 !== -1) {
            const var3: unknown = this.myList.getVarTypeProvider().getVarBitType(this.field_2029);
            if (var3 === null) {
                return null;
            }
            var1 = (this.myList.getVarValueProvider() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var3);
        } else {
            return true;
        }

        if (this.field_2035 === undefined) {
            if (var1 < this.field_2027 || var1 > this.field_2028) {
                return false;
            }
        } else {
            if (var1 < 0 || var1 >= this.field_2035.length - 1) {
                if (this.field_2035[this.field_2035.length - 1] !== -1) {
                    if (this.field_2027 !== -1 && this.field_2028 !== -1 && (var1 < this.field_2027 || var1 > this.field_2028)) {
                        return false;
                    }
                } else {
                    return false;
                }
            }
            if (this.field_2035[var1] === -1) {
                return false;
            }
        }
        if (this.field_2034 !== -1) {
            const var4: unknown = (
                this.myList.getVarTypeProvider() as { getVarBitType: (arg0: number) => unknown } & {
                    getVarType: (arg0: unknown, arg1: number) => unknown;
                }
            ).getVarType(VarDomainType.PLAYER, this.field_2034);
            if (var4 === null) {
                return null;
            }
            var1 = (this.myList.getVarValueProvider() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var4);
        } else if (this.field_2033 !== -1) {
            const var5: unknown = this.myList.getVarTypeProvider().getVarBitType(this.field_2033);
            if (var5 === null) {
                return null;
            }
            var1 = (this.myList.getVarValueProvider() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var5);
        } else {
            return true;
        }

        if (var1 < this.field_2031 || var1 > this.field_2032) {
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
