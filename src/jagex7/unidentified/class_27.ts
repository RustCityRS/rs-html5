import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../graphics/runetek7/materials/shaders/ShaderElement';
import { class_178 } from './class_178';
import { class_90 } from './class_90';

// 789 obf: bootstrap.bfj.a
// 789 obf: bootstrap.bfj
export class class_27 {
    private constructor() {}

    // 789 obf: bootstrap.bfj._mz
    static method_461(): string {
        {
            return '';
        }
    }

    // 789 obf: bootstrap.bfj._nf
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _i;\nuniform float _gx;\nuniform vec4 _gz;//near start,near start _rw, far start, far start distance\nvarying vec2 _is;\n\n';
        var1 += class_178.getSource(arg0);
        var1 += class_90.method_468(arg0);
        var1 +=
            'uniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform sampler2D _dk;\nvoid main(void) {\n	vec4 _og=texture2D(_cx,_is);\n	vec4 _oh=texture2D(_cy,_is);\n	vec4 _oj=vec4(_is.x*2.0-1.0,_is.y*2.0-1.0,_jb(_dk,_is)*2.0-1.0,1.0);\n	_oj=_i*_oj;\n	_oj.z=-_oj.z/_oj.w;\n   float _ok = _oj.z-_gx;\n   float _om = (_ok-_gz.z)/_gz.w;\n   float _oo = (-_ok-_gz.x)/_gz.y;\n   float _op = ( _ok > 0.0) ? _om : _oo;\n';
        if (arg0.isEnabled(EffectType.field_600)) {
            var1 += '	gl_FragColor=vec4(_og.rgb*(1.0-min(_op, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_og.rgb, _oh.rgb, min(_op, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 789 obf: bootstrap.bfj._ng
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_388);
        var1.push(ShaderElement.field_395);
        var1.push(ShaderElement.field_344);
        var1.push(ShaderElement.field_457);
        var1.push(ShaderElement.field_458);
        return var1;
    }
}
