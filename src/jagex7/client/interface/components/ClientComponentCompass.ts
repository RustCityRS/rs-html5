// 858 bootstrap.beg (module 597)
import type { InterfaceManager } from '../InterfaceManager';
import type { ComponentArgs } from '../../../game/runetek5/config/iftype/Component';
import type { Client } from '../../../../Client';
import { ClientSprite } from './ClientSprite';
import { Js5Archive } from '../../../game/runetek5/config/Js5Archive';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { MainLogicManager } from '../../logic/MainLogicManager';

export class ClientComponentCompass extends ClientSprite {
    member9074: Texture2D | undefined;

    constructor(...args: ComponentArgs) {
        super(...args);
    }

    member9075(client: typeof Client, h: number, g: number) {
        if (this.member9074 === undefined) {
            const file = client.js5ResourceProvider.getFile(
                Js5Archive.JS5_SPRITES,
                HardCodedSprites.member5998.member5991.groupId,
                0,
                Js5FetchPriority.COPY
            );
            if (file === null) {
                return;
            }
            const d = RAWDecoder.loadSpriteGroup(file);
            const rgba = d[0].getRGBA();
            this.member9074 = new Texture2D(client.rt7Core, d[0].getWidth(), d[0].getHeight(), rgba, false);
            this.member9074.uploadState();
        }
        const n = h - (this.member9074.getWidth() - this.getDataWidth()) / 2;
        const m = g - (this.member9074.getHeight() - this.getDataHeight()) / 2;
        const j = n + this.member9074.getWidth();
        const b = m + this.member9074.getHeight();
        const e = MainLogicManager.getOrbitYaw();
        client.rt7Core.guiManager.member3775(n, m, j, b, 4294967295, 0, 0, 1, 1, this.member9074, false, e);
    }

    drawComponent(e: typeof InterfaceManager, c: typeof Client, b: number, d: number) {
        if (!e.member9076()) {
            c.rt7Core.guiManager.member3767(b, d, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        c.rt7Core.guiManager.member1630();
        c.rt7Core.pushClipping();
        c.rt7Core.setClipping(b, d, this.getCurrentWidth(), this.getCurrentHeight());
        c.rt7Core.enableScissorTest();
        this.member9075(c, b, d);
        c.rt7Core.guiManager.member1630();
        c.rt7Core.disableScissorTest();
        c.rt7Core.popClipping();
    }
}
