import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../graphics/runetek7/materials/shaders/ShaderElement';
import { class_41 } from './class_41';
import { class_25 } from './class_25';

// 855 obf: bootstrap.byn.a
// 855 obf: bootstrap.byn
export class class_53 {
    private constructor() {}

    // 855 obf: bootstrap.byn._ni
    static method_357(): string {
        {
            return '';
        }
    }

    // 855 obf: bootstrap.byn._nk
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _i;\nuniform float _he;\nuniform vec4 _hf;//near start,near start _rq, far start, far start distance\nvarying vec2 _ix;\n\n';
        var1 += class_41.getSource(arg0);
        var1 += class_25.method_368(arg0);
        var1 +=
            'uniform sampler2D _cx;\nuniform sampler2D _cy;\nuniform sampler2D _dj;\nvoid main(void) {\n	vec4 _oc=texture2D(_cx,_ix);\n	vec4 _oe=texture2D(_cy,_ix);\n	vec4 _og=vec4(_ix.x*2.0-1.0,_ix.y*2.0-1.0,_jg(_dj,_ix)*2.0-1.0,1.0);\n	_og=_i*_og;\n	_og.z=-_og.z/_og.w;\n   float _oi = _og.z-_he;\n   float _ok = (_oi-_hf.z)/_hf.w;\n   float _ol = (-_oi-_hf.x)/_hf.y;\n   float _om = ( _oi > 0.0) ? _ok : _ol;\n';
        if (arg0.isEnabled(EffectType.field_630)) {
            var1 += '	gl_FragColor=vec4(_oc.rgb*(1.0-min(_om, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_oc.rgb, _oe.rgb, min(_om, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 855 obf: bootstrap.byn._nq
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_219);
        var1.push(ShaderElement.field_226);
        var1.push(ShaderElement.field_175);
        var1.push(ShaderElement.field_288);
        var1.push(ShaderElement.field_289);
        return var1;
    }
}
