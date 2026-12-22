// 858 bootstrap.wa (module 419)
export function ChangeLocationRequest(options) {
    const ChangeLocationRequest = {} as {
        getLevel: () => any;
        getTileX: () => any;
        getTileZ: () => any;
        getAngle: () => any;
        getShape: () => any;
        getType: () => any;
        setType: (_type?: any) => void;
        getCustomisation: () => any;
        getSeq: () => any;
        getDelay: () => number;
        applyToLocationContainer: (container?: any) => void;
    };
    let level;
    ChangeLocationRequest.getLevel = function () {
        return level;
    };
    let tileX, tileZ;
    ChangeLocationRequest.getTileX = function () {
        return tileX;
    };
    ChangeLocationRequest.getTileZ = function () {
        return tileZ;
    };
    let angle;
    ChangeLocationRequest.getAngle = function () {
        return angle;
    };
    let shape;
    ChangeLocationRequest.getShape = function () {
        return shape;
    };
    let layer;
    let type = undefined;
    ChangeLocationRequest.getType = function () {
        return type;
    };
    ChangeLocationRequest.setType = function (_type) {
        type = _type;
    };
    let customisation = undefined;
    ChangeLocationRequest.getCustomisation = function () {
        return customisation;
    };
    let seq = undefined;
    ChangeLocationRequest.getSeq = function () {
        return seq;
    };
    let delay = 0;
    ChangeLocationRequest.getDelay = function () {
        return delay;
    };
    ChangeLocationRequest.applyToLocationContainer = function (container) {
        if (type !== undefined) {
            if (type !== -1) {
                container.applyAddLocation(ChangeLocationRequest);
            } else {
                container.applyRemoveLocation(ChangeLocationRequest);
            }
        } else if (seq !== undefined) {
            container.applyAnimateLocation(ChangeLocationRequest);
        }
    };
    if (
        options.type !== undefined &&
        options.level !== undefined &&
        options.tileX$0 !== undefined &&
        options.tileZ$0 !== undefined &&
        options.angle !== undefined &&
        options.shape !== undefined &&
        options.layer$0 !== undefined
    ) {
        type = options.type;
        level = options.level;
        tileX = options.tileX$0;
        tileZ = options.tileZ$0;
        angle = options.angle;
        shape = options.shape;
        layer = options.layer$0;
        if (options.customisation !== undefined) {
            customisation = options.customisation;
        }
    } else if (
        options.seq !== undefined &&
        options.level !== undefined &&
        options.tileX$0 !== undefined &&
        options.tileZ$0 !== undefined &&
        options.angle !== undefined &&
        options.shape !== undefined &&
        options.layer$0 !== undefined
    ) {
        seq = options.seq;
        level = options.level;
        tileX = options.tileX$0;
        tileZ = options.tileZ$0;
        angle = options.angle;
        shape = options.shape;
        layer = options.layer$0;
        if (options.delay !== undefined) {
            delay = options.delay;
        }
    } else {
        throw new Error('1573 ');
    }
    options = undefined;
    return ChangeLocationRequest;
}
