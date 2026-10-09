const svg = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 };

export const BookIcon = () => <svg {...svg}><path d="M2 3.5C2 3 2.4 2.5 3 2.5h4v11H3c-.6 0-1-.4-1-1v-9zM14 3.5c0-.5-.4-1-1-1H9v11h4c.6 0 1-.4 1-1v-9z" /></svg>;
export const PencilIcon = () => <svg {...svg}><path d="M11 2.5l2.5 2.5L6 12.5H3.5V10L11 2.5z" /></svg>;
export const FolderIcon = () => <svg {...svg}><path d="M1.5 4c0-.6.4-1 1-1h3.6l1.4 1.5h6c.6 0 1 .4 1 1V12c0 .6-.4 1-1 1h-11c-.6 0-1-.4-1-1V4z" /></svg>;
export const SidebarIcon = () => <svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="1.5" width="16" height="13" rx="2.5" /><path d="M12 1.5v13" /></svg>;
export const CheckIcon = ({ size = 14 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 7.5l2.6 2.6L11 4.5" /></svg>;

export function Ring({ done, total, size = 20 }: { done: number; total: number; size?: number }) {
  const r = (size - 4) / 2, c = 2 * Math.PI * r, off = c * (1 - (total ? done / total : 0)), m = size / 2;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle className="bg" cx={m} cy={m} r={r} fill="none" strokeWidth="3" />
      <circle className="fg" cx={m} cy={m} r={r} fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} transform={`rotate(-90 ${m} ${m})`} />
    </svg>
  );
}
