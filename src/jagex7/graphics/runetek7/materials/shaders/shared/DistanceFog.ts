import type { EffectList } from '../../../effects/EffectList';
// 858 obf: bootstrap.sr.a
// 858 obf: bootstrap.sr
export class DistanceFog {
    private constructor() {}

    // 858 obf: bootstrap.sr._nc
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _zs(vec4 _zu, vec4 _zw, float _zo, float _zq) {\n	float _zy=gl_FragCoord.z/gl_FragCoord.w;\n	float _zz=(_zq-_zy)/(_zq-_zo);\n	_zz=1.0-clamp(_zz,0.0,1.0);\n	return vec4(_zu.rgb*(1.0-_zz*_zw.a)+_zw.rgb*(_zz*_zw.a),_zu.a*(1.0-(_zz*(1.0-_zw.a))));\n}\n';
    }
}
