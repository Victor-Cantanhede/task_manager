import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Task Manager",
  description: "Gerenciador de tarefas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
