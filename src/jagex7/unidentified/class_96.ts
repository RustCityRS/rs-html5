import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_82 } from './class_82';
import { class_40 } from './class_40';
// 854 obf: bootstrap.kb
export class class_96 extends class_82 {
    // 854 obf: bootstrap.kb._idy
    animationMesh: unknown;
    // 854 obf: bootstrap.kb._idz
    field_3539: { concat: (arg0: unknown) => unknown };
    // 854 obf: bootstrap.kb._ieb
    animationFrames: unknown;
    // 854 obf: bootstrap.kb._ied
    field_3540: unknown;
    // 854 obf: bootstrap.kb._ffx
    frameDurations: unknown;
    // 854 obf: bootstrap.kb.loop
    loop: unknown;
    // 854 obf: bootstrap.kb._iee
    field_3541: unknown;

    // 854 obf: bootstrap.kb.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 854 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: number[] | null,
        arg6: number
    );
    // 854 obf: bootstrap.kb.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 854 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1273 ');
        }
        super(class_40.field_1021, AssetWorkerMessage.field_1021, arg0);
        this.animationMesh = arg1;
        this.field_3539 = arg2;
        this.animationFrames = arg3;
        this.field_3540 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_3541 = null;
    }

    // 854 obf: bootstrap.kb._dpx
    method_985(
        arg0?: unknown,
        arg1?: unknown
    ): { field_1038: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_1039: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_1038: var1,
            field_1039: this.field_3539.concat(this.field_3540)
        };
    }

    // 854 obf: bootstrap.kb._gce
    method_987(arg0: unknown): void {
        this.field_3541 = arg0;
    }

    // 854 obf: bootstrap.kb._dpr
    method_988(): unknown {
        return this.field_3541;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
