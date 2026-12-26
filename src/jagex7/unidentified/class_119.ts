import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 783 obf: bootstrap.ht.a
// 783 obf: bootstrap.ht
export class class_119 {
    private constructor() {}

    // 783 obf: bootstrap.ht._mz
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _zx(vec4 _zy, vec4 _zz, float _zu, float _zv) {\n	float _bab=gl_FragCoord.z/gl_FragCoord.w;\n	float _bad=(_zv-_bab)/(_zv-_zu);\n	_bad=1.0-clamp(_bad,0.0,1.0);\n	return vec4(_zy.rgb*(1.0-_bad*_zz.a)+_zz.rgb*(_bad*_zz.a),_zy.a*(1.0-(_bad*(1.0-_zz.a))));\n}\n';
    }
}
