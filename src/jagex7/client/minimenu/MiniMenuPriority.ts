// 858 bootstrap.buu (module 659)
import { MiniMenuAction, type MenuAction } from './MiniMenuAction';

export class MiniMenuPriority {
    static member9692(c: number, b: number) {
        if (b >= 1000) {
            return true;
        }
        if (b < 1000 && c < 1000) {
            if (this.member9693(c)) {
                return true;
            }
            if (this.member9693(b)) {
                return false;
            }
            return true;
        }
        return false;
    }

    static member9693(b: number | MenuAction) {
        return (
            b === MiniMenuAction.TGT_GROUND ||
            b === MiniMenuAction.TGT_LOC ||
            b === MiniMenuAction.TGT_NPC ||
            b === MiniMenuAction.TGT_OBJ ||
            b === MiniMenuAction.TGT_PLAYER ||
            b === MiniMenuAction.TGT_SELF ||
            b === MiniMenuAction.IF_BUTTONT
        );
    }
}
