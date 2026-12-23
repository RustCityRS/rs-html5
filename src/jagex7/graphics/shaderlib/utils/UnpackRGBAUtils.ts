// 858 f.dua, g.exq, bootstrap.bxa (module 31)
import type { EffectList } from '../../runetek7/effects/EffectList';

export class UnpackRGBAUtils {
    static getSource(_effects: Pick<EffectList, 'isEnabled'>) {
        let c = '';
        c += 'vec4 UnpackFloatToRGBA(float valueToUnpack) {\n';
        c += 'const vec4 bitShift=vec4(256*256*256,256*256,256,1.0);\n';
        c += 'const vec4 bitMask=vec4(0,1.0/256.0,1.0/256.0,1.0/256.0);\n';
        c += 'vec4 result=fract(valueToUnpack*bitShift);\n';
        c += 'return result-(result.xxyz*bitMask);\n';
        c += '}\n';
        return c;
    }
}
