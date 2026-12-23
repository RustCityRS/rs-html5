// 858 bootstrap.rv (module 532)
export class QuickChatDynamicCommand {
    private static readonly commands: QuickChatDynamicCommand[] = [];

    static readonly LISTDIALOG = new QuickChatDynamicCommand(0, 2, 2, 1);
    static readonly OBJDIALOG = new QuickChatDynamicCommand(1, 2, 2, 0);
    static readonly COUNTDIALOG = new QuickChatDynamicCommand(2, 4, 4, 0);
    static readonly STAT_BASE = new QuickChatDynamicCommand(4, 1, 1, 1);
    static readonly ENUM_STRING = new QuickChatDynamicCommand(6, 0, 4, 2);
    static readonly ENUM_STRING_CLAN = new QuickChatDynamicCommand(7, 0, 1, 1);
    static readonly TOSTRING_VARP = new QuickChatDynamicCommand(8, 0, 4, 1);
    static readonly TOSTRING_VARBIT = new QuickChatDynamicCommand(9, 0, 4, 1);
    static readonly OBJTRADEDIALOG = new QuickChatDynamicCommand(10, 2, 2, 0);
    static readonly ENUM_STRING_STATBASE = new QuickChatDynamicCommand(11, 0, 1, 2);
    static readonly ACC_GETCOUNT_WORLD = new QuickChatDynamicCommand(12, 0, 1, 0);
    static readonly ACC_GETMEANCOMBATLEVEL = new QuickChatDynamicCommand(13, 0, 1, 0);
    static readonly TOSTRING_SHARED = new QuickChatDynamicCommand(14, 0, 4, 1);
    static readonly ACTIVECOMBATLEVEL = new QuickChatDynamicCommand(15, 0, 1, 0);

    readonly id: number;
    readonly transmitWidth: number;
    readonly receiveWidth: number;
    readonly paramCount: number;

    private constructor(id: number, transmitWidth: number, receiveWidth: number, paramCount: number) {
        this.id = id;
        this.transmitWidth = transmitWidth;
        this.receiveWidth = receiveWidth;
        this.paramCount = paramCount;
        QuickChatDynamicCommand.commands[id] = this;
    }

    static getByID(id: number): QuickChatDynamicCommand | undefined {
        return QuickChatDynamicCommand.commands[id];
    }
}
