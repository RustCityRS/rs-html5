import type { Packet } from '../../bytepacking/Packet';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

// 858 obf: bootstrap.rx
export class AnimFrameset {
    // 858 obf: bootstrap.rx._ca
    groupId: number;
    // 858 obf: bootstrap.rx._bi
    readonly js5ResourceProvider:
        | {
              getIndex: (arg0: undefined) => { method_703: (arg0: number) => unknown };
              fileReady: (arg0: undefined, arg1: number, arg2: number) => unknown;
              getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
          }
        | undefined;
    // 858 obf: bootstrap.rx._cqv
    readonly basesJs5: unknown;
    // 858 obf: bootstrap.rx._cqw
    readonly animsJs5: unknown;
    // 858 obf: bootstrap.rx._hfx
    private field_2306: AnimBase[] | undefined;
    // 858 obf: bootstrap.rx._hfy
    private field_2307: number;
    // 858 obf: bootstrap.rx._hfz
    private field_2308: number[] | null | undefined;
    // 858 obf: bootstrap.rx._hga
    private field_2309: unknown[] | null | undefined;
    // 858 obf: bootstrap.rx._hgc
    private field_2310: boolean;
    // 858 obf: bootstrap.rx._bwm
    field_598: AnimFrame[] | null;
    // 858 obf: bootstrap.rx.<init>
    constructor(arg0: number, arg1: unknown, arg2: unknown, arg3: unknown) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined) {
            throw new Error('1104 ');
        }
        this.groupId = arg0;
        this.js5ResourceProvider = arg1 as
            | {
                  getIndex: (arg0: undefined) => { method_703: (arg0: number) => unknown };
                  fileReady: (arg0: undefined, arg1: number, arg2: number) => unknown;
                  getFile: (arg0: undefined, arg1: number, arg2: number, arg3: number) => unknown;
              }
            | undefined;
        this.basesJs5 = arg2;
        this.animsJs5 = arg3;
        (this.field_2306 as AnimBase[] | Record<number, AnimBase> | undefined) = {};
        this.field_2307 = 0;
        this.field_2308 = null;
        this.field_2309 = null;
        this.field_2310 = false;
        this.field_598 = null;
    }

    // 858 obf: bootstrap.rx._hgd
    method_619(): AnimFrame[] | null {
        return this.field_598;
    }

    // 858 obf: bootstrap.rx._fce
    method_699(): boolean {
        if (this.field_598 !== null) {
            return true;
        }
        if (!this.field_2310) {
            if (this.field_2308 === null) {
                const var2 = (this.js5ResourceProvider!.getIndex as (arg0: unknown) => { method_703: (arg0: number) => number[] })(
                    this.animsJs5
                );
                if (var2 === null) {
                    return false;
                }
                if (var2 !== undefined) {
                    this.field_2308 = var2.method_703(this.groupId);
                }
                if (this.field_2308 === undefined) {
                    this.field_2308 = [];
                }
                this.field_2309 = new Array<unknown>(this.field_2308!.length);
            }
            let var3 = true;
            for (let var4 = 0; var4 < this.field_2308!.length; var4++) {
                if (!(this.js5ResourceProvider!.fileReady as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.animsJs5, this.groupId, this.field_2308![var4])) {
                    var3 = false;
                }
            }
            if (!var3) {
                return false;
            }
            for (let var5 = 0; var5 < this.field_2308!.length; var5++) {
                this.field_2309![var5] = (
                    this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown
                )(this.animsJs5, this.groupId, this.field_2308![var5], Js5FetchPriority.COPY);
                if (this.field_2308![var5] > this.field_2307) {
                    this.field_2307 = this.field_2308![var5];
                }
            }
            this.field_2310 = true;
        }
        let var6 = true;
        for (let var7 = 0; var7 < this.field_2308!.length; var7++) {
            const var1: Packet = this.field_2309![var7] as Packet;
            var1.setPos(1);
            const var8 = var1.g2();
            if (!(this.js5ResourceProvider!.fileReady as (arg0: unknown, arg1: number, arg2: number) => unknown)(this.basesJs5, var8, 0)) {
                var6 = false;
            }
        }
        if (!var6) {
            return false;
        }
        this.field_598 = new Array<AnimFrame>(this.field_2307);
        for (let var9 = 0; var9 < this.field_2308!.length; var9++) {
            const var1: Packet = this.field_2309![var9] as Packet;
            var1.setPos(1);
            const var10 = var1.g2();
            if (this.field_2306![var10] === undefined) {
                this.field_2306![var10] = new (AnimBase as (new (arg0: number, arg1: unknown) => AnimBase) & typeof AnimBase)(
                    var10,
                    (this.js5ResourceProvider!.getFile as (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown)(
                        this.basesJs5,
                        var10,
                        0,
                        Js5FetchPriority.COPY
                    )
                );
            }
            var1.setPos(0);
            this.field_598[this.field_2308![var9]] = new AnimFrame(this.field_2306![var10], var1);
        }
        this.field_2306 = undefined;
        this.field_2308 = undefined;
        this.field_2309 = undefined;
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
