// 858 bootstrap.bfk (module 591)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { ClientLayer } from './ClientLayer';
import { MiniMap } from '../../../game/runetek5/scene/minimap/MiniMap';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { MapConstants } from '../../../constants/MapConstants';
import { TargetMask } from '../../../game/runetek5/config/iftype/componentproperties/TargetMask';
import { MiniMenuActionType } from '../../minimenu/MiniMenuActionType';

export class ClientComponentMinimap extends ClientLayer {
    member9056: MiniMap | undefined;
    member9058: CoordFine;

    drawComponent(h: typeof InterfaceManager, client: typeof Client, b: number, g: number) {
        if (!client.minimapOverlay.member9055()) {
            client.rt7Core.guiManager.member3767(b, g, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);
            return;
        }
        client.rt7Core.guiManager.member1630();
        client.rt7Core.pushViewportClipping();
        if (this.member9056 === undefined) {
            this.member9056 = new MiniMap({
                rt7Core: client.rt7Core,
                configProvider: client.configProvider,
                width: this.getCurrentWidth(),
                height: this.getCurrentHeight(),
                member9057: null,
                iconScale: client.gameStateManager.getGraphicsDefaults().minimapSpriteScale
            });
            this.member9058 = new CoordFine();
        } else {
            this.member9056.resize(this.getCurrentWidth(), this.getCurrentHeight());
        }
        if (h.member9059()) {
            this.member9056.invalidate();
        }
        const activeWorld = client.sceneManager.getActiveWorld();
        if (activeWorld === null || client.mainLogicManager.member8963(this.member9058) === null) {
            return;
        }
        const e = this.member9056.mainDraw(
            activeWorld,
            this.member9058,
            -client.mainLogicManager.getOrbitYaw(),
            1,
            client.minimapOverlay.member9060
        );
        client.rt7Core.popViewportClipping();
        client.rt7Core.guiManager.member3598(b, g, b + e.getWidth(), g + e.getHeight(), 4294967295, 0, 0, 1, 1, e, false);
    }

    member6341() {
        return true;
    }

    updateContent(
        E: typeof InterfaceManager,
        client: typeof Client,
        d: number,
        c: number,
        b: boolean,
        C: { x: number; y: number },
        q: boolean,
        n: boolean,
        D: number,
        v: number,
        j: number,
        i: number,
        g: number,
        e: number
    ) {
        if (this.member9056 === undefined) {
            return;
        }
        if (client.minimapOverlay.member9061()) {
            return;
        }
        if (b && !client.miniMenu.isOpen()) {
            let o = C.x - d;
            let m = C.y - c;
            o -= this.getCurrentWidth() / 2;
            m -= this.getCurrentHeight() / 2;
            const s = -client.mainLogicManager.getOrbitYaw();
            const r = -Math.sin(s),
                k = Math.cos(s);
            const z = m * r + o * k;
            const u = m * k - o * r;
            let x = 0,
                t = 0;
            const player = client.getUserDetails().getPlayer();
            if (player !== undefined) {
                const h = ((player.getSize() - 1) * MapConstants.FINE_PER_TILE) / 2;
                const worldTranslation = player.getNode().getWorldTranslation();
                x = Math.floor((worldTranslation[0] - h) / MapConstants.FINE_PER_TILE + z / this.member9056.pixelsPerTile);
                t = Math.floor((worldTranslation[2] - h) / MapConstants.FINE_PER_TILE - u / this.member9056.pixelsPerTile);
            }
            if (E.member8734() && (E.member9063() & TargetMask.GROUND) !== 0) {
            } else {
                client.miniMenu.member9064(x, t, MiniMenuActionType.INTERFACE);
            }
        }
    }
}
