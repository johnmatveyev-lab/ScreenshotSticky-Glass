export function Toast({ message }: { message: string }) {
  return (
    <div className="glass-strong absolute bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-4 py-2 text-xs font-medium text-ink">
      {message}
    </div>
  );
}
