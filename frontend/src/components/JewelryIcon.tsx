import { Category, GEMSTONE_COLORS, Gemstone, METAL_COLORS, Metal } from "@/lib/types";

interface JewelryIconProps {
  category: Category;
  metal: Metal;
  gemstone: Gemstone;
  className?: string;
}

export default function JewelryIcon({
  category,
  metal,
  gemstone,
  className,
}: JewelryIconProps) {
  const metalColor = METAL_COLORS[metal];
  const gemColor = GEMSTONE_COLORS[gemstone];
  const hasGem = gemstone !== "none";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`${category} in ${metal}${hasGem ? ` with ${gemstone}` : ""}`}
    >
      <defs>
        <radialGradient id={`shine-${metal}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor={metalColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {category === "ring" && (
        <g>
          <circle
            cx="100"
            cy="120"
            r="55"
            fill="none"
            stroke={metalColor}
            strokeWidth="14"
          />
          <circle cx="100" cy="120" r="55" fill={`url(#shine-${metal})`} />
          {hasGem && (
            <g>
              <polygon
                points="100,45 118,68 100,90 82,68"
                fill={gemColor}
                stroke="#ffffffaa"
                strokeWidth="2"
              />
              <polygon points="100,45 118,68 100,58" fill="#ffffff40" />
            </g>
          )}
        </g>
      )}

      {category === "necklace" && (
        <g>
          <path
            d="M40,40 C40,110 160,110 160,40"
            fill="none"
            stroke={metalColor}
            strokeWidth="6"
          />
          {hasGem ? (
            <g>
              <polygon
                points="100,108 116,128 100,148 84,128"
                fill={gemColor}
                stroke="#ffffffaa"
                strokeWidth="2"
              />
              <polygon points="100,108 116,128 100,120" fill="#ffffff40" />
            </g>
          ) : (
            <circle cx="100" cy="118" r="10" fill={metalColor} />
          )}
        </g>
      )}

      {category === "pendant" && (
        <g>
          <path
            d="M60,35 C60,70 140,70 140,35"
            fill="none"
            stroke={metalColor}
            strokeWidth="6"
          />
          <circle cx="100" cy="70" r="8" fill="none" stroke={metalColor} strokeWidth="5" />
          {hasGem ? (
            <g>
              <polygon
                points="100,80 128,120 100,165 72,120"
                fill={gemColor}
                stroke="#ffffffaa"
                strokeWidth="2"
              />
              <polygon points="100,80 128,120 100,110" fill="#ffffff40" />
            </g>
          ) : (
            <rect x="78" y="80" width="44" height="70" rx="10" fill={metalColor} />
          )}
        </g>
      )}

      {category === "earrings" && (
        <g>
          {[65, 135].map((cx) => (
            <g key={cx}>
              <path
                d={`M${cx},35 a8,8 0 1,1 0.1,0`}
                fill="none"
                stroke={metalColor}
                strokeWidth="5"
              />
              {hasGem ? (
                <polygon
                  points={`${cx},48 ${cx + 14},72 ${cx},96 ${cx - 14},72`}
                  fill={gemColor}
                  stroke="#ffffffaa"
                  strokeWidth="2"
                />
              ) : (
                <circle cx={cx} cy="70" r="16" fill={metalColor} />
              )}
            </g>
          ))}
        </g>
      )}

      {category === "bracelet" && (
        <g>
          <ellipse
            cx="100"
            cy="100"
            rx="70"
            ry="40"
            fill="none"
            stroke={metalColor}
            strokeWidth="12"
          />
          <ellipse cx="100" cy="100" rx="70" ry="40" fill={`url(#shine-${metal})`} />
          {hasGem && (
            <polygon
              points="100,60 114,80 100,100 86,80"
              fill={gemColor}
              stroke="#ffffffaa"
              strokeWidth="2"
            />
          )}
        </g>
      )}
    </svg>
  );
}
