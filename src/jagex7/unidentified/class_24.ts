import { AssetWorkerMessage } from '../game/runetek5/assetbuilder/AssetWorkerMessage';
import { class_117 } from './class_117';
import { class_5 } from './class_5';
// 855 obf: bootstrap.bjo
export class class_24 extends class_5 {
    // 855 obf: bootstrap.bjo._ief
    animationMesh: unknown;
    // 855 obf: bootstrap.bjo._ieh
    field_3677: { concat: (arg0: unknown) => unknown };
    // 855 obf: bootstrap.bjo._iej
    animationFrames: unknown;
    // 855 obf: bootstrap.bjo._iel
    field_3678: unknown;
    // 855 obf: bootstrap.bjo._ffg
    frameDurations: unknown;
    // 855 obf: bootstrap.bjo.loop
    loop: unknown;
    // 855 obf: bootstrap.bjo._ien
    field_3679: unknown;

    // 855 obf: bootstrap.bjo.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: {
            // 855 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3: unknown,
        arg4: unknown,
        arg5: number[] | null,
        arg6: number
    );
    // 855 obf: bootstrap.bjo.<init>
    constructor(
        arg0?: unknown,
        arg1?: unknown,
        arg2?: {
            // 855 obf: bootstrap.concat
            concat: (arg0: unknown) => unknown;
        },
        arg3?: unknown,
        arg4?: unknown,
        arg5?: unknown,
        arg6?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined) {
            throw new Error('1064 ');
        }
        super(class_117.field_2064, AssetWorkerMessage.field_2064, arg0);
        this.animationMesh = arg1;
        this.field_3677 = arg2;
        this.animationFrames = arg3;
        this.field_3678 = arg4;
        this.frameDurations = arg5;
        this.loop = arg6;
        this.field_3679 = null;
    }

    // 855 obf: bootstrap.bjo._dpb
    method_1804(
        arg0?: unknown,
        arg1?: unknown
    ): { field_2092: { animationMesh: unknown; animationFrames: unknown; frameDurations: unknown; loop: unknown }; field_2093: unknown } {
        const var1 = {
            animationMesh: this.animationMesh,
            animationFrames: this.animationFrames,
            frameDurations: this.frameDurations,
            loop: this.loop
        };
        return {
            field_2092: var1,
            field_2093: this.field_3677.concat(this.field_3678)
        };
    }

    // 855 obf: bootstrap.bjo._gce
    method_1805(arg0: unknown): void {
        this.field_3679 = arg0;
    }

    // 855 obf: bootstrap.bjo._dow
    method_1806(): unknown {
        return this.field_3679;
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
