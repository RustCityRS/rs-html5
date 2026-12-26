import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 822 obf: bootstrap.boz.a
// 822 obf: bootstrap.boz
export class class_45 {
    private constructor() {}

    // 822 obf: bootstrap.boz._ng
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _zi(vec4 _zk, vec4 _zl, float _ze, float _zg) {\n	float _zn=gl_FragCoord.z/gl_FragCoord.w;\n	float _zp=(_zg-_zn)/(_zg-_ze);\n	_zp=1.0-clamp(_zp,0.0,1.0);\n	return vec4(_zk.rgb*(1.0-_zp*_zl.a)+_zl.rgb*(_zp*_zl.a),_zk.a*(1.0-(_zp*(1.0-_zl.a))));\n}\n';
    }
}
