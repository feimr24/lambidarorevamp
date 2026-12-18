/** Officer on a scooter carrying documents. The wheels touch the origin, so it can follow a path. */
export function Rider() {
  return (
    <g className="rider">
      <g transform="scale(0.6)">
        <defs>
          <linearGradient id="beam" x1="0" x2="1">
            <stop stopColor="#fff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M80-112 250-150V-34L80-98Z" fill="url(#beam)" />
        <g className="puffs" fill="#fff">
          <circle cx="-112" cy="-22" r="9" />
          <circle cx="-112" cy="-22" r="9" />
          <circle cx="-112" cy="-22" r="9" />
        </g>
        {[-62, 68].map((x) => (
          <g key={x} transform={`translate(${x} -25)`}>
            <g className="wheel">
              <circle r="25" fill="#141614" />
              <circle r="14" fill="#e9ebe8" />
              <path d="M0-14V14M-12-7 12 7M-12 7 12-7" stroke="#8b908a" strokeWidth="3" />
              <circle r="4.5" fill="#141614" />
            </g>
          </g>
        ))}
        <g className="ride-body">
          <path d="M-72-30H-112" stroke="#c9cdc8" strokeWidth="9" strokeLinecap="round" />
          {/* Scooter */}
          <path
            d="M-104-62C-102-84-84-92-58-92H2C6-74 12-54 24-48H42C48-74 48-98 52-122L66-124C72-100 78-80 92-62 96-56 94-50 88-51 70-56 52-48 44-32 42-28 38-27 34-27H-30C-32-50-48-60-64-60-76-60-84-54-90-46-100-46-105-52-104-62Z"
            fill="#c4f82a"
          />
          <path
            d="M-92-70C-72-78-40-78-8-72L-2-58C-16-50-28-52-36-56-50-66-76-68-92-62Z"
            fill="#a5d714"
          />
          <path d="M52-122 66-124C70-108 74-94 80-82L62-76C56-90 53-106 52-122Z" fill="#fff" />
          <path d="M60-120 46-138" stroke="#141614" strokeWidth="7" strokeLinecap="round" />
          <circle cx="68" cy="-108" r="9" fill="#fff" stroke="#141614" strokeWidth="4" />
          <rect x="-96" y="-102" width="96" height="14" rx="7" fill="#141614" />
          {/* Document box */}
          <rect x="-122" y="-162" width="66" height="60" rx="9" fill="#fff" />
          <path d="M-122-144V-153A9 9 0 0 1-113-162H-65A9 9 0 0 1-56-153V-144Z" fill="#108a5e" />
          <path d="M-100-136H-84L-76-128V-109H-100Z" fill="#7a27e6" />
          <path d="M-95-124H-82M-95-117H-82" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          {/* Officer */}
          <path
            d="M-28-106 20-100 22-50"
            stroke="#262b26"
            strokeWidth="20"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12-52H30C40-52 46-46 46-38H12Z" fill="#fff" />
          <path d="M-46-104C-48-130-40-160-20-166-2-168 8-156 6-140L-2-102Z" fill="#108a5e" />
          <path d="M-42-122 2-118" stroke="#c4f82a" strokeWidth="6" />
          <path
            d="M-14-150 12-122 42-134"
            stroke="#0b6a47"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="-136" r="8" fill="#e9b48c" />
          <path d="M-14-174H2V-160H-14Z" fill="#d79d74" />
          <path d="M-18-190H18C20-176 12-166 0-166-10-166-18-174-18-190Z" fill="#e9b48c" />
          <path
            d="M-28-184C-32-212-14-224 0-224 18-224 26-210 25-194L-8-192-12-176C-20-174-27-178-28-184Z"
            fill="#fff"
          />
          <path d="M-29-198C-20-204 10-206 25-200L25-193-29-188Z" fill="#108a5e" />
          <path d="M4-196 27-198C30-190 28-182 24-178L8-180Z" fill="#141614" opacity="0.82" />
        </g>
      </g>
    </g>
  );
}
