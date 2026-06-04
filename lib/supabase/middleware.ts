import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

export const updateSession = async (request: NextRequest) => {
  // Criar uma resposta inicial vazia que podemos modificar
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response = NextResponse.next({
              request: {
                headers: request.headers,
              },
            });
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Validar a sessão do usuário
  const { data: { user } } = await supabase.auth.getUser();

  // Rotas protegidas (por exemplo, todas as que iniciam com /app)
  const isProtectedRoute = request.nextUrl.pathname.startsWith("/app");
  const isAuthRoute = request.nextUrl.pathname.startsWith("/login") || 
                      request.nextUrl.pathname.startsWith("/register");

  if (isProtectedRoute && !user) {
    // Redirecionar para login se não estiver autenticado
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && user) {
    // Redirecionar para o dashboard (/app/agenda) se já estiver autenticado e tentar acessar login/registro
    const dashboardUrl = new URL("/app/agenda", request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return response;
};
