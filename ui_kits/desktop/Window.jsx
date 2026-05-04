/* global React */

function Window({
  id, title, icon, x, y, w, h, z, active, minimized,
  onFocus, onClose, onMin, onMax, onMove,
  menu, statusBar, children,
}) {
  const dragRef = React.useRef(null);

  function startDrag(e) {
    if (e.button !== 0) return;
    onFocus();
    const start = { mx: e.clientX, my: e.clientY, x, y };
    function move(ev) {
      onMove(id, start.x + (ev.clientX - start.mx), Math.max(0, start.y + (ev.clientY - start.my)));
    }
    function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    }
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  }

  if (minimized) return null;

  const tbButton = {
    width: 21, height: 18, padding: 0,
    font: 'bold 9px "Marlett", Tahoma, sans-serif',
    background: "#efede0",
    border: "1px solid",
    borderColor: "#fff #404040 #404040 #fff",
    boxShadow: "inset 1px 1px 0 #fff, inset -1px -1px 0 #808080",
    color: "#000", display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "default",
  };

  return (
    <div
      ref={dragRef}
      onMouseDown={onFocus}
      style={{
        position: "absolute",
        left: x, top: y, width: w, minHeight: h,
        background: "#ece9d8",
        border: "1px solid #003c9d",
        boxShadow: "4px 4px 0 rgba(0,0,0,.5)",
        zIndex: z,
        fontFamily: "Tahoma, sans-serif",
        WebkitFontSmoothing: "none",
        userSelect: "none",
      }}
    >
      <div
        onMouseDown={startDrag}
        style={{
          background: active
            ? "linear-gradient(180deg,#0058e6 0%,#3f8cf3 50%,#1f66d9 100%)"
            : "linear-gradient(180deg,#7a96df 0%,#b9c9ef 50%,#7a96df 100%)",
          color: "#fff",
          font: "700 13px Tahoma, sans-serif",
          padding: "3px 4px 3px 6px",
          display: "flex", alignItems: "center", gap: 6,
          borderRadius: "3px 3px 0 0",
          textShadow: "1px 1px 0 rgba(0,0,0,.4)",
          cursor: "default",
        }}
      >
        {icon && (
          <img src={`../../assets/icons/${icon}`} alt="" style={{ width: 14, height: 14, imageRendering: "pixelated" }} />
        )}
        <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</span>
        <button style={tbButton} onClick={onMin} title="Minimize">_</button>
        <button style={tbButton} onClick={onMax} title="Maximize">▢</button>
        <button
          style={{ ...tbButton,
            background: "#c42b1c", color: "#fff",
            borderColor: "#ff8a80 #5a0e07 #5a0e07 #ff8a80",
            boxShadow: "inset 1px 1px 0 #ff5040, inset -1px -1px 0 #7a0e07" }}
          onClick={onClose} title="Close"
        >
          ✕
        </button>
      </div>
      {menu && (
        <div style={{
          font: "11px Tahoma, sans-serif",
          background: "#ece9d8", padding: "2px 4px",
          borderBottom: "1px solid #aca899",
          display: "flex", gap: 10,
        }}>
          {menu.map((m) => (
            <span key={m} style={{ padding: "1px 6px", cursor: "default" }}>
              <span style={{ textDecoration: "underline" }}>{m[0]}</span>{m.slice(1)}
            </span>
          ))}
        </div>
      )}
      <div style={{ padding: 0 }}>{children}</div>
      {statusBar && (
        <div style={{
          borderTop: "1px solid #fff",
          boxShadow: "inset 0 1px 0 #aca899",
          font: "11px Tahoma, sans-serif",
          padding: "3px 8px",
          color: "#000",
          background: "#ece9d8",
          display: "flex", gap: 16,
        }}>
          {statusBar}
        </div>
      )}
    </div>
  );
}

window.Window = Window;
