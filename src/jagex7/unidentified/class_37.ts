import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 780 obf: bootstrap.bio.a
// 780 obf: bootstrap.bio
export class class_37 {
    private constructor() {}

    // 780 obf: bootstrap.bio._mp
    static method_135(): string {
        return '';
    }

    // 780 obf: bootstrap.bio._mq
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _ct;\nuniform vec4 _em;\n\nvarying vec2 _im;\n\nfloat _bas[10];\n\n\nfloat _bat ( float _bau, float _baw, float _bax, float _bay ) {\n	return ( _baw + log( _bau + (_bax * exp(_bay - _baw) ) ) );\n}\n\nvec4 _bba() {\n	_bas[0] = 0.0882357;\n	_bas[1] = 0.0957407;\n	_bas[2] = 0.101786;\n	_bas[3] = 0.106026;\n	_bas[4] = 0.108212;\n	_bas[5] = 0.108212;\n	_bas[6] = 0.106026;\n	_bas[7] = 0.101786;\n	_bas[8] = 0.0957407;\n	_bas[9] = 0.0882357;\n\n	float _bbb[10];\n\n	for (int _mt = 0; _mt < 10; _mt++) {\n		float _bbd = float(_mt) - 4.5;\n		vec2 _bbf = vec2(_im.x + _bbd * _em.x, _im.y + _bbd * _em.y);\n';
        if (arg0.isEnabled(EffectType.field_306)) {
            var1 += '		_bbb[_mt] = texture2D(_ct, _bbf).r;\n';
        } else {
            var1 += '		_bbb[_mt] = dot(texture2D(_ct, _bbf),_wg);\n';
        }
        var1 +=
            '	}\n\n	float _bbh;\n	_bbh = _bat(_bas[0], _bbb[0], _bas[1], _bbb[1]);\n	for (int _mt = 2; _mt < 10; _mt++) {\n		_bbh = _bat(1.0, _bbh, _bas[_mt], _bbb[_mt]);\n	}\n\n	return vec4(_bbh, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bba();\n}\n';
        return var1;
    }

    // 780 obf: bootstrap.bio._mu
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_110);
        var1.push(ShaderElement.field_142);
        return var1;
    }
}
