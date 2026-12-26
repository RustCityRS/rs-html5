import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_100 } from './class_100';
import { class_167 } from './class_167';
// 789 obf: bootstrap.ct
export class class_121 extends class_100 {
    // 789 obf: bootstrap.ct._hvz
    animationMesh: unknown;
    // 789 obf: bootstrap.ct._hwa
    field_3964: { concat: (arg0: unknown) => unknown };
    // 789 obf: bootstrap.ct._hwc
    animationFrames: unknown;
    // 789 obf: bootstrap.ct._hwd
    field_3965: unknown;
    // 789 obf: bootstrap.ct._ffb
    frameDurations: unknown;
    // 789 obf: bootstrap.ct.loop
    loop: unknown;
    // 789 obf: bootstrap.ct._hwe
    field_3966: unknown;

    // 789 obf: bootstrap.ct.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 789 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: number[] | null,
        arg6: number
    );
    // 789 obf: bootstrap.ct.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 789 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('701 ');
        }
        super(class_167.field_3092, AssetWorkerMessage.field_3092, arg0);
        this.animationMesh = arg1;
        this.field_3964 = arg2;
        this.animationFrames = arg3;
        this.field_3965 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_3966 = null;
    }

    // 789 obf: bootstrap.ct._dqi
    method_2677(
        arg0?: unknown,
        arg1?: unknown
    ): { field_3287: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_3288: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_3287: var1,
            field_3288: this.field_3964.concat(this.field_3965)
        };
    }

    // 789 obf: bootstrap.ct._gbd
    method_2898(arg0: unknown): void {
        this.field_3966 = arg0;
    }

    // 789 obf: bootstrap.ct._dqd
    method_2674(): unknown {
        return this.field_3966;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
