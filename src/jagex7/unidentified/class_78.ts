import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement } from '../graphics/runetek7/materials/shaders/ShaderElement';
import { class_134 } from './class_134';
import { class_94 } from './class_94';

// 780 obf: bootstrap.btc.a
// 780 obf: bootstrap.btc
export class class_78 {
    private constructor() {}

    // 780 obf: bootstrap.btc._mp
    static method_135(): string {
        {
            return '';
        }
    }

    // 780 obf: bootstrap.btc._mq
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _i;\nuniform float _gr;\nuniform vec4 _gs;//near start,near start _rg, far start, far start distance\nvarying vec2 _im;\n\n';
        var1 += class_94.getSource(arg0);
        var1 += class_134.method_157(arg0);
        var1 +=
            'uniform sampler2D _ct;\nuniform sampler2D _cu;\nuniform sampler2D _dg;\nvoid main(void) {\n	vec4 _nw=texture2D(_ct,_im);\n	vec4 _nx=texture2D(_cu,_im);\n	vec4 _nz=vec4(_im.x*2.0-1.0,_im.y*2.0-1.0,_iu(_dg,_im)*2.0-1.0,1.0);\n	_nz=_i*_nz;\n	_nz.z=-_nz.z/_nz.w;\n   float _ob = _nz.z-_gr;\n   float _od = (_ob-_gs.z)/_gs.w;\n   float _of = (-_ob-_gs.x)/_gs.y;\n   float _og = ( _ob > 0.0) ? _od : _of;\n';
        if (arg0.isEnabled(EffectType.field_293)) {
            var1 += '	gl_FragColor=vec4(_nw.rgb*(1.0-min(_og, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_nw.rgb, _nx.rgb, min(_og, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 780 obf: bootstrap.btc._mu
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_111);
        var1.push(ShaderElement.field_118);
        var1.push(ShaderElement.field_67);
        var1.push(ShaderElement.field_180);
        var1.push(ShaderElement.field_181);
        return var1;
    }
}
