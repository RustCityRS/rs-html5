import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 855 obf: bootstrap.bxa.a
// 855 obf: bootstrap.bxa
export class class_51 {
    private constructor() {}

    // 855 obf: bootstrap.bxa._ni
    static method_357(): string {
        return '';
    }

    // 855 obf: bootstrap.bxa._nk
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cx;\nuniform vec4 _ex;\n\nvarying vec2 _ix;\n\nfloat _bbh[10];\n\n\nfloat _bbj ( float _bbl, float _bbm, float _bbn, float _bbo ) {\n	return ( _bbm + log( _bbl + (_bbn * exp(_bbo - _bbm) ) ) );\n}\n\nvec4 _bbq() {\n	_bbh[0] = 0.0882357;\n	_bbh[1] = 0.0957407;\n	_bbh[2] = 0.101786;\n	_bbh[3] = 0.106026;\n	_bbh[4] = 0.108212;\n	_bbh[5] = 0.108212;\n	_bbh[6] = 0.106026;\n	_bbh[7] = 0.101786;\n	_bbh[8] = 0.0957407;\n	_bbh[9] = 0.0882357;\n\n	float _bbr[10];\n\n	for (int _nd = 0; _nd < 10; _nd++) {\n		float _bbs = float(_nd) - 4.5;\n		vec2 _bbt = vec2(_ix.x + _bbs * _ex.x, _ix.y + _bbs * _ex.y);\n';
        if (arg0.isEnabled(EffectType.field_643)) {
            var1 += '		_bbr[_nd] = texture2D(_cx, _bbt).r;\n';
        } else {
            var1 += '		_bbr[_nd] = dot(texture2D(_cx, _bbt),_ww);\n';
        }
        var1 +=
            '	}\n\n	float _bbu;\n	_bbu = _bbj(_bbh[0], _bbr[0], _bbh[1], _bbr[1]);\n	for (int _nd = 2; _nd < 10; _nd++) {\n		_bbu = _bbj(1.0, _bbu, _bbh[_nd], _bbr[_nd]);\n	}\n\n	return vec4(_bbu, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bbq();\n}\n';
        return var1;
    }

    // 855 obf: bootstrap.bxa._nq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_218);
        var1.push(ShaderElement.field_250);
        return var1;
    }
}
