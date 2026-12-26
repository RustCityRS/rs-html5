import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bgx.a
// 789 obf: bootstrap.bgx
export class class_34 {
    private constructor() {}

    // 789 obf: bootstrap.bgx._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bgx._nf
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cx;\nuniform vec4 _eu;\n\nvarying vec2 _is;\n\nfloat _bbk[10];\n\n\nfloat _bbm ( float _bbn, float _bbo, float _bbp, float _bbq ) {\n	return ( _bbo + log( _bbn + (_bbp * exp(_bbq - _bbo) ) ) );\n}\n\nvec4 _bbs() {\n	_bbk[0] = 0.0882357;\n	_bbk[1] = 0.0957407;\n	_bbk[2] = 0.101786;\n	_bbk[3] = 0.106026;\n	_bbk[4] = 0.108212;\n	_bbk[5] = 0.108212;\n	_bbk[6] = 0.106026;\n	_bbk[7] = 0.101786;\n	_bbk[8] = 0.0957407;\n	_bbk[9] = 0.0882357;\n\n	float _bbu[10];\n\n	for (int _nb = 0; _nb < 10; _nb++) {\n		float _bbw = float(_nb) - 4.5;\n		vec2 _bbx = vec2(_is.x + _bbw * _eu.x, _is.y + _bbw * _eu.y);\n';
        if (arg0.isEnabled(EffectType.field_612)) {
            var1 += '		_bbu[_nb] = texture2D(_cx, _bbx).r;\n';
        } else {
            var1 += '		_bbu[_nb] = dot(texture2D(_cx, _bbx),_wx);\n';
        }
        var1 +=
            '	}\n\n	float _bbz;\n	_bbz = _bbm(_bbk[0], _bbu[0], _bbk[1], _bbu[1]);\n	for (int _nb = 2; _nb < 10; _nb++) {\n		_bbz = _bbm(1.0, _bbz, _bbk[_nb], _bbu[_nb]);\n	}\n\n	return vec4(_bbz, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bbs();\n}\n';
        return var1;
    }

    // 789 obf: bootstrap.bgx._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_419);
        return var1;
    }
}
