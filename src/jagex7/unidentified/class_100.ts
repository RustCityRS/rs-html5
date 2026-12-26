import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.cr.a
// 783 obf: bootstrap.cr
export class class_100 {
    private constructor() {}

    // 783 obf: bootstrap.cr._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.cr._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform float _cz;\n\nconst vec3 _iw=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _od=texture2D(_cw,_iv);\n	gl_FragColor=_od*step(_cz,dot(_iw,_od.rgb));\n}';
    }

    // 783 obf: bootstrap.cr._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_278);
        return var1;
    }
}
