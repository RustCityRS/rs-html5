import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.bpg.a
// 783 obf: bootstrap.bpg
export class class_56 {
    private constructor() {}

    // 783 obf: bootstrap.bpg._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.bpg._mz
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cw;\nuniform vec4 _et;\n\nvarying vec2 _iv;\n\nfloat _bbk[10];\n\n\nfloat _bbl ( float _bbn, float _bbo, float _bbp, float _bbq ) {\n	return ( _bbo + log( _bbn + (_bbp * exp(_bbq - _bbo) ) ) );\n}\n\nvec4 _bbs() {\n	_bbk[0] = 0.0882357;\n	_bbk[1] = 0.0957407;\n	_bbk[2] = 0.101786;\n	_bbk[3] = 0.106026;\n	_bbk[4] = 0.108212;\n	_bbk[5] = 0.108212;\n	_bbk[6] = 0.106026;\n	_bbk[7] = 0.101786;\n	_bbk[8] = 0.0957407;\n	_bbk[9] = 0.0882357;\n\n	float _bbt[10];\n\n	for (int _nf = 0; _nf < 10; _nf++) {\n		float _bbu = float(_nf) - 4.5;\n		vec2 _bbv = vec2(_iv.x + _bbu * _et.x, _iv.y + _bbu * _et.y);\n';
        if (arg0.isEnabled(EffectType.field_415)) {
            var1 += '		_bbt[_nf] = texture2D(_cw, _bbv).r;\n';
        } else {
            var1 += '		_bbt[_nf] = dot(texture2D(_cw, _bbv),_wr);\n';
        }
        var1 +=
            '	}\n\n	float _bbw;\n	_bbw = _bbl(_bbk[0], _bbt[0], _bbk[1], _bbt[1]);\n	for (int _nf = 2; _nf < 10; _nf++) {\n		_bbw = _bbl(1.0, _bbw, _bbk[_nf], _bbt[_nf]);\n	}\n\n	return vec4(_bbw, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bbs();\n}\n';
        return var1;
    }

    // 783 obf: bootstrap.bpg._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_308);
        return var1;
    }
}
