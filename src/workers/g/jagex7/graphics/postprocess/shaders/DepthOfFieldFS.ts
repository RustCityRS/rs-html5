import type { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShadowMapFiltering } from '../../runetek7/materials/shaders/shared/ShadowMapFiltering';
import { UnpackUtils } from '../../shaderlib/utils/UnpackUtils';

// 858 obf: g.fhq.a
// 858 obf: g.fhq
export class DepthOfFieldFS {
    private constructor() {}

    // 858 obf: g.fhq._oi
    static method_5265(): string {
        {
            return '';
        }
    }

    // 858 obf: g.fhq._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _i;\nuniform float _gt;\nuniform vec4 _gv;//near start,near start _baf, far start, far start distance\nvarying vec2 _iw;\n\n';
        var1 += UnpackUtils.getSource(arg0);
        var1 += ShadowMapFiltering.method_5344(arg0);
        var1 +=
            'uniform sampler2D _cs;\nuniform sampler2D _cu;\nuniform sampler2D _dh;\nvoid main(void) {\n	vec4 _sq=texture2D(_cs,_iw);\n	vec4 _sr=texture2D(_cu,_iw);\n	vec4 _so=vec4(_iw.x*2.0-1.0,_iw.y*2.0-1.0,_jh(_dh,_iw)*2.0-1.0,1.0);\n	_so=_i*_so;\n	_so.z=-_so.z/_so.w;\n   float _ss = _so.z-_gt;\n   float _su = (_ss-_gv.z)/_gv.w;\n   float _sv = (-_ss-_gv.x)/_gv.y;\n   float _sx = ( _ss > 0.0) ? _su : _sv;\n';
        if (arg0.isEnabled(EffectType.DEPTH_OF_FIELD)) {
            var1 += '	gl_FragColor=vec4(_sq.rgb*(1.0-min(_sx, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_sq.rgb, _sr.rgb, min(_sx, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 858 obf: g.fhq._oq
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.sColourRemapTex1);
        var1.push(ShaderElement.field_6824);
        var1.push(ShaderElement.field_6909);
        var1.push(ShaderElement.field_6910);
        return var1;
    }
}
