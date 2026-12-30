interface MomoIconProps {
  className?: string;
}

const MomoIcon = ({ className = "w-4 h-4" }: MomoIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    {/* Steaming momo / dumpling */}
    <path d="M9 5.5c0-1 .8-1.5.8-2.5" />
    <path d="M12 5c0-1 .8-1.5.8-2.5" />
    <path d="M15 5.5c0-1 .8-1.5.8-2.5" />
    <path d="M3.5 16.5C3.5 11.8 7.2 8 12 8s8.5 3.8 8.5 8.5c0 1.6-1.2 2.5-3 2.5h-11c-1.8 0-3-.9-3-2.5Z" />
    <path d="M12 8c-.6 1.8-.9 3.6-.8 5.2" />
    <path d="M8.8 9c-.2 1.6 0 3 .5 4.2" />
    <path d="M15.2 9c.2 1.6 0 3-.5 4.2" />
  </svg>
);

export default MomoIcon;
