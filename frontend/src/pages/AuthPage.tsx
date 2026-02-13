import { useState } from 'react'
import { useMutation } from '@apollo/client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { LOGIN_MUTATION, REGISTER_MUTATION } from '@/graphql/auth'
import logoImg from '@/img/Logo.png'
import vectorImg from '@/img/Vector.png'
import mailIcon from '@/img/icons/mail.svg'
import lockIcon from '@/img/icons/lock.svg'
import eyeIcon from '@/img/icons/eye.svg'
import eyeClosedIcon from '@/img/icons/eye-closed.svg'
import userIcon from '@/img/icons/user-round-plus.svg'
import loginIcon from '@/img/icons/log-in.svg'

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
})

const registerSchema = z.object({
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres'),
  confirmPassword: z.string().min(8, 'Confirmação de senha é obrigatória'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'As senhas não correspondem',
  path: ['confirmPassword'],
})

type LoginFormData = z.infer<typeof loginSchema>
type RegisterFormData = z.infer<typeof registerSchema>

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [loginError, setLoginError] = useState('')
  const [registerError, setRegisterError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const [login, { loading: loginLoading }] = useMutation(LOGIN_MUTATION, {
    onCompleted: (data) => {
      localStorage.setItem('token', data.login.token)
      window.location.reload()
    },
    onError: (error) => {
      setLoginError(error.message)
    },
  })

  const [register, { loading: registerLoading }] = useMutation(REGISTER_MUTATION, {
    onCompleted: (data) => {
      localStorage.setItem('token', data.register.token)
      window.location.reload()
    },
    onError: (error) => {
      setRegisterError(error.message)
    },
  })

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const handleLoginSubmit = loginForm.handleSubmit(async (data) => {
    setLoginError('')
    await login({
      variables: {
        email: data.email,
        password: data.password,
      },
    })
  })

  const handleRegisterSubmit = registerForm.handleSubmit(async (data) => {
    setRegisterError('')
    await register({
      variables: {
        email: data.email,
        password: data.password,
        name: data.name,
      },
    })
  })

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4" style={{ backgroundColor: '#f7f9fa' }}>
      {/* Logo no topo, fora do card */}
      <div className="flex items-center gap-3 mb-8">
        <img src={logoImg} alt="Financy" className="h-10 w-10" />
        <img src={vectorImg} alt="Financy" className="h-6" />
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
        {isLogin ? (
          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-neutral-900 mb-1">Fazer login</h2>
              <p className="text-sm text-neutral-500">Entre na sua conta para continuar</p>
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                {loginError}
              </div>
            )}

            {/* E-mail Input */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">E-mail</label>
              <div className="relative">
                <img src={mailIcon} alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="email"
                  placeholder="mail@exemplo.com"
                  {...loginForm.register('email')}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-colors ${
                    loginForm.formState.errors.email ? 'border-red-300' : 'border-neutral-300'
                  }`}
                />
              </div>
              {loginForm.formState.errors.email && (
                <p className="mt-1 text-sm text-red-600">{loginForm.formState.errors.email.message}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Senha</label>
              <div className="relative">
                <img src={lockIcon} alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite sua senha"
                  {...loginForm.register('password')}
                  className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-colors ${
                    loginForm.formState.errors.password ? 'border-red-300' : 'border-neutral-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <img 
                    src={showPassword ? eyeIcon : eyeClosedIcon} 
                    alt="Toggle password" 
                    className="w-5 h-5 text-neutral-400"
                  />
                </button>
              </div>
              {loginForm.formState.errors.password && (
                <p className="mt-1 text-sm text-red-600">{loginForm.formState.errors.password.message}</p>
              )}
            </div>

            {/* Lembrar-me e Recuperar senha */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-brand-600 border-neutral-300 rounded focus:ring-brand-600"
                />
                <span className="text-sm text-neutral-700">Lembrar-me</span>
              </label>
              <button
                type="button"
                className="text-sm text-brand-600 hover:text-brand-700 font-medium"
              >
                Recuperar senha
              </button>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-50 hover:shadow-md"
              style={{ backgroundColor: '#1e6e46' }}
              onMouseEnter={(e) => !loginLoading && (e.currentTarget.style.backgroundColor = '#175a39')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1e6e46')}
            >
              {loginLoading ? 'Entrando...' : 'Entrar'}
            </button>

            {/* Separador */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-neutral-500">ou</span>
              </div>
            </div>

            {/* Ainda não tem conta */}
            <div className="text-center">
              <p className="text-sm text-neutral-600 mb-3">
                Ainda não tem uma conta?
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsLogin(false)
                  loginForm.reset()
                  setLoginError('')
                }}
                className="w-full py-3 rounded-xl font-semibold text-neutral-700 border border-neutral-300 hover:bg-neutral-50 transition-all flex items-center justify-center gap-2"
              >
                <img src={userIcon} alt="" className="w-5 h-5" />
                Criar conta
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-neutral-900 mb-1">Criar conta</h2>
              <p className="text-sm text-neutral-500">Comece a controlar suas finanças ainda hoje</p>
            </div>

            {registerError && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                {registerError}
              </div>
            )}

            {/* Nome Input */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Nome completo</label>
              <div className="relative">
                <img src={userIcon} alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Seu nome completo"
                  {...registerForm.register('name')}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-colors ${
                    registerForm.formState.errors.name ? 'border-red-300' : 'border-neutral-300'
                  }`}
                />
              </div>
              {registerForm.formState.errors.name && (
                <p className="mt-1 text-sm text-red-600">{registerForm.formState.errors.name.message}</p>
              )}
            </div>

            {/* E-mail Input */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">E-mail</label>
              <div className="relative">
                <img src={mailIcon} alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="email"
                  placeholder="mail@exemplo.com"
                  {...registerForm.register('email')}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-colors ${
                    registerForm.formState.errors.email ? 'border-red-300' : 'border-neutral-300'
                  }`}
                />
              </div>
              {registerForm.formState.errors.email && (
                <p className="mt-1 text-sm text-red-600">{registerForm.formState.errors.email.message}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Senha</label>
              <div className="relative">
                <img src={lockIcon} alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite sua senha"
                  {...registerForm.register('password')}
                  className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-colors ${
                    registerForm.formState.errors.password ? 'border-red-300' : 'border-neutral-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <img 
                    src={showPassword ? eyeIcon : eyeClosedIcon} 
                    alt="Toggle password" 
                    className="w-5 h-5 text-neutral-400"
                  />
                </button>
              </div>
              {registerForm.formState.errors.password && (
                <p className="mt-1 text-sm text-red-600">{registerForm.formState.errors.password.message}</p>
              )}
              <p className="mt-1 text-xs text-neutral-500">A senha deve ter no mínimo 8 caracteres</p>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">Confirmar Senha</label>
              <div className="relative">
                <img src={lockIcon} alt="" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirme sua senha"
                  {...registerForm.register('confirmPassword')}
                  className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent transition-colors ${
                    registerForm.formState.errors.confirmPassword ? 'border-red-300' : 'border-neutral-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <img 
                    src={showPassword ? eyeIcon : eyeClosedIcon} 
                    alt="Toggle password" 
                    className="w-5 h-5 text-neutral-400"
                  />
                </button>
              </div>
              {registerForm.formState.errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">{registerForm.formState.errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={registerLoading}
              className="w-full py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-50 hover:shadow-md"
              style={{ backgroundColor: '#1e6e46' }}
              onMouseEnter={(e) => !registerLoading && (e.currentTarget.style.backgroundColor = '#175a39')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1e6e46')}
            >
              {registerLoading ? 'Cadastrando...' : 'Cadastrar'}
            </button>

            {/* Separador */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-neutral-500">ou</span>
              </div>
            </div>

            {/* Já tem conta */}
            <div className="text-center">
              <p className="text-sm text-neutral-600 mb-3">
                Já tem uma conta?
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsLogin(true)
                  registerForm.reset()
                  setRegisterError('')
                }}
                className="w-full py-3 rounded-xl font-semibold text-neutral-700 border border-neutral-300 hover:bg-neutral-50 transition-all flex items-center justify-center gap-2"
              >
                <img src={loginIcon} alt="" className="w-5 h-5" />
                Fazer login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
