import type { EffectList } from '../graphics/runetek7/effects/EffectList';
// 822 obf: bootstrap.blh.a
// 822 obf: bootstrap.blh
export class class_33 {
    private constructor() {}

    // 822 obf: bootstrap.blh._ng
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _vy(float _vx) {\n';
        var1 += 'const vec4 _vz=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _wb=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _ib=fract(_vx*_vz);\n';
        var1 += 'return _ib-(_ib.xxyz*_wb);\n';
        var1 += '}\n';
        return var1;
    }
}
