import type { EffectList } from '../../../../effects/EffectList';
import { class_45 } from '../../../../../../unidentified/class_45';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 822 obf: bootstrap.ft.a
// 822 obf: bootstrap.ft
export class ParticleFS {
    private constructor() {}

    // 822 obf: bootstrap.ft._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.ft._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kk;\n';
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'varying vec4 _kl;\n';
            var1 += 'varying float _lj;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += 'uniform sampler2D _t;\n';
            var1 += 'uniform vec3 _v;\n';
            if (arg0.isEnabled(EffectType.field_125)) {
                var1 += 'uniform sampler2D _x;\n';
                var1 += 'uniform vec3 _z;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && arg0.isEnabled(EffectType.field_131)) {
            var1 += 'uniform vec4 _cc;\n';
            var1 += 'uniform float _cd;\n';
            var1 += 'uniform float _ce;\n';
        }
        if (arg0.isEnabled(EffectType.field_152)) {
            var1 += 'uniform float _eh;\n';
        }
        if (arg0.isEnabled(EffectType.field_124)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_63);
        }
        if (arg0.isEnabled(EffectType.field_131)) {
            var1 += class_45.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_124)) {
            if (arg0.isEnabled(EffectType.field_125)) {
                var1 += 'vec4 _lk=_vv(_kl,_t,_x,_lj,_v,_z);\n';
            } else {
                var1 += 'vec4 _lk=_vv(_kl,_t,_v);\n';
            }
            var1 += 'vec4 _ib=_kk*clamp(_lk,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ib=_kk;\n';
        }
        if (arg0.isEnabled(EffectType.field_152)) {
            var1 += 'if (_ib.a<=_eh) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_148) && arg0.isEnabled(EffectType.field_131)) {
            var1 += '_ib=_zi(_ib,_cc,_ce,_cd);\n';
        }
        if (arg0.isEnabled(EffectType.field_148)) {
            var1 += '_ib.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_ib;\n';
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.ft._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_124)) {
            var1.push(ShaderElement.field_256);
            var1.push(ShaderElement.field_257);
            if (arg0.isEnabled(EffectType.field_125)) {
                var1.push(ShaderElement.field_258);
                var1.push(ShaderElement.field_259);
            }
        }
        if (!arg0.isEnabled(EffectType.field_148) && arg0.isEnabled(EffectType.field_131)) {
            var1.push(ShaderElement.field_280);
            var1.push(ShaderElement.field_281);
            var1.push(ShaderElement.field_282);
        }
        if (arg0.isEnabled(EffectType.field_152)) {
            var1.push(ShaderElement.field_319);
        }
        return var1;
    }
}
