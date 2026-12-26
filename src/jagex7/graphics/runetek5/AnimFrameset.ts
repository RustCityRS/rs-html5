import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 855 obf: bootstrap.bqc
export class AnimFrameset {
    // 855 obf: bootstrap.bqc._cb
    field_330: number;
    // 855 obf: bootstrap.bqc._bj
    readonly js5ResourceProvider:
        | {
              method_155: (arg0: undefined) => { method_1581: (arg0: number) => unknown };
              method_778: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 855 obf: bootstrap.bqc._cqb
    readonly field_1094: unknown;
    // 855 obf: bootstrap.bqc._cqc
    readonly field_3671: unknown;
    // 855 obf: bootstrap.bqc._hgw
    private field_3672: AnimBase[] | undefined;
    // 855 obf: bootstrap.bqc._hgx
    private field_3673: number;
    // 855 obf: bootstrap.bqc._hgz
    private field_3674: number[] | null | undefined;
    // 855 obf: bootstrap.bqc._hhb
    private field_3675: unknown[] | null | undefined;
    // 855 obf: bootstrap.bqc._hhc
    private field_3676: boolean;
    // 855 obf: bootstrap.bqc._bvg
    field_1090: AnimFrame[] | null;
    // 855 obf: bootstrap.bqc.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1031 ');
        }
        this.field_330 = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  method_155: (arg0: undefined) => { method_1581: (arg0: number) => unknown };
                  method_778: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.field_1094 = arg2;
        this.field_3671 = arg3;
        (this.field_3672 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_3673 = 0;
        this.field_3674 = null;
        this.field_3675 = null;
        this.field_3676 = false;
        this.field_1090 = null;
    }

    // 855 obf: bootstrap.bqc._hhd
    method_3652(): AnimFrame[] | null {
        return this.field_1090;
    }

    // 855 obf: bootstrap.bqc._fcg
    method_2680(): boolean {
        if (this.field_1090 !== null) {
            return true;
        }
        if (!this.field_3676) {
            if (this.field_3674 === null) {
                const var2 = (this.js5ResourceProvider!.method_155 as (arg0: unknown) => { method_1581: (arg0: number) => number[] })(
                    this.field_3671
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_3674 = var2.method_1581(this.field_330);
                }
                if (this.field_3674 === undefined) {
                    this.field_3674 = [];
                }
                this.field_3675 = new Array<unknown>(this.field_3674!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_3674!.length; var4++) {
                if (!(this.js5ResourceProvider!.method_778 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_3671, this.field_330, this.field_3674![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_3674!.length; var5++) {
                this.field_3675![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.field_3671, this.field_330, this.field_3674![var5], Js5FetchPriority.COPY);
                if (this.field_3674![var5] > this.field_3673) {
                    this.field_3673 = this.field_3674![var5];
                }
            }
            this.field_3676 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_3674!.length; var7++) {
            const var1: Packet = this.field_3675![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.method_142();
            if (!(this.js5ResourceProvider!.method_778 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_1094, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_1090 = new Array<AnimFrame>(this.field_3673);
        for (let var9 = 0; var9 < this.field_3674!.length; var9++) {
            const var1: Packet = this.field_3675![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.method_142();
            if (this.field_3672![var10] === undefined) {
                this.field_3672![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.field_1094,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_1090[this.field_3674![var9]] = new AnimFrame(this.field_3672![var10], var1);
        }
        this.field_3672 = undefined;
        this.field_3674 = undefined;
        this.field_3675 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
