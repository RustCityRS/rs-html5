import type { EffectList } from '../../runetek7/effects/EffectList';
import { EffectType } from '../../runetek7/effects/EffectType';
import { ShaderElement } from '../../runetek7/materials/shaders/ShaderElement';
import { ShadowMapFiltering } from '../../runetek7/materials/shaders/shared/ShadowMapFiltering';
import { UnpackUtils } from '../../shaderlib/utils/UnpackUtils';

// 783 obf: e.dos.a
// 783 obf: e.dos
export class DepthOfFieldFS {
    private constructor() {}

    // 783 obf: e.dos._oi
    static method_5234(): string {
        {
            return '';
        }
    }

    // 783 obf: e.dos._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform mat4 _g;\nuniform float _hb;\nuniform vec4 _hd;//near start,near start _bav, far start, far start distance\nvarying vec2 _jc;\n\n';
        var1 += UnpackUtils.getSource(arg0);
        var1 += ShadowMapFiltering.method_5238(arg0);
        var1 +=
            'uniform sampler2D _cw;\nuniform sampler2D _cy;\nuniform sampler2D _dj;\nvoid main(void) {\n	vec4 _th=texture2D(_cw,_jc);\n	vec4 _ti=texture2D(_cy,_jc);\n	vec4 _tg=vec4(_jc.x*2.0-1.0,_jc.y*2.0-1.0,_jp(_dj,_jc)*2.0-1.0,1.0);\n	_tg=_g*_tg;\n	_tg.z=-_tg.z/_tg.w;\n   float _tk = _tg.z-_hb;\n   float _tl = (_tk-_hd.z)/_hd.w;\n   float _tn = (-_tk-_hd.x)/_hd.y;\n   float _to = ( _tk > 0.0) ? _tl : _tn;\n';
        if (arg0.isEnabled(EffectType.DEPTH_OF_FIELD)) {
            var1 += '	gl_FragColor=vec4(_th.rgb*(1.0-min(_to, 1.0)), 1.0);\n';
        } else {
            var1 += '	gl_FragColor=vec4(mix(_th.rgb, _ti.rgb, min(_to, 1.0)), 1.0);\n';
        }
        var1 += '}';
        return var1;
    }

    // 783 obf: e.dos._oq
    static getShaderConstants(arg0?: unknown): unknown[] {
        const var1 = new Array<unknown>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.uWobbleTexture);
        var1.push(ShaderElement.sColourRemapTex1);
        var1.push(ShaderElement.field_6901);
        var1.push(ShaderElement.field_6986);
        var1.push(ShaderElement.field_6987);
        return var1;
    }
}
