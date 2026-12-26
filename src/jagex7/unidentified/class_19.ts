import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 831 obf: bootstrap.bgl.a
// 831 obf: bootstrap.bgl
export class class_19 {
    private constructor() {}

    // 831 obf: bootstrap.bgl._nv
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bbm(vec4 _bbn) {\n';
        var1 += '	const vec4 _wz=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bbn,_wz);\n';
        var1 += '}\n';
        var1 += 'vec3 _bbp(float _mj) {\n';
        var1 += '    vec3 _bbq;\n';
        var1 += '    _bbq.r=floor(_mj/256.0/256.0);\n';
        var1 += '    _bbq.g=floor((_mj-_bbq.r*256.0*256.0)/256.0);\n';
        var1 += '    _bbq.b=floor(_mj-_bbq.r*256.0*256.0-_bbq.g*256.0);\n';
        var1 += '    return _bbq/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
