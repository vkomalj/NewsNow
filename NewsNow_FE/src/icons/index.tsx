export const RadioIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="2" />
    <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
  </svg>
);
export const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const AiIcon = ({ size = 16 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" fill="none">
    <g clipPath="url(#clip0_97_2472)">
      <path d="M6.62467 10.3334C6.56515 10.1026 6.44489 9.89209 6.27641 9.72361C6.10793 9.55513 5.89738 9.43488 5.66667 9.37536L1.57667 8.32069C1.50689 8.30088 1.44547 8.25886 1.40174 8.20099C1.35801 8.14312 1.33435 8.07256 1.33435 8.00002C1.33435 7.92749 1.35801 7.85693 1.40174 7.79906C1.44547 7.74119 1.50689 7.69916 1.57667 7.67936L5.66667 6.62402C5.8973 6.56456 6.10779 6.44441 6.27627 6.27605C6.44474 6.10769 6.56504 5.89728 6.62467 5.66669L7.67933 1.57669C7.69894 1.50664 7.74092 1.44492 7.79888 1.40095C7.85684 1.35699 7.92759 1.33319 8.00033 1.33319C8.07308 1.33319 8.14383 1.35699 8.20179 1.40095C8.25974 1.44492 8.30173 1.50664 8.32133 1.57669L9.37533 5.66669C9.43485 5.8974 9.55511 6.10795 9.72359 6.27644C9.89207 6.44492 10.1026 6.56517 10.3333 6.62469L14.4233 7.67869C14.4937 7.69809 14.5557 7.74003 14.5999 7.79807C14.6441 7.85612 14.668 7.92706 14.668 8.00002C14.668 8.07298 14.6441 8.14393 14.5999 8.20197C14.5557 8.26002 14.4937 8.30196 14.4233 8.32136L10.3333 9.37536C10.1026 9.43488 9.89207 9.55513 9.72359 9.72361C9.55511 9.89209 9.43485 10.1026 9.37533 10.3334L8.32067 14.4234C8.30106 14.4934 8.25908 14.5551 8.20112 14.5991C8.14316 14.6431 8.07241 14.6669 7.99967 14.6669C7.92692 14.6669 7.85617 14.6431 7.79821 14.5991C7.74026 14.5551 7.69827 14.4934 7.67867 14.4234L6.62467 10.3334Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.3334 2V4.66667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14.6667 3.33331H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.66663 11.3333V12.6666" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.33333 12H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="clip0_97_2472">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
export const RefreshIcon = ({ spinning }: { spinning?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={spinning ? "animate-spin" : ""}>
    <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);
export const ChevronRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
export const ChevronDownIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
export const ExpandIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" /><line x1="3" y1="21" x2="10" y2="14" />
  </svg>
);
export const SmileIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M8 13s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);
export const FrownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M16 16s-1.5-2-4-2-4 2-4 2" />
    <line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);
export const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);
export const BotIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2" /><circle cx="12" cy="5" r="2" />
    <path d="M12 7v4" /><line x1="8" y1="16" x2="8" y2="16" /><line x1="16" y1="16" x2="16" y2="16" />
  </svg>
);
export const LoaderIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);
export const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
export const AlertIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export const PlayIcon = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.66699 6.66648C6.66685 6.19727 6.79052 5.73633 7.0255 5.3302C7.26049 4.92407 7.59847 4.58713 8.00533 4.35341C8.41218 4.11968 8.8735 3.99745 9.34271 3.99904C9.81192 4.00063 10.2724 4.126 10.6777 4.36248L26.6737 13.6931C27.0773 13.9274 27.4125 14.2635 27.6456 14.6678C27.8787 15.0722 28.0016 15.5306 28.002 15.9973C28.0024 16.4641 27.8803 16.9227 27.6479 17.3275C27.4155 17.7322 27.0809 18.0689 26.6777 18.3038L10.6777 27.6371C10.2724 27.8736 9.81192 27.999 9.34271 28.0006C8.8735 28.0022 8.41218 27.8799 8.00533 27.6462C7.59847 27.4125 7.26049 27.0756 7.0255 26.6694C6.79052 26.2633 6.66685 25.8024 6.66699 25.3331V6.66648Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PauseIcon = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.9993 4H19.9993C19.263 4 18.666 4.59695 18.666 5.33333V26.6667C18.666 27.403 19.263 28 19.9993 28H23.9993C24.7357 28 25.3327 27.403 25.3327 26.6667V5.33333C25.3327 4.59695 24.7357 4 23.9993 4Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11.9993 4H7.99935C7.26297 4 6.66602 4.59695 6.66602 5.33333V26.6667C6.66602 27.403 7.26297 28 7.99935 28H11.9993C12.7357 28 13.3327 27.403 13.3327 26.6667V5.33333C13.3327 4.59695 12.7357 4 11.9993 4Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const SkipBackIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.9996 6.00006C11.9995 5.60456 11.8821 5.21796 11.6624 4.88915C11.4426 4.56033 11.1303 4.30405 10.7649 4.15271C10.3995 4.00137 9.99742 3.96176 9.60951 4.0389C9.2216 4.11603 8.86528 4.30644 8.58557 4.58606L2.58557 10.5861C2.21063 10.9611 2 11.4697 2 12.0001C2 12.5304 2.21063 13.039 2.58557 13.4141L8.58557 19.4141C8.86528 19.6937 9.2216 19.8841 9.60951 19.9612C9.99742 20.0384 10.3995 19.9988 10.7649 19.8474C11.1303 19.6961 11.4426 19.4398 11.6624 19.111C11.8821 18.7822 11.9995 18.3956 11.9996 18.0001V6.00006Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21.9996 6.00006C21.9995 5.60456 21.8821 5.21796 21.6624 4.88915C21.4426 4.56033 21.1303 4.30405 20.7649 4.15271C20.3995 4.00137 19.9974 3.96176 19.6095 4.0389C19.2216 4.11603 18.8653 4.30644 18.5856 4.58606L12.5856 10.5861C12.2106 10.9611 12 11.4697 12 12.0001C12 12.5304 12.2106 13.039 12.5856 13.4141L18.5856 19.4141C18.8653 19.6937 19.2216 19.8841 19.6095 19.9612C19.9974 20.0384 20.3995 19.9988 20.7649 19.8474C21.1303 19.6961 21.4426 19.4398 21.6624 19.111C21.8821 18.7822 21.9995 18.3956 21.9996 18.0001V6.00006Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const SkipForwardIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 6.00006C12.0001 5.60456 12.1174 5.21796 12.3372 4.88915C12.557 4.56033 12.8693 4.30405 13.2347 4.15271C13.6001 4.00137 14.0022 3.96176 14.3901 4.0389C14.778 4.11603 15.1343 4.30644 15.414 4.58606L21.414 10.5861C21.7889 10.9611 21.9996 11.4697 21.9996 12.0001C21.9996 12.5304 21.7889 13.039 21.414 13.4141L15.414 19.4141C15.1343 19.6937 14.778 19.8841 14.3901 19.9612C14.0022 20.0384 13.6001 19.9988 13.2347 19.8474C12.8693 19.6961 12.557 19.4398 12.3372 19.111C12.1174 18.7822 12.0001 18.3956 12 18.0001V6.00006Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 6.00006C2.00008 5.60456 2.11743 5.21796 2.3372 4.88915C2.55697 4.56033 2.86929 4.30405 3.23469 4.15271C3.60009 4.00137 4.00216 3.96176 4.39006 4.0389C4.77797 4.11603 5.1343 4.30644 5.414 4.58606L11.414 10.5861C11.7889 10.9611 11.9996 11.4697 11.9996 12.0001C11.9996 12.5304 11.7889 13.039 11.414 13.4141L5.414 19.4141C5.1343 19.6937 4.77797 19.8841 4.39006 19.9612C4.00216 20.0384 3.60009 19.9988 3.23469 19.8474C2.86929 19.6961 2.55697 19.4398 2.3372 19.111C2.11743 18.7822 2.00008 18.3956 2 18.0001V6.00006Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const VisualizerIcon = () => (
  <div className="flex items-end gap-1 h-12">
    <div className="w-2 bg-main-400/90 rounded-full animate-[visualizer_0.8s_ease-in-out_infinite] h-4" />
    <div className="w-2 bg-main-400/90 rounded-full animate-[visualizer_1.1s_ease-in-out_infinite] h-10" />
    <div className="w-2 bg-main-400/90 rounded-full animate-[visualizer_0.9s_ease-in-out_infinite] h-6" />
    <div className="w-2 bg-main-400/90 rounded-full animate-[visualizer_1.2s_ease-in-out_infinite] h-12" />
    <div className="w-2 bg-main-400/90 rounded-full animate-[visualizer_1s_ease-in-out_infinite] h-8" />
  </div>
);

export const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
<path d="M11.0832 12.25V11.0833C11.0832 10.4645 10.8373 9.871 10.3998 9.43342C9.96217 8.99583 9.36868 8.75 8.74984 8.75H5.24984C4.631 8.75 4.03751 8.99583 3.59992 9.43342C3.16234 9.871 2.9165 10.4645 2.9165 11.0833V12.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M6.99984 6.41667C8.2885 6.41667 9.33317 5.372 9.33317 4.08333C9.33317 2.79467 8.2885 1.75 6.99984 1.75C5.71117 1.75 4.6665 2.79467 4.6665 4.08333C4.6665 5.372 5.71117 6.41667 6.99984 6.41667Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
);