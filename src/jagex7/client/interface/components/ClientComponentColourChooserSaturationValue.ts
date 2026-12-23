// 858 bootstrap.bp (module 585)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { ClientLayer } from './ClientLayer';
import { ColourChooser } from './ColourChooser';

export class ClientComponentColourChooserSaturationValue extends ClientLayer {
    drawComponent(e: typeof InterfaceManager, c: typeof Client, b: number, d: number) {
        ColourChooser.member8974(b, d, this, this.getRGB() % ColourChooser.member8972(), c.rt7Core.member3611);
    }
}
