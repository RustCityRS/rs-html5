import { MiniMenuAction } from './MiniMenuAction';

// 789 obf: bootstrap.bf.a
// 789 obf: bootstrap.bf
export class MiniMenuPriority {
    private constructor() {}

    // 789 obf: bootstrap.bf._fan
    static method_3574(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_3575(arg0)) {
                return true;
            }
            if (this.method_3575(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 789 obf: bootstrap.bf._fap
    static method_3575(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.field_3221 ||
            arg0 === MiniMenuAction.field_3189 ||
            arg0 === MiniMenuAction.field_3194 ||
            arg0 === MiniMenuAction.field_3202 ||
            arg0 === MiniMenuAction.field_3200 ||
            arg0 === MiniMenuAction.field_3201 ||
            arg0 === MiniMenuAction.field_2265
        );
    }
}
