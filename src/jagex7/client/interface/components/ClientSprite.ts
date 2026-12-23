// 858 bootstrap.cav (module 434)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { Sprite } from '../../../game/runetek5/config/iftype/components/Sprite';
import { PNG } from '../../../image/PNG';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HTTPRequest } from '../../../hal/http/HTTPRequest';
import { ComponentDrag } from '../ComponentDrag';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';

export class ClientSprite extends Sprite {
    member7015() {}

    member7016(c: typeof Client) {
        const d = this;
        return (e: XMLHttpRequest) => {
            if (e.status === 200) {
                const h = new PNG({
                    data: e.response,
                    member2728: false
                });
                const texture2D = new Texture2D(c.rt7Core, h.getWidth(), h.getHeight(), h.getPixels().buffer, false);
                texture2D.uploadState();
                d.member6950({
                    texture: texture2D,
                    member495: 1,
                    member496: 1,
                    member1295: {
                        left: 0,
                        right: 0,
                        top: 0,
                        bottom: 0
                    }
                });
            } else {
                d.member6950(undefined);
            }
        };
    }

    member7017(client: typeof Client, d: number, c: number) {
        let z: number;

        let A = undefined;
        let o = undefined;
        if (this.getObjId() !== -1) {
            let k = undefined;
            const userDetails = client.getUserDetails();
            if (userDetails !== undefined) {
                const player = userDetails.getPlayer();
                if (player !== undefined) {
                    k = player.member7019();
                }
            }
            const G = client.fontProvider.member3610(HardCodedSprites.member5998.member5988.groupId);
            A = this.member6963(
                client.rt7Core,
                client.js5ResourceProvider,
                client.configProvider,
                k,
                client.clientParameters.LANG.value,
                client.gameStateManager.getGameCycle(),
                G,
                client.gameStateManager.getGraphicsDefaults()
            );
        } else if (this.member6947() !== -1) {
            A = this.member6949();
            if (A === undefined) {
                A = null;
                this.member6950(A);
                const D = HTTPRequest.get(
                    client.worldSwitcher.member7024().getHTTPURL() + '/img/image_' + this.member6947() + '.png',
                    undefined,
                    false,
                    5000,
                    'arraybuffer'
                );
                D(this.member7016(client));
            }
        } else {
            o = this.loadGraphic(client.rt7Core, client.js5ResourceProvider);
        }
        if ((o !== undefined && o !== null) || (A !== undefined && A !== null)) {
            let alpha = this.getAlpha();
            if (
                this === ComponentDrag.member6988() &&
                ComponentDrag.member7002() &&
                ComponentDrag.member6988().getDragRenderBehaviour() === DragRenderBehaviour.member6541
            ) {
                alpha = Math.floor(alpha * b);
            }
            if (alpha === 0) {
                return;
            }
            let rgb = this.getRGB();
            if (rgb === 0) {
                rgb = 16777215;
            }
            const I = (rgb << 8) | alpha;
            let u = 0,
                s = 0,
                r = 0,
                n = 0;
            let q: number | undefined, m: number | undefined, j: number | undefined, h: number | undefined;
            let texture: Texture2D | undefined;
            if (o !== undefined && o !== null) {
                const x = o.member1539();
                const v = x.member1285(o.member1494());
                q = v.member493;
                m = v.member494;
                j = v.member495;
                h = v.member496;
                u = v.member1295.left;
                s = v.member1295.right;
                r = v.member1295.top;
                n = v.member1295.bottom;
                texture = x.getTexture2D();
            } else if (A !== undefined && A !== null) {
                u = A.member1295.left;
                s = A.member1295.right;
                r = A.member1295.top;
                n = A.member1295.bottom;
                q = 0;
                m = 0;
                j = A.member495;
                h = A.member496;
                texture = A.texture;
            }
            if (this.isHorizontallyFlipped()) {
                z = q;
                q = j;
                j = z;
                z = u;
                u = s;
                s = z;
            }
            if (this.isVerticallyFlipped()) {
                z = m;
                m = h;
                h = z;
                z = r;
                r = n;
                n = z;
            }
            const g = d + u;
            const H = d + this.getCurrentWidth() - s;
            const F = c + this.getCurrentHeight() - n;
            const E = c + r;
            let y = this.getAngle2d();
            if (y !== 0) {
                client.rt7Core.guiManager.member1630();
                client.rt7Core.enableScissorTest();
                y = -(y & 65535) * (Math.PI / 32768);
                client.rt7Core.guiManager.member3775(g, E, H, F, I, q, m, j, h, texture, false, y);
                client.rt7Core.guiManager.member1630();
                client.rt7Core.disableScissorTest();
            } else if (this.isTiled()) {
                client.rt7Core.pushClipping();
                client.rt7Core.setSubClipping(g, E, this.currentWidth, this.currentHeight);
                client.rt7Core.guiManager.member3612(g, E, H, F, I, q, m, j, h, texture, false);
                client.rt7Core.popClipping();
            } else {
                client.rt7Core.guiManager.member3598(g, E, H, F, I, q, m, j, h, texture, false);
            }
        }
    }

    drawComponent(g: typeof InterfaceManager, d: typeof Client, c: number, e: number) {
        if (this.member6933() !== -1) {
            this.member7015();
        } else {
            this.member7017(d, c, e);
        }
    }
}
const b = -0.5;
