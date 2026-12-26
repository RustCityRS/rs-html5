import { MiniMenuAction } from './MiniMenuAction';

// 854 obf: bootstrap.jn.a
// 854 obf: bootstrap.jn
export class MiniMenuPriority {
    private constructor() {}

    // 854 obf: bootstrap.jn._fbn
    static method_2299(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_2300(arg0)) {
                return true;
            }
            if (this.method_2300(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 854 obf: bootstrap.jn._fbp
    static method_2300(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.field_2763 ||
            arg0 === MiniMenuAction.field_2730 ||
            arg0 === MiniMenuAction.field_2735 ||
            arg0 === MiniMenuAction.field_2743 ||
            arg0 === MiniMenuAction.field_2741 ||
            arg0 === MiniMenuAction.field_2742 ||
            arg0 === MiniMenuAction.field_2762
        );
    }
}
