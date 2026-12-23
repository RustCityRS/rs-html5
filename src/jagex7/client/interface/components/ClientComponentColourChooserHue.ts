// 858 bootstrap.xf (module 594)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { ClientLayer } from './ClientLayer';
import { ColourChooser } from './ColourChooser';

export class ClientComponentColourChooserHue extends ClientLayer {
    drawComponent(e: typeof InterfaceManager, c: typeof Client, b: number, d: number) {
        ColourChooser.member8973(b, d, this, c.rt7Core.member3611);
    }
}
