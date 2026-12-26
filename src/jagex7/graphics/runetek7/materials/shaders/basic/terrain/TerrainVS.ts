import type { EffectList } from '../../../../effects/EffectList';
import { class_75 } from '../../../../../../unidentified/class_75';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 822 obf: bootstrap.hu.a
// 822 obf: bootstrap.hu
export class TerrainVS {
    private constructor() {}

    // 822 obf: bootstrap.hu._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.hu._ng
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_127)) {
            var1 += 'attribute vec3 _gs;\n';
            var1 += 'attribute vec3 _gt;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_138)) {
                var1 += 'uniform float _dx;\n';
            }
            if (arg0.isEnabled(EffectType.field_139)) {
                var1 += 'uniform float _dy;\n';
            }
            var1 += 'varying vec4 _kn;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pi=_e*vec4(_gs,1.0);\n';
            if (arg0.isEnabled(EffectType.field_138)) {
                var1 += '_pi.y=clamp(_pi.y,_dx,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_139)) {
                var1 += '_pi.y=clamp(_pi.y,-999999.99,_dy);\n';
            }
            var1 += '_pi=_c*_d*_pi;\n';
            var1 += '_kn.xyz=_g*_gt;\n';
            var1 += '_kn=_d*_kn;\n';
            var1 += '_kn.w=_pi.z/_pi.w;\n';
            var1 += 'gl_Position=_pi;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _gs;\n';
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'attribute vec4 _gu;\n';
            }
            if (arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120)) {
                var1 += 'attribute vec3 _gt;\n';
            }
            if (arg0.isEnabled(EffectType.field_124)) {
                var1 += 'attribute vec4 _hb;\n';
                var1 += 'attribute vec4 _he;\n';
                var1 += 'attribute vec4 _hg;\n';
                var1 += 'attribute vec3 _gy;\n';
            }
            if (arg0.isEnabled(EffectType.field_132)) {
                var1 += 'attribute vec4 _hn;\n';
            }
            if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && arg0.isEnabled(EffectType.field_149)) {
                var1 += 'uniform vec3 _ex;\n';
                var1 += 'uniform vec3 _m;\n';
            }
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'uniform vec4 _ez;\n';
            }
            if (arg0.isEnabled(EffectType.field_138)) {
                var1 += 'uniform float _dx;\n';
            }
            if (arg0.isEnabled(EffectType.field_139)) {
                var1 += 'uniform float _dy;\n';
            }
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += class_75.method_220(arg0);
            }
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += 'varying vec4 _kk;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_120)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_124)) {
                var1 += 'varying mat4 _kl;\n';
            }
            if (arg0.isEnabled(EffectType.field_132)) {
                var1 += 'varying vec4 _pj;\n';
            }
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += class_75.method_221(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_126)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kn;\n';
                var1 += 'varying vec4 _pk;\n';
            }
            if (arg0.isEnabled(EffectType.field_149)) {
                var1 += class_75.method_222(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pi=_e*vec4(_gs,1.0);\n';
            if (arg0.isEnabled(EffectType.field_120)) {
                var1 += '_kn=_g*_gt;\n';
                var1 += '_pk.xyz=_pi.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_140)) {
                var1 += '_kk=_gu;\n';
                var1 += '_kk+=_ez;\n';
            }
            if (arg0.isEnabled(EffectType.field_138)) {
                var1 += '_pi.y=clamp(_pi.y,_dx,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_139)) {
                var1 += '_pi.y=clamp(_pi.y,-999999.99,_dy);\n';
            }
            var1 += 'gl_Position=_c*_d*_pi;\n';
            if (arg0.isEnabled(EffectType.field_124)) {
                var1 += '_kl=mat4(_hb,_he,_hg,vec4(_gy,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_132)) {
                var1 += '_pj=_hn/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && arg0.isEnabled(EffectType.field_149)) {
                var1 += 'vec3 _ie=_pk.xyz-_ex;\n';
                var1 += 'ComputeInOutScattering(_ie, length(_ie), _m, _rb, _rc);\n';
            }
            if (arg0.isEnabled(EffectType.field_141)) {
                var1 += 'const float _pa=-1.0;\n';
                var1 += 'gl_Position.z=max(_pa, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.field_126)) {
                var1 += 'float _pl=length(_d*_pi);\n';
                var1 += '_pk.w=_pl;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 822 obf: bootstrap.hu._ni
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_362);
        if (!arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_140)) {
            var1.push(ShaderElement.field_364);
        }
        if (arg0.isEnabled(EffectType.field_127) || arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120)) {
            var1.push(ShaderElement.field_363);
        }
        if (!arg0.isEnabled(EffectType.field_127)) {
            if (arg0.isEnabled(EffectType.field_124)) {
                var1.push(ShaderElement.field_369);
                var1.push(ShaderElement.field_371);
                var1.push(ShaderElement.field_373);
                var1.push(ShaderElement.field_367);
            }
            if (arg0.isEnabled(EffectType.field_132)) {
                var1.push(ShaderElement.field_377);
            }
        }
        if (!arg0.isEnabled(EffectType.field_127) && !arg0.isEnabled(EffectType.field_148) && !arg0.isEnabled(EffectType.field_141) && arg0.isEnabled(EffectType.field_149)) {
            var1.push(ShaderElement.field_329);
            var1.push(ShaderElement.field_251);
        }
        var1.push(ShaderElement.field_244);
        var1.push(ShaderElement.field_245);
        var1.push(ShaderElement.field_243);
        if (arg0.isEnabled(EffectType.field_127) || arg0.isEnabled(EffectType.field_119) || arg0.isEnabled(EffectType.field_120)) {
            var1.push(ShaderElement.field_246);
        }
        if (!arg0.isEnabled(EffectType.field_127) && arg0.isEnabled(EffectType.field_140)) {
            var1.push(ShaderElement.field_330);
        }
        if (arg0.isEnabled(EffectType.field_138)) {
            var1.push(ShaderElement.field_313);
        }
        if (arg0.isEnabled(EffectType.field_139)) {
            var1.push(ShaderElement.field_314);
        }
        if (arg0.isEnabled(EffectType.field_149)) {
            var1.push(ShaderElement.field_283);
            var1.push(ShaderElement.field_284);
            var1.push(ShaderElement.field_285);
            var1.push(ShaderElement.field_286);
            var1.push(ShaderElement.field_287);
        }
        return var1;
    }
}
