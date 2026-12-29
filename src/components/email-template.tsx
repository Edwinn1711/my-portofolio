type EmailTemplateProps = { fullName: string; email: string; message: string };

export function EmailTemplate({ fullName, email, message }: EmailTemplateProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#111111" }}>
      <h1 style={{ fontSize: 20 }}>New message from {fullName}</h1>
      <p>Reply to: {email}</p>
      <p style={{ whiteSpace: "pre-wrap", borderLeft: "2px solid #111111", paddingLeft: 16 }}>{message}</p>
    </div>
  );
}
