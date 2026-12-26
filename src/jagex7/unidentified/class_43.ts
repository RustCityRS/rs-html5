import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 831 obf: bootstrap.bod.a
// 831 obf: bootstrap.bod
export class class_43 {
    private constructor() {}

    // 831 obf: bootstrap.bod._nv
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _bai(vec4 _bak, vec4 _bal, float _bag, float _bah) {\n	float _bam=gl_FragCoord.z/gl_FragCoord.w;\n	float _bao=(_bah-_bam)/(_bah-_bag);\n	_bao=1.0-clamp(_bao,0.0,1.0);\n	return vec4(_bak.rgb*(1.0-_bao*_bal.a)+_bal.rgb*(_bao*_bal.a),_bak.a*(1.0-(_bao*(1.0-_bal.a))));\n}\n';
    }
}
