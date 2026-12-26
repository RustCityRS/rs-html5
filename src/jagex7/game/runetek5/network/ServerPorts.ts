import { ModeWhere } from '../../../constants/ModeWhere';

// 858 obf: bootstrap.js.a
// 858 obf: bootstrap.js
export class ServerPorts_ {
    // 858 obf: bootstrap.js.b
    static readonly #field_4440 = {
        // 858 obf: bootstrap.js._wiv
        field_2013: 0,
        // 858 obf: bootstrap.js._wid
        LOBBY: 1,
        // 858 obf: bootstrap.js._wix
        field_2014: 2
    };

    private constructor() {}

    // 858 obf: bootstrap.js._wiy
    static readonly field_2012: { field_2013: number; LOBBY: number; field_2014: number } = ServerPorts_.#field_4440;

    // 858 obf: bootstrap.js._wiz
    static method_2497(arg0: unknown, arg1: number, arg2: number): number {
        if (arg0 === ModeWhere.LIVE) {
            return 443;
        }
        return 5e4 + arg2;
    }

    // 858 obf: bootstrap.js._wja
    static method_2498(arg0: unknown, arg1: number, arg2: number): number {
        if (arg0 === ModeWhere.LIVE) {
            return 80;
        }
        if (arg1 === ServerPorts_.#field_4440.LOBBY) {
            return 12e3 + arg2;
        }
        return 7e3 + arg2;
    }
}
