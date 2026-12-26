import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 789 obf: bootstrap.yi.a
// 789 obf: bootstrap.yi
export class class_178 {
    private constructor() {}

    // 789 obf: bootstrap.yi._nf
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bbe(vec4 _bbg) {\n';
        var1 += '	const vec4 _wx=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bbg,_wx);\n';
        var1 += '}\n';
        var1 += 'vec3 _bbh(float _lx) {\n';
        var1 += '    vec3 _bbj;\n';
        var1 += '    _bbj.r=floor(_lx/256.0/256.0);\n';
        var1 += '    _bbj.g=floor((_lx-_bbj.r*256.0*256.0)/256.0);\n';
        var1 += '    _bbj.b=floor(_lx-_bbj.r*256.0*256.0-_bbj.g*256.0);\n';
        var1 += '    return _bbj/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
