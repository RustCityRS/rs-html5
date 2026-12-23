// 858 bootstrap.bkk (module 661)
import type { Client } from '../../../Client';
import { MiniMenuRenderer } from './MiniMenuRenderer';
import { HardCodedSprites, type HeadIconSprite } from '../draw/HardCodedSprites';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Mouse } from '../../game/shared/framework/input/Mouse';

import type { BitmapFont } from '../../graphics/runetek7/fonts/BitmapFont';

import type { MiniMenuEntry } from './MiniMenuEntry';
import type { MiniMenuGroup } from './MiniMenuGroup';
import type { LinkedList } from '../../datastructure/LinkedList';

export class MiniMenuGroupRenderer extends MiniMenuRenderer {
    private readonly titleHeight = 20;

    private backgroundColour = 0;
    private backgroundTransparency = 0;
    private hoverColour = 0;
    private hoverTransparency = 0;
    private topCornerId = -1;
    private topCorner: HeadIconSprite | null | undefined = null;
    private topEdgeId = -1;
    private topEdge: HeadIconSprite | null | undefined = null;
    private sideId = -1;
    private side: HeadIconSprite | null | undefined = null;
    private bottomEdgeId = -1;
    private bottomEdge: HeadIconSprite | null | undefined = null;
    private bottomCornerId = -1;
    private bottomCorner: HeadIconSprite | null | undefined = null;
    private textColour = 0;
    private hoverTextColour = 0;

    constructor(client: typeof Client) {
        super(client);
        this.setHeaderHeight(26);
    }

    setBackgroundColour(F: number) {
        this.backgroundColour = F;
    }

    setBackgroundTransparency(F: number) {
        this.backgroundTransparency = F;
    }

    setHoverColour(F: number) {
        this.hoverColour = F;
    }

    setHoverTransparency(F: number) {
        this.hoverTransparency = F;
    }

    setTopCornerId(F: number) {
        this.topCornerId = F;
    }

    setTopEdgeId(F: number) {
        this.topEdgeId = F;
    }

    setSideId(F: number) {
        this.sideId = F;
    }

    setBottomEdgeId(F: number) {
        this.bottomEdgeId = F;
    }

    setBottomCornerId(F: number) {
        this.bottomCornerId = F;
    }

    setTextColour(F: number) {
        this.textColour = F;
    }

    setHoverTextColour(F: number) {
        this.hoverTextColour = F;
    }

    member9680() {
        return this.titleHeight + this.getAscent();
    }

    member9681() {
        super.member9681();
        this.setAscent(this.member3569().getAscent() + 1);
        this.setDescent(this.member3569().getDescent());
        this.setTextOffset(20 + this.getAscent());
        this.menu.member9698();
    }

    member9689(
        H: number,
        G: number,
        F: number,
        S: number,
        Q: MiniMenuEntry[],
        M: number,
        K: boolean,
        V?: number,
        U?: number,
        N?: number,
        O?: number,
        aa?: MiniMenuGroup,
        I?: LinkedList<MiniMenuGroup>,
        ad?: number
    ) {
        let J: number;
        let T: number;

        const R = this.member3610();
        if (R === null) {
            return;
        }
        R.member3569();
        this.drawTitle(H, G, F, S, R, this.menu.member6829);
        let L = 255 - this.hoverTransparency;
        if (L < 0) {
            L = 0;
        }
        const Y = L | (this.hoverColour << 8);
        const Z = Mouse.member3529();
        if (!K) {
            if (Z.x > H && Z.x < H + F) {
                J = this.menu.member9699(Z, M, G);
                if (J != -1 && Q[J].getEnabled()) {
                    T = G + this.member9680() + (M - 1 - J) * this.getLineHeight();
                    this.gui.member3767(H, T, F, this.getLineHeight(), Y, L === 255);
                }
            }
        } else {
            if (Z.x > H && Z.x < H + F) {
                J = this.menu.member9699(Z, ad, G);
                T = G + this.member9680() + (ad - 1 - J) * this.getLineHeight();
                if (J !== -1) {
                    this.gui.member3767(H, T, F, this.getLineHeight(), Y, L === 255);
                }
            }
            if (aa !== undefined) {
                this.drawTitle(V, U, N, O, R, aa.member9691());
                if (Z.x > V && Z.x < V + N) {
                    J = this.menu.member9699(Z, aa.member9696(), U);
                    T = U + this.member9680() + (aa.member9696() - 1 - J) * this.getLineHeight();
                    if (J !== -1) {
                        this.gui.member3767(V, T, N, this.getLineHeight(), Y, L === 255);
                    }
                }
            }
        }
        this.drawBorder(H, G, F, S);
        if (!K) {
            for (let ac = 0; ac < M; ac++) {
                T = G + this.member9680() + (M - 1 - ac) * this.getLineHeight();
                this.member9682(Z, H, G, F, S - 3, T, Q[ac], (this.textColour << 8) | 255, (this.hoverTextColour << 8) | 255);
            }
        } else {
            let ab = 0;
            for (let W = I.getFirst(); W !== null; W = I.getNext()) {
                T = G + this.member9680() + ab++ * this.getLineHeight();
                if (W.member9696() === 1) {
                    this.member9682(
                        Z,
                        H,
                        G,
                        F,
                        S - 3,
                        T,
                        W.member9694.getFirst(),
                        (this.textColour << 8) | 255,
                        (this.hoverTextColour << 8) | 255
                    );
                } else {
                    this.member9690(Z, H, G, F, S - 3, T, W, (this.textColour << 8) | 255, (this.hoverTextColour << 8) | 255);
                }
            }
            if (aa !== undefined) {
                this.drawBorder(V, U, N, O);
                ab = 0;
                for (let X = aa.member9694.getFirst(); X !== null; X = aa.member9694.getNext()) {
                    T = U + this.member9680() + ab++ * this.getLineHeight();
                    this.member9682(Z, V, U, N, O - 3, T, X, (this.textColour << 8) | 255, (this.hoverTextColour << 8) | 255);
                }
            }
        }
    }

    private getSprite(G: number) {
        const spriteFromGroupID = HardCodedSprites.getSpriteFromGroupID(G, false);
        if (spriteFromGroupID === null) {
            return null;
        } else {
            return spriteFromGroupID[0];
        }
    }

    private drawTitle(O: number, L: number, H: number, Q: number, I: BitmapFont, P: string) {
        let R = 255 - this.backgroundTransparency;
        if (R < 0) {
            R = 0;
        }
        const K = R | (this.backgroundColour << 8);
        I.member3569();
        if (this.topEdge === null) {
            this.topEdge = this.getSprite(this.topEdgeId);
        }
        if (this.topCorner === null) {
            this.topCorner = this.getSprite(this.topCornerId);
        }
        if (this.topEdge === null || this.topCorner === null) {
            this.gui.member3767(O, L, H, this.titleHeight, K, R === 255);
        } else {
            const M = (H - this.topCorner.width * 2) / this.topEdge.width;
            let G = this.topEdge.member3577.member1539();
            let F = G.member1285(this.topEdge.member3577.member1494());
            for (let J = 0; J < M; J++) {
                this.gui.member3594(
                    O + this.topCorner.width + J * this.topEdge.width,
                    L,
                    this.topEdge.width,
                    this.topEdge.height,
                    4294967295,
                    F.member493,
                    F.member494,
                    F.member495,
                    F.member496,
                    G.getTexture2D(),
                    false
                );
            }
            G = this.topCorner.member3577.member1539();
            F = G.member1285(this.topCorner.member3577.member1494());
            this.gui.member3594(
                O,
                L,
                this.topCorner.width,
                this.topCorner.height,
                4294967295,
                F.member493,
                F.member494,
                F.member495,
                F.member496,
                G.getTexture2D(),
                false
            );
            this.gui.member3594(
                O + H - this.topCorner.width,
                L,
                this.topCorner.width,
                this.topCorner.height,
                4294967295,
                F.member495,
                F.member494,
                F.member493,
                F.member496,
                G.getTexture2D(),
                false
            );
        }
        FontRenderer.member3572(P, O + 3, L + 4, I, undefined, TextAlignment.member3565, (this.textColour << 8) | 255);
        this.gui.member3767(O, L + this.titleHeight, H, Q - this.titleHeight, K, R === 255);
    }

    private drawBorder(M: number, K: number, I: number, N: number) {
        if (this.bottomEdge === null) {
            this.bottomEdge = this.getSprite(this.bottomEdgeId);
        }
        if (this.side === null) {
            this.side = this.getSprite(this.sideId);
        }
        if (this.bottomCorner === null) {
            this.bottomCorner = this.getSprite(this.bottomCornerId);
        }
        if (this.bottomEdge !== null && this.side !== null && this.bottomCorner !== null) {
            const L = (I - this.bottomCorner.width * 2) / this.bottomEdge.width;
            let H = this.bottomEdge.member3577.member1539();
            let G = H.member1285(this.bottomEdge.member3577.member1494());
            for (let J = 0; J < L; J++) {
                this.gui.member3594(
                    M + this.bottomCorner.width + J * this.bottomEdge.width,
                    K + N - this.bottomEdge.height,
                    this.bottomEdge.width,
                    this.bottomEdge.height,
                    4294967295,
                    G.member493,
                    G.member494,
                    G.member495,
                    G.member496,
                    H.getTexture2D(),
                    false
                );
            }
            const F = (N - this.titleHeight - this.bottomCorner.height) / this.side.height;
            H = this.side.member3577.member1539();
            G = H.member1285(this.side.member3577.member1494());
            for (let J = 0; J < F; J++) {
                this.gui.member3594(
                    M,
                    K + this.titleHeight + J * this.side.height,
                    this.side.width,
                    this.side.height,
                    4294967295,
                    G.member493,
                    G.member494,
                    G.member495,
                    G.member496,
                    H.getTexture2D(),
                    false
                );
                this.gui.member3594(
                    M + I - this.side.width,
                    K + this.titleHeight + J * this.side.height,
                    this.side.width,
                    this.side.height,
                    4294967295,
                    G.member495,
                    G.member494,
                    G.member493,
                    G.member496,
                    H.getTexture2D(),
                    false
                );
            }
            H = this.bottomCorner.member3577.member1539();
            G = H.member1285(this.bottomCorner.member3577.member1494());
            this.gui.member3594(
                M,
                K + N - this.bottomCorner.height,
                this.bottomCorner.width,
                this.bottomCorner.height,
                4294967295,
                G.member493,
                G.member494,
                G.member495,
                G.member496,
                H.getTexture2D(),
                false
            );
            this.gui.member3594(
                M + I - this.bottomCorner.width,
                K + N - this.bottomCorner.height,
                this.bottomCorner.width,
                this.bottomCorner.height,
                4294967295,
                G.member495,
                G.member494,
                G.member493,
                G.member496,
                H.getTexture2D(),
                false
            );
        }
    }
}
