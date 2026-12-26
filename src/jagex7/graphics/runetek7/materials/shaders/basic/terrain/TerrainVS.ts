import type { EffectList } from '../../../../effects/EffectList';
import { class_148 } from '../../../../../../unidentified/class_148';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 780 obf: bootstrap.bfn.a
// 780 obf: bootstrap.bfn
export class TerrainVS {
    private constructor() {}

    // 780 obf: bootstrap.bfn._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.bfn._mq
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_291)) {
            var1 += 'attribute vec3 _gu;\n';
            var1 += 'attribute vec3 _gv;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_302)) {
                var1 += 'uniform float _ea;\n';
            }
            if (arg0.isEnabled(EffectType.field_303)) {
                var1 += 'uniform float _ec;\n';
            }
            var1 += 'varying vec4 _kp;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pj=_e*vec4(_gu,1.0);\n';
            if (arg0.isEnabled(EffectType.field_302)) {
                var1 += '_pj.y=clamp(_pj.y,_ea,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_303)) {
                var1 += '_pj.y=clamp(_pj.y,-999999.99,_ec);\n';
            }
            var1 += '_pj=_b*_d*_pj;\n';
            var1 += '_kp.xyz=_g*_gv;\n';
            var1 += '_kp=_d*_kp;\n';
            var1 += '_kp.w=_pj.z/_pj.w;\n';
            var1 += 'gl_Position=_pj;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _gu;\n';
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'attribute vec4 _gw;\n';
            }
            if (arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284)) {
                var1 += 'attribute vec3 _gv;\n';
            }
            if (arg0.isEnabled(EffectType.field_288)) {
                var1 += 'attribute vec4 _hd;\n';
                var1 += 'attribute vec4 _hf;\n';
                var1 += 'attribute vec4 _hi;\n';
                var1 += 'attribute vec3 _hb;\n';
            }
            if (arg0.isEnabled(EffectType.field_296)) {
                var1 += 'attribute vec4 _ho;\n';
            }
            if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && arg0.isEnabled(EffectType.field_313)) {
                var1 += 'uniform vec3 _ez;\n';
                var1 += 'uniform vec3 _p;\n';
            }
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _d;\n';
            var1 += 'uniform mat4 _b;\n';
            if (arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'uniform vec4 _fb;\n';
            }
            if (arg0.isEnabled(EffectType.field_302)) {
                var1 += 'uniform float _ea;\n';
            }
            if (arg0.isEnabled(EffectType.field_303)) {
                var1 += 'uniform float _ec;\n';
            }
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += class_148.method_160(arg0);
            }
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += 'varying vec4 _kl;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_284)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_288)) {
                var1 += 'varying mat4 _kn;\n';
            }
            if (arg0.isEnabled(EffectType.field_296)) {
                var1 += 'varying vec4 _pl;\n';
            }
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += class_148.method_161(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_290)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kp;\n';
                var1 += 'varying vec4 _pn;\n';
            }
            if (arg0.isEnabled(EffectType.field_313)) {
                var1 += class_148.method_162(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pj=_e*vec4(_gu,1.0);\n';
            if (arg0.isEnabled(EffectType.field_284)) {
                var1 += '_kp=_g*_gv;\n';
                var1 += '_pn.xyz=_pj.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_304)) {
                var1 += '_kl=_gw;\n';
                var1 += '_kl+=_fb;\n';
            }
            if (arg0.isEnabled(EffectType.field_302)) {
                var1 += '_pj.y=clamp(_pj.y,_ea,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_303)) {
                var1 += '_pj.y=clamp(_pj.y,-999999.99,_ec);\n';
            }
            var1 += 'gl_Position=_b*_d*_pj;\n';
            if (arg0.isEnabled(EffectType.field_288)) {
                var1 += '_kn=mat4(_hd,_hf,_hi,vec4(_hb,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_296)) {
                var1 += '_pl=_ho/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && arg0.isEnabled(EffectType.field_313)) {
                var1 += 'vec3 _ig=_pn.xyz-_ez;\n';
                var1 += 'ComputeInOutScattering(_ig, length(_ig), _p, _qx, _qy);\n';
            }
            if (arg0.isEnabled(EffectType.field_305)) {
                var1 += 'const float _pa=-1.0;\n';
                var1 += 'gl_Position.z=max(_pa, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.field_290)) {
                var1 += 'float _pp=length(_d*_pj);\n';
                var1 += '_pn.w=_pp;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 780 obf: bootstrap.bfn._mu
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_182);
        if (!arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_304)) {
            var1.push(ShaderElement.field_184);
        }
        if (arg0.isEnabled(EffectType.field_291) || arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284)) {
            var1.push(ShaderElement.field_183);
        }
        if (!arg0.isEnabled(EffectType.field_291)) {
            if (arg0.isEnabled(EffectType.field_288)) {
                var1.push(ShaderElement.field_189);
                var1.push(ShaderElement.field_191);
                var1.push(ShaderElement.field_193);
                var1.push(ShaderElement.field_187);
            }
            if (arg0.isEnabled(EffectType.field_296)) {
                var1.push(ShaderElement.field_197);
            }
        }
        if (!arg0.isEnabled(EffectType.field_291) && !arg0.isEnabled(EffectType.field_312) && !arg0.isEnabled(EffectType.field_305) && arg0.isEnabled(EffectType.field_313)) {
            var1.push(ShaderElement.field_149);
            var1.push(ShaderElement.field_71);
        }
        var1.push(ShaderElement.field_64);
        var1.push(ShaderElement.field_65);
        var1.push(ShaderElement.field_63);
        if (arg0.isEnabled(EffectType.field_291) || arg0.isEnabled(EffectType.field_283) || arg0.isEnabled(EffectType.field_284)) {
            var1.push(ShaderElement.field_66);
        }
        if (!arg0.isEnabled(EffectType.field_291) && arg0.isEnabled(EffectType.field_304)) {
            var1.push(ShaderElement.field_150);
        }
        if (arg0.isEnabled(EffectType.field_302)) {
            var1.push(ShaderElement.field_133);
        }
        if (arg0.isEnabled(EffectType.field_303)) {
            var1.push(ShaderElement.field_134);
        }
        if (arg0.isEnabled(EffectType.field_313)) {
            var1.push(ShaderElement.field_103);
            var1.push(ShaderElement.field_104);
            var1.push(ShaderElement.field_105);
            var1.push(ShaderElement.field_106);
            var1.push(ShaderElement.field_107);
        }
        return var1;
    }
}
