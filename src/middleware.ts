import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Rotas públicas que não precisam de autenticação
  const publicRoutes = ['/login', '/admin/login']
  const isPublicRoute = publicRoutes.some(route => req.nextUrl.pathname.startsWith(route))

  // Se não está logado e tenta acessar rota protegida
  if (!session && !isPublicRoute && req.nextUrl.pathname !== '/') {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Se está logado e tenta acessar login
  if (session && req.nextUrl.pathname === '/login') {
    // Verificar se já completou o quiz
    const { data: quizData } = await supabase
      .from('quiz_responses')
      .select('id')
      .eq('user_id', session.user.id)
      .single()

    if (quizData) {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    } else {
      return NextResponse.redirect(new URL('/', req.url))
    }
  }

  // Se está na página inicial (quiz) e já está logado
  if (session && req.nextUrl.pathname === '/') {
    const { data: quizData } = await supabase
      .from('quiz_responses')
      .select('id')
      .eq('user_id', session.user.id)
      .single()

    // Se já completou o quiz, redireciona para dashboard
    if (quizData) {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
  }

  return res
}

export const config = {
  matcher: ['/', '/dashboard/:path*', '/login', '/perfil/:path*', '/treinos/:path*', '/dieta/:path*', '/comunidade/:path*']
}
