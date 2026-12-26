import type { EffectList } from '../graphics/runetek7/effects/EffectList';
import { EffectType } from '../graphics/runetek7/effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 831 obf: bootstrap.buz.a
// 831 obf: bootstrap.buz
export class class_61 {
    private constructor() {}

    // 831 obf: bootstrap.buz._nj
    static method_347(): string {
        return '';
    }

    // 831 obf: bootstrap.buz._nv
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _cv;\nuniform vec4 _ev;\n\nvarying vec2 _jd;\n\nfloat _bbs[10];\n\n\nfloat _bbt ( float _bbu, float _bbw, float _bby, float _bbz ) {\n	return ( _bbw + log( _bbu + (_bby * exp(_bbz - _bbw) ) ) );\n}\n\nvec4 _bcb() {\n	_bbs[0] = 0.0882357;\n	_bbs[1] = 0.0957407;\n	_bbs[2] = 0.101786;\n	_bbs[3] = 0.106026;\n	_bbs[4] = 0.108212;\n	_bbs[5] = 0.108212;\n	_bbs[6] = 0.106026;\n	_bbs[7] = 0.101786;\n	_bbs[8] = 0.0957407;\n	_bbs[9] = 0.0882357;\n\n	float _bcc[10];\n\n	for (int _nl = 0; _nl < 10; _nl++) {\n		float _bcd = float(_nl) - 4.5;\n		vec2 _bce = vec2(_jd.x + _bcd * _ev.x, _jd.y + _bcd * _ev.y);\n';
        if (arg0.isEnabled(EffectType.field_682)) {
            var1 += '		_bcc[_nl] = texture2D(_cv, _bce).r;\n';
        } else {
            var1 += '		_bcc[_nl] = dot(texture2D(_cv, _bce),_wz);\n';
        }
        var1 +=
            '	}\n\n	float _bcg;\n	_bcg = _bbt(_bbs[0], _bcc[0], _bbs[1], _bcc[1]);\n	for (int _nl = 2; _nl < 10; _nl++) {\n		_bcg = _bbt(1.0, _bcg, _bbs[_nl], _bcc[_nl]);\n	}\n\n	return vec4(_bcg, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bcb();\n}\n';
        return var1;
    }

    // 831 obf: bootstrap.buz._oa
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_755);
        var1.push(ShaderElement.field_787);
        return var1;
    }
}
