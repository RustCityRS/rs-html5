// 858 bootstrap.dz (module 592)
import { Rectangle } from '../../../game/runetek5/config/iftype/components/Rectangle';
export class ClientRectangle extends Rectangle {
    constructor(e, d, m, n, g, h, i, b, k, c, j) {
        super(e, d, m, n, g, h, i, b, k, c, j);
    }
    drawComponent(h, c, b, g) {
        const rgba = this.getRGBA();
        const d = (rgba & 255) === 255;
        if (this.member7352()) {
            c.rt7Core.member3611.member3767(b, g, this.getCurrentWidth(), this.getCurrentHeight(), rgba, d);
        } else {
            c.rt7Core.member3611.member3771(b, g, this.getCurrentWidth(), this.getCurrentHeight(), 1, rgba, d);
        }
    }
}
