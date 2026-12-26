import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 780 obf: bootstrap.bjm.a
// 780 obf: bootstrap.bjm
export class class_41 {
    private constructor() {}

    // 780 obf: bootstrap.bjm._mq
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _zi(vec4 _zk, vec4 _zm, float _zg, float _zh) {\n	float _zn=gl_FragCoord.z/gl_FragCoord.w;\n	float _zp=(_zh-_zn)/(_zh-_zg);\n	_zp=1.0-clamp(_zp,0.0,1.0);\n	return vec4(_zk.rgb*(1.0-_zp*_zm.a)+_zm.rgb*(_zp*_zm.a),_zk.a*(1.0-(_zp*(1.0-_zm.a))));\n}\n';
    }
}
