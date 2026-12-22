// 858 f.dfu, g.enc, bootstrap.mp (module 99)
export class DrawCommand {
    declare shaderTypeID: any;
    declare member425: any;
    declare drawEyeDepth: number;
    declare member864: boolean;
    declare member865: number;
    declare member866: boolean;
    constructor(shaderTypeID?: any, b?: any, c?: any, g?: any, d?: any) {
        this.shaderTypeID = shaderTypeID;
        this.member425 = b;
        this.drawEyeDepth = 0;
        this.member864 = false;
        if (c !== undefined) {
            this.member864 = c;
        }
        this.member865 = -1;
        if (g !== undefined) {
            this.member865 = g;
        }
        this.member866 = true;
        if (d !== undefined) {
            this.member866 = d;
        }
    }
    execute() {
        throw new Error('1546 ');
    }
}
