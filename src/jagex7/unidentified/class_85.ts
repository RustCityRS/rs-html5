import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 854 obf: bootstrap.dn.a
// 854 obf: bootstrap.dn
export class class_85 {
    private constructor() {}

    // 854 obf: bootstrap.dn._nk
    static method_241(): string {
        return '';
    }

    // 854 obf: bootstrap.dn._no
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cs;\nuniform vec4 _eq;\n\nvarying vec2 _iu;\n\nfloat _bbr[10];\n\n\nfloat _bbt ( float _bbu, float _bbv, float _bbx, float _bbz ) {\n	return ( _bbv + log( _bbu + (_bbx * exp(_bbz - _bbv) ) ) );\n}\n\nvec4 _bca() {\n	_bbr[0] = 0.0882357;\n	_bbr[1] = 0.0957407;\n	_bbr[2] = 0.101786;\n	_bbr[3] = 0.106026;\n	_bbr[4] = 0.108212;\n	_bbr[5] = 0.108212;\n	_bbr[6] = 0.106026;\n	_bbr[7] = 0.101786;\n	_bbr[8] = 0.0957407;\n	_bbr[9] = 0.0882357;\n\n	float _bcc[10];\n\n	for (int _nb = 0; _nb < 10; _nb++) {\n		float _bce = float(_nb) - 4.5;\n		vec2 _bcg = vec2(_iu.x + _bce * _eq.x, _iu.y + _bce * _eq.y);\n';
        if (arg0.isEnabled(EffectType.field_324)) {
            var1 += '		_bcc[_nb] = texture2D(_cs, _bcg).r;\n';
        } else {
            var1 += '		_bcc[_nb] = dot(texture2D(_cs, _bcg),_wz);\n';
        }
        var1 +=
            '	}\n\n	float _bci;\n	_bci = _bbt(_bbr[0], _bcc[0], _bbr[1], _bcc[1]);\n	for (int _nb = 2; _nb < 10; _nb++) {\n		_bci = _bbt(1.0, _bci, _bbr[_nb], _bcc[_nb]);\n	}\n\n	return vec4(_bci, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bca();\n}\n';
        return var1;
    }

    // 854 obf: bootstrap.dn._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_148);
        var1.push(ShaderElement.field_180);
        return var1;
    }
}
