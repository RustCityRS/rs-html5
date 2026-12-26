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

// Candidate method: _yd = decodeNext

// 855 obf: bootstrap.bod.b
const field_6422 = false;

// 855 obf: bootstrap.bod
export class MapElementType {
    // 855 obf: bootstrap.bod._hg
    readonly myList: {
        method_246: (arg0: number) => unknown;
        method_247: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_248: (arg0: Texture2D, arg1: number) => void;
        method_1976: () => unknown;
        method_1977: () => { method_1978: (arg0: number) => unknown };
        list: (arg0: number) => unknown;
    };
    // 855 obf: bootstrap.bod._he
    readonly myID: unknown;
    // 855 obf: bootstrap.bod._kbg
    graphic: number;
    // 855 obf: bootstrap.bod._trs
    private field_3761: number;
    // 855 obf: bootstrap.bod.text
    text: unknown;
    // 855 obf: bootstrap.bod._tuk
    field_3762!: number;
    // 855 obf: bootstrap.bod._tru
    private field_3763: number;
    // 855 obf: bootstrap.bod._trw
    private field_3764: number;
    // 855 obf: bootstrap.bod._tsa
    private field_3765: number;
    // 855 obf: bootstrap.bod._tsb
    private field_3766: number;
    // 855 obf: bootstrap.bod._tsc
    private field_3767: boolean;
    // 855 obf: bootstrap.bod._tse
    private field_3768: boolean;
    // 855 obf: bootstrap.bod._tsg
    field_3769: boolean;
    // 855 obf: bootstrap.bod._tsh
    private worldmapOp: string[] | undefined;
    // 855 obf: bootstrap.bod._tur
    private field_3770: unknown;
    // 855 obf: bootstrap.bod._tsi
    field_3771: number;
    // 855 obf: bootstrap.bod._tsj
    private field_3772: number;
    // 855 obf: bootstrap.bod._tsl
    private field_3773: number;
    // 855 obf: bootstrap.bod._tsm
    private field_3774: number;
    // 855 obf: bootstrap.bod._tso
    private field_3775: number;
    // 855 obf: bootstrap.bod._tut
    field_3776!: number;
    // 855 obf: bootstrap.bod._tuu
    field_3777!: number;
    // 855 obf: bootstrap.bod._tsp
    private field_3778: number;
    // 855 obf: bootstrap.bod._tsq
    private field_3779: number;
    // 855 obf: bootstrap.bod._tss
    private field_3780: number[] | undefined;
    // 855 obf: bootstrap.bod._tst
    private readonly field_3781:
        | {
              field_3424: Int32Array;
              field_3426: number;
              field_3427: Uint32Array | undefined;
              field_3428: Int32Array | undefined;
              field_3425: unknown;
              field_3782: number;
              field_3783: number;
              field_3784: number;
              field_3431: number;
              field_3430: number;
              field_3785: number;
              field_3432: number;
          }
        | undefined;
    // 855 obf: bootstrap.bod._tsv
    private field_3786: number;
    // 855 obf: bootstrap.bod._tsx
    private field_3787: number;
    // 855 obf: bootstrap.bod._qvu
    field_3788: boolean;
    // 855 obf: bootstrap.bod._lat
    field_3550: number;
    // 855 obf: bootstrap.bod.params
    params: Record<number, string | number> | null;
    // 855 obf: bootstrap.bod._tsy
    private field_3789: number;
    // 855 obf: bootstrap.bod._tta
    private field_3790: number;
    // 855 obf: bootstrap.bod._ttc
    private field_3791: number;
    // 855 obf: bootstrap.bod._ttd
    private field_3792: number;

    // 855 obf: bootstrap.bod.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._he
        myID: unknown;
        // 855 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1540 ');
        }

        this.myID = arg0.myID;
        this.myList = arg0.myList as {
            method_246: (arg0: number) => unknown;
            method_247: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            method_248: (arg0: Texture2D, arg1: number) => void;
            method_1976: () => unknown;
            method_1977: () => { method_1978: (arg0: number) => unknown };
            list: (arg0: number) => unknown;
        };

        this.graphic = -1;
        this.field_3761 = -1;

        this.field_3763 = -1;
        this.field_3764 = 0;
        this.field_3765 = 0;
        this.field_3766 = 0;
        this.field_3767 = true;
        this.field_3768 = false;
        this.field_3769 = true;
        this.worldmapOp = undefined;

        this.field_3771 = -1;
        this.field_3772 = -1;
        this.field_3773 = -1;
        this.field_3774 = -1;
        this.field_3775 = -1;

        this.field_3778 = -1;
        this.field_3779 = -1;
        this.field_3780 = undefined;
        this.field_3781 = undefined;
        this.field_3786 = 0;
        this.field_3787 = 0;
        this.field_3788 = true;
        this.field_3550 = -1;
        this.params = null;
        this.field_3789 = -1;
        this.field_3790 = -1;
        this.field_3791 = MapElementHorizontalAlignment.field_801;
        this.field_3792 = MapElementVerticalAlignment.field_3411;
    }

    // 855 obf: bootstrap.bod._hm
    method_358(): unknown {
        return this.myID;
    }

    // 855 obf: bootstrap.bod._ttf
    method_3700(): boolean {
        return this.field_3788;
    }

    // 855 obf: bootstrap.bod._kcq
    method_2224(): number {
        return this.graphic;
    }

    // 855 obf: bootstrap.bod._tth
    method_3701(): number {
        return this.field_3761;
    }

    // 855 obf: bootstrap.bod._etf
    method_1144(): unknown {
        return this.text;
    }

    // 855 obf: bootstrap.bod._ttj
    method_3702(): number {
        return this.field_3762;
    }

    // 855 obf: bootstrap.bod._ttl
    method_3703(): number {
        return this.field_3763;
    }

    // 855 obf: bootstrap.bod._ttm
    method_3704(): number {
        return this.field_3764;
    }

    // 855 obf: bootstrap.bod._ttn
    method_3705(): number {
        return this.field_3786;
    }

    // 855 obf: bootstrap.bod._ttp
    method_3706(): number {
        return this.field_3787;
    }

    // 855 obf: bootstrap.bod._ttr
    method_3707(): number {
        return this.field_3765;
    }

    // 855 obf: bootstrap.bod._ttt
    method_3708(): number {
        return this.field_3766;
    }

    // 855 obf: bootstrap.bod._ttv
    method_3210(): boolean {
        return this.field_3768;
    }

    // 855 obf: bootstrap.bod._ttx
    method_3709(): boolean {
        return this.field_3767;
    }

    // 855 obf: bootstrap.bod._ldn
    method_1379(): number {
        return this.field_3550;
    }

    // 855 obf: bootstrap.bod._tty
    method_3205():
        | {
              field_3424: Int32Array;
              field_3426: number;
              field_3427: Uint32Array | undefined;
              field_3428: Int32Array | undefined;
              field_3425: unknown;
              field_3782: number;
              field_3783: number;
              field_3784: number;
              field_3431: number;
              field_3430: number;
              field_3785: number;
              field_3432: number;
          }
        | undefined {
        return this.field_3781;
    }

    // 855 obf: bootstrap.bod._bgq
    method_3435(): Record<number, string | number> | null {
        return this.params;
    }

    // 855 obf: bootstrap.bod._tua
    method_1377(): string[] | undefined {
        return this.worldmapOp;
    }

    // 855 obf: bootstrap.bod._tub
    method_1378(): unknown {
        return this.field_3770;
    }

    // 855 obf: bootstrap.bod._tuc
    method_3710(): number {
        return this.field_3789;
    }

    // 855 obf: bootstrap.bod._tud
    method_3211(): number {
        return this.field_3790;
    }

    // 855 obf: bootstrap.bod._tue
    method_3212(): number {
        return this.field_3791;
    }

    // 855 obf: bootstrap.bod._tug
    method_3213(): number {
        return this.field_3792;
    }

    // 855 obf: bootstrap.bod._tui
    method_3207(): boolean {
        return this.field_3780 !== undefined;
    }

    // 855 obf: bootstrap.bod.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 855 obf: bootstrap.bod.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1541 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1997(arg0, var1);
        }
    }

    // 855 obf: bootstrap.bod._yd
    method_1997(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_3761 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.method_661();
        } else if (arg1 === 4) {
            this.field_3762 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_3763 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_3764 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_3767 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_3768 = true;
            }
        } else if (arg1 === 8) {
            this.field_3769 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_3774 = arg0.method_142();
            if (this.field_3774 === 65535) {
                this.field_3774 = -1;
            }
            this.field_3775 = arg0.method_142();
            if (this.field_3775 === 65535) {
                this.field_3775 = -1;
            }
            this.field_3772 = arg0.g4();
            this.field_3773 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.worldmapOp === undefined) {
                this.worldmapOp = new Array<string>(5);
            }
            this.worldmapOp[arg1 - 10] = arg0.method_661();
        } else if (arg1 === 15) {
            this.method_3711();
            const var2 = arg0.g1();
            this.field_3781!.field_3424 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_3781!.field_3424[var3] = arg0.method_647() * MapConstants.field_1418;
            }
            let var4 = arg0.g4();
            this.field_3781!.field_3426 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_3781!.field_3427 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_3781!.field_3427[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_3781!.field_3428 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_3781!.field_3428[var7] = arg0.method_145();
            }
            if (this.field_3781!.field_3424[0] === this.field_3781!.field_3424[this.field_3781!.field_3424.length - 2] && this.field_3781!.field_3424[1] === this.field_3781!.field_3424[this.field_3781!.field_3424.length - 1]) {
                const var8 = new Int32Array(this.field_3781!.field_3424.length - 2);
                for (let var9 = 0; var9 < this.field_3781!.field_3424.length - 2; var9++) {
                    var8[var9] = this.field_3781!.field_3424[var9];
                }
                this.field_3781!.field_3424 = var8;
            }
            this.field_3781!.field_3425 = Triangulate.method_3699(this.field_3781!.field_3424);
        } else if (arg1 === 16) {
            this.field_3788 = false;
        } else if (arg1 === 17) {
            this.field_3770 = arg0.method_661();
        } else if (arg1 === 18) {
            this.field_3771 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.field_3550 = arg0.method_142();
        } else if (arg1 === 20) {
            this.field_3778 = arg0.method_142();
            if (this.field_3778 === 65535) {
                this.field_3778 = -1;
            }
            this.field_3779 = arg0.method_142();
            if (this.field_3779 === 65535) {
                this.field_3779 = -1;
            }
            this.field_3776 = arg0.g4();
            this.field_3777 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_3766 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_3765 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_3711();
            this.field_3781!.field_3782 = arg0.g1();
            this.field_3781!.field_3783 = arg0.g1();
            this.field_3781!.field_3784 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_3786 = arg0.method_647() * MapConstants.field_1418;
            this.field_3787 = arg0.method_647() * MapConstants.field_1418;
        } else if (arg1 === 25) {
            this.field_3789 = arg0.gSmart2or4null();
        } else if (arg1 === 26 || arg1 === 27) {
            this.field_3774 = arg0.method_142();
            if (this.field_3774 === 65535) {
                this.field_3774 = -1;
            }
            this.field_3775 = arg0.method_142();
            if (this.field_3775 === 65535) {
                this.field_3775 = -1;
            }
            let var12 = -1;
            if (arg1 === 27) {
                var12 = arg0.method_142();
                if (var12 === 65535) {
                    var12 = -1;
                }
            }
            const var13 = arg0.g1();
            this.field_3780 = new Array<number>(var13 + 2);
            for (let var14 = 0; var14 <= var13; var14++) {
                this.field_3780[var14] = arg0.method_142();
                if (this.field_3780[var14] === 65535) {
                    this.field_3780[var14] = -1;
                }
            }
            this.field_3780[var13 + 1] = var12;
        } else if (arg1 === 28) {
            this.field_3790 = arg0.g1();
        } else if (arg1 === 29) {
            this.field_3791 = arg0.g1();
        } else if (arg1 === 30) {
            this.field_3792 = arg0.g1();
        } else if (arg1 === 249) {
            const var15 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var16 = 0; var16 < var15; var16++) {
                const var17 = arg0.g1() === 1;
                const var18 = arg0.g3();
                if (var17) {
                    this.params[var18] = arg0.method_661();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }
    }

    // 855 obf: bootstrap.bod._bhu
    postDecode(): void {
        if (this.field_3781 !== undefined) {
            for (let var1 = 0; var1 < this.field_3781.field_3424.length; var1 += 2) {
                const var2 = this.field_3781.field_3424[var1] / MapConstants.field_1418;
                const var3 = this.field_3781.field_3424[var1 + 1] / MapConstants.field_1418;
                if (var2 < this.field_3781.field_3431) {
                    this.field_3781.field_3431 = var2;
                } else if (var2 > this.field_3781.field_3430) {
                    this.field_3781.field_3430 = var2;
                }

                if (var3 < this.field_3781.field_3785) {
                    this.field_3781.field_3785 = var3;
                } else if (var3 > this.field_3781.field_3432) {
                    this.field_3781.field_3432 = var3;
                }
            }
        }
    }

    // 855 obf: bootstrap.bod._tvi
    method_3711(): undefined {
        if (this.field_3781 !== undefined) {
            return;
        }
        (this.field_3781 as
            | {
                  field_3424: Int32Array;
                  field_3426: number;
                  field_3427: Uint32Array | undefined;
                  field_3428: Int32Array | undefined;
                  field_3425: unknown;
                  field_3782: number;
                  field_3783: number;
                  field_3784: number;
                  field_3431: number;
                  field_3430: number;
                  field_3785: number;
                  field_3432: number;
              }
            | {
                  field_3424: number[];
                  field_3431: number;
                  field_3785: number;
                  field_3430: number;
                  field_3432: number;
                  field_3793: undefined;
                  field_3782: number;
                  field_3783: number;
                  field_3784: number;
                  field_3427: undefined;
                  field_3428: undefined;
              }
            | undefined) = {
            field_3424: new Array<number>(0),
            field_3431: Number.MAX_VALUE,
            field_3785: Number.MAX_VALUE,
            field_3430: -Number.MAX_VALUE,
            field_3432: -Number.MAX_VALUE,
            field_3793: undefined,
            field_3782: -1,
            field_3783: -1,
            field_3784: -1,
            field_3427: undefined,
            field_3428: undefined
        };
    }

    // 855 obf: bootstrap.bod._dym
    method_245(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_3761 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.myList.method_246(var1);
        if (var2 === null) {
            const var3 = this.myList.method_247();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.field_324);
            if (var4 !== null) {
                const var5 = RAWDecoder.method_143(var4 as Packet);
                (var5[0] as { method_134: () => void }).method_134();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { method_105: () => void }).method_105();
                this.myList.method_248(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 855 obf: bootstrap.bod._tvl
    method_3208(): unknown {
        if (this.field_3780 === undefined || this.myList.method_1976() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_3774 !== -1) {
            const var2 = this.myList.method_1977().method_1978(this.field_3774);
            if (var2 !== null) {
                var1 = (this.myList.method_1976() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var2);
            }
        } else if (this.field_3775 !== -1) {
            const var3 = (
                this.myList.method_1977() as { method_1978: (arg0: number) => unknown } & {
                    method_1999: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1999(VarDomainType.field_1111, this.field_3775);
            if (var3 !== null) {
                var1 = (this.myList.method_1976() as { getVarValue: (arg0: unknown) => number }).getVarValue(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_3780.length - 1) {
            const var4 = this.field_3780[this.field_3780.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_3780[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.field_3780[var1]);
    }

    // 855 obf: bootstrap.bod._tvm
    method_3209(): boolean | null {
        if (this.myList.method_1976() === null) {
            return false;
        }
        let var1 = -1;
        if (this.field_3775 !== -1) {
            const var2: unknown = (
                this.myList.method_1977() as { method_1978: (arg0: number) => unknown } & {
                    method_1999: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1999(VarDomainType.field_1111, this.field_3775);
            if (var2 === null) {
                return null;
            }
            var1 = (this.myList.method_1976() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var2);
        } else if (this.field_3774 !== -1) {
            const var3: unknown = this.myList.method_1977().method_1978(this.field_3774);
            if (var3 === null) {
                return null;
            }
            var1 = (this.myList.method_1976() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var3);
        } else {
            return true;
        }

        if (this.field_3780 === undefined) {
            if (var1 < this.field_3772 || var1 > this.field_3773) {
                return false;
            }
        } else {
            if (var1 < 0 || var1 >= this.field_3780.length - 1) {
                if (this.field_3780[this.field_3780.length - 1] !== -1) {
                    if (this.field_3772 !== -1 && this.field_3773 !== -1 && (var1 < this.field_3772 || var1 > this.field_3773)) {
                        return false;
                    }
                } else {
                    return false;
                }
            }
            if (this.field_3780[var1] === -1) {
                return false;
            }
        }
        if (this.field_3779 !== -1) {
            const var4: unknown = (
                this.myList.method_1977() as { method_1978: (arg0: number) => unknown } & {
                    method_1999: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1999(VarDomainType.field_1111, this.field_3779);
            if (var4 === null) {
                return null;
            }
            var1 = (this.myList.method_1976() as { getVarValue: (arg0: {} | undefined) => number }).getVarValue(var4);
        } else if (this.field_3778 !== -1) {
            const var5: unknown = this.myList.method_1977().method_1978(this.field_3778);
            if (var5 === null) {
                return null;
            }
            var1 = (this.myList.method_1976() as { getVarBitValue: (arg0: {} | undefined) => number }).getVarBitValue(var5);
        } else {
            return true;
        }

        if (var1 < this.field_3776 || var1 > this.field_3777) {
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
