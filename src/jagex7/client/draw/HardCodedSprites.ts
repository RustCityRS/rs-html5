// 858 bootstrap.eq (module 408)
import type { Client } from '../../../Client';
import type { SpriteAtlasReference } from '../../graphics/runetek7/materials/sprites/SpriteAtlasReference';
import { RGBAImage } from '../../image/RGBAImage';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../image/RAWDecoder';

interface SpriteGroup {
    groupId: number;
    member1288?: HeadIconSprite[] | null | undefined;
}

export interface HeadIconSprite {
    width: number;
    height: number;
    member3577: SpriteAtlasReference;
}

export class HardCodedSprites {
    static member5998: typeof a;

    static init(gameClient: typeof Client) {
        client = gameClient;
        RGBAImage.member1500(e);
    }

    static mainDraw() {
        if (i) {
            return;
        }
        const graphicsDefaults = client.gameStateManager.getGraphicsDefaults();
        if (graphicsDefaults === null) {
            return;
        }
        a.member5988.groupId = graphicsDefaults.p11FullGroup;
        a.member5989.groupId = graphicsDefaults.p12FullGroup;
        a.member5990.groupId = graphicsDefaults.b12FullGroup;
        a.member5991.groupId = graphicsDefaults.compassGroup;
        a.member5992.groupId = graphicsDefaults.mapFlagGroup;
        a.member5993.groupId = graphicsDefaults.mapDotsGroup;
        a.otherLevel.groupId = graphicsDefaults.otherLevelGroup;
        a.cross.groupId = graphicsDefaults.crossGroup;
        a.modicon.groupId = graphicsDefaults.modIconsGroup;
        a.member5995.groupId = graphicsDefaults.hintHeadIconsGroup;
        a.member5996.groupId = graphicsDefaults.hintMapMarkersGroup;
        a.member5997.groupId = graphicsDefaults.hintMapEdgeGroup;
        i = true;
    }

    static member6013(k: SpriteGroup) {
        if (k.member1288 !== null) {
            return k.member1288;
        }
        if (!i) {
            return null;
        }
        k.member1288 = HardCodedSprites.getSpriteFromGroupID(k.groupId);
        return k.member1288;
    }

    static getSpriteFromGroupID(q: number, m?: boolean): HeadIconSprite[] | undefined | null {
        if (m === true && d[q] !== undefined) {
            return d[q];
        }
        const file = client.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, q, 0, Js5FetchPriority.COPY);
        if (file === undefined) {
            throw new Error('1781 ' + q);
        }
        if (file === null) {
            return null;
        }
        const r = RAWDecoder.loadSpriteGroup(file);
        const o = new Array<HeadIconSprite>(r.length);
        for (let k = 0; k < r.length; k++) {
            o[k] = {
                member3577: RGBAImage.member1495(r[k].getRGBA(), r[k].getWidth(), r[k].getHeight(), 0),
                width: r[k].getWidth(),
                height: r[k].getHeight()
            };
        }
        if (m === true) {
            d[q] = o;
        }
        return o;
    }
}
let client: typeof Client;
const d: Record<number, HeadIconSprite[] | undefined> = {};
const a: Record<string, SpriteGroup> = {
    member5988: {
        groupId: -1
    },
    member5989: {
        groupId: -1
    },
    member5990: {
        groupId: -1
    },
    member5991: {
        groupId: -1
    },
    member5992: {
        groupId: -1,
        member1288: null
    },
    member5993: {
        groupId: -1,
        member1288: null
    },
    otherLevel: {
        groupId: -1,
        member1288: null
    },
    cross: {
        groupId: -1,
        member1288: null
    },
    modicon: {
        groupId: -1,
        member1288: null
    },
    member5995: {
        groupId: -1,
        member1288: null
    },
    member5996: {
        groupId: -1,
        member1288: null
    },
    member5997: {
        groupId: -1,
        member1288: null
    }
};
HardCodedSprites.member5998 = a;
let i = false;

function e() {
    for (const m of Object.values(a)) {
        if (m !== undefined && m.member1288 !== undefined && m.member1288 !== null) {
            for (let k = 0; k < m.member1288.length; k++) {
                m.member1288[k].member3577.destroy();
            }
            m.member1288 = null;
        }
    }
}
