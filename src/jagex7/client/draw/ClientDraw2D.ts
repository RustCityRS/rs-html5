// 858 bootstrap.brg (module 520)
import type { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import type { Texture2D } from '../../hal/render/textures/Texture2D';
import type { Client } from '../../../Client';
import type { HeadIconSprite } from './HardCodedSprites';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';

export class ClientDraw2D {
    static init(gameClient: typeof Client) {
        client = gameClient;
    }

    static member3767(e: number, j: number, h: number, d: number, i: number, g?: boolean) {
        client.rt7Core.member3611.member3767(e, client.rt7Core.getCanvasHeight() - j - d, h, d, i, g);
    }

    static member3594(
        j: number,
        h: number,
        d: number,
        o: number,
        i: number,
        q: number,
        n: number,
        m: number,
        g: number,
        e: Texture2D,
        k?: boolean
    ) {
        client.rt7Core.member3611.member3594(j, client.rt7Core.getCanvasHeight() - h - o, d, o, i, q, n, m, g, e, k);
    }

    static member3771(e: number, k: number, i: number, d: number, g: number, j: number, h?: boolean) {
        client.rt7Core.member3611.member3771(e, client.rt7Core.getCanvasHeight() - k - d, i, d, g, j, h);
    }

    static member3772(d: number, j: number, h: number, e: number, i: number, g?: boolean) {
        client.rt7Core.member3611.member3772(d, client.rt7Core.getCanvasHeight() - j - h, h, e, i, g);
    }

    static member3595(d: number, j: number, h: number, e: number, i: number, g?: boolean) {
        client.rt7Core.member3611.member3595(d, client.rt7Core.getCanvasHeight() - j, h, e, i, g);
    }

    static member3572(
        g: string,
        m: number,
        i: number,
        e: BitmapFont,
        n: number,
        h: number,
        k: number,
        d?: number,
        q?: HeadIconSprite[] | null,
        o?: number
    ) {
        e.member3569();
        FontRenderer.member3572(g, m, client.rt7Core.getCanvasHeight() - i, e, n, h, k, d, q, o);
    }
}
let client: typeof Client;
