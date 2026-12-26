import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 831 obf: bootstrap.caa
export class ViewTransforms {
    // 831 obf: bootstrap.caa.version
    version: number;
    // 831 obf: bootstrap.caa._jmo
    readonly projectionMatrix: Float32Array;
    // 831 obf: bootstrap.caa._jmq
    readonly field_1500: Float32Array;
    // 831 obf: bootstrap.caa._jmr
    readonly field_1857: Float32Array;
    // 831 obf: bootstrap.caa._jmt
    private readonly field_1858: Float32Array;

    // 831 obf: bootstrap.caa.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.version = 0;
        this.projectionMatrix = arg0;
        this.field_1500 = arg1;
        this.field_1857 = arg2;
        this.field_1858 = arg3;
    }

    // 831 obf: bootstrap.caa._jmv
    method_1415(): void {
        this.version += 1;
    }

    // 831 obf: bootstrap.caa._jmw
    method_861(arg0: {
        // 831 obf: bootstrap._brm
        field_1015: ViewTransforms;
        // 831 obf: bootstrap._jmx
        field_1856: number;

        // 831 obf: bootstrap._uqi
        method_416: (arg0: unknown, arg1: Float32Array) => void;

        // 831 obf: bootstrap._bgb
        getID: () => unknown;

        // 831 obf: bootstrap._uov
        method_398: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_1015 === this && arg0.field_1856 === this.version) {
            return;
        }
        arg0.method_416(ShaderElement.field_708, this.projectionMatrix);
        arg0.method_416(ShaderElement.field_709, this.field_1500);
        const selector = arg0.getID();
        if (selector === ShaderType.field_977.id || selector === ShaderType.field_978.id || selector === ShaderType.field_651.id) {
            var1 = arg0.method_398() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_657) && !var1!.isEnabled(EffectType.field_681) && !var1!.isEnabled(EffectType.field_644) && var1!.isEnabled(EffectType.field_658)) {
                arg0.method_416(ShaderElement.field_794, this.field_1858);
            }
        } else if (selector === ShaderType.field_972.id) {
            var1 = arg0.method_398() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_657) && !var1!.isEnabled(EffectType.field_681) && !var1!.isEnabled(EffectType.field_644)) {
                arg0.method_416(ShaderElement.field_794, this.field_1858);
                if (var1!.isEnabled(EffectType.field_663) || var1!.isEnabled(EffectType.field_674)) {
                    arg0.method_416(ShaderElement.field_792, this.field_1857);
                }
            }
        }
        arg0.field_1015 = this;
        arg0.field_1856 = this.version;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
