import { MiniMenuAction } from './MiniMenuAction';

// 780 obf: bootstrap.bdq.a
// 780 obf: bootstrap.bdq
export class MiniMenuPriority {
    private constructor() {}

    // 780 obf: bootstrap.bdq._eyv
    static method_3822(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_3823(arg0)) {
                return true;
            }
            if (this.method_3823(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 780 obf: bootstrap.bdq._eyx
    static method_3823(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.field_2247 ||
            arg0 === MiniMenuAction.field_2215 ||
            arg0 === MiniMenuAction.field_2220 ||
            arg0 === MiniMenuAction.field_2228 ||
            arg0 === MiniMenuAction.field_2226 ||
            arg0 === MiniMenuAction.field_2227 ||
            arg0 === MiniMenuAction.field_1743
        );
    }
}
