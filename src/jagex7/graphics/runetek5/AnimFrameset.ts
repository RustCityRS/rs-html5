import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 783 obf: bootstrap.baq
export class AnimFrameset {
    // 783 obf: bootstrap.baq._bx
    field_634: number;
    // 783 obf: bootstrap.baq._bi
    readonly js5ResourceProvider:
        | {
              method_309: (arg0: undefined) => { method_564: (arg0: number) => unknown };
              method_582: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 783 obf: bootstrap.baq._cot
    readonly field_1571: unknown;
    // 783 obf: bootstrap.baq._cov
    readonly field_3767: unknown;
    // 783 obf: bootstrap.baq._gzz
    private field_3768: AnimBase[] | undefined;
    // 783 obf: bootstrap.baq._hab
    private field_3769: number;
    // 783 obf: bootstrap.baq._had
    private field_3770: number[] | null | undefined;
    // 783 obf: bootstrap.baq._haf
    private field_3771: unknown[] | null | undefined;
    // 783 obf: bootstrap.baq._hah
    private field_3772: boolean;
    // 783 obf: bootstrap.baq._bvf
    field_1559: AnimFrame[] | null;
    // 783 obf: bootstrap.baq.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1131 ');
        }
        this.field_634 = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  method_309: (arg0: undefined) => { method_564: (arg0: number) => unknown };
                  method_582: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.field_1571 = arg2;
        this.field_3767 = arg3;
        (this.field_3768 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_3769 = 0;
        this.field_3770 = null;
        this.field_3771 = null;
        this.field_3772 = false;
        this.field_1559 = null;
    }

    // 783 obf: bootstrap.baq._hai
    method_3678(): AnimFrame[] | null {
        return this.field_1559;
    }

    // 783 obf: bootstrap.baq._faf
    method_3065(): boolean {
        if (this.field_1559 !== null) {
            return true;
        }
        if (!this.field_3772) {
            if (this.field_3770 === null) {
                const var2 = (this.js5ResourceProvider!.method_309 as (arg0: unknown) => { method_564: (arg0: number) => number[] })(
                    this.field_3767
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_3770 = var2.method_564(this.field_634);
                }
                if (this.field_3770 === undefined) {
                    this.field_3770 = [];
                }
                this.field_3771 = new Array<unknown>(this.field_3770!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_3770!.length; var4++) {
                if (!(this.js5ResourceProvider!.method_582 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_3767, this.field_634, this.field_3770![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_3770!.length; var5++) {
                this.field_3771![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.field_3767, this.field_634, this.field_3770![var5], Js5FetchPriority.COPY);
                if (this.field_3770![var5] > this.field_3769) {
                    this.field_3769 = this.field_3770![var5];
                }
            }
            this.field_3772 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_3770!.length; var7++) {
            const var1: Packet = this.field_3771![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.method_171();
            if (!(this.js5ResourceProvider!.method_582 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_1571, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_1559 = new Array<AnimFrame>(this.field_3769);
        for (let var9 = 0; var9 < this.field_3770!.length; var9++) {
            const var1: Packet = this.field_3771![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.method_171();
            if (this.field_3768![var10] === undefined) {
                this.field_3768![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.field_1571,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_1559[this.field_3770![var9]] = new AnimFrame(this.field_3768![var10], var1);
        }
        this.field_3768 = undefined;
        this.field_3770 = undefined;
        this.field_3771 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
