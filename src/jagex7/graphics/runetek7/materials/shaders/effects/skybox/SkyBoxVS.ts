import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 854 obf: bootstrap.bpb.a
// 854 obf: bootstrap.bpb
export class SkyBoxVS {
    private constructor() {}

    // 854 obf: bootstrap.bpb._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.bpb._no
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nattribute vec2 _ha;\nattribute vec3 _hc;\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += 'attribute vec3 _he;\n';
        }
        var1 += '\nuniform mat4 _c;\n\nvarying vec3 _ic;\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += 'varying vec3 _id;\n';
        }
        var1 +=
            '\nvoid main(void) {\n	gl_Position=_c*vec4(_ha,-9999.99,1.0);\n	_ic=_hc;\n	//World _ov is actually stored in vertex _lx attribute\n';
        if (arg0.isEnabled(EffectType.field_100)) {
            var1 += '_id=_he.xyz;\n';
        }
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.bpb._nq
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_220);
        var1.push(ShaderElement.field_221);
        if (arg0.isEnabled(EffectType.field_100)) {
            var1.push(ShaderElement.field_222);
        }
        var1.push(ShaderElement.field_101);
        return var1;
    }
}
