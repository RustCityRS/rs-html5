// 858 bootstrap.eq (module 408)
import { RGBAImage } from '../../image/RGBAImage';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../image/RAWDecoder';
export class HardCodedSprites {
    declare static member5998: typeof a;
    declare static init: typeof c;
    declare static mainDraw: typeof h;
    static member6013(k) {
        if (k.member1288 !== null) {
            return k.member1288;
        }
        if (!i) {
            return null;
        }
        k.member1288 = j(k.groupId);
        return k.member1288;
    }
    static getSpriteFromGroupID(q, m?: any) {
        if (m === true && d[q] !== undefined) {
            return d[q];
        }
        const file = b.js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, q, 0, Js5FetchPriority.member841);
        if (file === undefined) {
            throw new Error('1781 ' + q);
        }
        if (file === null) {
            return null;
        }
        const r = RAWDecoder.loadSpriteGroup(file);
        const o = new Array(r.length);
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
var b;
var d = {} as Record<string, any>;
const a = {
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
var i = false;
const c = function (k) {
    b = k;
    RGBAImage.member1500(e);
};
HardCodedSprites.init = c;
const h = function () {
    if (i) {
        return;
    }
    const graphicsDefaults = b.gameStateManager.getGraphicsDefaults();
    if (graphicsDefaults === null) {
        return;
    }
    a.member5988.groupId = graphicsDefaults.getP11FullGroup();
    a.member5989.groupId = graphicsDefaults.getP12FullGroup();
    a.member5990.groupId = graphicsDefaults.getB12FullGroup();
    a.member5991.groupId = graphicsDefaults.getCompassGroup();
    a.member5992.groupId = graphicsDefaults.getMapFlagGroup();
    a.member5993.groupId = graphicsDefaults.getMapDotsGroup();
    a.otherLevel.groupId = graphicsDefaults.getOtherLevelGroup();
    a.cross.groupId = graphicsDefaults.getCrossGroup();
    a.modicon.groupId = graphicsDefaults.getModIconsGroup();
    a.member5995.groupId = graphicsDefaults.getHintHeadIconsGroup();
    a.member5996.groupId = graphicsDefaults.getHintMapMarkersGroup();
    a.member5997.groupId = graphicsDefaults.getHintMapEdgeGroup();
    i = true;
};
HardCodedSprites.mainDraw = h;
var e = function () {
    for (let n in a) {
        const m = a[n];
        if (m !== undefined && m.member1288 !== undefined && m.member1288 !== null) {
            for (let k = 0; k < m.member1288.length; k++) {
                m.member1288[k].member3577.destroy();
            }
            m.member1288 = null;
        }
    }
};
var j = HardCodedSprites.getSpriteFromGroupID;
