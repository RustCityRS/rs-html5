import type { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShadowMapFiltering } from '../../runetek7/materials/shaders/shared/ShadowMapFiltering';
import { UnpackUtils } from '../../shaderlib/utils/UnpackUtils';

// 858 obf: bootstrap.bfe.a
// 858 obf: bootstrap.bfe
export class DepthOfFieldFS {
    private constructor() {}

    // 858 obf: bootstrap.bfe._mz
    static method_86(): string {
        {
            return '';
        }
    }

    // 858 obf: bootstrap.bfe._nc
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _g;\nuniform float _hi;\nuniform vec4 _hj;//near start,near start _rt, far start, far start distance\nvarying vec2 _jf;\n\n';
        var1 += UnpackUtils.getSource(arg0);
        var1 += ShadowMapFiltering.method_129(arg0);
        var1 +=
            'uniform sampler2D _dc;\nuniform sampler2D _de;\nuniform sampler2D _dq;\nvoid main(void) {\n	vec4 _oh=texture2D(_dc,_jf);\n	vec4 _oj=texture2D(_de,_jf);\n	vec4 _ol=vec4(_jf.x*2.0-1.0,_jf.y*2.0-1.0,_jo(_dq,_jf)*2.0-1.0,1.0);\n	_ol=_g*_ol;\n	_ol.z=-_ol.z/_ol.w;\n   float _om = _ol.z-_hi;\n   float _oo = (_om-_hj.z)/_hj.w;\n   float _oq = (-_om-_hj.x)/_hj.y;\n   float _os = ( _om > 0.0) ? _oo : _oq;\n';
        if (arg0.isEnabled(EffectType.DEPTH_OF_FIELD)) {
            var1 += '	gl_FragColor=vec4(_oh.rgb*(1.0-min(_os, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_oh.rgb, _oj.rgb, min(_os, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: bootstrap.bfe._ng
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.sColourRemapTex1);
        var1.push(ShaderElement.field_101);
        var1.push(ShaderElement.field_186);
        var1.push(ShaderElement.field_187);
        return var1;
    }
}
