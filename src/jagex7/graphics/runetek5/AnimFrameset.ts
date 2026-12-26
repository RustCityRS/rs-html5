import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 831 obf: bootstrap.cbe
export class AnimFrameset {
    // 831 obf: bootstrap.cbe._bz
    field_1267: number;
    // 831 obf: bootstrap.cbe._bi
    readonly js5ResourceProvider:
        | {
              method_669: (arg0: undefined) => { method_1194: (arg0: number) => unknown };
              method_834: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 831 obf: bootstrap.cbe._cre
    readonly field_1530: unknown;
    // 831 obf: bootstrap.cbe._crg
    readonly field_3130: unknown;
    // 831 obf: bootstrap.cbe._hii
    private field_3131: AnimBase[] | undefined;
    // 831 obf: bootstrap.cbe._hik
    private field_3132: number;
    // 831 obf: bootstrap.cbe._hil
    private field_3133: number[] | null | undefined;
    // 831 obf: bootstrap.cbe._hin
    private field_3134: unknown[] | null | undefined;
    // 831 obf: bootstrap.cbe._hip
    private field_3135: boolean;
    // 831 obf: bootstrap.cbe._bwi
    field_1526: AnimFrame[] | null;
    // 831 obf: bootstrap.cbe.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('240 ');
        }
        this.field_1267 = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  method_669: (arg0: undefined) => { method_1194: (arg0: number) => unknown };
                  method_834: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.field_1530 = arg2;
        this.field_3130 = arg3;
        (this.field_3131 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_3132 = 0;
        this.field_3133 = null;
        this.field_3134 = null;
        this.field_3135 = false;
        this.field_1526 = null;
    }

    // 831 obf: bootstrap.cbe._hir
    method_2663(): AnimFrame[] | null {
        return this.field_1526;
    }

    // 831 obf: bootstrap.cbe._fgf
    method_1906(): boolean {
        if (this.field_1526 !== null) {
            return true;
        }
        if (!this.field_3135) {
            if (this.field_3133 === null) {
                const var2 = (this.js5ResourceProvider!.method_669 as (arg0: unknown) => { method_1194: (arg0: number) => number[] })(
                    this.field_3130
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_3133 = var2.method_1194(this.field_1267);
                }
                if (this.field_3133 === undefined) {
                    this.field_3133 = [];
                }
                this.field_3134 = new Array<unknown>(this.field_3133!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_3133!.length; var4++) {
                if (!(this.js5ResourceProvider!.method_834 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_3130, this.field_1267, this.field_3133![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_3133!.length; var5++) {
                this.field_3134![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.field_3130, this.field_1267, this.field_3133![var5], Js5FetchPriority.COPY);
                if (this.field_3133![var5] > this.field_3132) {
                    this.field_3132 = this.field_3133![var5];
                }
            }
            this.field_3135 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_3133!.length; var7++) {
            const var1: Packet = this.field_3134![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.method_226();
            if (!(this.js5ResourceProvider!.method_834 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_1530, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_1526 = new Array<AnimFrame>(this.field_3132);
        for (let var9 = 0; var9 < this.field_3133!.length; var9++) {
            const var1: Packet = this.field_3134![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.method_226();
            if (this.field_3131![var10] === undefined) {
                this.field_3131![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.field_1530,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_1526[this.field_3133![var9]] = new AnimFrame(this.field_3131![var10], var1);
        }
        this.field_3131 = undefined;
        this.field_3133 = undefined;
        this.field_3134 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
