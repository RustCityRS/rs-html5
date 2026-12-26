import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../graphics/runetek7/materials/shaders/ShaderElement';
import { class_57 } from './class_57';
import { class_7 } from './class_7';

// 854 obf: bootstrap.btd.a
// 854 obf: bootstrap.btd
export class class_53 {
    private constructor() {}

    // 854 obf: bootstrap.btd._nk
    static method_241(): string {
        {
            return '';
        }
    }

    // 854 obf: bootstrap.btd._no
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _i;\nuniform float _gy;\nuniform vec4 _gz;//near start,near start _rx, far start, far start distance\nvarying vec2 _iu;\n\n';
        var1 += class_57.getSource(arg0);
        var1 += class_7.method_242(arg0);
        var1 +=
            'uniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform sampler2D _dg;\nvoid main(void) {\n	vec4 _oe=texture2D(_cs,_iu);\n	vec4 _of=texture2D(_cu,_iu);\n	vec4 _og=vec4(_iu.x*2.0-1.0,_iu.y*2.0-1.0,_jc(_dg,_iu)*2.0-1.0,1.0);\n	_og=_i*_og;\n	_og.z=-_og.z/_og.w;\n   float _oi = _og.z-_gy;\n   float _oj = (_oi-_gz.z)/_gz.w;\n   float _ol = (-_oi-_gz.x)/_gz.y;\n   float _om = ( _oi > 0.0) ? _oj : _ol;\n';
        if (arg0.isEnabled(EffectType.field_312)) {
            var1 += '	gl_FragColor=vec4(_oe.rgb*(1.0-min(_om, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_oe.rgb, _of.rgb, min(_om, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 854 obf: bootstrap.btd._nq
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_149);
        var1.push(ShaderElement.field_156);
        var1.push(ShaderElement.field_105);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_219);
        return var1;
    }
}
