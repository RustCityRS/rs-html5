import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_111 } from './class_111';
import { class_65 } from './class_65';
// 831 obf: bootstrap.om
export class class_110 extends class_65 {
    // 831 obf: bootstrap.om._igb
    animationMesh: unknown;
    // 831 obf: bootstrap.om._igc
    field_3108: { concat: (arg0: unknown) => unknown };
    // 831 obf: bootstrap.om._igd
    animationFrames: unknown;
    // 831 obf: bootstrap.om._ige
    field_3109: unknown;
    // 831 obf: bootstrap.om._fja
    frameDurations: unknown;
    // 831 obf: bootstrap.om.loop
    loop: unknown;
    // 831 obf: bootstrap.om._igf
    field_3110: unknown;

    // 831 obf: bootstrap.om.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 831 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: number[] | null,
        arg6: number
    );
    // 831 obf: bootstrap.om.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 831 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('272 ');
        }
        super(class_111.field_2436, AssetWorkerMessage.field_2436, arg0);
        this.animationMesh = arg1;
        this.field_3108 = arg2;
        this.animationFrames = arg3;
        this.field_3109 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_3110 = null;
    }

    // 831 obf: bootstrap.om._drz
    method_1963(
        arg0?: unknown,
        arg1?: unknown
    ): { field_2452: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_2453: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_2452: var1,
            field_2453: this.field_3108.concat(this.field_3109)
        };
    }

    // 831 obf: bootstrap.om._gem
    method_1972(arg0: unknown): void {
        this.field_3110 = arg0;
    }

    // 831 obf: bootstrap.om._drv
    method_1995(): unknown {
        return this.field_3110;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
