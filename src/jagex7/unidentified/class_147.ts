import { ShaderElement, type ShaderConstant } from '../graphics/runetek7/materials/shaders/ShaderElement';

// 822 obf: bootstrap.vr.a
// 822 obf: bootstrap.vr
export class class_147 {
    private constructor() {}

    // 822 obf: bootstrap.vr._nc
    static method_214(): string {
        return '';
    }

    // 822 obf: bootstrap.vr._ng
    static getSource<T>(arg0: T): string {
        return 'precision mediump float;\n\nvarying vec2 _il;\n\nuniform sampler2D _cr;\nuniform sampler2D _ct;\nuniform float _cx;\nuniform float _cy;\n\nconst vec3 _in=vec3(0.2126,0.7152,0.0722);\n\nvoid main(void) {\n	vec4 _io=texture2D(_cr,_il);\n	vec4 _ip=texture2D(_ct,_il);\n	float _iq=0.99*dot(_in,_ip.rgb)+0.01;\n	float _is=_iq*(1.0+(_iq/_cy))/(_iq+1.0);\n	gl_FragColor=_ip*(_is/_iq)+_io*_cx;\n}';
    }

    // 822 obf: bootstrap.vr._ni
    static getShaderConstants<T>(arg0: T): ShaderConstant[] {
        const var1 = new Array<ShaderConstant>(0);
        var1.push(ShaderElement.field_290);
        var1.push(ShaderElement.field_291);
        var1.push(ShaderElement.field_294);
        var1.push(ShaderElement.field_295);
        return var1;
    }
}
