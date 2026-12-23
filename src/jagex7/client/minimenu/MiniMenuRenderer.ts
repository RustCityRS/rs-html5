// 858 bootstrap.byx (module 658)
import type { SpriteAtlasManager, SpriteSlot } from '../../graphics/runetek7/materials/sprites/SpriteAtlasManager';
import type { Client } from '../../../Client';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Mouse } from '../../game/shared/framework/input/Mouse';
import type { LinkedList } from '../../datastructure/LinkedList';
import type { MiniMenuEntry } from './MiniMenuEntry';
import type { MiniMenuGroup } from './MiniMenuGroup';

import type { GUIManager } from '../../graphics/runetek7/gui/GUIManager';
import type { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';
import type { MiniMenu } from './MiniMenu';

export class MiniMenuRenderer {
    private readonly client: typeof Client;

    protected readonly gui: typeof GUIManager;
    protected readonly menu: typeof MiniMenu;

    private readonly baseline = 31;

    private groupId = -1;
    private font: BitmapFont | null | undefined = null;
    private lineHeight = 0;
    private ascent = 3;
    private descent = 13;
    private textOffset = this.baseline;
    private headerHeight = 22;

    constructor(client: typeof Client) {
        this.client = client;
        this.gui = this.client.rt7Core.member3611;
        this.menu = this.client.miniMenu;
    }

    getDamageFont() {
        return this.groupId;
    }

    member9441(x: number) {
        this.groupId = x;
    }

    member3569() {
        return this.font.member3569();
    }

    member9671() {
        return this.lineHeight;
    }

    member9672() {
        return this.ascent;
    }

    member9673(x: number) {
        this.ascent = x;
    }

    member9674() {
        return this.descent;
    }

    member9675(x: number) {
        this.descent = x;
    }

    member9676() {
        return this.textOffset;
    }

    member9677(x: number) {
        this.textOffset = x;
    }

    member9678() {
        return this.headerHeight;
    }

    member9679(x: number) {
        this.headerHeight = x;
    }

    member9680() {
        return this.baseline;
    }

    member9681() {
        this.updateFontMetrics();
    }

    private updateFontMetrics() {
        const x = this.font.member3569();
        this.lineHeight = x.member3570() + x.member3574();
    }

    member3610() {
        if (this.font === null) {
            if (this.groupId === -1) {
                this.groupId = HardCodedSprites.member5998.member5990.groupId;
                if (this.groupId === -1) {
                    return null;
                }
            }
            this.font = this.client.fontProvider.member3610(this.groupId);
            if (this.font === null) {
                return null;
            }
            this.updateFontMetrics();
        }
        return this.font;
    }

    member9682(O: { x: number; y: number }, K: number, I: number, D: number, N: number, E: number, L: MiniMenuEntry, J: number, G: number) {
        let A: SpriteAtlasManager | undefined | null;
        let z: SpriteSlot;

        if (O.x > K && O.x < K + D && O.y > E - this.ascent && O.y < E + this.descent && L.member9683()) {
            J = G;
        }
        const C = L.member9684();
        let M = this.menu.member9685(L);
        this.member9686(M, K + 3, E, this.font, J);
        if (C !== null) {
            M += ' ';
            for (let F = 0; F < C.length; F++) {
                const B = this.menu.member9687(C[F]);
                if (B === null) {
                    continue;
                }
                A = B.member3577.member1539();
                z = A.member1285(B.member3577.member1494());
                this.gui.member3594(
                    K + 5 + FontRenderer.member3580(M, this.font) + B.member1295.left,
                    E,
                    B.width,
                    B.height,
                    4294967295,
                    z.member493,
                    z.member494,
                    z.member495,
                    z.member496,
                    A.member1277(),
                    false
                );
                K += B.member1295.left + B.width + B.member1295.right + 3 + FontRenderer.member3580(' ', this.font);
            }
        }
        if (L.member9688()) {
            const H = HardCodedSprites.member6013(HardCodedSprites.member5998.otherLevel);
            if (H === null || H.length === 0) {
                return;
            }
            A = H[0].member3577.member1539();
            z = A.member1285(H[0].member3577.member1494());
            this.gui.member3594(
                K + 5 + FontRenderer.member3580(M, this.font),
                E - this.font.member3569().member3570(),
                z.member1292,
                z.member1293,
                4294967295,
                z.member493,
                z.member494,
                z.member495,
                z.member496,
                A.member1277(),
                false
            );
        }
    }

    member9689(
        F: number,
        D: number,
        E: number,
        z: number,
        C: MiniMenuEntry[],
        G: number,
        x: boolean,
        V?: number,
        U?: number,
        N?: number,
        O?: number,
        aa?: MiniMenuGroup,
        I?: LinkedList<MiniMenuGroup>,
        ad?: number
    ) {
        this.member3610();
        if (this.font === null) {
            return;
        }
        const B = 1565804543;
        this.drawBackground(F, D, E, z, B, 255);
        FontRenderer.member3572(this.menu.member6829, F + 3, D + 2, this.font, undefined, TextAlignment.member3565, B);
        Mouse.member3529();
        if (!x) {
            let y = D + this.member9680() - this.font.member3569().member3570() + 2;
            for (let A = 0; A < G; A++) {
                this.member9682(Mouse.member3529(), F, D, E, z, y, C[A], 4294967295, 4294902015);
                y += this.member9671();
            }
        }
    }

    member9690(I: { x: number; y: number }, F: number, D: number, z: number, H: number, A: number, B: MiniMenuGroup, E: number, C: number) {
        if (I.x > F && I.x < F + z && I.y > A - this.ascent && I.y < A + this.descent) {
            E = C;
        }
        const G = B.member9691() + '<col=ffffff>  >';
        this.member9686(G, F + 3, A, this.font, E);
    }

    member9686(C: string, y: number, A: number, z: BitmapFont, B: number) {
        FontRenderer.member3572(C, y, A, z, undefined, TextAlignment.member3565, B, 255);
    }

    private drawBackground(B: number, F: number, D: number, A: number, E: number, C: number) {
        this.gui.member3767(B, F, D, A, E, (E & 255) === 255);
        const z = (C & 255) === 255;
        this.gui.member3767(B + 1, F + 1, D - 2, 16, C, z);
        this.gui.member3771(B + 1, F + 18, D - 2, A - 19, 1, C, z);
    }
}
