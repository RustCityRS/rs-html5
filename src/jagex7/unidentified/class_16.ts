import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 789 obf: bootstrap.bd.a
// 789 obf: bootstrap.bd
export class class_16 {
    private constructor() {}

    // 789 obf: bootstrap.bd._mz
    static method_461(): string {
        return '';
    }

    // 789 obf: bootstrap.bd._nf
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _is;\n\nuniform sampler2D _cx;\nuniform vec2 _dc;\n\nvoid main(void) {\n	vec4 _or=vec4(0.0,0.0,0.0,0.0);\n	_or+=texture2D(_cx,_is-_dc*4.0)*0.05;\n	_or+=texture2D(_cx,_is-_dc*3.0)*0.09;\n	_or+=texture2D(_cx,_is-_dc*2.0)*0.12;\n	_or+=texture2D(_cx,_is-_dc)*0.15;\n	_or+=texture2D(_cx,_is)*0.16;\n	_or+=texture2D(_cx,_is+_dc*1.0)*0.15;\n	_or+=texture2D(_cx,_is+_dc*2.0)*0.12;\n	_or+=texture2D(_cx,_is+_dc*3.0)*0.09;\n	_or+=texture2D(_cx,_is+_dc*4.0)*0.05;\n	gl_FragColor=vec4(_or.rgb,1.0);\n}';
    }

    // 789 obf: bootstrap.bd._ng
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_387);
        var1.push(ShaderElement.field_390);
        return var1;
    }
}
