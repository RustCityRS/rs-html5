import { ModeWhere } from '../../../constants/ModeWhere';

// 855 obf: bootstrap.lz.b
// 855 obf: bootstrap.lz
export class ServerPorts_ {
    // 855 obf: bootstrap.lz.a
    static readonly #field_6542 = {
        // 855 obf: bootstrap.lz._wjk
        field_3929: 0,
        // 855 obf: bootstrap.lz._wio
        field_785: 1,
        // 855 obf: bootstrap.lz._wjm
        field_3930: 2
    };

    private constructor() {}

    // 855 obf: bootstrap.lz._wjn
    static readonly field_3928: { field_3929: number; field_785: number; field_3930: number } = ServerPorts_.#field_6542;

    // 855 obf: bootstrap.lz._wjo
    static method_3799(arg0: unknown, arg1: number, arg2: number): number {
        if (arg0 === ModeWhere.field_1122) {
            return 443;
        }
        return 5e4 + arg2;
    }

    // 855 obf: bootstrap.lz._wjq
    static method_3800(arg0: unknown, arg1: number, arg2: number): number {
        if (arg0 === ModeWhere.field_1122) {
            return 80;
        }
        if (arg1 === ServerPorts_.#field_6542.field_785) {
            return 12e3 + arg2;
        }
        return 7e3 + arg2;
    }
}
