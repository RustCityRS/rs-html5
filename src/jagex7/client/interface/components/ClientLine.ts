// 858 bootstrap.oe (module 539)
import { Line } from '../../../game/runetek5/config/iftype/components/Line';
export class ClientLine extends Line {
    constructor(e, d, m, n, g, h, i, b, k, c, j) {
        super(e, d, m, n, g, h, i, b, k, c, j);
    }
    drawComponent(j, c, b, i) {
        let d, h, e, g;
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
