import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 855 obf: bootstrap.uf.a
// 855 obf: bootstrap.uf
export class class_115 {
    private constructor() {}

    // 855 obf: bootstrap.uf._nk
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _wn(float _wl) {\n';
        var1 += 'const vec4 _wp=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _wq=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _ip=fract(_wl*_wp);\n';
        var1 += 'return _ip-(_ip.xxyz*_wq);\n';
        var1 += '}\n';
        return var1;
    }
}
