import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 789 obf: e.dly.a
// 789 obf: e.dly
export class ShadowFilterFS {
    private constructor() {}

    // 789 obf: e.dly._oi
    static method_5317(): string {
        return '';
    }

    // 789 obf: e.dly._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cw;\nuniform vec4 _ex;\n\nvarying vec2 _jc;\n\nfloat _zj[10];\n\n\nfloat _zl ( float _zn, float _zo, float _zp, float _zr ) {\n	return ( _zo + log( _zn + (_zp * exp(_zr - _zo) ) ) );\n}\n\nvec4 _zt() {\n	_zj[0] = 0.0882357;\n	_zj[1] = 0.0957407;\n	_zj[2] = 0.101786;\n	_zj[3] = 0.106026;\n	_zj[4] = 0.108212;\n	_zj[5] = 0.108212;\n	_zj[6] = 0.106026;\n	_zj[7] = 0.101786;\n	_zj[8] = 0.0957407;\n	_zj[9] = 0.0882357;\n\n	float _zv[10];\n\n	for (int _su = 0; _su < 10; _su++) {\n		float _zw = float(_su) - 4.5;\n		vec2 _zy = vec2(_jc.x + _zw * _ex.x, _jc.y + _zw * _ex.y);\n';
        if (arg0.isEnabled(EffectType.field_6999)) {
            var1 += '		_zv[_su] = texture2D(_cw, _zy).r;\n';
        } else {
            var1 += '		_zv[_su] = dot(texture2D(_cw, _zy),_ri);\n';
        }
        var1 +=
            '	}\n\n	float _zz;\n	_zz = _zl(_zj[0], _zv[0], _zj[1], _zv[1]);\n	for (int _su = 2; _su < 10; _su++) {\n		_zz = _zl(1.0, _zz, _zj[_su], _zv[_su]);\n	}\n\n	return vec4(_zz, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _zt();\n}\n';
        return var1;
    }

    // 789 obf: e.dly._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_7066);
        return var1;
    }
}
