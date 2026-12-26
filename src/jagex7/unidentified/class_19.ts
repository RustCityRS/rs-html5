import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 855 obf: bootstrap.bgw.a
// 855 obf: bootstrap.bgw
export class class_19 {
    private constructor() {}

    // 855 obf: bootstrap.bgw._nk
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _zx(vec4 _zy, vec4 _zz, float _zv, float _zw) {\n	float _bab=gl_FragCoord.z/gl_FragCoord.w;\n	float _bac=(_zw-_bab)/(_zw-_zv);\n	_bac=1.0-clamp(_bac,0.0,1.0);\n	return vec4(_zy.rgb*(1.0-_bac*_zz.a)+_zz.rgb*(_bac*_zz.a),_zy.a*(1.0-(_bac*(1.0-_zz.a))));\n}\n';
    }
}
