import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 831 obf: f.fts.a
// 831 obf: f.fts
export class ShadowFilterFS {
    private constructor() {}

    // 831 obf: f.fts._oi
    static method_6441(): string {
        return '';
    }

    // 831 obf: f.fts._om
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cs;\nuniform vec4 _ep;\n\nvarying vec2 _iw;\n\nfloat _yt[10];\n\n\nfloat _yu ( float _yv, float _yw, float _yx, float _yz ) {\n	return ( _yw + log( _yv + (_yx * exp(_yz - _yw) ) ) );\n}\n\nvec4 _za() {\n	_yt[0] = 0.0882357;\n	_yt[1] = 0.0957407;\n	_yt[2] = 0.101786;\n	_yt[3] = 0.106026;\n	_yt[4] = 0.108212;\n	_yt[5] = 0.108212;\n	_yt[6] = 0.106026;\n	_yt[7] = 0.101786;\n	_yt[8] = 0.0957407;\n	_yt[9] = 0.0882357;\n\n	float _zc[10];\n\n	for (int _sd = 0; _sd < 10; _sd++) {\n		float _ze = float(_sd) - 4.5;\n		vec2 _zg = vec2(_iw.x + _ze * _ep.x, _iw.y + _ze * _ep.y);\n';
        if (arg0.isEnabled(EffectType.field_8730)) {
            var1 += '		_zc[_sd] = texture2D(_cs, _zg).r;\n';
        } else {
            var1 += '		_zc[_sd] = dot(texture2D(_cs, _zg),_qv);\n';
        }
        var1 +=
            '	}\n\n	float _zh;\n	_zh = _yu(_yt[0], _zc[0], _yt[1], _zc[1]);\n	for (int _sd = 2; _sd < 10; _sd++) {\n		_zh = _yu(1.0, _zh, _yt[_sd], _zc[_sd]);\n	}\n\n	return vec4(_zh, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _za();\n}\n';
        return var1;
    }

    // 831 obf: f.fts._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_8663);
        return var1;
    }
}
