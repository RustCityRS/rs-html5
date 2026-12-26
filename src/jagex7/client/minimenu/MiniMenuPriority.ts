import { MiniMenuAction } from './MiniMenuAction';

// 855 obf: bootstrap.wm.a
// 855 obf: bootstrap.wm
export class MiniMenuPriority {
    private constructor() {}

    // 855 obf: bootstrap.wm._fas
    static method_1172(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_1173(arg0)) {
                return true;
            }
            if (this.method_1173(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 855 obf: bootstrap.wm._fau
    static method_1173(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.field_1375 ||
            arg0 === MiniMenuAction.field_1341 ||
            arg0 === MiniMenuAction.field_1346 ||
            arg0 === MiniMenuAction.field_1354 ||
            arg0 === MiniMenuAction.field_1352 ||
            arg0 === MiniMenuAction.field_1353 ||
            arg0 === MiniMenuAction.field_1374
        );
    }
}
