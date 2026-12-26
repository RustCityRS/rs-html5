import { ModeWhere } from '../../../constants/ModeWhere';

// 854 obf: bootstrap.ti.b
// 854 obf: bootstrap.ti
export class ServerPorts_ {
    // 854 obf: bootstrap.ti.a
    static readonly #field_6365 = {
        // 854 obf: bootstrap.ti._wjw
        field_3743: 0,
        // 854 obf: bootstrap.ti._wja
        field_3397: 1,
        // 854 obf: bootstrap.ti._wjx
        field_3744: 2
    };

    private constructor() {}

    // 854 obf: bootstrap.ti._wjy
    static readonly field_3396: { field_3743: number; field_3397: number; field_3744: number } = ServerPorts_.#field_6365;

    // 854 obf: bootstrap.ti._wjz
    static method_2921(arg0: unknown, arg1: number, arg2: number): number {
        if (arg0 === ModeWhere.field_1063) {
            return 443;
        }
        return 5e4 + arg2;
    }

    // 854 obf: bootstrap.ti._wkb
    static method_2920(arg0: unknown, arg1: number, arg2: number): number {
        if (arg0 === ModeWhere.field_1063) {
            return 80;
        }
        if (arg1 === ServerPorts_.#field_6365.field_3397) {
            return 12e3 + arg2;
        }
        return 7e3 + arg2;
    }
}
