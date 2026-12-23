// 858 bootstrap.btl (module 595)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { ClientLayer } from './ClientLayer';

export class ClientComponentWorldMapOverview extends ClientLayer {
    drawComponent(k: typeof InterfaceManager, b: typeof Client, j: number, i: number) {
        const activeWorld = b.sceneManager.getActiveWorld();
        if (activeWorld === null) {
            return;
        }
        const d = activeWorld.getCurrentWorldMapArea().member4581(b.rt7Core);
        if (d === null || d === undefined) {
            return;
        }
        let width = d.texture.getWidth();
        let height = d.texture.getHeight();
        let g = this.getCurrentWidth() / width;
        if (height * g > this.getCurrentHeight()) {
            g = this.getCurrentHeight() / height;
        }
        width *= g;
        height *= g;
        b.rt7Core.guiManager.member3767(j, i, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
        b.rt7Core.guiManager.member3594(
            j + (this.getCurrentWidth() - width) / 2,
            i + (this.getCurrentHeight() - height) / 2,
            width,
            height,
            4294967295,
            0,
            0,
            1,
            1,
            d.texture,
            false
        );
    }
}
