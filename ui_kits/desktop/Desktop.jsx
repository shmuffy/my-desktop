/* global React, DesktopIcon, Window, Taskbar, StartMenu,
   MyComputerApp, MyDocumentsApp, MyPicturesApp, MyNetworkApp, RecycleBinApp,
   InternetExplorerApp, ControlPanelApp, NotepadApp, TerminalApp, RunApp, SAMPLE_OWNER */

const APP_DEFS = {
  mycomputer: { title: "My Computer",     icon: "my-computer.svg",       w: 560, h: 380, menu: ["File","Edit","View","Favorites","Tools","Help"] },
  mydocs:     { title: "My Documents",    icon: "my-documents.svg",      w: 560, h: 360, menu: ["File","Edit","View","Favorites","Tools","Help"] },
  mypics:     { title: "My Pictures",     icon: "image.svg",             w: 560, h: 360, menu: ["File","Edit","View","Favorites","Tools","Help"] },
  mynet:      { title: "My Network Places", icon: "my-network-places.svg", w: 520, h: 340, menu: ["File","Edit","View","Favorites","Tools","Help"] },
  ie:         { title: "MSN.com - Microsoft Internet Explorer", icon: "internet-explorer.svg", w: 640, h: 420, menu: ["File","Edit","View","Favorites","Tools","Help"] },
  recycle:    { title: "Recycle Bin",     icon: "recycle-bin.svg",       w: 460, h: 280, menu: ["File","Edit","View","Help"] },
  controlpanel: { title: "Control Panel", icon: "control-panel.svg",     w: 560, h: 380, menu: ["File","Edit","View","Favorites","Tools","Help"] },
  notepad:    { title: "Untitled - Notepad", icon: "notepad.svg",        w: 480, h: 320, menu: ["File","Edit","Format","View","Help"] },
  cmd:        { title: "Command Prompt",  icon: "terminal.svg",          w: 520, h: 320, menu: null },
  run:        { title: "Run",             icon: "my-computer.svg",       w: 360, h: 160, menu: null },
};

const DESKTOP_ICONS = [
  { id: "mycomputer", icon: "my-computer.svg",       label: "My Computer" },
  { id: "mydocs",     icon: "my-documents.svg",      label: "My Documents" },
  { id: "mynet",      icon: "my-network-places.svg", label: "My Network Places" },
  { id: "ie",         icon: "internet-explorer.svg", label: "Internet Explorer" },
  { id: "recycle",    icon: "recycle-bin.svg",       label: "Recycle Bin" },
];

function Desktop({ owner = SAMPLE_OWNER }) {
  const [windows, setWindows] = React.useState([]);
  const [topZ, setTopZ] = React.useState(100);
  const [selected, setSelected] = React.useState(null);
  const [startOpen, setStartOpen] = React.useState(false);
  const [ctxMenu, setCtxMenu] = React.useState(null);

  function openApp(id, payload) {
    setStartOpen(false);
    const def = APP_DEFS[id];
    if (!def) return;
    const existing = windows.find((w) => w.id === id);
    if (existing) {
      setWindows((ws) => ws.map((w) => w.id === id ? { ...w, minimized: false, z: topZ + 1 } : w));
      setTopZ(topZ + 1);
      return;
    }
    const x = 80 + (windows.length % 4) * 30;
    const y = 50 + (windows.length % 4) * 30;
    setWindows((ws) => [...ws, { id, x, y, z: topZ + 1, minimized: false, payload, ...def }]);
    setTopZ(topZ + 1);
  }
  function focus(id) {
    setWindows((ws) => ws.map((w) => w.id === id ? { ...w, z: topZ + 1, minimized: false } : w));
    setTopZ(topZ + 1);
    setStartOpen(false);
  }
  function close(id)    { setWindows((ws) => ws.filter((w) => w.id !== id)); }
  function minimize(id) { setWindows((ws) => ws.map((w) => w.id === id ? { ...w, minimized: true } : w)); }
  function maximize(id) {
    setWindows((ws) => ws.map((w) => {
      if (w.id !== id) return w;
      if (w._max) return { ...w, _max: false, x: w._sx, y: w._sy, w: w._sw, h: w._sh };
      return { ...w, _max: true, _sx: w.x, _sy: w.y, _sw: w.w, _sh: w.h, x: 0, y: 0, w: window.innerWidth, h: window.innerHeight - 30 };
    }));
  }
  function move(id, x, y) { setWindows((ws) => ws.map((w) => w.id === id ? { ...w, x, y } : w)); }
  function taskClick(id) {
    const w = windows.find((w) => w.id === id);
    if (!w) return;
    if (w.minimized) focus(id);
    else if (w.z === topZ) minimize(id);
    else focus(id);
  }

  function renderApp(w) {
    switch (w.id) {
      case "mycomputer":   return <MyComputerApp onOpen={openApp} />;
      case "mydocs":       return <MyDocumentsApp onOpen={openApp} />;
      case "mypics":       return <MyPicturesApp />;
      case "mynet":        return <MyNetworkApp />;
      case "ie":           return <InternetExplorerApp />;
      case "recycle":      return <RecycleBinApp />;
      case "controlpanel": return <ControlPanelApp />;
      case "notepad":      return <NotepadApp />;
      case "cmd":          return <TerminalApp />;
      case "run":          return <RunApp onClose={() => close("run")} />;
      default:             return <div style={{ padding: 14 }}>—</div>;
    }
  }

  function onContext(e) {
    e.preventDefault();
    setStartOpen(false);
    setCtxMenu({ x: e.clientX, y: e.clientY });
  }

  return (
    <div
      onMouseDown={() => { setSelected(null); setStartOpen(false); setCtxMenu(null); }}
      onContextMenu={onContext}
      style={{
        position: "fixed", inset: 0, overflow: "hidden",
        background: "url('../../assets/wallpapers/bliss.jpg') center/cover no-repeat #3a6ea5",
        cursor: "default",
        fontFamily: "Tahoma, sans-serif",
        WebkitFontSmoothing: "none",
      }}
    >
      {/* Desktop icons (left column) */}
      <div style={{ position: "absolute", top: 16, left: 12, display: "grid", gridTemplateColumns: "75px", rowGap: 4 }}>
        {DESKTOP_ICONS.filter((d) => d.id !== "recycle").map((d) => (
          <DesktopIcon
            key={d.id}
            icon={d.icon}
            label={d.label}
            selected={selected === d.id}
            onSelect={() => setSelected(d.id)}
            onOpen={() => openApp(d.id)}
          />
        ))}
      </div>

      {/* Recycle Bin pinned bottom-right (the canonical XP placement) */}
      <div style={{ position: "absolute", bottom: 44, right: 16 }}>
        {DESKTOP_ICONS.filter((d) => d.id === "recycle").map((d) => (
          <DesktopIcon
            key={d.id}
            icon={d.icon}
            label={d.label}
            selected={selected === d.id}
            onSelect={() => setSelected(d.id)}
            onOpen={() => openApp(d.id)}
          />
        ))}
      </div>

      {/* Right-click context menu */}
      {ctxMenu && (
        <DesktopContextMenu
          x={ctxMenu.x} y={ctxMenu.y}
          onClose={() => setCtxMenu(null)}
        />
      )}

      {/* Windows */}
      {windows.map((w) => (
        <Window
          key={w.id} {...w}
          active={w.z === topZ && !w.minimized}
          onFocus={() => focus(w.id)}
          onClose={(e) => { e?.stopPropagation?.(); close(w.id); }}
          onMin={(e) => { e?.stopPropagation?.(); minimize(w.id); }}
          onMax={(e) => { e?.stopPropagation?.(); maximize(w.id); }}
          onMove={move}
        >
          {renderApp(w)}
        </Window>
      ))}

      {/* Start menu */}
      {startOpen && (
        <StartMenu
          owner={owner.name}
          onPick={(id) => openApp(id)}
          onClose={() => setStartOpen(false)}
        />
      )}

      {/* Taskbar */}
      <Taskbar
        tasks={windows.map((w) => ({ id: w.id, title: w.title, icon: w.icon, minimized: w.minimized }))}
        activeId={(windows.find((w) => w.z === topZ && !w.minimized) || {}).id}
        onTaskClick={taskClick}
        onStart={(e) => { e?.stopPropagation?.(); setStartOpen((o) => !o); }}
        startOpen={startOpen}
        onQuickLaunch={(id) => openApp(id)}
      />
    </div>
  );
}

function DesktopContextMenu({ x, y, onClose }) {
  const items = [
    { label: "Arrange Icons By", chevron: true },
    { label: "Refresh" },
    { sep: true },
    { label: "Paste", disabled: true },
    { label: "Paste Shortcut", disabled: true },
    { sep: true },
    { label: "New", chevron: true },
    { sep: true },
    { label: "Properties" },
  ];
  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      onClick={onClose}
      style={{
        position: "absolute", left: x, top: y, zIndex: 99999,
        background: "#fff",
        border: "1px solid",
        borderColor: "#fff #404040 #404040 #fff",
        boxShadow: "1px 1px 0 #000, inset 1px 1px 0 #fff, inset -1px -1px 0 #aca899",
        font: "11px Tahoma, sans-serif",
        WebkitFontSmoothing: "none",
        padding: "2px",
        minWidth: 180,
        userSelect: "none",
      }}
    >
      {items.map((it, i) => it.sep ? (
        <div key={i} style={{ height: 1, background: "#aca899", margin: "3px 1px", boxShadow: "0 1px 0 #fff" }}/>
      ) : (
        <CtxItem key={i} {...it} />
      ))}
    </div>
  );
}
function CtxItem({ label, chevron, disabled }) {
  const [hov, setHov] = React.useState(false);
  return (
    <div
      onMouseEnter={() => !disabled && setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "3px 24px 3px 22px",
        position: "relative",
        color: disabled ? "#808080" : (hov ? "#fff" : "#000"),
        background: hov && !disabled ? "#316ac5" : "transparent",
        cursor: "default",
      }}
    >
      {label}
      {chevron && <span style={{ position: "absolute", right: 6, top: 3 }}>▶</span>}
    </div>
  );
}

window.Desktop = Desktop;
