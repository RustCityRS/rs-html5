// 858 bootstrap.dz (module 592)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { Rectangle } from '../../../game/runetek5/config/iftype/components/Rectangle';

export class ClientRectangle extends Rectangle {
    drawComponent(h: typeof InterfaceManager, c: typeof Client, b: number, g: number) {
        const rgba = this.getRGBA();
        const d = (rgba & 255) === 255;
        if (this.member7352()) {
            c.rt7Core.guiManager.member3767(b, g, this.getCurrentWidth(), this.getCurrentHeight(), rgba, d);
        } else {
            c.rt7Core.guiManager.member3771(b, g, this.getCurrentWidth(), this.getCurrentHeight(), 1, rgba, d);
        }
    }
}
