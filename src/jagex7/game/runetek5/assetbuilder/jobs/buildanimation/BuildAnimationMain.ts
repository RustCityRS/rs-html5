import { AssetJob } from '../../AssetJob';
import { AssetJobType } from '../../AssetJobType';
import { AssetWorkerMessage } from '../../AssetWorkerMessage';
// 858 obf: bootstrap.blz
export class BuildAnimationMain extends AssetJob {
    // 858 obf: bootstrap.blz._idy
    animationMesh: unknown;
    // 858 obf: bootstrap.blz._iea
    field_610: { concat: (arg0: unknown) => unknown };
    // 858 obf: bootstrap.blz._ieb
    animationFrames: unknown;
    // 858 obf: bootstrap.blz._iec
    field_611: unknown;
    // 858 obf: bootstrap.blz._ffd
    frameDurations: unknown;
    // 858 obf: bootstrap.blz.loop
    loop: unknown;
    // 858 obf: bootstrap.blz._iee
    field_612: unknown;

    // 858 obf: bootstrap.blz.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 858 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: number[] | null,
        arg6: number
    );
    // 858 obf: bootstrap.blz.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 858 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1137 ');
        }
        super(AssetJobType.BUILD_ANIMATION, AssetWorkerMessage.BUILD_ANIMATION, arg0);
        this.animationMesh = arg1;
        this.field_610 = arg2;
        this.animationFrames = arg3;
        this.field_611 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_612 = null;
    }

    // 858 obf: bootstrap.blz._dpv
    runFirst(
        arg0?: unknown,
        arg1?: unknown
    ): { field_608: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_609: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_608: var1,
            field_609: this.field_610.concat(this.field_611)
        };
    }

    // 858 obf: bootstrap.blz._gbk
    method_613(arg0: unknown): void {
        this.field_612 = arg0;
    }

    // 858 obf: bootstrap.blz._dpq
    method_614(): unknown {
        return this.field_612;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
