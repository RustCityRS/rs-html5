import type { EffectList } from '../../../../effects/EffectList';
import { EffectType } from '../../../../effects/EffectType';
import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 858 obf: bootstrap.dm.a
// 858 obf: bootstrap.dm
export class ShadowFilterFS {
    private constructor() {}

    // 858 obf: bootstrap.dm._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.dm._nc
    static getSource(arg0: EffectList): string {
        let var1 =
            'precision mediump float;\n\nuniform sampler2D _dc;\nuniform vec4 _fb;\n\nvarying vec2 _jf;\n\nfloat _bbh[10];\n\n\nfloat _bbj ( float _bbk, float _bbl, float _bbn, float _bbo ) {\n	return ( _bbl + log( _bbk + (_bbn * exp(_bbo - _bbl) ) ) );\n}\n\nvec4 _bbq() {\n	_bbh[0] = 0.0882357;\n	_bbh[1] = 0.0957407;\n	_bbh[2] = 0.101786;\n	_bbh[3] = 0.106026;\n	_bbh[4] = 0.108212;\n	_bbh[5] = 0.108212;\n	_bbh[6] = 0.106026;\n	_bbh[7] = 0.101786;\n	_bbh[8] = 0.0957407;\n	_bbh[9] = 0.0882357;\n\n	float _bbs[10];\n\n	for (int _nh = 0; _nh < 10; _nh++) {\n		float _bbt = float(_nh) - 4.5;\n		vec2 _bbv = vec2(_jf.x + _bbt * _fb.x, _jf.y + _bbt * _fb.y);\n';
        if (arg0.isEnabled(EffectType.field_219)) {
            var1 += '		_bbs[_nh] = texture2D(_dc, _bbv).r;\n';
        } else {
            var1 += '		_bbs[_nh] = dot(texture2D(_dc, _bbv),_wp);\n';
        }
        var1 +=
            '	}\n\n	float _bbw;\n	_bbw = _bbj(_bbh[0], _bbs[0], _bbh[1], _bbs[1]);\n	for (int _nh = 2; _nh < 10; _nh++) {\n		_bbw = _bbj(1.0, _bbw, _bbh[_nh], _bbs[_nh]);\n	}\n\n	return vec4(_bbw, 0.0, 0.0, 0.0);\n}\n\nvoid main() {\n	gl_FragColor = _bbq();\n}\n';
        return var1;
    }

    // 858 obf: bootstrap.dm._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_152);
        return var1;
    }
}
