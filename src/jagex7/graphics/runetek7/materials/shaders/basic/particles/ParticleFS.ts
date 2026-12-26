import type { EffectList } from '../../../../effects/EffectList';
import { class_19 } from '../../../../../../unidentified/class_19';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';
import { TextureAtlasLookup } from '../../shared/TextureAtlasLookup';
import { TextureAtlasLookupMode } from '../../shared/TextureAtlasLookupMode';

// 855 obf: bootstrap.bxc.a
// 855 obf: bootstrap.bxc
export class ParticleFS {
    private constructor() {}

    // 855 obf: bootstrap.bxc._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.bxc._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        var1 += 'varying vec4 _kz;\n';
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'varying vec4 _la;\n';
            var1 += 'varying float _lt;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += 'uniform sampler2D _u;\n';
            var1 += 'uniform vec3 _v;\n';
            if (arg0.isEnabled(EffectType.field_627)) {
                var1 += 'uniform sampler2D _w;\n';
                var1 += 'uniform vec3 _x;\n';
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && arg0.isEnabled(EffectType.field_632)) {
            var1 += 'uniform vec4 _ch;\n';
            var1 += 'uniform float _ci;\n';
            var1 += 'uniform float _ck;\n';
        }
        if (arg0.isEnabled(EffectType.field_653)) {
            var1 += 'uniform float _es;\n';
        }
        if (arg0.isEnabled(EffectType.field_626)) {
            var1 += TextureAtlasLookup.getSource(arg0, TextureAtlasLookupMode.field_41);
        }
        if (arg0.isEnabled(EffectType.field_632)) {
            var1 += class_19.getSource(arg0);
        }
        var1 += 'void main(void) {\n';
        if (arg0.isEnabled(EffectType.field_626)) {
            if (arg0.isEnabled(EffectType.field_627)) {
                var1 += 'vec4 _lv=_wk(_la,_u,_w,_lt,_v,_x);\n';
            } else {
                var1 += 'vec4 _lv=_wk(_la,_u,_v);\n';
            }
            var1 += 'vec4 _ip=_kz*clamp(_lv,0.0,1.0);\n';
        } else {
            var1 += 'vec4 _ip=_kz;\n';
        }
        if (arg0.isEnabled(EffectType.field_653)) {
            var1 += 'if (_ip.a<=_es) {\n';
            var1 += '	discard;\n';
            var1 += '	return;\n';
            var1 += '}\n';
        }
        if (!arg0.isEnabled(EffectType.field_649) && arg0.isEnabled(EffectType.field_632)) {
            var1 += '_ip=_zx(_ip,_ch,_ck,_ci);\n';
        }
        if (arg0.isEnabled(EffectType.field_649)) {
            var1 += '_ip.rgb=vec3(1.0, 1.0, 1.0);\n';
        }
        var1 += 'gl_FragColor=_ip;\n';
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.bxc._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        if (arg0.isEnabled(EffectType.field_626)) {
            var1.push(ShaderElement.field_184);
            var1.push(ShaderElement.field_185);
            if (arg0.isEnabled(EffectType.field_627)) {
                var1.push(ShaderElement.field_186);
                var1.push(ShaderElement.field_187);
            }
        }
        if (!arg0.isEnabled(EffectType.field_649) && arg0.isEnabled(EffectType.field_632)) {
            var1.push(ShaderElement.field_208);
            var1.push(ShaderElement.field_209);
            var1.push(ShaderElement.field_210);
        }
        if (arg0.isEnabled(EffectType.field_653)) {
            var1.push(ShaderElement.field_247);
        }
        return var1;
    }
}
