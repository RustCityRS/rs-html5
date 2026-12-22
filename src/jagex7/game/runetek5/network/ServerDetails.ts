// 858 bootstrap.bho (module 706)
export function ServerDetails(d) {
    const e = {} as {
        isMapQuickchat: () => boolean;
        setMapQuickChat: (h?: any) => void;
        getRebootTimer: () => number;
        setRebootTimer: (h?: any) => void;
        isMapMembers: () => boolean;
        setMapMembers: (h?: any) => void;
        mainLogic: () => void;
    };
    let a;
    let b = false;
    e.isMapQuickchat = function () {
        return b;
    };
    e.setMapQuickChat = function (h) {
        b = h;
    };
    let g = 0;
    e.getRebootTimer = function () {
        return g;
    };
    e.setRebootTimer = function (h) {
        g = h;
        a.transmissionManager.member9035();
    };
    let c = false;
    e.isMapMembers = function () {
        return c;
    };
    e.setMapMembers = function (h) {
        c = h;
        a.configProvider.setMembers(c);
    };
    if (d.client !== undefined) {
        a = d.client;
    } else {
        throw new Error('869 ');
    }
    e.mainLogic = function () {
        if (g > 1) {
            g--;
            a.transmissionManager.member9035();
        }
    };
    d = undefined;
    return e;
}
