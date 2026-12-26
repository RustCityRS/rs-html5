import { ShaderElement, type ShaderConstant } from '../../ShaderElement';

// 831 obf: d.dzt.a
// 831 obf: d.dzt
export class MapColourVS {
    private constructor() {}

    // 831 obf: d.dzt._oi
    static method_5448(): string {
        return '';
    }

    // 831 obf: d.dzt._om
    static getSource<T>(arg0: T): string {
        let var1 = '';
        var1 += 'attribute vec3 _he;\n';
        var1 += 'attribute vec4 _hg;\n';
        var1 += 'uniform mat4 _b;\n';
        var1 += 'varying vec4 _jn;\n';
        var1 += 'void main(void) {\n';
        var1 += 'gl_Position=_b*vec4(_he,1);\n';
        var1 += '_jn=_hg/255.0;\n';
        var1 += '}';
        return var1;
    }

    // 831 obf: d.dzt._oq
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.aVertexPosition);
        var1.push(ShaderElement.field_7371);
        var1.push(ShaderElement.uProjectionMatrix);
        return var1;
    }
}
