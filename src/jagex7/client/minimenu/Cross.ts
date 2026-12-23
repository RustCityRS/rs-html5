// 858 bootstrap.bis (module 531)
import type { GUIManager } from '../../graphics/runetek7/gui/GUIManager';
import { CrossType } from './CrossType';
import { HardCodedSprites } from '../draw/HardCodedSprites';

const a = 1;
const d = 20;
const e = 5;
const b = 4;

export class Cross {
    private type = CrossType.NONE;
    private x = 0;
    private y = 0;
    private elapsed = 0;

    member8583(r: number, t: number, s: { id: number }) {
        this.elapsed = 0;
        this.type = s;
        this.x = r;
        this.y = t;
    }

    mainDraw(r: typeof GUIManager) {
        if (this.type === CrossType.NONE) {
            return;
        }
        const u = HardCodedSprites.member6013(HardCodedSprites.member5998.cross);
        if (u === null) {
            return;
        }
        let x = Math.floor(this.elapsed / (e * a));
        if (this.type === CrossType.member8582) {
            x = x + b;
        }
        const t = u[x];
        if (t === undefined || t === null) {
            return;
        }
        const s = t.member3577.member1539();
        const v = s.member1285(t.member3577.member1494());
        r.member3594(
            this.x - Math.floor(t.width / 2),
            this.y - Math.floor(t.height / 2),
            t.width,
            t.height,
            4294967295,
            v.member493,
            v.member494,
            v.member495,
            v.member496,
            s.getTexture2D(),
            false
        );
    }

    mainLogic() {
        if (this.type === CrossType.NONE) {
            return;
        }
        this.elapsed += a;
        if (this.elapsed >= d) {
            this.reset();
        }
    }

    private reset() {
        this.type = CrossType.NONE;
        this.x = 0;
        this.y = 0;
        this.elapsed = 0;
    }
}
