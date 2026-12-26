import type { Client } from '../../../../Client';
import { ClientProt } from '../../../game/runetek5/network/protocol/ClientProt';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';

// 858 obf: bootstrap.po.a
let field_4612: typeof Client;

// 858 obf: bootstrap.po.b
// 858 obf: bootstrap.po
export class Resume {
    private constructor() {}

    // 858 obf: bootstrap.po._bf
    static method_7(arg0: typeof Client): void {
        field_4612 = arg0;
    }
}

// 858 obf: bootstrap.bli._roy._bcc
ClientScriptOpCode._resume_clanforumqfcdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = field_4612.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.RESUME_P_CLANFORUMQFCDIALOG);
    var3.packet.p1(var1.length + 1);
    var3.packet.pjstr(var1);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._rod._bcc
ClientScriptOpCode._resume_countdialog.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._wgu
        objectStack: number[];
    }
): void => {
    let var1 = arg0.objectStack[--arg0.objectStackPointer];
    let var2 = 0;
    (var1 as typeof var1 | number) = parseInt(var1);
    if (isNaN(var1)) {
        throw new Error('1569 ');
    }
    var2 = var1;
    const var3 = field_4612.connectionManager.getConnection();
    const var4 = var3.createGameMessage(ClientProt.RESUME_P_COUNTDIALOG);
    var4.packet.p4(var2);
    var3.sendClientMessage(var4);
};

// 858 obf: bootstrap.bli._rou._bcc
ClientScriptOpCode._resume_hsldialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4612.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.RESUME_P_HSLDIALOG);
    var3.packet.p2(var1);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._rof._bcc
ClientScriptOpCode._resume_namedialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = field_4612.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.RESUME_P_NAMEDIALOG);
    var3.packet.p1(var1.length + 1);
    var3.packet.pjstr(var1);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._rok._bcc
ClientScriptOpCode._resume_objdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4612.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.RESUME_P_OBJDIALOG);
    var3.packet.p2(var1);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._roh._bcc
ClientScriptOpCode._resume_stringdialog.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.objectStack[--arg0.objectStackPointer];
    const var2 = field_4612.connectionManager.getConnection();
    const var3 = var2.createGameMessage(ClientProt.RESUME_P_STRINGDIALOG);
    var3.packet.p1(var1.length + 1);
    var3.packet.pjstr(var1);
    var2.sendClientMessage(var3);
};

// 858 obf: bootstrap.bli._roi._bcc
ClientScriptOpCode._abort_dialog.execute = (arg0?: ClientScriptState): void => {
    const var1 = field_4612.connectionManager.getConnection();
    const var2 = var1.createGameMessage(ClientProt.ABORT_P_DIALOG);
    var1.sendClientMessage(var2);
};
