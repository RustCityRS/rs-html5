import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 854 obf: bootstrap.bud.a
// 854 obf: bootstrap.bud
export class class_57 {
    private constructor() {}

    // 854 obf: bootstrap.bud._no
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'float _bbm(vec4 _bbn) {\n';
        var1 += '	const vec4 _wz=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        var1 += '	return dot(_bbn,_wz);\n';
        var1 += '}\n';
        var1 += 'vec3 _bbo(float _lx) {\n';
        var1 += '    vec3 _bbp;\n';
        var1 += '    _bbp.r=floor(_lx/256.0/256.0);\n';
        var1 += '    _bbp.g=floor((_lx-_bbp.r*256.0*256.0)/256.0);\n';
        var1 += '    _bbp.b=floor(_lx-_bbp.r*256.0*256.0-_bbp.g*256.0);\n';
        var1 += '    return _bbp/256.0;\n';
        var1 += '}\n';
        return var1;
    }
}
