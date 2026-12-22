// 858 bootstrap.xf (module 594)
import { ClientLayer } from './ClientLayer';
import { ColourChooser } from './ColourChooser';
export class ClientComponentColourChooserHue extends ClientLayer {
    constructor(e, d, m, n, g, h, i, b, k, c, j) {
        super(e, d, m, n, g, h, i, b, k, c, j);
    }
    drawComponent(e, c, b, d) {
        ColourChooser.member8973(b, d, this, c.rt7Core.member3611);
    }
}
