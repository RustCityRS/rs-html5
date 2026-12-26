import { ShaderElement, type ShaderConstant } from '../../runetek7/materials/shaders/ShaderElement';

// 858 obf: bootstrap.bap.a
// 858 obf: bootstrap.bap
export class BrightPassFS {
    private constructor() {}

    // 858 obf: bootstrap.bap._mz
    static method_86(): string {
        return '';
    }

    // 858 obf: bootstrap.bap._nc
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _jf;\n\nuniform sampler2D _dc;\nuniform float _dg;\n\nconst vec3 _jh=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _of=texture2D(_dc,_jf);\n	gl_FragColor=_of*step(_dg,dot(_jh,_of.rgb));\n}';
    }

    // 858 obf: bootstrap.bap._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.uColorTexture);
        var1.push(ShaderElement.field_129);
        return var1;
    }
}
