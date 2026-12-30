import { FLAGS } from "../constants/colors";

/** Machapuchare's twin summit and its neighbours, drawn small enough to sit on a line. */
const Peaks = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 56" className={className} aria-hidden>
    <circle cx="136" cy="22" r="9" fill={FLAGS.yellow} />
    <path d="M0 56 L22 36 L32 42 L52 24 L66 38 L80 56 Z M128 56 L150 34 L160 40 L174 28 L200 56 Z" fill="#CDBFB1" />
    <path d="M52 56 L78 34 L88 24 L103 3 L107 9 L111 6 L122 24 L134 36 L156 56 Z" fill="#B2937A" />
    <path d="M103 3 L107 9 L111 6 L122 24 L134 36 L156 56 H106 L102 38 L105 22 Z" fill="#6B3E22" />
  </svg>
);

export default Peaks;
