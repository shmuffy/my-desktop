/* global React */

const xpButtonBase = {
  font: "11px Tahoma, sans-serif",
  WebkitFontSmoothing: "none",
  background: "#efede0",
  border: "1px solid",
  borderColor: "#fff #404040 #404040 #fff",
  boxShadow: "inset 1px 1px 0 #fff, inset -1px -1px 0 #808080",
  padding: "4px 14px",
  minWidth: 75,
  cursor: "default",
  color: "#000",
  userSelect: "none",
};
const xpButtonPressed = {
  borderColor: "#404040 #fff #fff #404040",
  boxShadow: "inset 1px 1px 0 #808080, inset -1px -1px 0 #fff",
  padding: "5px 13px 3px 15px",
};

function XPButton({ children, onClick, defaultBtn, disabled, style }) {
  const [pressed, setPressed] = React.useState(false);
  const [hover, setHover] = React.useState(false);
  const s = {
    ...xpButtonBase,
    ...(pressed ? xpButtonPressed : null),
    ...(hover && !disabled
      ? { borderColor: "#0058e6 #003c9d #003c9d #0058e6" }
      : null),
    ...(defaultBtn ? { outline: "1px solid #000", outlineOffset: -1 } : null),
    ...(disabled ? { color: "#808080", textShadow: "1px 1px 0 #fff" } : null),
    ...style,
  };
  return (
    <button
      style={s}
      onMouseDown={() => !disabled && setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => { setPressed(false); setHover(false); }}
      onMouseEnter={() => setHover(true)}
      onClick={(e) => !disabled && onClick && onClick(e)}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// The rounded green Start button
function StartButton({ open, onClick }) {
  const [press, setPress] = React.useState(false);
  return (
    <button
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      onMouseLeave={() => setPress(false)}
      onClick={onClick}
      style={{
        position: "relative",
        font: "italic 700 14px Tahoma, sans-serif",
        WebkitFontSmoothing: "none",
        color: "#fff",
        background:
          (open || press)
            ? "linear-gradient(180deg,#2c6a2c 0%,#3a7a3a 50%,#2c6a2c 100%)"
            : "linear-gradient(180deg,#388438 0%,#6fbf6f 50%,#388438 100%)",
        padding: "0 22px 0 36px",
        height: 28,
        border: "none",
        borderRadius: "0 14px 14px 0",
        textShadow: "1px 1px 0 rgba(0,0,0,.4)",
        cursor: "default",
        userSelect: "none",
        boxShadow: open ? "inset 0 0 0 1px #1a4a1a" : "none",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 10,
          top: "50%",
          transform: "translateY(-50%)",
          width: 18,
          height: 18,
          backgroundImage: "url('../../assets/logo-8x8.svg')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          imageRendering: "pixelated",
        }}
      />
      start
    </button>
  );
}

window.XPButton = XPButton;
window.StartButton = StartButton;
