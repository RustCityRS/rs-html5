import { MiniMenuAction } from './MiniMenuAction';

// 831 obf: bootstrap.byp.a
// 831 obf: bootstrap.byp
export class MiniMenuPriority {
    private constructor() {}

    // 831 obf: bootstrap.byp._fen
    static method_3557(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_3558(arg0)) {
                return true;
            }
            if (this.method_3558(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 831 obf: bootstrap.byp._fep
    static method_3558(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.field_331 ||
            arg0 === MiniMenuAction.field_298 ||
            arg0 === MiniMenuAction.field_303 ||
            arg0 === MiniMenuAction.field_311 ||
            arg0 === MiniMenuAction.field_309 ||
            arg0 === MiniMenuAction.field_310 ||
            arg0 === MiniMenuAction.field_330
        );
    }
}
