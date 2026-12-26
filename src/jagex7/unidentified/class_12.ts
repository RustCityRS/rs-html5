import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.bdu.a
// 822 obf: bootstrap.bdu
export class class_12 {
    private constructor() {}

    // 822 obf: bootstrap.bdu._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.bdu._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform float _cu;\n\nconst vec3 _in=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _nu=texture2D(_cr,_il);\n	gl_FragColor=_nu*step(_cu,dot(_in,_nu.rgb));\n}';
    }

    // 822 obf: bootstrap.bdu._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_292);
        return var1;
    }
}
