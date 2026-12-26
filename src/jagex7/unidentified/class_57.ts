import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bsg.a
// 822 obf: bootstrap.bsg
export class class_57 {
    private constructor() {}

    // 822 obf: bootstrap.bsg._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bsg._ng
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cr;\nuniform vec4 _em;\n\nvarying vec2 _il;\n\nfloat _bat[10];\n\n\nfloat _bau ( float _bav, float _baw, float _bay, float _baz ) {\n	return ( _baw + log( _bav + (_bay * exp(_baz - _baw) ) ) );\n}\n\nvec4 _bba() {\n	_bat[0] = 0.0882357;\n	_bat[1] = 0.0957407;\n	_bat[2] = 0.101786;\n	_bat[3] = 0.106026;\n	_bat[4] = 0.108212;\n	_bat[5] = 0.108212;\n	_bat[6] = 0.106026;\n	_bat[7] = 0.101786;\n	_bat[8] = 0.0957407;\n	_bat[9] = 0.0882357;\n\n	float _bbb[10];\n\n	for (int _mu = 0; _mu < 10; _mu++) {\n		float _bbc = float(_mu) - 4.5;\n		vec2 _bbe = vec2(_il.x + _bbc * _em.x, _il.y + _bbc * _em.y);\n';
        if (arg0.isEnabled(EffectType.field_142)) {
            var1 += '		_bbb[_mu] = texture2D(_cr, _bbe).r;\n';
        } else {
            var1 += '		_bbb[_mu] = dot(texture2D(_cr, _bbe),_wh);\n';
        }
        var1 +=
            '	}\n\n	float _bbf;\n	_bbf = _bau(_bat[0], _bbb[0], _bat[1], _bbb[1]);\n	for (int _mu = 2; _mu < 10; _mu++) {\n		_bbf = _bau(1.0, _bbf, _bat[_mu], _bbb[_mu]);\n	}\n\n	return vec4(_bbf, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bba();\n}\n';
        return var1;
    }

    // 822 obf: bootstrap.bsg._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_322);
        return var1;
    }
}
