import type { EffectList } from '../../../effects/EffectList';
// 780 obf: e.dxz.a
// 780 obf: e.dxz
export class DistanceFog {
    private constructor() {}

    // 780 obf: e.dxz._om
    static getSource(arg0?: EffectList): string {
        return '\nvec4 _xk(vec4 _xm, vec4 _xo, float _xh, float _xi) {\n	float _xp=gl_FragCoord.z/gl_FragCoord.w;\n	float _xr=(_xi-_xp)/(_xi-_xh);\n	_xr=1.0-clamp(_xr,0.0,1.0);\n	return vec4(_xm.rgb*(1.0-_xr*_xo.a)+_xo.rgb*(_xr*_xo.a),_xm.a*(1.0-(_xr*(1.0-_xo.a))));\n}\n';
    }
}
