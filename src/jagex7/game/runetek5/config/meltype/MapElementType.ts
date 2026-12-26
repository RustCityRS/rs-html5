import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { Triangulate } from './Triangulate';

// 783 obf: bootstrap.bu.b
const field_5967 = false;

// 783 obf: bootstrap.bu
export class MapElementType {
    // 783 obf: bootstrap.bu._hc
    readonly field_169: {
        method_1928: (arg0: number) => unknown;
        method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_1929: (arg0: Texture2D, arg1: number) => void;
        method_1837: () => unknown;
        method_1838: () => { method_1884: (arg0: unknown, arg1: number) => unknown };
    };
    // 783 obf: bootstrap.bu._ha
    readonly myID: unknown;
    // 783 obf: bootstrap.bu._jqi
    graphic: number;
    // 783 obf: bootstrap.bu._sjz
    private field_3588: number;
    // 783 obf: bootstrap.bu.text
    text: unknown;
    // 783 obf: bootstrap.bu._slw
    field_3589!: number;
    // 783 obf: bootstrap.bu._skb
    private field_3590: number;
    // 783 obf: bootstrap.bu._skc
    private field_3591: number;
    // 783 obf: bootstrap.bu._skd
    private field_3592: number;
    // 783 obf: bootstrap.bu._ske
    private field_3593: number;
    // 783 obf: bootstrap.bu._skf
    private field_3594: boolean;
    // 783 obf: bootstrap.bu._skh
    private field_3595: boolean;
    // 783 obf: bootstrap.bu._skj
    field_3596: boolean;
    // 783 obf: bootstrap.bu._skk
    private field_3597: string[] | undefined;
    // 783 obf: bootstrap.bu._smi
    private field_3598: unknown;
    // 783 obf: bootstrap.bu._skl
    field_3599: number;
    // 783 obf: bootstrap.bu._sly
    field_3600!: number;
    // 783 obf: bootstrap.bu._sma
    field_3601!: number;
    // 783 obf: bootstrap.bu._skn
    private field_3602: number;
    // 783 obf: bootstrap.bu._sko
    private field_3603: number;
    // 783 obf: bootstrap.bu._smk
    field_3604!: number;
    // 783 obf: bootstrap.bu._sml
    field_3605!: number;
    // 783 obf: bootstrap.bu._skp
    private field_3606: number;
    // 783 obf: bootstrap.bu._skr
    private field_3607: number;
    // 783 obf: bootstrap.bu._skt
    private readonly field_3608:
        | {
              field_3609: Int32Array;
              field_3610: number;
              field_3611: Uint32Array | undefined;
              field_3612: Int32Array | undefined;
              field_3613: unknown;
              field_3614: number;
              field_3615: number;
              field_3616: number;
              field_3617: number;
              field_3618: number;
              field_3619: number;
              field_3620: number;
          }
        | undefined;
    // 783 obf: bootstrap.bu._skv
    private field_3621: number;
    // 783 obf: bootstrap.bu._skw
    private field_3622: number;
    // 783 obf: bootstrap.bu._pvf
    field_3623: boolean;
    // 783 obf: bootstrap.bu._knz
    field_3571: number;
    // 783 obf: bootstrap.bu.params
    params: Record<number, string | number> | null;

    // 783 obf: bootstrap.bu.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._ha
        myID: unknown;
        // 783 obf: bootstrap._hc
        field_169: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_169 === undefined) {
            throw new Error('1624 ');
        }

        this.myID = arg0.myID;
        this.field_169 = arg0.field_169 as {
            method_1928: (arg0: number) => unknown;
            method_1844: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            method_1929: (arg0: Texture2D, arg1: number) => void;
            method_1837: () => unknown;
            method_1838: () => { method_1884: (arg0: unknown, arg1: number) => unknown };
        };

        this.graphic = -1;
        this.field_3588 = -1;

        this.field_3590 = -1;
        this.field_3591 = 0;
        this.field_3592 = 0;
        this.field_3593 = 0;
        this.field_3594 = true;
        this.field_3595 = false;
        this.field_3596 = true;
        this.field_3597 = undefined;

        this.field_3599 = -1;

        this.field_3602 = -1;
        this.field_3603 = -1;

        this.field_3606 = -1;
        this.field_3607 = -1;
        this.field_3608 = undefined;
        this.field_3621 = 0;
        this.field_3622 = 0;
        this.field_3623 = true;
        this.field_3571 = -1;
        this.params = null;
    }

    // 783 obf: bootstrap.bu._hg
    method_1154(): unknown {
        return this.myID;
    }

    // 783 obf: bootstrap.bu._sky
    method_3289(): boolean {
        return this.field_3623;
    }

    // 783 obf: bootstrap.bu._jru
    method_2888(): number {
        return this.graphic;
    }

    // 783 obf: bootstrap.bu._sla
    method_3290(): number {
        return this.field_3588;
    }

    // 783 obf: bootstrap.bu._erk
    method_1151(): unknown {
        return this.text;
    }

    // 783 obf: bootstrap.bu._slc
    method_3291(): number {
        return this.field_3589;
    }

    // 783 obf: bootstrap.bu._sle
    method_3292(): number {
        return this.field_3590;
    }

    // 783 obf: bootstrap.bu._slg
    method_3293(): number {
        return this.field_3591;
    }

    // 783 obf: bootstrap.bu._slh
    method_3294(): number {
        return this.field_3621;
    }

    // 783 obf: bootstrap.bu._sli
    method_3295(): number {
        return this.field_3622;
    }

    // 783 obf: bootstrap.bu._slk
    method_3296(): number {
        return this.field_3592;
    }

    // 783 obf: bootstrap.bu._slm
    method_3297(): number {
        return this.field_3593;
    }

    // 783 obf: bootstrap.bu._slo
    method_1868(): boolean {
        return this.field_3595;
    }

    // 783 obf: bootstrap.bu._slp
    method_3298(): boolean {
        return this.field_3594;
    }

    // 783 obf: bootstrap.bu._kqh
    method_2573(): number {
        return this.field_3571;
    }

    // 783 obf: bootstrap.bu._slr
    method_3299():
        | {
              field_3609: Int32Array;
              field_3610: number;
              field_3611: Uint32Array | undefined;
              field_3612: Int32Array | undefined;
              field_3613: unknown;
              field_3614: number;
              field_3615: number;
              field_3616: number;
              field_3617: number;
              field_3618: number;
              field_3619: number;
              field_3620: number;
          }
        | undefined {
        return this.field_3608;
    }

    // 783 obf: bootstrap.bu._bgn
    method_3277(): Record<number, string | number> | null {
        return this.params;
    }

    // 783 obf: bootstrap.bu._slt
    method_3300(): string[] | undefined {
        return this.field_3597;
    }

    // 783 obf: bootstrap.bu._slu
    method_3301(): unknown {
        return this.field_3598;
    }

    // 783 obf: bootstrap.bu.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 783 obf: bootstrap.bu.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1625 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1880(arg0, var1);
        }
    }

    // 783 obf: bootstrap.bu._xv
    method_1880(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_3588 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.method_190();
        } else if (arg1 === 4) {
            this.field_3589 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_3590 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_3591 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_3594 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_3595 = true;
            }
        } else if (arg1 === 8) {
            this.field_3596 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_3602 = arg0.method_171();
            if (this.field_3602 === 65535) {
                this.field_3602 = -1;
            }
            this.field_3603 = arg0.method_171();
            if (this.field_3603 === 65535) {
                this.field_3603 = -1;
            }
            this.field_3600 = arg0.g4();
            this.field_3601 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.field_3597 === undefined) {
                this.field_3597 = new Array<string>(5);
            }
            this.field_3597[arg1 - 10] = arg0.method_190();
        } else if (arg1 === 15) {
            this.method_3302();
            const var2 = arg0.g1();
            this.field_3608!.field_3609 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_3608!.field_3609[var3] = arg0.method_188() * MapConstants.field_1586;
            }
            let var4 = arg0.g4();
            this.field_3608!.field_3610 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_3608!.field_3611 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_3608!.field_3611[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_3608!.field_3612 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_3608!.field_3612[var7] = arg0.method_189();
            }
            if (this.field_3608!.field_3609[0] === this.field_3608!.field_3609[this.field_3608!.field_3609.length - 2] && this.field_3608!.field_3609[1] === this.field_3608!.field_3609[this.field_3608!.field_3609.length - 1]) {
                const var8 = new Int32Array(this.field_3608!.field_3609.length - 2);
                for (let var9 = 0; var9 < this.field_3608!.field_3609.length - 2; var9++) {
                    var8[var9] = this.field_3608!.field_3609[var9];
                }
                this.field_3608!.field_3609 = var8;
            }
            this.field_3608!.field_3613 = Triangulate.method_3288(this.field_3608!.field_3609);
        } else if (arg1 === 16) {
            this.field_3623 = false;
        } else if (arg1 === 17) {
            this.field_3598 = arg0.method_190();
        } else if (arg1 === 18) {
            this.field_3599 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.field_3571 = arg0.method_171();
        } else if (arg1 === 20) {
            this.field_3606 = arg0.method_171();
            if (this.field_3606 === 65535) {
                this.field_3606 = -1;
            }
            this.field_3607 = arg0.method_171();
            if (this.field_3607 === 65535) {
                this.field_3607 = -1;
            }
            this.field_3604 = arg0.g4();
            this.field_3605 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_3593 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_3592 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_3302();
            this.field_3608!.field_3614 = arg0.g1();
            this.field_3608!.field_3615 = arg0.g1();
            this.field_3608!.field_3616 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_3621 = arg0.method_188() * MapConstants.field_1586;
            this.field_3622 = arg0.method_188() * MapConstants.field_1586;
        } else if (arg1 === 249) {
            const var12 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var13 = 0; var13 < var12; var13++) {
                const var14 = arg0.g1() === 1;
                const var15 = arg0.g3();
                if (var14) {
                    this.params[var15] = arg0.method_190();
                } else {
                    this.params[var15] = arg0.g4s();
                }
            }
        }
    }

    // 783 obf: bootstrap.bu._bhr
    postDecode(): void {
        if (this.field_3608 !== undefined) {
            for (let var1 = 0; var1 < this.field_3608.field_3609.length; var1 += 2) {
                const var2 = this.field_3608.field_3609[var1] / MapConstants.field_1586;
                const var3 = this.field_3608.field_3609[var1 + 1] / MapConstants.field_1586;
                if (var2 < this.field_3608.field_3617) {
                    this.field_3608.field_3617 = var2;
                } else if (var2 > this.field_3608.field_3618) {
                    this.field_3608.field_3618 = var2;
                }

                if (var3 < this.field_3608.field_3619) {
                    this.field_3608.field_3619 = var3;
                } else if (var3 > this.field_3608.field_3620) {
                    this.field_3608.field_3620 = var3;
                }
            }
        }
    }

    // 783 obf: bootstrap.bu._smy
    method_3302(): undefined {
        if (this.field_3608 !== undefined) {
            return;
        }
        (this.field_3608 as
            | {
                  field_3609: Int32Array;
                  field_3610: number;
                  field_3611: Uint32Array | undefined;
                  field_3612: Int32Array | undefined;
                  field_3613: unknown;
                  field_3614: number;
                  field_3615: number;
                  field_3616: number;
                  field_3617: number;
                  field_3618: number;
                  field_3619: number;
                  field_3620: number;
              }
            | {
                  field_3609: number[];
                  field_3617: number;
                  field_3619: number;
                  field_3618: number;
                  field_3620: number;
                  field_3624: undefined;
                  field_3614: number;
                  field_3615: number;
                  field_3616: number;
                  field_3611: undefined;
                  field_3612: undefined;
              }
            | undefined) = {
            field_3609: new Array<number>(0),
            field_3617: Number.MAX_VALUE,
            field_3619: Number.MAX_VALUE,
            field_3618: -Number.MAX_VALUE,
            field_3620: -Number.MAX_VALUE,
            field_3624: undefined,
            field_3614: -1,
            field_3615: -1,
            field_3616: -1,
            field_3611: undefined,
            field_3612: undefined
        };
    }

    // 783 obf: bootstrap.bu._jwp
    method_2890(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_3588 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.field_169.method_1928(var1);
        if (var2 === null) {
            const var3 = this.field_169.method_1844();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.field_393);
            if (var4 !== null) {
                const var5 = RAWDecoder.method_172(var4 as Packet);
                (var5[0] as { method_54: () => void }).method_54();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { method_184: () => void }).method_184();
                this.field_169.method_1929(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 783 obf: bootstrap.bu._sna
    method_3303(): boolean | null {
        if (this.field_169.method_1837() === null) {
            return false;
        }
        let var1: number;
        if (this.field_3603 !== -1) {
            const var2: unknown = this.field_169.method_1838().method_1884(VarDomainType.field_1812, this.field_3603);
            if (var2 === null) {
                return null;
            }
            var1 = (this.field_169.method_1837() as { method_1885: (arg0: {} | undefined) => number }).method_1885(var2);
        } else if (this.field_3602 !== -1) {
            const var3: unknown = (
                this.field_169.method_1838() as { method_1884: (arg0: unknown, arg1: number) => unknown } & {
                    method_1839: (arg0: number) => unknown;
                }
            ).method_1839(this.field_3602);
            if (var3 === null) {
                return null;
            }
            var1 = (this.field_169.method_1837() as { method_1883: (arg0: {} | undefined) => number }).method_1883(var3);
        } else {
            return true;
        }

        if (var1 < this.field_3600 || var1 > this.field_3601) {
            return false;
        }
        if (this.field_3607 !== -1) {
            const var4: unknown = this.field_169.method_1838().method_1884(VarDomainType.field_1812, this.field_3607);
            if (var4 === null) {
                return null;
            }
            var1 = (this.field_169.method_1837() as { method_1885: (arg0: {} | undefined) => number }).method_1885(var4);
        } else if (this.field_3606 !== -1) {
            const var5: unknown = (
                this.field_169.method_1838() as { method_1884: (arg0: unknown, arg1: number) => unknown } & {
                    method_1839: (arg0: number) => unknown;
                }
            ).method_1839(this.field_3606);
            if (var5 === null) {
                return null;
            }
            var1 = (this.field_169.method_1837() as { method_1883: (arg0: {} | undefined) => number }).method_1883(var5);
        } else {
            return true;
        }

        if (var1 < this.field_3604 || var1 > this.field_3605) {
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
