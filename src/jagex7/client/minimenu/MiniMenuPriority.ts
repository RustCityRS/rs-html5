import { MiniMenuAction } from './MiniMenuAction';

// 783 obf: bootstrap.cy.a
// 783 obf: bootstrap.cy
export class MiniMenuPriority {
    private constructor() {}

    // 783 obf: bootstrap.cy._eyk
    static method_3724(arg0: number, arg1: number): boolean {
        if (arg1 >= 1e3) {
            return true;
        }
        if (arg1 < 1e3 && arg0 < 1e3) {
            if (this.method_3725(arg0)) {
                return true;
            }
            if (this.method_3725(arg1)) {
                return false;
            }
            return true;
        }
        return false;
    }

    // 783 obf: bootstrap.cy._eym
    static method_3725(arg0: unknown): boolean {
        return (
            arg0 === MiniMenuAction.field_2783 ||
            arg0 === MiniMenuAction.field_2751 ||
            arg0 === MiniMenuAction.field_2756 ||
            arg0 === MiniMenuAction.field_2764 ||
            arg0 === MiniMenuAction.field_2762 ||
            arg0 === MiniMenuAction.field_2763 ||
            arg0 === MiniMenuAction.field_2383
        );
    }
}
