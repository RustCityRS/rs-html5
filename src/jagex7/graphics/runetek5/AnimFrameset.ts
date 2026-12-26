import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 822 obf: bootstrap.lr
export class AnimFrameset {
    // 822 obf: bootstrap.lr._by
    field_614: number;
    // 822 obf: bootstrap.lr._bj
    readonly js5ResourceProvider:
        | {
              method_146: (arg0: undefined) => { method_1449: (arg0: number) => unknown };
              method_581: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 822 obf: bootstrap.lr._cqh
    readonly field_1272: unknown;
    // 822 obf: bootstrap.lr._cqi
    readonly field_4068: unknown;
    // 822 obf: bootstrap.lr._hgf
    private field_4069: AnimBase[] | undefined;
    // 822 obf: bootstrap.lr._hgg
    private field_4070: number;
    // 822 obf: bootstrap.lr._hgi
    private field_4071: number[] | null | undefined;
    // 822 obf: bootstrap.lr._hgj
    private field_4072: unknown[] | null | undefined;
    // 822 obf: bootstrap.lr._hgk
    private field_4073: boolean;
    // 822 obf: bootstrap.lr._bvq
    field_1245: AnimFrame[] | null;
    // 822 obf: bootstrap.lr.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('977 ');
        }
        this.field_614 = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  method_146: (arg0: undefined) => { method_1449: (arg0: number) => unknown };
                  method_581: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.field_1272 = arg2;
        this.field_4068 = arg3;
        (this.field_4069 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_4070 = 0;
        this.field_4071 = null;
        this.field_4072 = null;
        this.field_4073 = false;
        this.field_1245 = null;
    }

    // 822 obf: bootstrap.lr._hgm
    method_3715(): AnimFrame[] | null {
        return this.field_1245;
    }

    // 822 obf: bootstrap.lr._ffw
    method_2250(): boolean {
        if (this.field_1245 !== null) {
            return true;
        }
        if (!this.field_4073) {
            if (this.field_4071 === null) {
                const var2 = (this.js5ResourceProvider!.method_146 as (arg0: unknown) => { method_1449: (arg0: number) => number[] })(
                    this.field_4068
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_4071 = var2.method_1449(this.field_614);
                }
                if (this.field_4071 === undefined) {
                    this.field_4071 = [];
                }
                this.field_4072 = new Array<unknown>(this.field_4071!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_4071!.length; var4++) {
                if (!(this.js5ResourceProvider!.method_581 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_4068, this.field_614, this.field_4071![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_4071!.length; var5++) {
                this.field_4072![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.field_4068, this.field_614, this.field_4071![var5], Js5FetchPriority.COPY);
                if (this.field_4071![var5] > this.field_4070) {
                    this.field_4070 = this.field_4071![var5];
                }
            }
            this.field_4073 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_4071!.length; var7++) {
            const var1: Packet = this.field_4072![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.method_116();
            if (!(this.js5ResourceProvider!.method_581 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_1272, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_1245 = new Array<AnimFrame>(this.field_4070);
        for (let var9 = 0; var9 < this.field_4071!.length; var9++) {
            const var1: Packet = this.field_4072![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.method_116();
            if (this.field_4069![var10] === undefined) {
                this.field_4069![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.field_1272,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_1245[this.field_4071![var9]] = new AnimFrame(this.field_4069![var10], var1);
        }
        this.field_4069 = undefined;
        this.field_4071 = undefined;
        this.field_4072 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
