import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../graphics/runetek7/materials/shaders/ShaderElement';
import { class_13 } from './class_13';
import { class_73 } from './class_73';

// 822 obf: bootstrap.ug.a
// 822 obf: bootstrap.ug
export class class_142 {
    private constructor() {}

    // 822 obf: bootstrap.ug._nc
    static method_214(): string {
        {
            return '';
        }
    }

    // 822 obf: bootstrap.ug._ng
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _h;\nuniform float _gp;\nuniform vec4 _gr;//near start,near start _rn, far start, far start distance\nvarying vec2 _il;\n\n';
        var1 += class_13.getSource(arg0);
        var1 += class_73.method_270(arg0);
        var1 +=
            'uniform sampler2D _cr;\nuniform sampler2D _ct;\nuniform sampler2D _dd;\nvoid main(void) {\n	vec4 _nx=texture2D(_cr,_il);\n	vec4 _ny=texture2D(_ct,_il);\n	vec4 _nz=vec4(_il.x*2.0-1.0,_il.y*2.0-1.0,_iu(_dd,_il)*2.0-1.0,1.0);\n	_nz=_h*_nz;\n	_nz.z=-_nz.z/_nz.w;\n   float _ob = _nz.z-_gp;\n   float _oc = (_ob-_gr.z)/_gr.w;\n   float _oe = (-_ob-_gr.x)/_gr.y;\n   float _og = ( _ob > 0.0) ? _oc : _oe;\n';
        if (arg0.isEnabled(EffectType.field_129)) {
            var1 += '	gl_FragColor=vec4(_nx.rgb*(1.0-min(_og, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_nx.rgb, _ny.rgb, min(_og, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 822 obf: bootstrap.ug._ni
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        var1.push(ShaderElement.field_298);
        var1.push(ShaderElement.field_247);
        var1.push(ShaderElement.field_360);
        var1.push(ShaderElement.field_361);
        return var1;
    }
}
