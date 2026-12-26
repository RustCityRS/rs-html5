import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../graphics/runetek7/materials/shaders/ShaderElement';
import { class_91 } from './class_91';
import { class_27 } from './class_27';

// 783 obf: bootstrap.brz.a
// 783 obf: bootstrap.brz
export class class_64 {
    private constructor() {}

    // 783 obf: bootstrap.brz._mw
    static method_201(): string {
        {
            return '';
        }
    }

    // 783 obf: bootstrap.brz._mz
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _j;\nuniform float _gv;\nuniform vec4 _gx;//near start,near start _ru, far start, far start distance\nvarying vec2 _iv;\n\n';
        var1 += class_27.getSource(arg0);
        var1 += class_91.method_666(arg0);
        var1 +=
            'uniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform sampler2D _dn;\nvoid main(void) {\n	vec4 _of=texture2D(_cw,_iv);\n	vec4 _og=texture2D(_cy,_iv);\n	vec4 _oi=vec4(_iv.x*2.0-1.0,_iv.y*2.0-1.0,_jd(_dn,_iv)*2.0-1.0,1.0);\n	_oi=_j*_oi;\n	_oi.z=-_oi.z/_oi.w;\n   float _ok = _oi.z-_gv;\n   float _ol = (_ok-_gx.z)/_gx.w;\n   float _on = (-_ok-_gx.x)/_gx.y;\n   float _oo = ( _ok > 0.0) ? _ol : _on;\n';
        if (arg0.isEnabled(EffectType.field_403)) {
            var1 += '	gl_FragColor=vec4(_of.rgb*(1.0-min(_oo, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_of.rgb, _og.rgb, min(_oo, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: bootstrap.brz._nf
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_277);
        var1.push(ShaderElement.field_284);
        var1.push(ShaderElement.field_233);
        var1.push(ShaderElement.field_346);
        var1.push(ShaderElement.field_347);
        return var1;
    }
}
