"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import imgDashboardReal from "./../public/dashboard-real.png"; 

export default function Home() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  
  // Estado para controlar a abertura do menu móvel
  const [menuAberto, setMenuAberto] = useState(false);
    
  const handleSubmissaoWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Número de telefone no formato internacional limpo
    const numeroTelefone = "258843215766"; 

    // 2. Mensagem personalizada estruturada
    const mensagem = `Olá David! Venho através da Landing Page do *iCantina*.\n\n` +
                     `Gostaria de solicitar uma demonstração gratuita do software.\n\n` +
                     `*Nome / Empresa:* ${nome}\n` +
                     `*E-mail de Contacto:* ${email}`;

    // 3. Codificar o texto para o formato seguro de URL
    const mensagemCodificada = encodeURIComponent(mensagem);

    // 4. Criar a hiperligação oficial CORRIGIDA com os símbolos "\$" no lugar certo
    //const urlWhatsApp = "https://whatsapp.com/send?phone=" + numeroTelefone + "&text=" + mensagemCodificada;
    const urlWhatsApp = "https://wa.me/" + numeroTelefone + "?text=" + mensagemCodificada;


    // 5. Abrir o WhatsApp numa nova aba de forma limpa
    window.open(urlWhatsApp, "_blank");
  };


  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-green-500 selection:text-white">
      
      {/* MENU / NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Oficial Carregado da sua pasta public */}
          <div className="flex items-center gap-2.5">
            <Image 
              src="/logo-icantina.png" 
              alt="iCantina Logo" 
              width={40} 
              height={40} 
              className="rounded-xl object-contain"
            />
            <span className="text-xl font-bold tracking-tight text-slate-900">iCantina</span>
          </div>

          {/* Links de Navegação Interna - Desktop (Oculto em telemóveis) */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#clientes" className="hover:text-green-600 transition-colors">Casos de Sucesso</a>
            <a href="#beneficios" className="hover:text-green-600 transition-colors">Benefícios</a>
            <a href="#contacto" className="hover:text-green-600 transition-colors">Contacto</a>
          </div>

          {/* Botões de Acesso - Desktop (Oculto em telemóveis) */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-slate-700 hover:text-green-600 transition-colors">
              Entrar
            </Link>
            <a href="#contacto" className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm transition-all">
              Solicitar Acesso
            </a>
          </div>

          {/* BOTÃO HAMBÚRGUER - EXCLUSIVO PARA TELEMÓVEIS */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuAberto(!menuAberto)}
              type="button"
              className="text-slate-700 hover:text-green-600 focus:outline-none p-2"
              aria-label="Alternar Menu"
            >
              {menuAberto ? (
                // Ícone de Fechar (X)
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Ícone de Hambúrguer (Três linhas)
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* MENU DESPLEGÁVEL RESPONSIVO - Abre apenas no clique no telemóvel */}
        {menuAberto && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-100 space-y-3 flex flex-col animate-fadeIn">
            <a 
              href="#clientes" 
              onClick={() => setMenuAberto(false)}
              className="text-sm font-medium text-slate-600 hover:text-green-600 py-1 transition-colors"
            >
              Casos de Sucesso
            </a>
            <a 
              href="#beneficios" 
              onClick={() => setMenuAberto(false)}
              className="text-sm font-medium text-slate-600 hover:text-green-600 py-1 transition-colors"
            >
              Benefícios
            </a>
            <a 
              href="#contacto" 
              onClick={() => setMenuAberto(false)}
              className="text-sm font-medium text-slate-600 hover:text-green-600 py-1 transition-colors"
            >
              Contacto
            </a>
            <div className="border-t border-slate-100 pt-3 flex flex-col gap-2">
              <Link 
                href="/login"
                className="w-full text-center text-sm font-semibold text-slate-700 hover:text-green-600 py-2 rounded-lg transition-colors"
              >
                Entrar
              </Link>
              <a 
                href="#contacto"
                onClick={() => setMenuAberto(false)}
                className="w-full text-center bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2.5 rounded-lg shadow-sm transition-all"
              >
                Solicitar Acesso
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <header className="relative px-6 py-20 md:py-32 overflow-hidden bg-gradient-to-b from-green-50/50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-green-100/80 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              Inovação em Gestão de Refeitórios
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-none">
              Controle a sua cantina sem complicações e <span className="text-green-600">sem filas</span>.
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0">
              O <strong>iCantina</strong> centraliza relatórios detalhados, histórico de refeições e controlo de consumo para empresas e instituições num único ecossistema inteligente.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#contacto" className="w-full sm:w-auto text-center bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-green-600/20 transition-all">
                Solicitar Demonstração Gratuita
              </a>
              <Link href="/login" className="w-full sm:w-auto text-center border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-8 py-3.5 rounded-xl transition-all">
                Aceder ao Painel →
              </Link>
            </div>
          </div>

          {/* FOTO REAL DA APLICAÇÃO (SUBSTITUINDO O BROWSER SIMULADO) */}
          <div className="relative mx-auto lg:ml-auto w-full max-w-2xl group">
            {/* Efeito de brilho verde em fundo (Glow Effect) */}
            <div className="absolute inset-0 bg-gradient-to-tr from-green-500 to-emerald-400 rounded-2xl filter blur-3xl opacity-15 transform group-hover:scale-105 transition-all duration-500"></div>
            
            {/* Moldura de Monitor/Browser Mac com Sombra Profunda */}
            <div className="relative bg-slate-900 border border-slate-700/50 rounded-2xl shadow-2xl p-2.5 overflow-hidden transition-all duration-300 hover:border-green-600/40">
              
              {/* Barra superior de controlo da janela */}
              <div className="flex items-center gap-1.5 border-b border-slate-800/80 pb-3 px-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90 shadow-[0_0_6px_rgba(239,68,68,0.2)]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90 shadow-[0_0_6px_rgba(245,158,11,0.2)]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 shadow-[0_0_6px_rgba(16,185,129,0.2)]"></span>
                <span className="text-[10px] text-slate-500 ml-4 font-mono select-none tracking-wide">
                  iCantina v3.2.9 • Painel de Gestão Activo
                </span>
              </div>
              
              {/* Contentor da Imagem Real com cantos arredondados */}
              <div className="relative rounded-lg overflow-hidden bg-slate-950 aspect-[16/9]">
                <Image 
                  src={imgDashboardReal} 
                  alt="Painel de Controlo Real do iCantina com estatísticas" 
                  priority
                  className="w-full h-auto transform group-hover:scale-[1.02] transition-all duration-500 rounded-b-md"
                />
              </div>

            </div>

            {/* Crachá flutuante de Validação do Sistema */}
            <div className="absolute -bottom-4 -left-4 bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-xl hidden sm:flex items-center gap-3 animate-bounce-slow">
              <span className="text-xl">🇲🇿</span>
              <div className="text-left">
                <div className="text-xs font-bold text-white">Moeda Nativa</div>
                <div className="text-[10px] font-medium text-green-400">Totalmente em Meticais (MT)</div>
              </div>
            </div>
          </div>
        </div>

      </header>

      {/* SECCÃO DE PROVA SOCIAL / CLIENTES DE PESO (ATUALIZADA COM MÉTRICAS) */}
      <section id="clientes" className="bg-white border-y border-slate-200/60 py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Cabeçalho de Autoridade */}
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">
              Infraestrutura de Grande Escala
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight md:text-4xl">
              Líder nas Maiores Operações Industriais de Moçambique
            </h2>
            <p className="text-base text-slate-500">
              O ecossistema inteligente escolhido para otimizar e gerir os complexos refeitórios da **Mina de Carvão de Moatize**.
            </p>
          </div>

          {/* Grelha de Casos de Sucesso */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Cartão de Caso: Mota-Engil Moçambique */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <span className="text-lg font-black text-slate-800 font-mono tracking-tight">MOTA-ENGIL</span>
                  <span className="text-[10px] font-bold text-green-700 bg-green-100/80 px-2.5 py-1 rounded-md uppercase tracking-wider">Moçambique (Projecto Mina Moatize)</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Controlo operacional e validação rápida de consumos para uma das maiores construtoras e prestadoras de serviços de infraestrutura e mineração do continente.
                </p>
              </div>
              
              {/* Métricas Mota-Engil */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200/60">
                <div className="space-y-0.5">
                  <div className="text-2xl font-black text-slate-900">+1.500</div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Colaboradores</div>
                </div>
                <div className="space-y-0.5 border-l border-slate-200 pl-4">
                  <div className="text-2xl font-black text-green-600">+500</div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Refeições Diárias</div>
                </div>
              </div>
            </div>

            {/* Cartão de Caso: Vulcan Moçambique */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <span className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-1">
                    VULCAN <span className="text-slate-400 text-xs">▲</span>
                  </span>
                  <span className="text-[10px] font-bold text-green-700 bg-green-100/80 px-2.5 py-1 rounded-md uppercase tracking-wider">Moatize Coal Mine</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Gestão massiva e relatórios minuciosos para a gigante da mineração, lidando com picos intensos de fluxo nos refeitórios industriais durante a troca de turnos.
                </p>
              </div>
              
              {/* Métricas Vulcan */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200/60">
                <div className="space-y-0.5">
                  <div className="text-2xl font-black text-slate-900">+3.000</div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Colaboradores</div>
                </div>
                <div className="space-y-0.5 border-l border-slate-200 pl-4">
                  <div className="text-2xl font-black text-green-600">+2.000</div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Refeições Diárias</div>
                </div>
              </div>
            </div>

          </div>

          {/* Banner Consolidado de Resumo */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
            <div className="flex items-center gap-4 text-center md:text-left">
              <span className="text-3xl p-3 bg-slate-800 rounded-xl">⚡</span>
              <div>
                <h4 className="text-lg font-bold text-white">Mais de 2.500 refeições diárias processadas com precisão absoluta</h4>
                <p className="text-xs text-slate-400">Eliminação total de filas e controle financeiro rigoroso em ambientes de turnos contínuos.</p>
              </div>
            </div>
            <a href="#contacto" className="w-full md:w-auto text-center bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-6 py-3 rounded-xl whitespace-nowrap transition-all shadow-md shadow-green-900/40">
              Modernizar a Minha Cantina
            </a>
          </div>

        </div>
      </section>



      {/* SECCÃO DE BENEFÍCIOS */}
      <section id="beneficios" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-100">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-bold text-green-600 uppercase tracking-widest">Porquê escolher o iCantina?</h2>
          <p className="text-3xl font-bold text-slate-900 tracking-tight md:text-4xl">A Solução Ideal para a Gestão do Refeitório</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="bg-green-50 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6 font-bold text-xl">📈</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Relatórios em Tempo Real</h3>
            <p className="text-slate-600 text-sm leading-relaxed">Aceda a dados precisos de consumo diário, semanal ou mensal por colaborador ou departamento instantaneamente.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="bg-green-50 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6 font-bold text-xl">⚡</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Redução Total de Filas</h3>
            <p className="text-slate-600 text-sm leading-relaxed">Com o sistema de filtragem rápida e pré-validação, a entrega das refeições torna-se fluida e organizada.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="bg-green-50 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6 font-bold text-xl">🛡️</div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Segurança e Transparência</h3>
            <p className="text-slate-600 text-sm leading-relaxed">Rastreabilidade completa de quem consumiu, evitando desperdícios e fraudes no faturamento das refeições.</p>
          </div>
        </div>
      </section>

      {/* SECÇÃO DE CONTACTO */}
      <section id="contacto" className="bg-slate-900 text-white px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(22,163,74,0.15),transparent_50%)]"></div>
      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Pronto para modernizar a sua cantina?</h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm">
            Preencha os dados abaixo e clique em enviar para conversar diretamente comigo via **WhatsApp** e agendar a sua demonstração.
          </p>
        </div>

        <form onSubmit={handleSubmissaoWhatsApp} className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto bg-slate-800 p-3 rounded-2xl border border-slate-700/60">
          <input 
            type="text" 
            placeholder="Seu Nome / Empresa" 
            required 
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors" 
          />
          <input 
            type="email" 
            placeholder="E-mail Corporativo" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors" 
          />
          <button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-md shadow-green-900/30 flex items-center justify-center gap-2"
          >
            {/* Ícone meramente ilustrativo para o botão */}
            💬 Enviar via WhatsApp +258 843215766
          </button>
        </form>
      </div>
    </section>

      <footer className="border-t border-slate-200 bg-white px-6 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} iCantina. Todos os direitos reservados.</p>
          <p>Desenvolvido com ❤️ por <span className="font-semibold text-slate-700"><a
        href="https://www.linkedin.com/in/david-sanculane-143b4141/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-brand-greenDark hover:underline"
      >
        David Sanculane
      </a></span></p>
        </div>
      </footer>
    </div>
  );
}
