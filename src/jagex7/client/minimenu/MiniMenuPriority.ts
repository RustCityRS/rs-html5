import { MiniMenuAction } from './MiniMenuAction';

// 858 obf: bootstrap.buu.a
// 858 obf: bootstrap.buu
export class MiniMenuPriority {
    private constructor() {}

    // 858 obf: bootstrap.buu._fat
    static method_2642(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_2643(arg0)) {
                return true;
            }
            if (this.method_2643(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 858 obf: bootstrap.buu._fau
    static method_2643(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.TGT_GROUND ||
            arg0 === MiniMenuAction.TGT_LOC ||
            arg0 === MiniMenuAction.TGT_NPC ||
            arg0 === MiniMenuAction.TGT_OBJ ||
            arg0 === MiniMenuAction.TGT_PLAYER ||
            arg0 === MiniMenuAction.TGT_SELF ||
            arg0 === MiniMenuAction.IF_BUTTONT
        );
    }
}
