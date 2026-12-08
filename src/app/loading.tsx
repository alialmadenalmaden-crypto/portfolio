import {
  PATH_OUTER_AL,
  PATH_INNER_TRI,
  PATH_UPPER_L,
  PATH_SLANT_I,
} from "@/lib/aliLogoPaths";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden select-none"
      style={{
        background:
          "linear-gradient(180deg, #EDF4F8 0%, #DCE5EB 54%, #C6CFDB 100%)",
      }}
    >
      <div className="relative flex items-center justify-center w-[220px] sm:w-[290px] md:w-[340px] max-w-[78vw] animate-pulse">
        <svg
          viewBox="259 346 500 311"
          className="w-full h-auto overflow-visible drop-shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d={PATH_OUTER_AL} fill="#0F172A" />
          <path d={PATH_UPPER_L} fill="#0F172A" />
          <path d={PATH_SLANT_I} fill="#0F172A" />
          <path d={PATH_INNER_TRI} fill="#0F172A" />
          <circle cx="576" cy="407" r="17.5" fill="#D99B26" />
        </svg>
      </div>
    </div>
  );
}
