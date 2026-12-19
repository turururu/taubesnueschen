/**
	Class that helps to manage keyboard input.
	Code by Rob Kleffner, 2011
*/

Enjine.Keys = {
    A: 65,
    B: 66,
    C: 67,
    D: 68,
    E: 69,
    F: 70,
    G: 71,
    H: 72,
    I: 73,
    J: 74,
    K: 75,
    L: 76,
    M: 77,
    N: 78,
    O: 79,
    P: 80,
    Q: 81,
    R: 82,
    S: 83,
    T: 84,
    U: 85,
    V: 86,
    W: 87,
    X: 88,
    Y: 89,
    Z: 90,
    Left: 37,
    Up: 38,
    Right: 39,
    Down: 40,
    Space: 32,
    Enter: 13
};

// TaubesNüsschen: ↑ gilt wie S (Springen), Leertaste wie A (Rennen/Schießen) –
// wie in vielen Plattformern. Die Aliase speisen denselben Pressed-State,
// sodass alle bestehenden IsKeyDown(S/A)-Checks unverändert funktionieren.
// Enter gilt wie S (s. o.): Start/Aktivieren auf Titel- und Weltkarten-Screens.
Enjine.KeyboardAliases = { 38: 83, 32: 65, 13: 83 };

Enjine.KeyboardInput = {
    Pressed: new Array(),
    
    Initialize: function() {
        var self = this;
        window.addEventListener('keydown', function(event) { self.KeyDownEvent(event); });
        window.addEventListener('keyup', function(event) { self.KeyUpEvent(event); });
        // Lost keyup (focus change, app switch) must not leave a key stuck pressed.
        window.addEventListener('blur', function() { self.ClearAll(); });
        document.addEventListener('visibilitychange', function() {
            if (document.visibilityState === 'hidden') self.ClearAll();
        });
        // Key forwarding from the parent page (TaubesNüsschen): when the iframe
        // itself lacks focus (common on iPad Safari with a Bluetooth keyboard),
        // the parent forwards keydown/keyup as messages and we apply them here.
        window.addEventListener('message', function(event) {
            if (event.source !== window.parent) return;
            var d = event.data;
            if (!d || typeof d !== 'object') return;
            if (d.type === 'taubes-modern-key') self.SetKey(+d.code, !!d.down);
            else if (d.type === 'taubes-modern-clear') self.ClearAll();
        });
    },
    
    IsKeyDown: function(key) {
        if (this.Pressed[key] != null)
            return this.Pressed[key];
        return false;
    },
    
    // Resolve an event to a legacy key code. Prefer the modern physical
    // `code` (stable across layouts, incl. Bluetooth keyboards on iPad),
    // then `key`, and only fall back to the deprecated `keyCode`.
    CodeForEvent: function(event) {
        if (!event) return null;
        var codeMap = {
            ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40,
            Space: 32, Enter: 13, NumpadEnter: 13
        };
        if (event.code && codeMap[event.code] != null) return codeMap[event.code];
        if (event.code && /^Key[A-Z]$/.test(event.code)) return event.code.charCodeAt(3);
        if (event.code && /^Digit[0-9]$/.test(event.code)) return event.code.charCodeAt(5);
        var keyMap = {
            ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40,
            ' ': 32, Spacebar: 32, Enter: 13
        };
        if (typeof event.key === 'string' && event.key) {
            if (keyMap[event.key] != null) return keyMap[event.key];
            if (event.key.length === 1) return event.key.toUpperCase().charCodeAt(0);
        }
        return event.keyCode || event.which || null;
    },

    SetKey: function(code, down) {
        if (code == null || isNaN(+code)) return;
        code = +code;
        this.Pressed[code] = !!down;
        if (Enjine.KeyboardAliases[code] != null) {
            this.Pressed[Enjine.KeyboardAliases[code]] = !!down;
        }
    },

    ClearAll: function() {
        for (var i = 0; i < this.Pressed.length; i++) this.Pressed[i] = false;
    },

    KeyDownEvent: function(event) {
        var code = this.CodeForEvent(event);
        this.SetKey(code, true);
        this.PreventScrolling(event, code);
    },

    KeyUpEvent: function(event) {
        var code = this.CodeForEvent(event);
        this.SetKey(code, false);
        this.PreventScrolling(event, code);
    },

    PreventScrolling: function(event, code) {
        // 37: left, 38: up, 39: right, 40: down, 32: space, 13: enter
        if (code == null) code = this.CodeForEvent(event);
        if (code >= 37 && code <= 40 || code === 32 || code === 13){
            event.preventDefault();
        }
    }
};
