// 858 f.egt, g.fkl, bootstrap.yw (module 26)
import type { EffectList } from '../../runetek7/effects/EffectList';

export class UnpackUtils {
    static getSource(_effects: Pick<EffectList, 'isEnabled'>) {
        let c = '';
        c += 'float UnpackRGBAToFloat(vec4 valueToUnpack4) {\n';
        c += '\tconst vec4 bitShifts=vec4(1.0/(256.0*256.0*256.0),1.0/(256.0*256.0),1.0/256.0,1.0);\n';
        c += '\treturn dot(valueToUnpack4,bitShifts);\n';
        c += '}\n';
        c += 'vec3 ColourUnpack(float colour) {\n';
        c += '    vec3 unpackedColour;\n';
        c += '    unpackedColour.r=floor(colour/256.0/256.0);\n';
        c += '    unpackedColour.g=floor((colour-unpackedColour.r*256.0*256.0)/256.0);\n';
        c += '    unpackedColour.b=floor(colour-unpackedColour.r*256.0*256.0-unpackedColour.g*256.0);\n';
        c += '    return unpackedColour/256.0;\n';
        c += '}\n';
        return c;
    }
}
