type SvgIconProps = {
    iconScale?: number;
    iconHeight?: number;
    disabled?: boolean;
    active?: boolean;
    label: string,
    icon: string,
    onClick: (() => void) | null
}

function SvgIcon({iconScale, label, icon, onClick, disabled = false, active, iconHeight}: SvgIconProps) {
    const mask = `url("${icon}")`;
    return (
        <span onClick={() => onClick ? onClick() : null}
              className={`icon ${onClick ? "clickable" : ""} ${active ? "active" : ""}`}
              role="img"
              aria-label={label}
              style={{
                  maskImage: mask,
                  WebkitMaskImage: mask,
                  scale: iconScale ? iconScale : 1,
                  opacity: disabled ? 0.4 : 1,
                  width: iconHeight ? iconHeight + "px" : "2rem",
                  height: iconHeight ? iconHeight + "px" : "2rem"
              }}

        />

    )
}

export default SvgIcon;