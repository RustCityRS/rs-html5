import type { EffectList } from '../../../../effects/EffectList';
import { class_183 } from '../../../../../../unidentified/class_183';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement } from '../../ShaderElement';

// 789 obf: bootstrap.ws.a
// 789 obf: bootstrap.ws
export class TerrainVS {
    private constructor() {}

    // 789 obf: bootstrap.ws._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.ws._nf
    static getSource(arg0: EffectList): string {
        let var1 = '';
        var1 += 'precision mediump float;\n';
        if (arg0.isEnabled(EffectType.field_541)) {
            var1 += 'attribute vec3 _hb;\n';
            var1 += 'attribute vec3 _hd;\n';
            var1 += 'uniform mat4 _g;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_608)) {
                var1 += 'uniform float _ei;\n';
            }
            if (arg0.isEnabled(EffectType.field_609)) {
                var1 += 'uniform float _ek;\n';
            }
            var1 += 'varying vec4 _kw;\n';
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _ps=_g*vec4(_hb,1.0);\n';
            if (arg0.isEnabled(EffectType.field_608)) {
                var1 += '_ps.y=clamp(_ps.y,_ei,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_609)) {
                var1 += '_ps.y=clamp(_ps.y,-999999.99,_ek);\n';
            }
            var1 += '_ps=_c*_e*_ps;\n';
            var1 += '_kw.xyz=_h*_hd;\n';
            var1 += '_kw=_e*_kw;\n';
            var1 += '_kw.w=_ps.z/_ps.w;\n';
            var1 += 'gl_Position=_ps;\n';
            var1 += '}\n';
        } else {
            var1 += 'attribute vec3 _hb;\n';
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'attribute vec4 _he;\n';
            }
            if (arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593)) {
                var1 += 'attribute vec3 _hd;\n';
            }
            if (arg0.isEnabled(EffectType.field_597)) {
                var1 += 'attribute vec4 _hl;\n';
                var1 += 'attribute vec4 _hn;\n';
                var1 += 'attribute vec4 _hq;\n';
                var1 += 'attribute vec3 _hj;\n';
            }
            if (arg0.isEnabled(EffectType.field_603)) {
                var1 += 'attribute vec4 _hv;\n';
            }
            if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && arg0.isEnabled(EffectType.field_553)) {
                var1 += 'uniform vec3 _fi;\n';
                var1 += 'uniform vec3 _p;\n';
            }
            var1 += 'uniform mat4 _g;\n';
            var1 += 'uniform mat4 _e;\n';
            var1 += 'uniform mat4 _c;\n';
            if (arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593)) {
                var1 += 'uniform mat3 _h;\n';
            }
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'uniform vec4 _fk;\n';
            }
            if (arg0.isEnabled(EffectType.field_608)) {
                var1 += 'uniform float _ei;\n';
            }
            if (arg0.isEnabled(EffectType.field_609)) {
                var1 += 'uniform float _ek;\n';
            }
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += class_183.method_462(arg0);
            }
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += 'varying vec4 _ks;\n';
            }
            let var2 = false;
            if (arg0.isEnabled(EffectType.field_593)) {
                var2 = true;
            }
            if (arg0.isEnabled(EffectType.field_597)) {
                var1 += 'varying mat4 _ku;\n';
            }
            if (arg0.isEnabled(EffectType.field_603)) {
                var1 += 'varying vec4 _pt;\n';
            }
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += class_183.method_463(arg0);
            }
            let var3 = false;
            if (arg0.isEnabled(EffectType.field_251)) {
                var3 = true;
            }
            if (var2 || var3) {
                var1 += 'varying vec3 _kw;\n';
                var1 += 'varying vec4 _pv;\n';
            }
            if (arg0.isEnabled(EffectType.field_553)) {
                var1 += class_183.method_464(arg0);
            }
            var1 += 'void main(void) {\n';
            var1 += 'vec4 _ps=_g*vec4(_hb,1.0);\n';
            if (arg0.isEnabled(EffectType.field_593)) {
                var1 += '_kw=_h*_hd;\n';
                var1 += '_pv.xyz=_ps.xyz;\n';
            }
            if (arg0.isEnabled(EffectType.field_610)) {
                var1 += '_ks=_he;\n';
                var1 += '_ks+=_fk;\n';
            }
            if (arg0.isEnabled(EffectType.field_608)) {
                var1 += '_ps.y=clamp(_ps.y,_ei,999999.99);\n';
            }
            if (arg0.isEnabled(EffectType.field_609)) {
                var1 += '_ps.y=clamp(_ps.y,-999999.99,_ek);\n';
            }
            var1 += 'gl_Position=_c*_e*_ps;\n';
            if (arg0.isEnabled(EffectType.field_597)) {
                var1 += '_ku=mat4(_hl,_hn,_hq,vec4(_hj,0));\n';
            }
            if (arg0.isEnabled(EffectType.field_603)) {
                var1 += '_pt=_hv/256.0;\n';
            }
            if (!arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && arg0.isEnabled(EffectType.field_553)) {
                var1 += 'vec3 _im=_pv.xyz-_fi;\n';
                var1 += 'ComputeInOutScattering(_im, length(_im), _p, _rl, _rn);\n';
            }
            if (arg0.isEnabled(EffectType.field_611)) {
                var1 += 'const float _pk=-1.0;\n';
                var1 += 'gl_Position.z=max(_pk, gl_Position.z);\n';
            }
            if (arg0.isEnabled(EffectType.field_251)) {
                var1 += 'float _px=length(_e*_ps);\n';
                var1 += '_pv.w=_px;\n';
            }
            var1 += '}\n';
        }
        return var1;
    }

    // 789 obf: bootstrap.ws._ng
    static getShaderConstants(arg0: EffectList): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_459);
        if (!arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_610)) {
            var1.push(ShaderElement.field_461);
        }
        if (arg0.isEnabled(EffectType.field_541) || arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593)) {
            var1.push(ShaderElement.field_460);
        }
        if (!arg0.isEnabled(EffectType.field_541)) {
            if (arg0.isEnabled(EffectType.field_597)) {
                var1.push(ShaderElement.field_466);
                var1.push(ShaderElement.field_468);
                var1.push(ShaderElement.field_470);
                var1.push(ShaderElement.field_464);
            }
            if (arg0.isEnabled(EffectType.field_603)) {
                var1.push(ShaderElement.field_474);
            }
        }
        if (!arg0.isEnabled(EffectType.field_541) && !arg0.isEnabled(EffectType.field_552) && !arg0.isEnabled(EffectType.field_611) && arg0.isEnabled(EffectType.field_553)) {
            var1.push(ShaderElement.field_426);
            var1.push(ShaderElement.field_348);
        }
        var1.push(ShaderElement.field_341);
        var1.push(ShaderElement.field_342);
        var1.push(ShaderElement.field_340);
        if (arg0.isEnabled(EffectType.field_541) || arg0.isEnabled(EffectType.field_592) || arg0.isEnabled(EffectType.field_593)) {
            var1.push(ShaderElement.field_343);
        }
        if (!arg0.isEnabled(EffectType.field_541) && arg0.isEnabled(EffectType.field_610)) {
            var1.push(ShaderElement.field_427);
        }
        if (arg0.isEnabled(EffectType.field_608)) {
            var1.push(ShaderElement.field_410);
        }
        if (arg0.isEnabled(EffectType.field_609)) {
            var1.push(ShaderElement.field_411);
        }
        if (arg0.isEnabled(EffectType.field_553)) {
            var1.push(ShaderElement.field_380);
            var1.push(ShaderElement.field_381);
            var1.push(ShaderElement.field_382);
            var1.push(ShaderElement.field_383);
            var1.push(ShaderElement.field_384);
        }
        return var1;
    }
}
