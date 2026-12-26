import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 831 obf: bootstrap.zg.a
// 831 obf: bootstrap.zg
export class SkyBoxVS {
    private constructor() {}

    // 831 obf: bootstrap.zg._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.zg._nv
    static getSource(arg0: EffectList): string {
        let var1 = 'precision mediump float;\n\nattribute vec2 _hh;\nattribute vec3 _hj;\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += 'attribute vec3 _hl;\n';
        }
        var1 += '\nuniform mat4 _c;\n\nvarying vec3 _in;\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += 'varying vec3 _ip;\n';
        }
        var1 +=
            '\nvoid main(void) {\n	gl_Position=_c*vec4(_hh,-9999.99,1.0);\n	_in=_hj;\n	//World _ph is actually stored in vertex _mj attribute\n';
        if (arg0.isEnabled(EffectType.field_658)) {
            var1 += '_ip=_hl.xyz;\n';
        }
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.zg._oa
    static getShaderConstants(arg0: EffectList): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_827);
        var1.push(ShaderElement.field_828);
        if (arg0.isEnabled(EffectType.field_658)) {
            var1.push(ShaderElement.field_829);
        }
        var1.push(ShaderElement.field_708);
        return var1;
    }
}
