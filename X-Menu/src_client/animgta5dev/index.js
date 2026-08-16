global.binderFunctions.animgta5dev = (event) => {
    mp.console.logInfo(event);
    if (global.tableInFocus)
        return;

    if (!global.gamemenu) animgta5dev ();
};

let menuKeyHold = false;

mp.keys.bind(0x58, true, () => {
    menuKeyHold = true;
    animgta5dev();
});

mp.keys.bind(0x58, false, () => {
    menuKeyHold = false;
    global.binderFunctions.GameMenuClose ();
});

const animgta5dev = () => {
    if (!loggedin || chatActive || cuffed) return;
    mp.gui.emmit(`window.router.setPopUp("Animgta5dev")`);
    global.gamemenu = true;
    global.menuOpen(true);
}