import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_146 } from './class_146';
import { class_54 } from './class_54';
// 783 obf: bootstrap.ma
export class class_132 extends class_54 {
    // 783 obf: bootstrap.ma._hsy
    animationMesh: unknown;
    // 783 obf: bootstrap.ma._hsz
    field_3625: { concat: (arg0: unknown) => unknown };
    // 783 obf: bootstrap.ma._hta
    animationFrames: unknown;
    // 783 obf: bootstrap.ma._htb
    field_3626: unknown;
    // 783 obf: bootstrap.ma._fdc
    frameDurations: unknown;
    // 783 obf: bootstrap.ma.loop
    loop: unknown;
    // 783 obf: bootstrap.ma._htd
    field_3627: unknown;

    // 783 obf: bootstrap.ma.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 783 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 783 obf: bootstrap.ma.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 783 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1163 ');
        }
        super(class_146.field_1731, AssetWorkerMessage.field_1731, arg0);
        this.animationMesh = arg1;
        this.field_3625 = arg2;
        this.animationFrames = arg3;
        this.field_3626 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_3627 = null;
    }

    // 783 obf: bootstrap.ma._dpg
    method_1785(
        arg0?: unknown,
        arg1?: unknown
    ): { field_1764: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_1765: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_1764: var1,
            field_1765: this.field_3625.concat(this.field_3626)
        };
    }

    // 783 obf: bootstrap.ma._fxx
    method_1786(arg0: unknown): void {
        this.field_3627 = arg0;
    }

    // 783 obf: bootstrap.ma._dpa
    method_1787(): unknown {
        return this.field_3627;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
