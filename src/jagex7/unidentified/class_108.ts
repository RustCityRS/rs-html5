import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 783 obf: bootstrap.ff.a
// 783 obf: bootstrap.ff
export class class_108 {
    private constructor() {}

    // 783 obf: bootstrap.ff._mz
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _wj(float _wh) {\n';
        var1 += 'const vec4 _wl=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _wm=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _il=fract(_wh*_wl);\n';
        var1 += 'return _il-(_il.xxyz*_wm);\n';
        var1 += '}\n';
        return var1;
    }
}
