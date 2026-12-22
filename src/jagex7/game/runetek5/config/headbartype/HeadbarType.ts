// 858 bootstrap.cbs (module 695)
import { HeadbarConstants } from './HeadbarConstants';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
export function HeadbarType(h) {
    const HeadbarType = {} as {
        getID: () => any;
        getShowPriority: () => number;
        getPriority: () => number;
        getFadeOut: () => number;
        getStepSize: () => number;
        getStickTime$1: () => any;
        getFullGraphicID: () => number;
        getEmptyGraphicID: () => number;
        getPlayerGroupMemberFullGraphicID: () => number;
        getPlayerGroupMemberEmptyGraphicID: () => number;
        getPlayerGroupTeamMemberFullGraphicID: () => number;
        getPlayerGroupTeamMemberEmptyGraphicID: () => number;
        decode: (y?: any) => void;
        member8635: (z?: any, y?: any) => any;
    };
    let u;
    let a;
    HeadbarType.getID = function () {
        return a;
    };
    if (h.myID !== undefined && h.myList !== undefined) {
        a = h.myID;
        u = h.myList;
    } else {
        throw new Error('977 ');
    }
    let showPriority = 255;
    HeadbarType.getShowPriority = function () {
        return showPriority;
    };
    let hidePriority = 255;
    HeadbarType.getPriority = function () {
        return hidePriority;
    };
    let fadeout = -1;
    HeadbarType.getFadeOut = function () {
        return fadeout;
    };
    const s = -1;
    HeadbarType.getStepSize = function () {
        return s;
    };
    let sticktime = HeadbarConstants.DEFAULT_STICKTIME;
    HeadbarType.getStickTime$1 = function () {
        return sticktime;
    };
    let full = -1;
    HeadbarType.getFullGraphicID = function () {
        return full;
    };
    let empty = -1;
    HeadbarType.getEmptyGraphicID = function () {
        return empty;
    };
    let fullPlayerGroup = -1;
    HeadbarType.getPlayerGroupMemberFullGraphicID = function () {
        return fullPlayerGroup;
    };
    let emptyPlayerGroup = -1;
    HeadbarType.getPlayerGroupMemberEmptyGraphicID = function () {
        return emptyPlayerGroup;
    };
    let fullPlayerGroupTeam = -1;
    HeadbarType.getPlayerGroupTeamMemberFullGraphicID = function () {
        return fullPlayerGroupTeam;
    };
    let emptyPlayerGroupTeam = -1;
    HeadbarType.getPlayerGroupTeamMemberEmptyGraphicID = function () {
        return emptyPlayerGroupTeam;
    };
    HeadbarType.decode = function (packet) {
        while (true) {
            const x = packet.g1();
            if (x === undefined) {
                throw new Error('978 ');
                break;
            }
            if (x === 0) {
                break;
            }
            k(packet, x);
        }
    };
    const o = HeadbarType.decode;
    var k = function (packet, x) {
        if (x === 1) {
            packet.g2();
        } else if (x === 2) {
            showPriority = packet.g1();
        } else if (x === 3) {
            hidePriority = packet.g1();
        } else if (x === 4) {
            fadeout = 0;
        } else if (x === 5) {
            sticktime = packet.g2();
        } else if (x === 6) {
            packet.g2();
        } else if (x === 7) {
            full = packet.gSmart2or4null();
        } else if (x === 8) {
            empty = packet.gSmart2or4null();
        } else if (x === 9) {
            fullPlayerGroup = packet.gSmart2or4null();
        } else if (x === 10) {
            emptyPlayerGroup = packet.gSmart2or4null();
        } else if (x === 11) {
            fadeout = packet.g2();
        } else if (x === 12) {
            fullPlayerGroupTeam = packet.gSmart2or4null();
        } else if (x === 13) {
            emptyPlayerGroupTeam = packet.gSmart2or4null();
        }
    };
    HeadbarType.member8635 = function (z, y) {
        if (y < 0) {
            return null;
        }
        var x = u.member8636(y);
        if (x === null) {
            d(z);
            var x = u.member8636(y);
        }
        return x;
    };
    const j = function (D, z) {
        const y = u.getResourceProvider();
        if (z >= 0 && u.member8636(z) === null) {
            const file = y.getFile(Js5Archive.JS5_SPRITES, z, 0, Js5FetchPriority.member840);
            if (file !== null) {
                const A = RAWDecoder.loadSpriteGroup(file);
                const rgba = A[0].getRGBA();
                const texture2D = new Texture2D(D, A[0].getWidth(), A[0].getHeight(), rgba, false);
                texture2D.uploadState();
                u.member8637(texture2D, z);
            }
        }
    };
    var d = function (y) {
        const x = u.getResourceProvider();
        j(y, full);
        j(y, empty);
        j(y, fullPlayerGroup);
        j(y, emptyPlayerGroup);
        j(y, fullPlayerGroupTeam);
        j(y, emptyPlayerGroupTeam);
    };
    h = undefined;
    return HeadbarType;
}
