import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_129 } from './class_129';
import { class_158 } from './class_158';
// 780 obf: bootstrap.buy
export class class_88 extends class_129 {
    // 780 obf: bootstrap.buy._htq
    animationMesh: unknown;
    // 780 obf: bootstrap.buy._hts
    field_2290: { concat: (arg0: unknown) => unknown };
    // 780 obf: bootstrap.buy._htu
    animationFrames: unknown;
    // 780 obf: bootstrap.buy._htw
    field_2291: unknown;
    // 780 obf: bootstrap.buy._fdd
    frameDurations: unknown;
    // 780 obf: bootstrap.buy.loop
    loop: unknown;
    // 780 obf: bootstrap.buy._hty
    field_2292: unknown;

    // 780 obf: bootstrap.buy.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 780 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: unknown,
        arg6: number
    );
    // 780 obf: bootstrap.buy.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 780 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('887 ');
        }
        super(class_158.field_2197, AssetWorkerMessage.field_2197, arg0);
        this.animationMesh = arg1;
        this.field_2290 = arg2;
        this.animationFrames = arg3;
        this.field_2291 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_2292 = null;
    }

    // 780 obf: bootstrap.buy._dpz
    method_1773(
        arg0?: unknown,
        arg1?: unknown
    ): { field_2203: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_2204: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_2203: var1,
            field_2204: this.field_2290.concat(this.field_2291)
        };
    }

    // 780 obf: bootstrap.buy._fyc
    method_1782(arg0: unknown): void {
        this.field_2292 = arg0;
    }

    // 780 obf: bootstrap.buy._dpu
    method_1792(): unknown {
        return this.field_2292;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
