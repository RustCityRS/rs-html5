import type { EffectList } from '../../../../effects/EffectList';
import { class_151 } from '../../../../../../unidentified/class_151';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 783 obf: bootstrap.bws.a
// 783 obf: bootstrap.bws
export class TerrainVS {
    private constructor() {}

    // 783 obf: bootstrap.bws._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.bws._mz
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_369)) {
            var1 += 'attribute vec3 _gz;\n';
            var1 += 'attribute vec3 _hb;\n';
            var1 += 'uniform mat4 _g;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_411)) {
                var1 += 'uniform float _ei;\n';
            }
            if (arg0.isEnabled(EffectType.field_412)) {
                var1 += 'uniform float _ej;\n';
            }
            var1 += 'varying vec4 _kw;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pp=_g*vec4(_gz,1.0);\n';
            if (arg0.isEnabled(EffectType.field_411)) {
                var1 += '_pp.y=clamp(_pp.y,_ei,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_412)) {
                var1 += '_pp.y=clamp(_pp.y,-999999.99,_ej);\n';
            }
            var1 += '_pp=_c*_e*_pp;\n';
            var1 += '_kw.xyz=_h*_hb;\n';
            var1 += '_kw=_e*_kw;\n';
            var1 += '_kw.w=_pp.z/_pp.w;\n';
            var1 += 'gl_Position=_pp;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _gz;\n';
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'attribute vec4 _hc;\n';
            }
            if (arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396)) {
                var1 += 'attribute vec3 _hb;\n';
            }
            if (arg0.isEnabled(EffectType.field_400)) {
                var1 += 'attribute vec4 _hl;\n';
                var1 += 'attribute vec4 _ho;\n';
                var1 += 'attribute vec4 _hr;\n';
                var1 += 'attribute vec3 _hi;\n';
            }
            if (arg0.isEnabled(EffectType.field_406)) {
                var1 += 'attribute vec4 _hx;\n';
            }
            if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && arg0.isEnabled(EffectType.field_382)) {
                var1 += 'uniform vec3 _fe;\n';
                var1 += 'uniform vec3 _q;\n';
            }
            var1 += 'uniform mat4 _g;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'uniform vec4 _fg;\n';
            }
            if (arg0.isEnabled(EffectType.field_411)) {
                var1 += 'uniform float _ei;\n';
            }
            if (arg0.isEnabled(EffectType.field_412)) {
                var1 += 'uniform float _ej;\n';
            }
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += class_151.method_669(arg0);
            }
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += 'varying vec4 _ku;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_396)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_400)) {
                var1 += 'varying mat4 _kv;\n';
            }
            if (arg0.isEnabled(EffectType.field_406)) {
                var1 += 'varying vec4 _pr;\n';
            }
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += class_151.method_670(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_151)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kw;\n';
                var1 += 'varying vec4 _ps;\n';
            }
            if (arg0.isEnabled(EffectType.field_382)) {
                var1 += class_151.method_671(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _pp=_g*vec4(_gz,1.0);\n';
            if (arg0.isEnabled(EffectType.field_396)) {
                var1 += '_kw=_h*_hb;\n';
                var1 += '_ps.xyz=_pp.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_413)) {
                var1 += '_ku=_hc;\n';
                var1 += '_ku+=_fg;\n';
            }
            if (arg0.isEnabled(EffectType.field_411)) {
                var1 += '_pp.y=clamp(_pp.y,_ei,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_412)) {
                var1 += '_pp.y=clamp(_pp.y,-999999.99,_ej);\n';
            }
            var1 += 'gl_Position=_c*_e*_pp;\n';
            if (arg0.isEnabled(EffectType.field_400)) {
                var1 += '_kv=mat4(_hl,_ho,_hr,vec4(_hi,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_406)) {
                var1 += '_pr=_hx/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && arg0.isEnabled(EffectType.field_382)) {
                var1 += 'vec3 _ip=_ps.xyz-_fe;\n';
                var1 += 'ComputeInOutScattering(_ip, length(_ip), _q, _rh, _ri);\n';
            }
            if (arg0.isEnabled(EffectType.field_414)) {
                var1 += 'const float _pi=-1.0;\n';
                var1 += 'gl_Position.z=max(_pi, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.field_151)) {
                var1 += 'float _pt=length(_e*_pp);\n';
                var1 += '_ps.w=_pt;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 783 obf: bootstrap.bws._nf
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_348);
        if (!arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_413)) {
            var1.push(ShaderElement.field_350);
        }
        if (arg0.isEnabled(EffectType.field_369) || arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396)) {
            var1.push(ShaderElement.field_349);
        }
        if (!arg0.isEnabled(EffectType.field_369)) {
            if (arg0.isEnabled(EffectType.field_400)) {
                var1.push(ShaderElement.field_355);
                var1.push(ShaderElement.field_357);
                var1.push(ShaderElement.field_359);
                var1.push(ShaderElement.field_353);
            }
            if (arg0.isEnabled(EffectType.field_406)) {
                var1.push(ShaderElement.field_363);
            }
        }
        if (!arg0.isEnabled(EffectType.field_369) && !arg0.isEnabled(EffectType.field_381) && !arg0.isEnabled(EffectType.field_414) && arg0.isEnabled(EffectType.field_382)) {
            var1.push(ShaderElement.field_315);
            var1.push(ShaderElement.field_237);
        }
        var1.push(ShaderElement.field_230);
        var1.push(ShaderElement.field_231);
        var1.push(ShaderElement.field_229);
        if (arg0.isEnabled(EffectType.field_369) || arg0.isEnabled(EffectType.field_395) || arg0.isEnabled(EffectType.field_396)) {
            var1.push(ShaderElement.field_232);
        }
        if (!arg0.isEnabled(EffectType.field_369) && arg0.isEnabled(EffectType.field_413)) {
            var1.push(ShaderElement.field_316);
        }
        if (arg0.isEnabled(EffectType.field_411)) {
            var1.push(ShaderElement.field_299);
        }
        if (arg0.isEnabled(EffectType.field_412)) {
            var1.push(ShaderElement.field_300);
        }
        if (arg0.isEnabled(EffectType.field_382)) {
            var1.push(ShaderElement.field_269);
            var1.push(ShaderElement.field_270);
            var1.push(ShaderElement.field_271);
            var1.push(ShaderElement.field_272);
            var1.push(ShaderElement.field_273);
        }
        return var1;
    }
}
