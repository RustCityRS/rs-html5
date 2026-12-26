import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 854 obf: bootstrap.btm.a
// 854 obf: bootstrap.btm
export class class_55 {
    private constructor() {}

    // 854 obf: bootstrap.btm._no
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _baf(vec4 _bah, vec4 _baj, float _bac, float _bad) {\n	float _bal=gl_FragCoord.z/gl_FragCoord.w;\n	float _bam=(_bad-_bal)/(_bad-_bac);\n	_bam=1.0-clamp(_bam,0.0,1.0);\n	return vec4(_bah.rgb*(1.0-_bam*_baj.a)+_baj.rgb*(_bam*_baj.a),_bah.a*(1.0-(_bam*(1.0-_baj.a))));\n}\n';
    }
}
