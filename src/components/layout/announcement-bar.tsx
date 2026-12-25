export function AnnouncementBar({ messages }: { messages: string[] }) {
  return (
    <ul className="flex h-10 items-center justify-center gap-8 px-4 text-[0.8125rem] text-muted">
      {messages.map((message, index) => (
        <li key={message} className={index === 0 ? "" : "max-md:hidden"}>
          {message}
        </li>
      ))}
    </ul>
  );
}
