// 858 bootstrap.eb (module 281)
export interface GamepadButtonEvent {
    button: number | undefined;
    value: number;
}

export class GamepadInput {
    static readonly AXIS_LEFT_X = 0;
    static readonly AXIS_LEFT_Y = 1;
    static readonly AXIS_RIGHT_X = 2;
    static readonly AXIS_RIGHT_Y = 3;
    static readonly AXIS_COUNT = 4;
    static readonly AXIS_MAX = 32767;
    static readonly AXIS_MIN = -32768;
    static readonly AXIS_DEAD_ZONE = GamepadInput.AXIS_MAX / 5;

    static readonly TRIGGER_LEFT = 0;
    static readonly TRIGGER_RIGHT = 1;
    static readonly TRIGGER_COUNT = 2;
    static readonly TRIGGER_MAX = 255;

    // Standard browser gamepad layout.
    static readonly BUTTON_SOUTH = 0;
    static readonly BUTTON_EAST = 1;
    static readonly BUTTON_WEST = 2;
    static readonly BUTTON_NORTH = 3;
    static readonly BUTTON_LEFT_SHOULDER = 4;
    static readonly BUTTON_RIGHT_SHOULDER = 5;
    static readonly BUTTON_LEFT_TRIGGER = 6;
    static readonly BUTTON_RIGHT_TRIGGER = 7;
    static readonly BUTTON_BACK = 8;
    static readonly BUTTON_START = 9;
    static readonly BUTTON_LEFT_STICK = 10;
    static readonly BUTTON_RIGHT_STICK = 11;
    static readonly BUTTON_DPAD_UP = 12;
    static readonly BUTTON_DPAD_DOWN = 13;
    static readonly BUTTON_DPAD_LEFT = 14;
    static readonly BUTTON_DPAD_RIGHT = 15;
    static readonly BUTTON_COUNT = 16;

    // ClientScript hooks use different button IDs and report triggers separately.
    static readonly HOOK_DPAD_UP = 0;
    static readonly HOOK_DPAD_DOWN = 1;
    static readonly HOOK_DPAD_LEFT = 2;
    static readonly HOOK_DPAD_RIGHT = 3;
    static readonly HOOK_START = 4;
    static readonly HOOK_BACK = 5;
    static readonly HOOK_LEFT_STICK = 6;
    static readonly HOOK_RIGHT_STICK = 7;
    static readonly HOOK_LEFT_SHOULDER = 8;
    static readonly HOOK_RIGHT_SHOULDER = 9;
    static readonly HOOK_SOUTH = 12;
    static readonly HOOK_EAST = 13;
    static readonly HOOK_WEST = 14;
    static readonly HOOK_NORTH = 15;
    static readonly HOOK_BUTTON_COUNT = 16;

    static init(): void {
        window.ongamepadconnected = ongamepadconnected;
        window.ongamepaddisconnected = ongamepaddisconnected;
    }

    static service(): void {
        const gamepad = navigator.getGamepads()[0];
        if (gamepad === undefined || gamepad === null) {
            return;
        }
        for (let button = 0; button < gamepad.buttons.length; button++) {
            const value = gamepad.buttons[button].value;
            if (button === GamepadInput.BUTTON_LEFT_TRIGGER) {
                triggers[GamepadInput.TRIGGER_LEFT] = value * GamepadInput.TRIGGER_MAX;
            } else if (button === GamepadInput.BUTTON_RIGHT_TRIGGER) {
                triggers[GamepadInput.TRIGGER_RIGHT] = value * GamepadInput.TRIGGER_MAX;
            } else if (value !== buttons[button]) {
                queueButtonEvent(hookButtonIds[button], value);
                buttons[button] = value;
            }
        }
        for (let axis = 0; axis < gamepad.axes.length; axis++) {
            let value = gamepad.axes[axis];
            if (axis === GamepadInput.AXIS_LEFT_Y || axis === GamepadInput.AXIS_RIGHT_Y) {
                value = -value;
            }
            axes[axis] = value * GamepadInput.AXIS_MAX;
        }
    }

    static getDeadZone(): number {
        return 0.2;
    }

    static getButton(): number[];
    static getButton(button: number): number | undefined;
    static getButton(button?: number): number | number[] | undefined {
        return button === undefined ? buttons : buttons[button];
    }

    // The camera reads a normalised axis. Hooks consume the scaled axis array.
    static getAxis(): number[];
    static getAxis(axis: number): number;
    static getAxis(axis?: number): number | number[] {
        return axis === undefined ? axes : axes[axis] / GamepadInput.AXIS_MAX;
    }

    static getTrigger(): number[];
    static getTrigger(trigger: number): number | undefined;
    static getTrigger(trigger?: number): number | number[] | undefined {
        return trigger === undefined ? triggers : triggers[trigger];
    }

    static getPressedButtonCount(): number {
        return pressedButtonCount;
    }

    static getHookButtonValues(): number[] {
        return hookButtonValues;
    }

    static peekButtonEvent(): GamepadButtonEvent | undefined {
        return readIndex === writeIndex ? undefined : events[readIndex];
    }

    static advanceButtonEvent(): void {
        if (readIndex !== writeIndex) {
            readIndex = (readIndex + 1) % events.length;
        }
    }
}

// Unknown browser buttons have no hook ID in this revision.
const hookButtonIds: (number | undefined)[] = [
    GamepadInput.HOOK_SOUTH,
    GamepadInput.HOOK_EAST,
    GamepadInput.HOOK_WEST,
    GamepadInput.HOOK_NORTH,
    GamepadInput.HOOK_LEFT_SHOULDER,
    GamepadInput.HOOK_RIGHT_SHOULDER,
    undefined,
    undefined,
    GamepadInput.HOOK_BACK,
    GamepadInput.HOOK_START,
    GamepadInput.HOOK_LEFT_STICK,
    GamepadInput.HOOK_RIGHT_STICK,
    GamepadInput.HOOK_DPAD_UP,
    GamepadInput.HOOK_DPAD_DOWN,
    GamepadInput.HOOK_DPAD_LEFT,
    GamepadInput.HOOK_DPAD_RIGHT
];

const buttons = new Array<number>(GamepadInput.BUTTON_COUNT);
const axes = new Array<number>(GamepadInput.AXIS_COUNT);
const triggers = new Array<number>(GamepadInput.TRIGGER_COUNT);
const hookButtonValues = new Array<number>(GamepadInput.HOOK_BUTTON_COUNT);
const events = new Array<GamepadButtonEvent>(GamepadInput.BUTTON_COUNT);
let pressedButtonCount = 0;
let writeIndex = 0;
let readIndex = 0;

function queueButtonEvent(button: number | undefined, value: number): void {
    pressedButtonCount += value > 0 ? 1 : -1;
    hookButtonValues[button] = value;
    const event = events[writeIndex];
    if (event === undefined) {
        events[writeIndex] = { button, value };
    } else {
        event.button = button;
        event.value = value;
    }
    writeIndex = (writeIndex + 1) % events.length;
    if (writeIndex === readIndex) {
        readIndex = (readIndex + 1) % events.length;
    }
}

function ongamepadconnected(_event: GamepadEvent): void {}
function ongamepaddisconnected(_event: GamepadEvent): void {}
