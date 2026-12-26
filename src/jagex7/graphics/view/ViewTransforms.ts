import type { EffectList } from '../runetek7/effects/EffectList';
import { EffectType } from '../runetek7/effects/EffectType';
import { ShaderElement } from '../runetek7/materials/shaders/ShaderElement';
import { ShaderType } from '../runetek7/materials/shaders/ShaderType';

// 854 obf: bootstrap.bka
export class ViewTransforms {
    // 854 obf: bootstrap.bka.version
    version: number;
    // 854 obf: bootstrap.bka._jka
    readonly projectionMatrix: Float32Array;
    // 854 obf: bootstrap.bka._jkb
    readonly viewMatrix: Float32Array;
    // 854 obf: bootstrap.bka._jkc
    readonly field_1396: Float32Array;
    // 854 obf: bootstrap.bka._jke
    private readonly cameraPosition: Float32Array;

    // 854 obf: bootstrap.bka.<init>
    constructor(arg0: Float32Array, arg1: Float32Array, arg2: Float32Array, arg3: Float32Array) {
        this.version = 0;
        this.projectionMatrix = arg0;
        this.viewMatrix = arg1;
        this.field_1396 = arg2;
        this.cameraPosition = arg3;
    }

    // 854 obf: bootstrap.bka._jkf
    method_1347(): void {
        this.version += 1;
    }

    // 854 obf: bootstrap.bka._jkg
    method_733(arg0: {
        // 854 obf: bootstrap._bqw
        field_413: ViewTransforms;
        // 854 obf: bootstrap._jki
        field_1395: number;

        // 854 obf: bootstrap._ute
        method_280: (arg0: unknown, arg1: Float32Array) => void;

        // 854 obf: bootstrap._bfe
        getID: () => unknown;

        // 854 obf: bootstrap._urq
        method_262: () => unknown;
    }): undefined {
        let var1: EffectList | undefined = undefined;

        if (arg0.field_413 === this && arg0.field_1395 === this.version) {
            return;
        }
        arg0.method_280(ShaderElement.field_101, this.projectionMatrix);
        arg0.method_280(ShaderElement.field_102, this.viewMatrix);
        const selector = arg0.getID();
        if (selector === ShaderType.field_377.id || selector === ShaderType.field_378.id || selector === ShaderType.field_93.id) {
            var1 = arg0.method_262() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_99) && !var1!.isEnabled(EffectType.field_323) && !var1!.isEnabled(EffectType.field_86) && var1!.isEnabled(EffectType.field_100)) {
                arg0.method_280(ShaderElement.field_187, this.cameraPosition);
            }
        } else if (selector === ShaderType.field_372.id) {
            var1 = arg0.method_262() as EffectList | undefined;
            if (!var1!.isEnabled(EffectType.field_99) && !var1!.isEnabled(EffectType.field_323) && !var1!.isEnabled(EffectType.field_86)) {
                arg0.method_280(ShaderElement.field_187, this.cameraPosition);
                if (var1!.isEnabled(EffectType.field_306) || var1!.isEnabled(EffectType.field_316)) {
                    arg0.method_280(ShaderElement.field_185, this.field_1396);
                }
            }
        }
        arg0.field_413 = this;
        arg0.field_1395 = this.version;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
