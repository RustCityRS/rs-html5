import { MiniMenuAction } from './MiniMenuAction';

// 822 obf: bootstrap.ud.a
// 822 obf: bootstrap.ud
export class MiniMenuPriority {
    private constructor() {}

    // 822 obf: bootstrap.ud._feh
    static method_3681(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_3682(arg0)) {
                return true;
            }
            if (this.method_3682(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 822 obf: bootstrap.ud._fej
    static method_3682(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.field_3299 ||
            arg0 === MiniMenuAction.field_3267 ||
            arg0 === MiniMenuAction.field_3272 ||
            arg0 === MiniMenuAction.field_3280 ||
            arg0 === MiniMenuAction.field_3278 ||
            arg0 === MiniMenuAction.field_3279 ||
            arg0 === MiniMenuAction.field_1916
        );
    }
}
