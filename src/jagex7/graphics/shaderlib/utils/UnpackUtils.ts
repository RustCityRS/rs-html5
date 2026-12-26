import type { EffectList } from '../../runetek7/effects/EffectList';
// 858 obf: bootstrap.yw.a
// 858 obf: bootstrap.yw
export class UnpackUtils {
    private constructor() {}

    // 858 obf: bootstrap.yw._nc
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bbb(vec4 _bbc) {\n';
        var1 += '	const vec4 _wp=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bbc,_wp);\n';
        var1 += '}\n';
        var1 += 'vec3 _bbd(float _mg) {\n';
        var1 += '    vec3 _bbf;\n';
        var1 += '    _bbf.r=floor(_mg/256.0/256.0);\n';
        var1 += '    _bbf.g=floor((_mg-_bbf.r*256.0*256.0)/256.0);\n';
        var1 += '    _bbf.b=floor(_mg-_bbf.r*256.0*256.0-_bbf.g*256.0);\n';
        var1 += '    return _bbf/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
