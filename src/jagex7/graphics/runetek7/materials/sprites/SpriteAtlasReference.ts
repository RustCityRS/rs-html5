// 858 f.dvz, g.eql, bootstrap.bzx (module 152)
import type { SpriteAtlasManager } from './SpriteAtlasManager';
import { RGBAImage } from '../../../../image/RGBAImage';

export class SpriteAtlasReference {
    member1503: number = -1;
    member1536: SpriteAtlasManager | undefined | null;

    readonly member1280: number | undefined;

    member1537: boolean = false;

    constructor(manager: SpriteAtlasManager | null, spriteId: number) {
        this.member1536 = manager;
        this.member1280 = spriteId;
        if (this.member1536 !== null) {
            this.member1503 = manager.getID();
            this.member1279();
            this.member1537 = true;
        }
    }

    member1538() {
        return this.member1503;
    }

    member1539() {
        return this.member1536;
    }

    member1494() {
        return this.member1280;
    }

    member1279() {
        this.member1536.member1279(this);
    }

    isLoaded() {
        if (this.member1536 === undefined || this.member1536 === null || this.member1280 === undefined) {
            return false;
        }
        return true;
    }

    member1541(b: boolean) {
        if (!this.member1537) {
            return false;
        }
        if (b) {
            this.member1537 = false;
        }
        return true;
    }

    destroy() {
        if (this.isLoaded()) {
            this.member1536.member1281(this);
        } else {
            RGBAImage.member1493(this);
        }
    }

    member1496(b: SpriteAtlasManager) {
        this.member1536 = b;
        this.member1503 = b.getID();
        this.member1536.member1279(this);
        this.member1537 = true;
    }
}
