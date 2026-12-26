import type { EffectList } from '../../../../effects/EffectList';
import { class_89 } from '../../../../../../unidentified/class_89';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 854 obf: bootstrap.qg.a
// 854 obf: bootstrap.qg
export class TerrainVS {
    private constructor() {}

    // 854 obf: bootstrap.qg._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.qg._no
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_86)) {
            var1 += 'attribute vec3 _ha;\n';
            var1 += 'attribute vec3 _hc;\n';
            var1 += 'uniform mat4 _g;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_320)) {
                var1 += 'uniform float _eb;\n';
            }
            if (arg0.isEnabled(EffectType.field_321)) {
                var1 += 'uniform float _ed;\n';
            }
            var1 += 'varying vec4 _kv;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pp=_g*vec4(_ha,1.0);\n';
            if (arg0.isEnabled(EffectType.field_320)) {
                var1 += '_pp.y=clamp(_pp.y,_eb,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_321)) {
                var1 += '_pp.y=clamp(_pp.y,-999999.99,_ed);\n';
            }
            var1 += '_pp=_c*_e*_pp;\n';
            var1 += '_kv.xyz=_h*_hc;\n';
            var1 += '_kv=_e*_kv;\n';
            var1 += '_kv.w=_pp.z/_pp.w;\n';
            var1 += 'gl_Position=_pp;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _ha;\n';
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'attribute vec4 _he;\n';
            }
            if (arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305)) {
                var1 += 'attribute vec3 _hc;\n';
            }
            if (arg0.isEnabled(EffectType.field_309)) {
                var1 += 'attribute vec4 _hl;\n';
                var1 += 'attribute vec4 _hn;\n';
                var1 += 'attribute vec4 _hq;\n';
                var1 += 'attribute vec3 _hi;\n';
            }
            if (arg0.isEnabled(EffectType.field_315)) {
                var1 += 'attribute vec4 _hv;\n';
            }
            if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && arg0.isEnabled(EffectType.field_100)) {
                var1 += 'uniform vec3 _fb;\n';
                var1 += 'uniform vec3 _n;\n';
            }
            var1 += 'uniform mat4 _g;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'uniform vec4 _fc;\n';
            }
            if (arg0.isEnabled(EffectType.field_320)) {
                var1 += 'uniform float _eb;\n';
            }
            if (arg0.isEnabled(EffectType.field_321)) {
                var1 += 'uniform float _ed;\n';
            }
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += class_89.method_237(arg0);
            }
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += 'varying vec4 _kr;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_305)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_309)) {
                var1 += 'varying mat4 _kt;\n';
            }
            if (arg0.isEnabled(EffectType.field_315)) {
                var1 += 'varying vec4 _pr;\n';
            }
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += class_89.method_238(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_253)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kv;\n';
                var1 += 'varying vec4 _pt;\n';
            }
            if (arg0.isEnabled(EffectType.field_100)) {
                var1 += class_89.method_239(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pp=_g*vec4(_ha,1.0);\n';
            if (arg0.isEnabled(EffectType.field_305)) {
                var1 += '_kv=_h*_hc;\n';
                var1 += '_pt.xyz=_pp.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_322)) {
                var1 += '_kr=_he;\n';
                var1 += '_kr+=_fc;\n';
            }
            if (arg0.isEnabled(EffectType.field_320)) {
                var1 += '_pp.y=clamp(_pp.y,_eb,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_321)) {
                var1 += '_pp.y=clamp(_pp.y,-999999.99,_ed);\n';
            }
            var1 += 'gl_Position=_c*_e*_pp;\n';
            if (arg0.isEnabled(EffectType.field_309)) {
                var1 += '_kt=mat4(_hl,_hn,_hq,vec4(_hi,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_315)) {
                var1 += '_pr=_hv/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && arg0.isEnabled(EffectType.field_100)) {
                var1 += 'vec3 _io=_pt.xyz-_fb;\n';
                var1 += 'ComputeInOutScattering(_io, length(_io), _n, _rl, _rn);\n';
            }
            if (arg0.isEnabled(EffectType.field_323)) {
                var1 += 'const float _pg=-1.0;\n';
                var1 += 'gl_Position.z=max(_pg, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.field_253)) {
                var1 += 'float _pv=length(_e*_pp);\n';
                var1 += '_pt.w=_pv;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 854 obf: bootstrap.qg._nq
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_220);
        if (!arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_322)) {
            var1.push(ShaderElement.field_222);
        }
        if (arg0.isEnabled(EffectType.field_86) || arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305)) {
            var1.push(ShaderElement.field_221);
        }
        if (!arg0.isEnabled(EffectType.field_86)) {
            if (arg0.isEnabled(EffectType.field_309)) {
                var1.push(ShaderElement.field_227);
                var1.push(ShaderElement.field_229);
                var1.push(ShaderElement.field_231);
                var1.push(ShaderElement.field_225);
            }
            if (arg0.isEnabled(EffectType.field_315)) {
                var1.push(ShaderElement.field_235);
            }
        }
        if (!arg0.isEnabled(EffectType.field_86) && !arg0.isEnabled(EffectType.field_99) && !arg0.isEnabled(EffectType.field_323) && arg0.isEnabled(EffectType.field_100)) {
            var1.push(ShaderElement.field_187);
            var1.push(ShaderElement.field_109);
        }
        var1.push(ShaderElement.field_102);
        var1.push(ShaderElement.field_103);
        var1.push(ShaderElement.field_101);
        if (arg0.isEnabled(EffectType.field_86) || arg0.isEnabled(EffectType.field_304) || arg0.isEnabled(EffectType.field_305)) {
            var1.push(ShaderElement.field_104);
        }
        if (!arg0.isEnabled(EffectType.field_86) && arg0.isEnabled(EffectType.field_322)) {
            var1.push(ShaderElement.field_188);
        }
        if (arg0.isEnabled(EffectType.field_320)) {
            var1.push(ShaderElement.field_171);
        }
        if (arg0.isEnabled(EffectType.field_321)) {
            var1.push(ShaderElement.field_172);
        }
        if (arg0.isEnabled(EffectType.field_100)) {
            var1.push(ShaderElement.field_141);
            var1.push(ShaderElement.field_142);
            var1.push(ShaderElement.field_143);
            var1.push(ShaderElement.field_144);
            var1.push(ShaderElement.field_145);
        }
        return var1;
    }
}
