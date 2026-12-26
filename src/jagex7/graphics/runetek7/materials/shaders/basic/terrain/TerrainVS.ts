import type { EffectList } from '../../../../effects/EffectList';
import { class_7 } from '../../../../../../unidentified/class_7';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 855 obf: bootstrap.yq.a
// 855 obf: bootstrap.yq
export class TerrainVS {
    private constructor() {}

    // 855 obf: bootstrap.yq._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.yq._nk
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_628)) {
            var1 += 'attribute vec3 _hg;\n';
            var1 += 'attribute vec3 _hh;\n';
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_639)) {
                var1 += 'uniform float _ei;\n';
            }
            if (arg0.isEnabled(EffectType.field_640)) {
                var1 += 'uniform float _ek;\n';
            }
            var1 += 'varying vec4 _lc;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pr=_f*vec4(_hg,1.0);\n';
            if (arg0.isEnabled(EffectType.field_639)) {
                var1 += '_pr.y=clamp(_pr.y,_ei,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_640)) {
                var1 += '_pr.y=clamp(_pr.y,-999999.99,_ek);\n';
            }
            var1 += '_pr=_c*_e*_pr;\n';
            var1 += '_lc.xyz=_g*_hh;\n';
            var1 += '_lc=_e*_lc;\n';
            var1 += '_lc.w=_pr.z/_pr.w;\n';
            var1 += 'gl_Position=_pr;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _hg;\n';
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'attribute vec4 _hi;\n';
            }
            if (arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622)) {
                var1 += 'attribute vec3 _hh;\n';
            }
            if (arg0.isEnabled(EffectType.field_626)) {
                var1 += 'attribute vec4 _hq;\n';
                var1 += 'attribute vec4 _hs;\n';
                var1 += 'attribute vec4 _hw;\n';
                var1 += 'attribute vec3 _hm;\n';
            }
            if (arg0.isEnabled(EffectType.field_633)) {
                var1 += 'attribute vec4 _ia;\n';
            }
            if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && arg0.isEnabled(EffectType.field_650)) {
                var1 += 'uniform vec3 _fh;\n';
                var1 += 'uniform vec3 _n;\n';
            }
            var1 += 'uniform mat4 _f;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622)) {
                var1 += 'uniform mat3 _g;\n';
            }
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'uniform vec4 _fj;\n';
            }
            if (arg0.isEnabled(EffectType.field_639)) {
                var1 += 'uniform float _ei;\n';
            }
            if (arg0.isEnabled(EffectType.field_640)) {
                var1 += 'uniform float _ek;\n';
            }
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += class_7.method_364(arg0);
            }
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += 'varying vec4 _kz;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_622)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_626)) {
                var1 += 'varying mat4 _la;\n';
            }
            if (arg0.isEnabled(EffectType.field_633)) {
                var1 += 'varying vec4 _ps;\n';
            }
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += class_7.method_365(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_103)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _lc;\n';
                var1 += 'varying vec4 _pt;\n';
            }
            if (arg0.isEnabled(EffectType.field_650)) {
                var1 += class_7.method_366(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pr=_f*vec4(_hg,1.0);\n';
            if (arg0.isEnabled(EffectType.field_622)) {
                var1 += '_lc=_g*_hh;\n';
                var1 += '_pt.xyz=_pr.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_641)) {
                var1 += '_kz=_hi;\n';
                var1 += '_kz+=_fj;\n';
            }
            if (arg0.isEnabled(EffectType.field_639)) {
                var1 += '_pr.y=clamp(_pr.y,_ei,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_640)) {
                var1 += '_pr.y=clamp(_pr.y,-999999.99,_ek);\n';
            }
            var1 += 'gl_Position=_c*_e*_pr;\n';
            if (arg0.isEnabled(EffectType.field_626)) {
                var1 += '_la=mat4(_hq,_hs,_hw,vec4(_hm,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_633)) {
                var1 += '_ps=_ia/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && arg0.isEnabled(EffectType.field_650)) {
                var1 += 'vec3 _is=_pt.xyz-_fh;\n';
                var1 += 'ComputeInOutScattering(_is, length(_is), _n, _re, _rf);\n';
            }
            if (arg0.isEnabled(EffectType.field_642)) {
                var1 += 'const float _pj=-1.0;\n';
                var1 += 'gl_Position.z=max(_pj, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.field_103)) {
                var1 += 'float _pv=length(_e*_pr);\n';
                var1 += '_pt.w=_pv;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 855 obf: bootstrap.yq._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_290);
        if (!arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_641)) {
            var1.push(ShaderElement.field_292);
        }
        if (arg0.isEnabled(EffectType.field_628) || arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622)) {
            var1.push(ShaderElement.field_291);
        }
        if (!arg0.isEnabled(EffectType.field_628)) {
            if (arg0.isEnabled(EffectType.field_626)) {
                var1.push(ShaderElement.field_297);
                var1.push(ShaderElement.field_299);
                var1.push(ShaderElement.field_301);
                var1.push(ShaderElement.field_295);
            }
            if (arg0.isEnabled(EffectType.field_633)) {
                var1.push(ShaderElement.field_305);
            }
        }
        if (!arg0.isEnabled(EffectType.field_628) && !arg0.isEnabled(EffectType.field_649) && !arg0.isEnabled(EffectType.field_642) && arg0.isEnabled(EffectType.field_650)) {
            var1.push(ShaderElement.field_257);
            var1.push(ShaderElement.field_179);
        }
        var1.push(ShaderElement.field_172);
        var1.push(ShaderElement.field_173);
        var1.push(ShaderElement.field_171);
        if (arg0.isEnabled(EffectType.field_628) || arg0.isEnabled(EffectType.field_621) || arg0.isEnabled(EffectType.field_622)) {
            var1.push(ShaderElement.field_174);
        }
        if (!arg0.isEnabled(EffectType.field_628) && arg0.isEnabled(EffectType.field_641)) {
            var1.push(ShaderElement.field_258);
        }
        if (arg0.isEnabled(EffectType.field_639)) {
            var1.push(ShaderElement.field_241);
        }
        if (arg0.isEnabled(EffectType.field_640)) {
            var1.push(ShaderElement.field_242);
        }
        if (arg0.isEnabled(EffectType.field_650)) {
            var1.push(ShaderElement.field_211);
            var1.push(ShaderElement.field_212);
            var1.push(ShaderElement.field_213);
            var1.push(ShaderElement.field_214);
            var1.push(ShaderElement.field_215);
        }
        return var1;
    }
}
