const iconProps = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

function Icon({ children, ...props }) { return <svg {...iconProps} {...props}>{children}</svg>; }
export function FilmIcon(props) { return <Icon {...props}><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 5v14M16 5v14M4 9h4M16 9h4M4 15h4M16 15h4" /></Icon>; }
export function SparkIcon(props) { return <Icon {...props}><path d="M12 2l1.8 5.6L19 9.5l-5.2 1.9L12 17l-1.8-5.6L5 9.5l5.2-1.9L12 2Z" /><path d="M19 17v5M16.5 19.5h5" /></Icon>; }
export function MailIcon(props) { return <Icon {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></Icon>; }
export function CameraIcon(props) { return <Icon {...props}><path d="M4 8h3l1.5-2h7L17 8h3v10H4Z" /><circle cx="12" cy="13" r="3.5" /></Icon>; }
export function MenuIcon(props) { return <Icon {...props}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>; }
export function CloseIcon(props) { return <Icon {...props}><path d="m6 6 12 12M18 6 6 18" /></Icon>; }
export function SunIcon(props) { return <Icon {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></Icon>; }
export function MoonIcon(props) { return <Icon {...props}><path d="M20 14.5A7.5 7.5 0 1 1 9.5 4 6 6 0 0 0 20 14.5Z" /></Icon>; }
export function ArrowIcon(props) { return <Icon {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>; }
