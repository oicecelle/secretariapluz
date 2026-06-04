import { redirect } from "next/navigation";

export default function RootPage() {
  // A raiz da aplicação redireciona automaticamente para a agenda.
  // O middleware fará a validação se o usuário está logado ou não.
  redirect("/app/agenda");
}
