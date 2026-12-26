import type { EffectList } from '../../../effects/EffectList';
// 854 obf: g.epg.a
// 854 obf: g.epg
export class DistanceFog {
    private constructor() {}

    // 854 obf: g.epg._om
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _ws(vec4 _wt, vec4 _wu, float _wo, float _wq) {\n	float _wv=gl_FragCoord.z/gl_FragCoord.w;\n	float _wx=(_wq-_wv)/(_wq-_wo);\n	_wx=1.0-clamp(_wx,0.0,1.0);\n	return vec4(_wt.rgb*(1.0-_wx*_wu.a)+_wu.rgb*(_wx*_wu.a),_wt.a*(1.0-(_wx*(1.0-_wu.a))));\n}\n';
    }
}
