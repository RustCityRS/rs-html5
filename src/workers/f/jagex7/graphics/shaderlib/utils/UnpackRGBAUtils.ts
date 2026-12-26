import type { EffectList } from '../../runetek7/effects/EffectList';
// 858 obf: f.dua.a
// 858 obf: f.dua
export class UnpackRGBAUtils {
    private constructor() {}

    // 858 obf: f.dua._om
    static getSource(arg0?: EffectList): string {
        let var1 = '';
        var1 += 'vec4 _qx(float _qv) {\n';
        var1 += 'const vec4 _qz=vec4(256*256*256,256*256,256,1.0);\n';
        var1 += 'const vec4 _rb=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        var1 += 'vec4 _ir=fract(_qv*_qz);\n';
        var1 += 'return _ir-(_ir.xxyz*_rb);\n';
        var1 += '}\n';
        return var1;
    }
}
