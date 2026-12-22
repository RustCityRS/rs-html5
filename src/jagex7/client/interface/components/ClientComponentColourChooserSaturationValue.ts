// 858 bootstrap.bp (module 585)
import { ClientLayer } from './ClientLayer';
import { ColourChooser } from './ColourChooser';
export class ClientComponentColourChooserSaturationValue extends ClientLayer {
    constructor(e, d, m, n, g, h, i, b, k, c, j) {
        super(e, d, m, n, g, h, i, b, k, c, j);
    }
    drawComponent(e, c, b, d) {
        ColourChooser.member8974(b, d, this, this.getRGB() % ColourChooser.member8972(), c.rt7Core.member3611);
    }
}
