import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_115 } from './class_115';
import { class_37 } from './class_37';
// 822 obf: bootstrap.vf
export class class_146 extends class_115 {
    // 822 obf: bootstrap.vf._iao
    animationMesh: unknown;
    // 822 obf: bootstrap.vf._iaq
    field_3806: { concat: (arg0: unknown) => unknown };
    // 822 obf: bootstrap.vf._iar
    animationFrames: unknown;
    // 822 obf: bootstrap.vf._ias
    field_3807: unknown;
    // 822 obf: bootstrap.vf._fil
    frameDurations: unknown;
    // 822 obf: bootstrap.vf.loop
    loop: unknown;
    // 822 obf: bootstrap.vf._iat
    field_3808: unknown;

    // 822 obf: bootstrap.vf.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 822 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: number[] | null,
        arg6: number
    );
    // 822 obf: bootstrap.vf.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 822 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1009 ');
        }
        super(class_37.field_1862, AssetWorkerMessage.field_1862, arg0);
        this.animationMesh = arg1;
        this.field_3806 = arg2;
        this.animationFrames = arg3;
        this.field_3807 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_3808 = null;
    }

    // 822 obf: bootstrap.vf._dry
    method_1989(
        arg0?: unknown,
        arg1?: unknown
    ): { field_2042: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_2043: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_2042: var1,
            field_2043: this.field_3806.concat(this.field_3807)
        };
    }

    // 822 obf: bootstrap.vf._gdn
    method_1990(arg0: unknown): void {
        this.field_3808 = arg0;
    }

    // 822 obf: bootstrap.vf._drt
    method_1991(): unknown {
        return this.field_3808;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
