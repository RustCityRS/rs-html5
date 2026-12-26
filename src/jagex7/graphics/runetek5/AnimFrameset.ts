import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 789 obf: bootstrap.sn
export class AnimFrameset {
    // 789 obf: bootstrap.sn._ca
    field_480: number;
    // 789 obf: bootstrap.sn._bk
    readonly js5ResourceProvider:
        | {
              method_131: (arg0: undefined) => { method_1155: (arg0: number) => unknown };
              method_858: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 789 obf: bootstrap.sn._cpq
    readonly field_1350: unknown;
    // 789 obf: bootstrap.sn._cps
    readonly field_4002: unknown;
    // 789 obf: bootstrap.sn._hcl
    private field_4003: AnimBase[] | undefined;
    // 789 obf: bootstrap.sn._hcm
    private field_4004: number;
    // 789 obf: bootstrap.sn._hcn
    private field_4005: number[] | null | undefined;
    // 789 obf: bootstrap.sn._hco
    private field_4006: unknown[] | null | undefined;
    // 789 obf: bootstrap.sn._hcp
    private field_4007: boolean;
    // 789 obf: bootstrap.sn._bvp
    field_1307: AnimFrame[] | null;
    // 789 obf: bootstrap.sn.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('669 ');
        }
        this.field_480 = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  method_131: (arg0: undefined) => { method_1155: (arg0: number) => unknown };
                  method_858: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.field_1350 = arg2;
        this.field_4002 = arg3;
        (this.field_4003 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_4004 = 0;
        this.field_4005 = null;
        this.field_4006 = null;
        this.field_4007 = false;
        this.field_1307 = null;
    }

    // 789 obf: bootstrap.sn._hcr
    method_3719(): AnimFrame[] | null {
        return this.field_1307;
    }

    // 789 obf: bootstrap.sn._fci
    method_2051(): boolean {
        if (this.field_1307 !== null) {
            return true;
        }
        if (!this.field_4007) {
            if (this.field_4005 === null) {
                const var2 = (this.js5ResourceProvider!.method_131 as (arg0: unknown) => { method_1155: (arg0: number) => number[] })(
                    this.field_4002
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_4005 = var2.method_1155(this.field_480);
                }
                if (this.field_4005 === undefined) {
                    this.field_4005 = [];
                }
                this.field_4006 = new Array<unknown>(this.field_4005!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_4005!.length; var4++) {
                if (!(this.js5ResourceProvider!.method_858 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_4002, this.field_480, this.field_4005![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_4005!.length; var5++) {
                this.field_4006![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.field_4002, this.field_480, this.field_4005![var5], Js5FetchPriority.COPY);
                if (this.field_4005![var5] > this.field_4004) {
                    this.field_4004 = this.field_4005![var5];
                }
            }
            this.field_4007 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_4005!.length; var7++) {
            const var1: Packet = this.field_4006![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.method_46();
            if (!(this.js5ResourceProvider!.method_858 as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.field_1350, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_1307 = new Array<AnimFrame>(this.field_4004);
        for (let var9 = 0; var9 < this.field_4005!.length; var9++) {
            const var1: Packet = this.field_4006![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.method_46();
            if (this.field_4003![var10] === undefined) {
                this.field_4003![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.field_1350,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_1307[this.field_4005![var9]] = new AnimFrame(this.field_4003![var10], var1);
        }
        this.field_4003 = undefined;
        this.field_4005 = undefined;
        this.field_4006 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
