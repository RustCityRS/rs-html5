import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.tj.a
// 822 obf: bootstrap.tj
export class class_136 {
    private constructor() {}

    // 822 obf: bootstrap.tj._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.tj._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform vec2 _cv;\n\nvoid main(void) {\n	vec4 _oi=vec4(0.0,0.0,0.0,0.0);\n	_oi+=texture2D(_cr,_il-_cv*4.0)*0.05;\n	_oi+=texture2D(_cr,_il-_cv*3.0)*0.09;\n	_oi+=texture2D(_cr,_il-_cv*2.0)*0.12;\n	_oi+=texture2D(_cr,_il-_cv)*0.15;\n	_oi+=texture2D(_cr,_il)*0.16;\n	_oi+=texture2D(_cr,_il+_cv*1.0)*0.15;\n	_oi+=texture2D(_cr,_il+_cv*2.0)*0.12;\n	_oi+=texture2D(_cr,_il+_cv*3.0)*0.09;\n	_oi+=texture2D(_cr,_il+_cv*4.0)*0.05;\n	gl_FragColor=vec4(_oi.rgb,1.0);\n}';
    }

    // 822 obf: bootstrap.tj._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_293);
        return var1;
    }
}
