export default function PickingPlacingRobot() {
  return (
    <div className="pickplace-scene pickplace-scene--industrial" role="img" aria-label="Large slim industrial robotic arm picking up a component and placing it on a conveyor">
      <div className="pickplace-label label-pick"><span /> PICK</div>
      <div className="pickplace-label label-place"><span /> PLACE</div>
      <svg viewBox="0 0 1000 620" className="pickplace-svg" aria-hidden="true">
        <defs>
          <linearGradient id="armSteel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF"/><stop offset=".5" stopColor="#F0F3F8"/><stop offset="1" stopColor="#AAB4C3"/>
          </linearGradient>
          <linearGradient id="jointSteel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFFFFF"/><stop offset=".55" stopColor="#AAB4C2"/><stop offset="1" stopColor="#667386"/>
          </linearGradient>
          <filter id="armShadow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur"/>
            <feOffset dy="6"/><feComponentTransfer><feFuncA type="linear" slope=".24"/></feComponentTransfer>
            <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Infeed and outfeed conveyors */}
        <g fill="none" stroke="#FFFFFF" strokeLinecap="round" className="robot-workcell">
          <path d="M55 475H350M650 475H945" strokeWidth="7" opacity=".9"/>
          <path d="M55 491H350M650 491H945" strokeWidth="2" opacity=".58"/>
          {Array.from({length:9},(_,i)=><path key={i} d={`M${82+i*32} 475V491 M${672+i*32} 475V491`} strokeWidth="2" opacity=".52"/>)}
          <path d="M82 491V535H325V491M675 491V535H918V491" strokeWidth="2" opacity=".34"/>
        </g>

        {/* Fixed industrial pedestal */}
        <g filter="url(#armShadow)">
          <path d="M440 430H560L579 474H421Z" fill="url(#armSteel)" stroke="#FFFFFF" strokeWidth="2"/>
          <path d="M452 405H548V433H452Z" fill="url(#jointSteel)" stroke="#FFFFFF" strokeWidth="2"/>
          <ellipse cx="500" cy="405" rx="60" ry="17" fill="#E8ECF2" stroke="#FFFFFF" strokeWidth="3"/>
          <ellipse cx="500" cy="405" rx="31" ry="9" fill="#7C8798"/>
        </g>

        {/* Large-reach, slender industrial robot arm */}
        <g transform="translate(500 330)" filter="url(#armShadow)">
          <g className="industrial-arm">
          {/* Shoulder housing */}
          <circle cx="0" cy="0" r="35" fill="url(#jointSteel)" stroke="#FFFFFF" strokeWidth="4"/>
          <circle cx="0" cy="0" r="19" fill="#788496" stroke="#F9FAFC" strokeWidth="5"/>
          <circle cx="0" cy="0" r="7" fill="#E8EDF4"/>

          {/* Upper arm: long narrow cast-metal beam */}
          <path d="M-17 -19L-139 -79Q-153 -87 -144 -102L-131 -122Q-123 -135 -109 -126L14 -34Z"
                fill="url(#armSteel)" stroke="#FFFFFF" strokeWidth="3"/>
          <path d="M-129 -111L-18 -30" stroke="#FFFFFF" strokeWidth="6" opacity=".86"/>
          <path d="M-119 -125L-8 -47" stroke="#8793A4" strokeWidth="2" opacity=".48"/>

          {/* Elbow rotary joint */}
          <g className="industrial-elbow">
            <circle cx="-130" cy="-105" r="27" fill="url(#jointSteel)" stroke="#FFFFFF" strokeWidth="4"/>
            <circle cx="-130" cy="-105" r="13" fill="#778395" stroke="#F7F9FC" strokeWidth="4"/>
            <circle cx="-130" cy="-105" r="5" fill="#E9EDF4"/>

            {/* Long slender forearm */}
            <path d="M-150 -91L-223 76Q-230 91 -215 98L-194 108Q-180 114 -174 98L-111 -76Z"
                  fill="url(#armSteel)" stroke="#FFFFFF" strokeWidth="3"/>
            <path d="M-211 83L-139 -76" stroke="#FFFFFF" strokeWidth="5" opacity=".88"/>
            <path d="M-190 101L-123 -69" stroke="#8793A4" strokeWidth="2" opacity=".48"/>

            {/* Wrist axis and precision gripper */}
            <g className="industrial-wrist">
              <circle cx="-199" cy="99" r="22" fill="url(#jointSteel)" stroke="#FFFFFF" strokeWidth="4"/>
              <circle cx="-199" cy="99" r="10" fill="#788496" stroke="#F8FAFC" strokeWidth="4"/>
              <path d="M-199 120V148" stroke="#F5F7FA" strokeWidth="12" strokeLinecap="round"/>
              <g className="industrial-gripper">
                <path d="M-199 146L-219 166V190M-199 146L-179 166V190"
                      fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M-225 190H-213M-185 190H-173" stroke="#DCE2EB" strokeWidth="6" strokeLinecap="round"/>
              </g>
            </g>
          </g>
          </g>
        </g>

        {/* Part on input conveyor */}
        <g className="robot-pick-part">
          <rect x="275" y="441" width="44" height="34" rx="3" fill="url(#armSteel)" stroke="#FFFFFF" strokeWidth="2"/>
          <path d="M284 450H310M284 459H310M284 468H306" stroke="#929EAF" strokeWidth="2"/>
        </g>
        {/* Part carried with the gripper */}
        <g className="robot-carried-part">
          <rect x="-20" y="-16" width="40" height="32" rx="3" fill="url(#armSteel)" stroke="#FFFFFF" strokeWidth="2"/>
          <path d="M-11 -7H11M-11 1H11M-11 9H8" stroke="#929EAF" strokeWidth="2"/>
        </g>
        {/* Part on output conveyor */}
        <g className="robot-placed-part">
          <rect x="708" y="441" width="44" height="34" rx="3" fill="url(#armSteel)" stroke="#FFFFFF" strokeWidth="2"/>
          <path d="M717 450H743M717 459H743M717 468H739" stroke="#929EAF" strokeWidth="2"/>
        </g>

        <g fill="#FFFFFF" opacity=".78" fontSize="12" fontFamily="Arial,sans-serif" letterSpacing="2">
          <text x="72" y="575">INFEED CONVEYOR</text>
          <text x="720" y="575">OUTFEED CONVEYOR</text>
        </g>
      </svg>
      <div className="pickplace-caption">
        <span className="pickplace-live"><i/> AUTOMATED PICK &amp; PLACE</span>
        <span>INDUSTRIAL ROBOT CELL</span>
      </div>
    </div>
  );
}
