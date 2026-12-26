import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 783 obf: bootstrap.sv.a
// 783 obf: bootstrap.sv
export class class_147 {
    private constructor() {}

    // 783 obf: bootstrap.sv._mw
    static method_201(): string {
        return '';
    }

    // 783 obf: bootstrap.sv._mz
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _iv;\n\nuniform sampler2D _cw;\nuniform vec2 _db;\n\nvoid main(void) {\n	vec4 _or=vec4(0.0,0.0,0.0,0.0);\n	_or+=texture2D(_cw,_iv-_db*4.0)*0.05;\n	_or+=texture2D(_cw,_iv-_db*3.0)*0.09;\n	_or+=texture2D(_cw,_iv-_db*2.0)*0.12;\n	_or+=texture2D(_cw,_iv-_db)*0.15;\n	_or+=texture2D(_cw,_iv)*0.16;\n	_or+=texture2D(_cw,_iv+_db*1.0)*0.15;\n	_or+=texture2D(_cw,_iv+_db*2.0)*0.12;\n	_or+=texture2D(_cw,_iv+_db*3.0)*0.09;\n	_or+=texture2D(_cw,_iv+_db*4.0)*0.05;\n	gl_FragColor=vec4(_or.rgb,1.0);\n}';
    }

    // 783 obf: bootstrap.sv._nf
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_276);
        var1.push(ShaderElement.field_279);
        return var1;
    }
}
