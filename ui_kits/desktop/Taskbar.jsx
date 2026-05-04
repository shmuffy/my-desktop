/* global React, StartButton */

function Taskbar({ tasks, activeId, onTaskClick, onStart, startOpen, onQuickLaunch }) {
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  const quickLaunch = [
    { id: "show-desktop", icon: "show-desktop.svg",      title: "Show Desktop" },
    { id: "ie",           icon: "internet-explorer.svg", title: "Internet Explorer" },
    { id: "media-player", icon: "media-player.svg",      title: "Windows Media Player" },
  ];

  return (
    <div style={{
      position: "absolute", left: 0, right: 0, bottom: 0, height: 30,
      background: "linear-gradient(180deg,#245edc 0%,#3a6ea5 100%)",
      borderTop: "1px solid #0c2c8a",
      display: "flex", alignItems: "stretch",
      fontFamily: "Tahoma, sans-serif",
      WebkitFontSmoothing: "none",
      zIndex: 10000,
    }}>
      <StartButton open={startOpen} onClick={onStart} />

      {/* Quick Launch */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          display: "flex", alignItems: "center",
          padding: "0 4px", gap: 2,
          borderRight: "1px solid #0c2c8a",
          boxShadow: "inset -1px 0 0 #5a8cc8",
        }}
      >
        {quickLaunch.map((q) => (
          <div
            key={q.id} title={q.title}
            onClick={() => onQuickLaunch && onQuickLaunch(q.id)}
            style={{
              width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "default",
            }}
          >
            <img src={`../../assets/icons/${q.icon}`} alt="" style={{ width: 16, height: 16, imageRendering: "pixelated" }}/>
          </div>
        ))}
      </div>

      {/* Task pills */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "2px 4px", gap: 3, overflow: "hidden" }}>
        {tasks.map((t) => (
          <div
            key={t.id}
            onClick={() => onTaskClick(t.id)}
            style={{
              font: "11px Tahoma, sans-serif",
              color: "#fff",
              background: activeId === t.id && !t.minimized
                ? "linear-gradient(180deg,#1f66d9,#3f8cf3)"
                : "linear-gradient(180deg,#3f8cf3,#1f66d9)",
              border: "1px solid #003c9d",
              padding: "2px 8px",
              display: "flex", alignItems: "center", gap: 6,
              height: 22, boxSizing: "border-box",
              maxWidth: 180,
              boxShadow: activeId === t.id && !t.minimized ? "inset 1px 1px 0 #003c9d" : "none",
              cursor: "default", userSelect: "none",
              overflow: "hidden",
            }}
          >
            <img src={`../../assets/icons/${t.icon}`} alt="" style={{ width: 14, height: 14, imageRendering: "pixelated", flexShrink: 0 }}/>
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
          </div>
        ))}
      </div>

      {/* System tray */}
      <div style={{
        display: "flex", alignItems: "center",
        background: "linear-gradient(180deg,#1093d0,#0a76b3)",
        borderLeft: "1px solid #003c9d",
        padding: "0 8px",
        color: "#fff", font: "11px Tahoma, sans-serif", gap: 6,
        boxShadow: "inset 1px 0 0 #1c4789",
      }}>
        <img src="../../assets/icons/network-tray.svg" alt="Network" title="Local Area Connection" style={{ width: 16, height: 16, imageRendering: "pixelated" }}/>
        <img src="../../assets/icons/volume.svg" alt="Volume" title="Volume" style={{ width: 16, height: 16, imageRendering: "pixelated" }}/>
        <span style={{ opacity: .85, fontSize: 10, padding: "0 2px" }}>EN</span>
        <span style={{ fontWeight: 400, paddingLeft: 4 }}>{time}</span>
      </div>
    </div>
  );
}

window.Taskbar = Taskbar;
