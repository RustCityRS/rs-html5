import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 780 obf: bootstrap.bpo
export class AnimFrameset {
    // 780 obf: bootstrap.bpo._cd
    field_327: number;
    // 780 obf: bootstrap.bpo._bo
    readonly js5ResourceProvider:
        | {
              method_537: (arg0: undefined) => { method_501: (arg0: number) => unknown };
              method_539: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 780 obf: bootstrap.bpo._cpa
    readonly field_1255: unknown;
    // 780 obf: bootstrap.bpo._cpc
    readonly field_2281: unknown;
    // 780 obf: bootstrap.bpo._hag
    private field_2282: AnimBase[] | undefined;
    // 780 obf: bootstrap.bpo._hah
    private field_2283: number;
    // 780 obf: bootstrap.bpo._haj
    private field_2284: number[] | null | undefined;
    // 780 obf: bootstrap.bpo._hal
    private field_2285: unknown[] | null | undefined;
    // 780 obf: bootstrap.bpo._ham
    private field_2286: boolean;
    // 780 obf: bootstrap.bpo._bvg
    field_1250: AnimFrame[] | null;
    // 780 obf: bootstrap.bpo.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('855 ');
        }
        this.field_327 = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  method_537: (arg0: undefined) => { method_501: (arg0: number) => unknown };
                  method_539: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.field_1255 = arg2;
        this.field_2281 = arg3;
        (this.field_2282 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_2283 = 0;
        this.field_2284 = null;
        this.field_2285 = null;
        this.field_2286 = false;
        this.field_1250 = null;
    }

    // 780 obf: bootstrap.bpo._han
    method_1790(): AnimFrame[] | null {
        return this.field_1250;
    }

    // 780 obf: bootstrap.bpo._fai
    method_1791(): boolean {
        if (this.field_1250 !== null) {
            return true;
        }
        if (!this.field_2286) {
            if (this.field_2284 === null) {
                const var2 = (this.js5ResourceProvider!.method_537 as (arg0: unknown) => { method_501: (arg0: number) => number[] })(
                    this.field_2281
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_2284 = var2.method_501(this.field_327);
                }
                if (this.field_2284 === undefined) {
                    this.field_2284 = [];
                }
                this.field_2285 = new Array<unknown>(this.field_2284!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_2284!.length; var4++) {
                if (!(this.js5ResourceProvider!.method_539 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_2281, this.field_327, this.field_2284![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_2284!.length; var5++) {
                this.field_2285![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.field_2281, this.field_327, this.field_2284![var5], Js5FetchPriority.COPY);
                if (this.field_2284![var5] > this.field_2283) {
                    this.field_2283 = this.field_2284![var5];
                }
            }
            this.field_2286 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_2284!.length; var7++) {
            const var1: Packet = this.field_2285![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.method_69();
            if (!(this.js5ResourceProvider!.method_539 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_1255, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_1250 = new Array<AnimFrame>(this.field_2283);
        for (let var9 = 0; var9 < this.field_2284!.length; var9++) {
            const var1: Packet = this.field_2285![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.method_69();
            if (this.field_2282![var10] === undefined) {
                this.field_2282![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.field_1255,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_1250[this.field_2284![var9]] = new AnimFrame(this.field_2282![var10], var1);
        }
        this.field_2282 = undefined;
        this.field_2284 = undefined;
        this.field_2285 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
