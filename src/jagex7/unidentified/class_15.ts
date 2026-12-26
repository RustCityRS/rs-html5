import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 789 obf: bootstrap.bcz.a
// 789 obf: bootstrap.bcz
export class class_15 {
    private constructor() {}

    // 789 obf: bootstrap.bcz._nf
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _zw(vec4 _zx, vec4 _zy, float _zs, float _zu) {\n	float _baa=gl_FragCoord.z/gl_FragCoord.w;\n	float _bac=(_zu-_baa)/(_zu-_zs);\n	_bac=1.0-clamp(_bac,0.0,1.0);\n	return vec4(_zx.rgb*(1.0-_bac*_zy.a)+_zy.rgb*(_bac*_zy.a),_zx.a*(1.0-(_bac*(1.0-_zy.a))));\n}\n';
    }
}
