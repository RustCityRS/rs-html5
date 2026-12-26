import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 789 obf: bootstrap.bxl.a
// 789 obf: bootstrap.bxl
export class class_109 {
    private constructor() {}

    // 789 obf: bootstrap.bxl._nf
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _wo(float _wm) {\n';
        var1 += 'const vec4 _wp=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _wq=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _ij=fract(_wm*_wp);\n';
        var1 += 'return _ij-(_ij.xxyz*_wq);\n';
        var1 += '}\n';
        return var1;
    }
}
