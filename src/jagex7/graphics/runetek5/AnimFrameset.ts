import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 854 obf: bootstrap.ln
export class AnimFrameset {
    // 854 obf: bootstrap.ln._by
    field_587: number;
    // 854 obf: bootstrap.ln._bj
    readonly js5ResourceProvider:
        | {
              method_403: (arg0: undefined) => { method_1017: (arg0: number) => unknown };
              method_589: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 854 obf: bootstrap.ln._cqr
    readonly field_1356: unknown;
    // 854 obf: bootstrap.ln._cqt
    readonly field_2843: unknown;
    // 854 obf: bootstrap.ln._hgl
    private field_2844: AnimBase[] | undefined;
    // 854 obf: bootstrap.ln._hgn
    private field_2845: number;
    // 854 obf: bootstrap.ln._hgp
    private field_2846: number[] | null | undefined;
    // 854 obf: bootstrap.ln._hgq
    private field_2847: unknown[] | null | undefined;
    // 854 obf: bootstrap.ln._hgr
    private field_2848: boolean;
    // 854 obf: bootstrap.ln._bvs
    field_817: AnimFrame[] | null;
    // 854 obf: bootstrap.ln.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1240 ');
        }
        this.field_587 = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  method_403: (arg0: undefined) => { method_1017: (arg0: number) => unknown };
                  method_589: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.field_1356 = arg2;
        this.field_2843 = arg3;
        (this.field_2844 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_2845 = 0;
        this.field_2846 = null;
        this.field_2847 = null;
        this.field_2848 = false;
        this.field_817 = null;
    }

    // 854 obf: bootstrap.ln._hgt
    method_2325(): AnimFrame[] | null {
        return this.field_817;
    }

    // 854 obf: bootstrap.ln._fdc
    method_1528(): boolean {
        if (this.field_817 !== null) {
            return true;
        }
        if (!this.field_2848) {
            if (this.field_2846 === null) {
                const var2 = (this.js5ResourceProvider!.method_403 as (arg0: unknown) => { method_1017: (arg0: number) => number[] })(
                    this.field_2843
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_2846 = var2.method_1017(this.field_587);
                }
                if (this.field_2846 === undefined) {
                    this.field_2846 = [];
                }
                this.field_2847 = new Array<unknown>(this.field_2846!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_2846!.length; var4++) {
                if (!(this.js5ResourceProvider!.method_589 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_2843, this.field_587, this.field_2846![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_2846!.length; var5++) {
                this.field_2847![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.field_2843, this.field_587, this.field_2846![var5], Js5FetchPriority.COPY);
                if (this.field_2846![var5] > this.field_2845) {
                    this.field_2845 = this.field_2846![var5];
                }
            }
            this.field_2848 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_2846!.length; var7++) {
            const var1: Packet = this.field_2847![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.method_112();
            if (!(this.js5ResourceProvider!.method_589 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_1356, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_817 = new Array<AnimFrame>(this.field_2845);
        for (let var9 = 0; var9 < this.field_2846!.length; var9++) {
            const var1: Packet = this.field_2847![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.method_112();
            if (this.field_2844![var10] === undefined) {
                this.field_2844![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.field_1356,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_817[this.field_2846![var9]] = new AnimFrame(this.field_2844![var10], var1);
        }
        this.field_2844 = undefined;
        this.field_2846 = undefined;
        this.field_2847 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
