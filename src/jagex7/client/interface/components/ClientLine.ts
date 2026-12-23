// 858 bootstrap.oe (module 539)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { Line } from '../../../game/runetek5/config/iftype/components/Line';

export class ClientLine extends Line {
    drawComponent(j: typeof InterfaceManager, c: typeof Client, b: number, i: number) {
        let d: number, h: number, e: number, g: number;
        if (this.member7442()) {
            d = b;
            h = i + this.getCurrentHeight();
            e = b + this.getCurrentWidth();
            g = i;
        } else {
            d = b;
            h = i;
            e = b + this.getCurrentWidth();
            g = i + this.getCurrentHeight();
        }
        c.rt7Core.member3611.member3773(d, h, e, g, this.member7440(), this.getRGBA(), true);
    }
}
