import type { EffectList } from '../../runetek7/effects/EffectList';
// 780 obf: g.fkl.a
// 780 obf: g.fkl
export class UnpackUtils {
    private constructor() {}

    // 780 obf: g.fkl._om
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _yn(vec4 _yp) {\n';
        var1 += '	const vec4 _qv=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_yp,_qv);\n';
        var1 += '}\n';
        var1 += 'vec3 _yq(float _px) {\n';
        var1 += '    vec3 _yr;\n';
        var1 += '    _yr.r=floor(_px/256.0/256.0);\n';
        var1 += '    _yr.g=floor((_px-_yr.r*256.0*256.0)/256.0);\n';
        var1 += '    _yr.b=floor(_px-_yr.r*256.0*256.0-_yr.g*256.0);\n';
        var1 += '    return _yr/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
