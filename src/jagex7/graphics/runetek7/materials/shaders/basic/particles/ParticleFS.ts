import type { EffectList } from '../../../../effects/EffectList';
import { class_55 } from '../../../../../../unidentified/class_55';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 854 obf: bootstrap.bku.a
// 854 obf: bootstrap.bku
export class ParticleFS {
    private constructor() {}

    // 854 obf: bootstrap.bku._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.bku._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kr;\n';
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'varying vec4 _kt;\n';
            var1 += 'varying float _ln;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += 'uniform sampler2D _v;\n';
            var1 += 'uniform vec3 _w;\n';
            if (arg0.isEnabled(EffectType.field_310)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _y;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && arg0.isEnabled(EffectType.field_314)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _cf;\n';
        }
        if (arg0.isEnabled(EffectType.field_332)) {
            var1 += 'uniform float _el;\n';
        }
        if (arg0.isEnabled(EffectType.field_309)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_338);
        }
        if (arg0.isEnabled(EffectType.field_314)) {
            var1 += class_55.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_309)) {
            if (arg0.isEnabled(EffectType.field_310)) {
                var1 += 'vec4 _lp=_wn(_kt,_v,_x,_ln,_w,_y);\n';
            } else {
                var1 += 'vec4 _lp=_wn(_kt,_v,_w);\n';
            }
            var1 += 'vec4 _ik=_kr*clamp(_lp,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ik=_kr;\n';
        }
        if (arg0.isEnabled(EffectType.field_332)) {
            var1 += 'if (_ik.a<=_el) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_99) && arg0.isEnabled(EffectType.field_314)) {
            var1 += '_ik=_baf(_ik,_cc,_cf,_cd);\n';
        }
        if (arg0.isEnabled(EffectType.field_99)) {
            var1 += '_ik.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_ik;\n';
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.bku._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_309)) {
            var1.push(ShaderElement.field_114);
            var1.push(ShaderElement.field_115);
            if (arg0.isEnabled(EffectType.field_310)) {
                var1.push(ShaderElement.field_116);
                var1.push(ShaderElement.field_117);
            }
        }
        if (!arg0.isEnabled(EffectType.field_99) && arg0.isEnabled(EffectType.field_314)) {
            var1.push(ShaderElement.field_138);
            var1.push(ShaderElement.field_139);
            var1.push(ShaderElement.field_140);
        }
        if (arg0.isEnabled(EffectType.field_332)) {
            var1.push(ShaderElement.field_177);
        }
        return var1;
    }
}
