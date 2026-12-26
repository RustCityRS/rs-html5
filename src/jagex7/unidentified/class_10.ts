import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../graphics/runetek7/materials/shaders/ShaderElement';
import { class_79 } from './class_79';
import { class_19 } from './class_19';

// 831 obf: bootstrap.bbw.a
// 831 obf: bootstrap.bbw
export class class_10 {
    private constructor() {}

    // 831 obf: bootstrap.bbw._nj
    static method_347(): string {
        {
            return '';
        }
    }

    // 831 obf: bootstrap.bbw._nv
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _h;\nuniform float _hf;\nuniform vec4 _hg;//near start,near start _ry, far start, far start distance\nvarying vec2 _jd;\n\n';
        var1 += class_19.getSource(arg0);
        var1 += class_79.method_149(arg0);
        var1 +=
            'uniform sampler2D _cv;\nuniform sampler2D _cw;\nuniform sampler2D _dj;\nvoid main(void) {\n	vec4 _on=texture2D(_cv,_jd);\n	vec4 _op=texture2D(_cw,_jd);\n	vec4 _oq=vec4(_jd.x*2.0-1.0,_jd.y*2.0-1.0,_jn(_dj,_jd)*2.0-1.0,1.0);\n	_oq=_h*_oq;\n	_oq.z=-_oq.z/_oq.w;\n   float _os = _oq.z-_hf;\n   float _ot = (_os-_hg.z)/_hg.w;\n   float _ov = (-_os-_hg.x)/_hg.y;\n   float _ox = ( _os > 0.0) ? _ot : _ov;\n';
        if (arg0.isEnabled(EffectType.field_670)) {
            var1 += '	gl_FragColor=vec4(_on.rgb*(1.0-min(_ox, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_on.rgb, _op.rgb, min(_ox, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 831 obf: bootstrap.bbw._oa
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_756);
        var1.push(ShaderElement.field_763);
        var1.push(ShaderElement.field_712);
        var1.push(ShaderElement.field_825);
        var1.push(ShaderElement.field_826);
        return var1;
    }
}
