import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { Triangulate } from './Triangulate';

// 780 obf: bootstrap.bsf.b
const field_5407 = false;

// 780 obf: bootstrap.bsf
export class MapElementType {
    // 780 obf: bootstrap.bsf._gx
    readonly field_2127: {
        method_2077: (arg0: number) => unknown;
        method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_2078: (arg0: Texture2D, arg1: number) => void;
        method_1919: () => unknown;
        method_1920: () => { method_1975: (arg0: unknown, arg1: number) => unknown };
    };
    // 780 obf: bootstrap.bsf._gv
    readonly myID: unknown;
    // 780 obf: bootstrap.bsf._jqe
    graphic: number;
    // 780 obf: bootstrap.bsf._sjp
    private field_2752: number;
    // 780 obf: bootstrap.bsf.text
    text: unknown;
    // 780 obf: bootstrap.bsf._slm
    field_2753!: number;
    // 780 obf: bootstrap.bsf._sjq
    private field_2754: number;
    // 780 obf: bootstrap.bsf._sjs
    private field_2755: number;
    // 780 obf: bootstrap.bsf._sju
    private field_2756: number;
    // 780 obf: bootstrap.bsf._sjw
    private field_2757: number;
    // 780 obf: bootstrap.bsf._sjy
    private field_2758: boolean;
    // 780 obf: bootstrap.bsf._ska
    private field_2759: boolean;
    // 780 obf: bootstrap.bsf._skb
    field_2760: boolean;
    // 780 obf: bootstrap.bsf._skc
    private field_2761: string[] | undefined;
    // 780 obf: bootstrap.bsf._slv
    private field_2762: unknown;
    // 780 obf: bootstrap.bsf._ske
    field_2763: number;
    // 780 obf: bootstrap.bsf._sln
    field_2764!: number;
    // 780 obf: bootstrap.bsf._slo
    field_2765!: number;
    // 780 obf: bootstrap.bsf._skg
    private field_2766: number;
    // 780 obf: bootstrap.bsf._ski
    private field_2767: number;
    // 780 obf: bootstrap.bsf._slw
    field_2768!: number;
    // 780 obf: bootstrap.bsf._sly
    field_2769!: number;
    // 780 obf: bootstrap.bsf._skj
    private field_2770: number;
    // 780 obf: bootstrap.bsf._skl
    private field_2771: number;
    // 780 obf: bootstrap.bsf._skn
    private readonly field_2772:
        | {
              field_2773: Int32Array;
              field_2774: number;
              field_2775: Uint32Array | undefined;
              field_2776: Int32Array | undefined;
              field_2777: unknown;
              field_2778: number;
              field_2779: number;
              field_2780: number;
              field_2781: number;
              field_2782: number;
              field_2783: number;
              field_2784: number;
          }
        | undefined;
    // 780 obf: bootstrap.bsf._sko
    private field_2785: number;
    // 780 obf: bootstrap.bsf._skp
    private field_2786: number;
    // 780 obf: bootstrap.bsf._pvd
    field_2787: boolean;
    // 780 obf: bootstrap.bsf._koc
    field_2702: number;
    // 780 obf: bootstrap.bsf.params
    params: Record<number, string | number> | null;

    // 780 obf: bootstrap.bsf.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gv
        myID: unknown;
        // 780 obf: bootstrap._gx
        field_2127: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_2127 === undefined) {
            throw new Error('1340 ');
        }

        this.myID = arg0.myID;
        this.field_2127 = arg0.field_2127 as {
            method_2077: (arg0: number) => unknown;
            method_1983: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            method_2078: (arg0: Texture2D, arg1: number) => void;
            method_1919: () => unknown;
            method_1920: () => { method_1975: (arg0: unknown, arg1: number) => unknown };
        };

        this.graphic = -1;
        this.field_2752 = -1;

        this.field_2754 = -1;
        this.field_2755 = 0;
        this.field_2756 = 0;
        this.field_2757 = 0;
        this.field_2758 = true;
        this.field_2759 = false;
        this.field_2760 = true;
        this.field_2761 = undefined;

        this.field_2763 = -1;

        this.field_2766 = -1;
        this.field_2767 = -1;

        this.field_2770 = -1;
        this.field_2771 = -1;
        this.field_2772 = undefined;
        this.field_2785 = 0;
        this.field_2786 = 0;
        this.field_2787 = true;
        this.field_2702 = -1;
        this.params = null;
    }

    // 780 obf: bootstrap.bsf._hc
    method_181(): unknown {
        return this.myID;
    }

    // 780 obf: bootstrap.bsf._skr
    method_2148(): boolean {
        return this.field_2787;
    }

    // 780 obf: bootstrap.bsf._jrk
    method_2149(): number {
        return this.graphic;
    }

    // 780 obf: bootstrap.bsf._sks
    method_2150(): number {
        return this.field_2752;
    }

    // 780 obf: bootstrap.bsf._esd
    method_773(): unknown {
        return this.text;
    }

    // 780 obf: bootstrap.bsf._skt
    method_2151(): number {
        return this.field_2753;
    }

    // 780 obf: bootstrap.bsf._skv
    method_2152(): number {
        return this.field_2754;
    }

    // 780 obf: bootstrap.bsf._skx
    method_2153(): number {
        return this.field_2755;
    }

    // 780 obf: bootstrap.bsf._sky
    method_2154(): number {
        return this.field_2785;
    }

    // 780 obf: bootstrap.bsf._skz
    method_2155(): number {
        return this.field_2786;
    }

    // 780 obf: bootstrap.bsf._sla
    method_2156(): number {
        return this.field_2756;
    }

    // 780 obf: bootstrap.bsf._slc
    method_2157(): number {
        return this.field_2757;
    }

    // 780 obf: bootstrap.bsf._sle
    method_2158(): boolean {
        return this.field_2759;
    }

    // 780 obf: bootstrap.bsf._slf
    method_2159(): boolean {
        return this.field_2758;
    }

    // 780 obf: bootstrap.bsf._kqj
    method_2015(): number {
        return this.field_2702;
    }

    // 780 obf: bootstrap.bsf._slg
    method_2160():
        | {
              field_2773: Int32Array;
              field_2774: number;
              field_2775: Uint32Array | undefined;
              field_2776: Int32Array | undefined;
              field_2777: unknown;
              field_2778: number;
              field_2779: number;
              field_2780: number;
              field_2781: number;
              field_2782: number;
              field_2783: number;
              field_2784: number;
          }
        | undefined {
        return this.field_2772;
    }

    // 780 obf: bootstrap.bsf._bgz
    method_2017(): Record<number, string | number> | null {
        return this.params;
    }

    // 780 obf: bootstrap.bsf._sli
    method_2161(): string[] | undefined {
        return this.field_2761;
    }

    // 780 obf: bootstrap.bsf._slk
    method_2162(): unknown {
        return this.field_2762;
    }

    // 780 obf: bootstrap.bsf.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 780 obf: bootstrap.bsf.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1341 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1802(arg0, var1);
        }
    }

    // 780 obf: bootstrap.bsf._ye
    method_1802(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_2752 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.method_315();
        } else if (arg1 === 4) {
            this.field_2753 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_2754 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_2755 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_2758 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_2759 = true;
            }
        } else if (arg1 === 8) {
            this.field_2760 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_2766 = arg0.method_69();
            if (this.field_2766 === 65535) {
                this.field_2766 = -1;
            }
            this.field_2767 = arg0.method_69();
            if (this.field_2767 === 65535) {
                this.field_2767 = -1;
            }
            this.field_2764 = arg0.g4();
            this.field_2765 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.field_2761 === undefined) {
                this.field_2761 = new Array<string>(5);
            }
            this.field_2761[arg1 - 10] = arg0.method_315();
        } else if (arg1 === 15) {
            this.method_2163();
            const var2 = arg0.g1();
            this.field_2772!.field_2773 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_2772!.field_2773[var3] = arg0.method_302() * MapConstants.field_937;
            }
            let var4 = arg0.g4();
            this.field_2772!.field_2774 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_2772!.field_2775 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_2772!.field_2775[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_2772!.field_2776 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_2772!.field_2776[var7] = arg0.method_70();
            }
            if (this.field_2772!.field_2773[0] === this.field_2772!.field_2773[this.field_2772!.field_2773.length - 2] && this.field_2772!.field_2773[1] === this.field_2772!.field_2773[this.field_2772!.field_2773.length - 1]) {
                const var8 = new Int32Array(this.field_2772!.field_2773.length - 2);
                for (let var9 = 0; var9 < this.field_2772!.field_2773.length - 2; var9++) {
                    var8[var9] = this.field_2772!.field_2773[var9];
                }
                this.field_2772!.field_2773 = var8;
            }
            this.field_2772!.field_2777 = Triangulate.method_2147(this.field_2772!.field_2773);
        } else if (arg1 === 16) {
            this.field_2787 = false;
        } else if (arg1 === 17) {
            this.field_2762 = arg0.method_315();
        } else if (arg1 === 18) {
            this.field_2763 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.field_2702 = arg0.method_69();
        } else if (arg1 === 20) {
            this.field_2770 = arg0.method_69();
            if (this.field_2770 === 65535) {
                this.field_2770 = -1;
            }
            this.field_2771 = arg0.method_69();
            if (this.field_2771 === 65535) {
                this.field_2771 = -1;
            }
            this.field_2768 = arg0.g4();
            this.field_2769 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_2757 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_2756 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_2163();
            this.field_2772!.field_2778 = arg0.g1();
            this.field_2772!.field_2779 = arg0.g1();
            this.field_2772!.field_2780 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_2785 = arg0.method_302() * MapConstants.field_937;
            this.field_2786 = arg0.method_302() * MapConstants.field_937;
        } else if (arg1 === 249) {
            const var12 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var13 = 0; var13 < var12; var13++) {
                const var14 = arg0.g1() === 1;
                const var15 = arg0.g3();
                if (var14) {
                    this.params[var15] = arg0.method_315();
                } else {
                    this.params[var15] = arg0.g4s();
                }
            }
        }
    }

    // 780 obf: bootstrap.bsf._bii
    postDecode(): void {
        if (this.field_2772 !== undefined) {
            for (let var1 = 0; var1 < this.field_2772.field_2773.length; var1 += 2) {
                if (this.field_2772.field_2773[var1] < this.field_2772.field_2781) {
                    this.field_2772.field_2781 = this.field_2772.field_2773[var1];
                } else if (this.field_2772.field_2773[var1] > this.field_2772.field_2782) {
                    this.field_2772.field_2782 = this.field_2772.field_2773[var1];
                }

                if (this.field_2772.field_2773[var1 + 1] < this.field_2772.field_2783) {
                    this.field_2772.field_2783 = this.field_2772.field_2773[var1 + 1];
                } else if (this.field_2772.field_2773[var1 + 1] > this.field_2772.field_2784) {
                    this.field_2772.field_2784 = this.field_2772.field_2773[var1 + 1];
                }
            }
        }
    }

    // 780 obf: bootstrap.bsf._smk
    method_2163(): undefined {
        if (this.field_2772 !== undefined) {
            return;
        }
        (this.field_2772 as
            | {
                  field_2773: Int32Array;
                  field_2774: number;
                  field_2775: Uint32Array | undefined;
                  field_2776: Int32Array | undefined;
                  field_2777: unknown;
                  field_2778: number;
                  field_2779: number;
                  field_2780: number;
                  field_2781: number;
                  field_2782: number;
                  field_2783: number;
                  field_2784: number;
              }
            | {
                  field_2773: number[];
                  field_2781: number;
                  field_2783: number;
                  field_2782: number;
                  field_2784: number;
                  field_2788: undefined;
                  field_2778: number;
                  field_2779: number;
                  field_2780: number;
                  field_2775: undefined;
                  field_2776: undefined;
              }
            | undefined) = {
            field_2773: new Array<number>(0),
            field_2781: Number.MAX_VALUE,
            field_2783: Number.MAX_VALUE,
            field_2782: -Number.MAX_VALUE,
            field_2784: -Number.MAX_VALUE,
            field_2788: undefined,
            field_2778: -1,
            field_2779: -1,
            field_2780: -1,
            field_2775: undefined,
            field_2776: undefined
        };
    }

    // 780 obf: bootstrap.bsf._jwe
    method_2164(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_2752 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.field_2127.method_2077(var1);
        if (var2 === null) {
            const var3 = this.field_2127.method_1983();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.field_574);
            if (var4 !== null) {
                const var5 = RAWDecoder.method_699(var4 as Packet);
                (var5[0] as { method_698: () => void }).method_698();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { method_617: () => void }).method_617();
                this.field_2127.method_2078(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 780 obf: bootstrap.bsf._smm
    method_2165(): boolean | null {
        if (this.field_2127.method_1919() === null) {
            return false;
        }
        let var1: number;
        if (this.field_2767 !== -1) {
            const var2: unknown = this.field_2127.method_1920().method_1975(VarDomainType.field_1440, this.field_2767);
            if (var2 === null) {
                return null;
            }
            var1 = (this.field_2127.method_1919() as { method_1976: (arg0: {} | undefined) => number }).method_1976(var2);
        } else if (this.field_2766 !== -1) {
            const var3: unknown = (
                this.field_2127.method_1920() as { method_1975: (arg0: unknown, arg1: number) => unknown } & {
                    method_1921: (arg0: number) => unknown;
                }
            ).method_1921(this.field_2766);
            if (var3 === null) {
                return null;
            }
            var1 = (this.field_2127.method_1919() as { method_1974: (arg0: {} | undefined) => number }).method_1974(var3);
        } else {
            return true;
        }

        if (var1 < this.field_2764 || var1 > this.field_2765) {
            return false;
        }
        if (this.field_2771 !== -1) {
            const var4: unknown = this.field_2127.method_1920().method_1975(VarDomainType.field_1440, this.field_2771);
            if (var4 === null) {
                return null;
            }
            var1 = (
                globalThis as typeof globalThis & { varValueProvider: { getVarValueInt: (arg0: {} | undefined) => number } }
            ).varValueProvider.getVarValueInt(var4);
        } else if (this.field_2770 !== -1) {
            const var5: unknown = (
                this.field_2127.method_1920() as { method_1975: (arg0: unknown, arg1: number) => unknown } & {
                    method_1921: (arg0: number) => unknown;
                }
            ).method_1921(this.field_2770);
            if (var5 === null) {
                return null;
            }
            var1 = (this.field_2127.method_1919() as { method_1974: (arg0: {} | undefined) => number }).method_1974(var5);
        } else {
            return true;
        }

        if (var1 < this.field_2768 || var1 > this.field_2769) {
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
