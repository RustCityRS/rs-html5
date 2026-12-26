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

// Candidate method: _ye = decodeNext

// 822 obf: bootstrap.wm.b
const field_6533 = false;

// 822 obf: bootstrap.wm
export class MapElementType {
    // 822 obf: bootstrap.wm._hg
    readonly myList: {
        method_3728: (arg0: number) => unknown;
        method_1107: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_3729: (arg0: Texture2D, arg1: number) => void;
        method_2415: () => unknown;
        method_2416: () => { method_2417: (arg0: number) => unknown };
        list: (arg0: number) => unknown;
    };
    // 822 obf: bootstrap.wm._he
    readonly myID: unknown;
    // 822 obf: bootstrap.wm._jxm
    graphic: number;
    // 822 obf: bootstrap.wm._tgn
    private field_3977: number;
    // 822 obf: bootstrap.wm.text
    text: unknown;
    // 822 obf: bootstrap.wm._tjd
    field_3978!: number;
    // 822 obf: bootstrap.wm._tgo
    private field_3979: number;
    // 822 obf: bootstrap.wm._tgp
    private field_3980: number;
    // 822 obf: bootstrap.wm._tgr
    private field_3981: number;
    // 822 obf: bootstrap.wm._tgs
    private field_3982: number;
    // 822 obf: bootstrap.wm._tgu
    private field_3983: boolean;
    // 822 obf: bootstrap.wm._tgw
    private field_3984: boolean;
    // 822 obf: bootstrap.wm._tgx
    field_3985: boolean;
    // 822 obf: bootstrap.wm._tgy
    private worldmapOp: string[] | undefined;
    // 822 obf: bootstrap.wm._tjk
    private field_3986: unknown;
    // 822 obf: bootstrap.wm._tha
    field_3987: number;
    // 822 obf: bootstrap.wm._thb
    private field_3988: number;
    // 822 obf: bootstrap.wm._thd
    private field_3989: number;
    // 822 obf: bootstrap.wm._thf
    private field_3990: number;
    // 822 obf: bootstrap.wm._thg
    private field_3991: number;
    // 822 obf: bootstrap.wm._tjm
    field_3992!: number;
    // 822 obf: bootstrap.wm._tjo
    field_3993!: number;
    // 822 obf: bootstrap.wm._thi
    private field_3994: number;
    // 822 obf: bootstrap.wm._thj
    private field_3995: number;
    // 822 obf: bootstrap.wm._thk
    private field_3996: number[] | undefined;
    // 822 obf: bootstrap.wm._thl
    private readonly field_3997:
        | {
              field_2905: Int32Array;
              field_2907: number;
              field_2908: Uint32Array | undefined;
              field_2909: Int32Array | undefined;
              field_2906: unknown;
              field_3998: number;
              field_3999: number;
              field_4000: number;
              field_2912: number;
              field_2911: number;
              field_4001: number;
              field_2913: number;
          }
        | undefined;
    // 822 obf: bootstrap.wm._thm
    private field_4002: number;
    // 822 obf: bootstrap.wm._tho
    private field_4003: number;
    // 822 obf: bootstrap.wm._qmw
    field_4004: boolean;
    // 822 obf: bootstrap.wm._kvx
    field_4005: number;
    // 822 obf: bootstrap.wm.params
    params: Record<number, string | number> | null;
    // 822 obf: bootstrap.wm._thq
    private field_4006: number;
    // 822 obf: bootstrap.wm._thr
    private field_4007: number;
    // 822 obf: bootstrap.wm._tht
    private field_4008: number;
    // 822 obf: bootstrap.wm._thu
    private field_4009: number;

    // 822 obf: bootstrap.wm.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._he
        myID: unknown;
        // 822 obf: bootstrap._hg
        myList: unknown;
    }) {
        if (arg0.myID === undefined || arg0.myList === undefined) {
            throw new Error('1482 ');
        }

        this.myID = arg0.myID;
        this.myList = arg0.myList as {
            method_3728: (arg0: number) => unknown;
            method_1107: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            method_3729: (arg0: Texture2D, arg1: number) => void;
            method_2415: () => unknown;
            method_2416: () => { method_2417: (arg0: number) => unknown };
            list: (arg0: number) => unknown;
        };

        this.graphic = -1;
        this.field_3977 = -1;

        this.field_3979 = -1;
        this.field_3980 = 0;
        this.field_3981 = 0;
        this.field_3982 = 0;
        this.field_3983 = true;
        this.field_3984 = false;
        this.field_3985 = true;
        this.worldmapOp = undefined;

        this.field_3987 = -1;
        this.field_3988 = -1;
        this.field_3989 = -1;
        this.field_3990 = -1;
        this.field_3991 = -1;

        this.field_3994 = -1;
        this.field_3995 = -1;
        this.field_3996 = undefined;
        this.field_3997 = undefined;
        this.field_4002 = 0;
        this.field_4003 = 0;
        this.field_4004 = true;
        this.field_4005 = -1;
        this.params = null;
        this.field_4006 = -1;
        this.field_4007 = -1;
        this.field_4008 = MapElementHorizontalAlignment.field_2889;
        this.field_4009 = MapElementVerticalAlignment.field_2892;
    }

    // 822 obf: bootstrap.wm._hm
    method_681(): unknown {
        return this.myID;
    }

    // 822 obf: bootstrap.wm._thv
    method_3793(): boolean {
        return this.field_4004;
    }

    // 822 obf: bootstrap.wm._jyw
    method_2458(): number {
        return this.graphic;
    }

    // 822 obf: bootstrap.wm._thw
    method_3794(): number {
        return this.field_3977;
    }

    // 822 obf: bootstrap.wm._ewx
    method_790(): unknown {
        return this.text;
    }

    // 822 obf: bootstrap.wm._thy
    method_3795(): number {
        return this.field_3978;
    }

    // 822 obf: bootstrap.wm._tia
    method_3796(): number {
        return this.field_3979;
    }

    // 822 obf: bootstrap.wm._tie
    method_2459(): number {
        return this.field_3980;
    }

    // 822 obf: bootstrap.wm._tig
    method_3797(): number {
        return this.field_4002;
    }

    // 822 obf: bootstrap.wm._tih
    method_3798(): number {
        return this.field_4003;
    }

    // 822 obf: bootstrap.wm._tij
    method_3799(): number {
        return this.field_3981;
    }

    // 822 obf: bootstrap.wm._til
    method_3800(): number {
        return this.field_3982;
    }

    // 822 obf: bootstrap.wm._tin
    method_2398(): boolean {
        return this.field_3984;
    }

    // 822 obf: bootstrap.wm._tip
    method_3801(): boolean {
        return this.field_3983;
    }

    // 822 obf: bootstrap.wm._kyp
    method_2460(): number {
        return this.field_4005;
    }

    // 822 obf: bootstrap.wm._tiq
    method_2387():
        | {
              field_2905: Int32Array;
              field_2907: number;
              field_2908: Uint32Array | undefined;
              field_2909: Int32Array | undefined;
              field_2906: unknown;
              field_3998: number;
              field_3999: number;
              field_4000: number;
              field_2912: number;
              field_2911: number;
              field_4001: number;
              field_2913: number;
          }
        | undefined {
        return this.field_3997;
    }

    // 822 obf: bootstrap.wm._bgx
    method_3621(): Record<number, string | number> | null {
        return this.params;
    }

    // 822 obf: bootstrap.wm._tis
    method_3703(): string[] | undefined {
        return this.worldmapOp;
    }

    // 822 obf: bootstrap.wm._tiu
    method_3704(): unknown {
        return this.field_3986;
    }

    // 822 obf: bootstrap.wm._tiw
    method_3802(): number {
        return this.field_4006;
    }

    // 822 obf: bootstrap.wm._tiy
    method_2399(): number {
        return this.field_4007;
    }

    // 822 obf: bootstrap.wm._tiz
    method_2400(): number {
        return this.field_4008;
    }

    // 822 obf: bootstrap.wm._tjb
    method_2401(): number {
        return this.field_4009;
    }

    // 822 obf: bootstrap.wm._tjc
    method_2396(): boolean {
        return this.field_3996 !== undefined;
    }

    // 822 obf: bootstrap.wm.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 822 obf: bootstrap.wm.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1483 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_2447(arg0, var1);
        }
    }

    // 822 obf: bootstrap.wm._ye
    method_2447(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_3977 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.method_841();
        } else if (arg1 === 4) {
            this.field_3978 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_3979 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_3980 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_3983 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_3984 = true;
            }
        } else if (arg1 === 8) {
            this.field_3985 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_3990 = arg0.method_116();
            if (this.field_3990 === 65535) {
                this.field_3990 = -1;
            }
            this.field_3991 = arg0.method_116();
            if (this.field_3991 === 65535) {
                this.field_3991 = -1;
            }
            this.field_3988 = arg0.g4();
            this.field_3989 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.worldmapOp === undefined) {
                this.worldmapOp = new Array<string>(5);
            }
            this.worldmapOp[arg1 - 10] = arg0.method_841();
        } else if (arg1 === 15) {
            this.method_3803();
            const var2 = arg0.g1();
            this.field_3997!.field_2905 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_3997!.field_2905[var3] = arg0.method_572() * MapConstants.field_1133;
            }
            let var4 = arg0.g4();
            this.field_3997!.field_2907 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_3997!.field_2908 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_3997!.field_2908[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_3997!.field_2909 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_3997!.field_2909[var7] = arg0.method_131();
            }
            if (this.field_3997!.field_2905[0] === this.field_3997!.field_2905[this.field_3997!.field_2905.length - 2] && this.field_3997!.field_2905[1] === this.field_3997!.field_2905[this.field_3997!.field_2905.length - 1]) {
                const var8 = new Int32Array(this.field_3997!.field_2905.length - 2);
                for (let var9 = 0; var9 < this.field_3997!.field_2905.length - 2; var9++) {
                    var8[var9] = this.field_3997!.field_2905[var9];
                }
                this.field_3997!.field_2905 = var8;
            }
            this.field_3997!.field_2906 = Triangulate.method_3792(this.field_3997!.field_2905);
        } else if (arg1 === 16) {
            this.field_4004 = false;
        } else if (arg1 === 17) {
            this.field_3986 = arg0.method_841();
        } else if (arg1 === 18) {
            this.field_3987 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.field_4005 = arg0.method_116();
        } else if (arg1 === 20) {
            this.field_3994 = arg0.method_116();
            if (this.field_3994 === 65535) {
                this.field_3994 = -1;
            }
            this.field_3995 = arg0.method_116();
            if (this.field_3995 === 65535) {
                this.field_3995 = -1;
            }
            this.field_3992 = arg0.g4();
            this.field_3993 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_3982 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_3981 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_3803();
            this.field_3997!.field_3998 = arg0.g1();
            this.field_3997!.field_3999 = arg0.g1();
            this.field_3997!.field_4000 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_4002 = arg0.method_572() * MapConstants.field_1133;
            this.field_4003 = arg0.method_572() * MapConstants.field_1133;
        } else if (arg1 === 25) {
            this.field_4006 = arg0.gSmart2or4null();
        } else if (arg1 === 26 || arg1 === 27) {
            this.field_3990 = arg0.method_116();
            if (this.field_3990 === 65535) {
                this.field_3990 = -1;
            }
            this.field_3991 = arg0.method_116();
            if (this.field_3991 === 65535) {
                this.field_3991 = -1;
            }
            let var12 = -1;
            if (arg1 === 27) {
                var12 = arg0.method_116();
                if (var12 === 65535) {
                    var12 = -1;
                }
            }
            const var13 = arg0.g1();
            this.field_3996 = new Array<number>(var13 + 2);
            for (let var14 = 0; var14 <= var13; var14++) {
                this.field_3996[var14] = arg0.method_116();
                if (this.field_3996[var14] === 65535) {
                    this.field_3996[var14] = -1;
                }
            }
            this.field_3996[var13 + 1] = var12;
        } else if (arg1 === 28) {
            this.field_4007 = arg0.g1();
        } else if (arg1 === 29) {
            this.field_4008 = arg0.g1();
        } else if (arg1 === 30) {
            this.field_4009 = arg0.g1();
        } else if (arg1 === 249) {
            const var15 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var16 = 0; var16 < var15; var16++) {
                const var17 = arg0.g1() === 1;
                const var18 = arg0.g3();
                if (var17) {
                    this.params[var18] = arg0.method_841();
                } else {
                    this.params[var18] = arg0.g4s();
                }
            }
        }
    }

    // 822 obf: bootstrap.wm._bif
    postDecode(): void {
        if (this.field_3997 !== undefined) {
            for (let var1 = 0; var1 < this.field_3997.field_2905.length; var1 += 2) {
                const var2 = this.field_3997.field_2905[var1] / MapConstants.field_1133;
                const var3 = this.field_3997.field_2905[var1 + 1] / MapConstants.field_1133;
                if (var2 < this.field_3997.field_2912) {
                    this.field_3997.field_2912 = var2;
                } else if (var2 > this.field_3997.field_2911) {
                    this.field_3997.field_2911 = var2;
                }

                if (var3 < this.field_3997.field_4001) {
                    this.field_3997.field_4001 = var3;
                } else if (var3 > this.field_3997.field_2913) {
                    this.field_3997.field_2913 = var3;
                }
            }
        }
    }

    // 822 obf: bootstrap.wm._tkd
    method_3803(): undefined {
        if (this.field_3997 !== undefined) {
            return;
        }
        (this.field_3997 as
            | {
                  field_2905: Int32Array;
                  field_2907: number;
                  field_2908: Uint32Array | undefined;
                  field_2909: Int32Array | undefined;
                  field_2906: unknown;
                  field_3998: number;
                  field_3999: number;
                  field_4000: number;
                  field_2912: number;
                  field_2911: number;
                  field_4001: number;
                  field_2913: number;
              }
            | {
                  field_2905: number[];
                  field_2912: number;
                  field_4001: number;
                  field_2911: number;
                  field_2913: number;
                  field_4010: undefined;
                  field_3998: number;
                  field_3999: number;
                  field_4000: number;
                  field_2908: undefined;
                  field_2909: undefined;
              }
            | undefined) = {
            field_2905: new Array<number>(0),
            field_2912: Number.MAX_VALUE,
            field_4001: Number.MAX_VALUE,
            field_2911: -Number.MAX_VALUE,
            field_2913: -Number.MAX_VALUE,
            field_4010: undefined,
            field_3998: -1,
            field_3999: -1,
            field_4000: -1,
            field_2908: undefined,
            field_2909: undefined
        };
    }

    // 822 obf: bootstrap.wm._ebu
    method_2392(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_3977 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.myList.method_3728(var1);
        if (var2 === null) {
            const var3 = this.myList.method_1107();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.field_191);
            if (var4 !== null) {
                const var5 = RAWDecoder.method_494(var4 as Packet);
                (var5[0] as { method_493: () => void }).method_493();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { method_169: () => void }).method_169();
                this.myList.method_3729(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 822 obf: bootstrap.wm._tkg
    method_2397(): unknown {
        if (this.field_3996 === undefined || this.myList.method_2415() === null) {
            return this;
        }
        let var1 = -1;
        if (this.field_3990 !== -1) {
            const var2 = this.myList.method_2416().method_2417(this.field_3990);
            if (var2 !== null) {
                var1 = (this.myList.method_2415() as { method_1702: (arg0: {} | undefined) => number }).method_1702(var2);
            }
        } else if (this.field_3991 !== -1) {
            const var3 = (
                this.myList.method_2416() as { method_2417: (arg0: number) => unknown } & {
                    method_1858: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1858(VarDomainType.field_1548, this.field_3991);
            if (var3 !== null) {
                var1 = (this.myList.method_2415() as { method_1698: (arg0: unknown) => number }).method_1698(var3);
            }
        }

        if (var1 < 0 || var1 >= this.field_3996.length - 1) {
            const var4 = this.field_3996[this.field_3996.length - 1];
            if (var4 !== -1) {
                return this.myList.list(var4);
            } else {
                return undefined;
            }
        }
        if (this.field_3996[var1] === -1) {
            return undefined;
        }
        return this.myList.list(this.field_3996[var1]);
    }

    // 822 obf: bootstrap.wm._tkh
    method_2395(): boolean | null {
        if (this.myList.method_2415() === null) {
            return false;
        }
        let var1 = -1;
        if (this.field_3991 !== -1) {
            const var2: unknown = (
                this.myList.method_2416() as { method_2417: (arg0: number) => unknown } & {
                    method_1858: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1858(VarDomainType.field_1548, this.field_3991);
            if (var2 === null) {
                return null;
            }
            var1 = (this.myList.method_2415() as { method_1698: (arg0: {} | undefined) => number }).method_1698(var2);
        } else if (this.field_3990 !== -1) {
            const var3: unknown = this.myList.method_2416().method_2417(this.field_3990);
            if (var3 === null) {
                return null;
            }
            var1 = (this.myList.method_2415() as { method_1702: (arg0: {} | undefined) => number }).method_1702(var3);
        } else {
            return true;
        }

        if (this.field_3996 === undefined) {
            if (var1 < this.field_3988 || var1 > this.field_3989) {
                return false;
            }
        } else {
            if (var1 < 0 || var1 >= this.field_3996.length - 1) {
                if (this.field_3996[this.field_3996.length - 1] !== -1) {
                    if (this.field_3988 !== -1 && this.field_3989 !== -1 && (var1 < this.field_3988 || var1 > this.field_3989)) {
                        return false;
                    }
                } else {
                    return false;
                }
            }
            if (this.field_3996[var1] === -1) {
                return false;
            }
        }
        if (this.field_3995 !== -1) {
            const var4: unknown = (
                this.myList.method_2416() as { method_2417: (arg0: number) => unknown } & {
                    method_1858: (arg0: unknown, arg1: number) => unknown;
                }
            ).method_1858(VarDomainType.field_1548, this.field_3995);
            if (var4 === null) {
                return null;
            }
            var1 = (this.myList.method_2415() as { method_1698: (arg0: {} | undefined) => number }).method_1698(var4);
        } else if (this.field_3994 !== -1) {
            const var5: unknown = this.myList.method_2416().method_2417(this.field_3994);
            if (var5 === null) {
                return null;
            }
            var1 = (this.myList.method_2415() as { method_1702: (arg0: {} | undefined) => number }).method_1702(var5);
        } else {
            return true;
        }

        if (var1 < this.field_3992 || var1 > this.field_3993) {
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
