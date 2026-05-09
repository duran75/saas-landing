import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
              <span className="sr-only">WriteFlow Logo</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                <path d="M2 2l7.586 7.586"></path>
                <circle cx="11" cy="11" r="2"></circle>
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">WriteFlow</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#features" className="hover:text-indigo-600 transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
            <Link href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors sm:block">
              Login
            </Link>
            <Link href="/start" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 shadow-sm">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full max-w-6xl px-6 pt-24 pb-32 text-center sm:pt-32">
          <div className="mx-auto mb-8 inline-flex items-center rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600 border border-indigo-100">
            <span className="mr-2">✨</span> WriteFlow 2.0 출시 : 더 똑똑해진 AI
          </div>
          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl leading-[1.1] mb-6">
            AI와 함께 더 빠르게<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">더 잘 쓰세요</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 mb-10 leading-relaxed sm:text-xl">
            아이디어를 몇 초 만에 완성된 콘텐츠로 바꿔보세요. 전문가 수준의 글쓰기를 위한 가장 완벽한 AI 어시스턴트입니다.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row justify-center mb-16 w-full sm:w-auto">
            <Link
              href="/start"
              className="flex h-14 items-center justify-center rounded-lg bg-indigo-600 px-8 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 hover:scale-[1.02]"
            >
              무료 체험 시작 &rarr;
            </Link>
            <button className="flex h-14 items-center justify-center rounded-lg border border-slate-200 bg-white px-8 text-base font-semibold text-slate-900 shadow-sm transition-all hover:bg-slate-50">
              <svg className="mr-2 h-5 w-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>
              데모 보기
            </button>
          </div>

          <div className="flex flex-col items-center gap-4 mb-20">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`inline-block h-10 w-10 rounded-full border-2 border-white bg-indigo-${i}00 overflow-hidden flex items-center justify-center text-xs font-bold text-white bg-gradient-to-br from-indigo-400 to-purple-500`}>
                  User
                </div>
              ))}
            </div>
            <p className="text-sm font-medium text-slate-600">
              10,000+ 작가들이 선택했습니다
            </p>
          </div>

          {/* Visual Mockup */}
          <div className="relative mx-auto w-full max-w-5xl rounded-2xl bg-slate-900 p-2 shadow-2xl ring-1 ring-slate-900/5 aspect-[16/9] flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/40 via-transparent to-purple-900/40"></div>
             <div className="relative w-full h-full rounded-xl border border-white/10 bg-black/40 flex items-center justify-center">
                {/* 3D Abstract Representation placeholder */}
                <div className="grid grid-cols-2 gap-4 w-3/4 h-3/4 opacity-80">
                  <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg transform translate-y-4 translate-x-4 shadow-xl"></div>
                  <div className="bg-gradient-to-bl from-blue-400 to-indigo-500 rounded-lg transform -translate-y-4 -translate-x-4 shadow-xl"></div>
                  <div className="bg-white/10 rounded-lg backdrop-blur-sm border border-white/20"></div>
                  <div className="bg-white/5 rounded-lg backdrop-blur-sm border border-white/10"></div>
                </div>
             </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full bg-slate-50 py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-20 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">
                모든 글쓰기 여정을 지원합니다
              </h2>
              <p className="text-lg text-slate-600">
                복잡한 생각은 AI에게 맡기고, 당신은 창의적인 방향만 제시하세요.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                { title: "AI 어시스턴트", desc: "문맥을 이해하고 자연스러운 문장을 제안하여 글쓰기 속도를 3배 이상 높여줍니다.", icon: "✨" },
                { title: "문법 검사", desc: "오탈자는 물론 어색한 표현까지 실시간으로 교정하여 완벽한 결과물을 만듭니다.", icon: "✓" },
                { title: "브랜드 목소리", desc: "기업의 톤앤매너를 학습하여 일관된 브랜드 메시지를 작성할 수 있습니다.", icon: "🎯" },
                { title: "50+ 언어 지원", desc: "글로벌 타겟을 위해 작성된 콘텐츠를 클릭 한 번으로 자연스럽게 번역합니다.", icon: "🌍" },
                { title: "100+ 템플릿", desc: "블로그, 이메일, 광고 카피 등 목적에 맞는 최적화된 템플릿을 제공합니다.", icon: "📄" },
                { title: "실시간 협업", desc: "팀원들과 한 공간에서 작업하며 아이디어를 나누고 피드백을 주고받으세요.", icon: "👥" },
              ].map((feature, i) => (
                <div key={i} className="flex flex-col rounded-xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-2xl text-indigo-600">
                    {feature.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-8">
                합리적인 요금제
              </h2>
              <div className="inline-flex items-center justify-center rounded-full bg-slate-100 p-1">
                <button className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-slate-900 shadow-sm">월간</button>
                <button className="rounded-full px-6 py-2 text-sm font-medium text-slate-600 hover:text-slate-900">연간 (20% 할인)</button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-center max-w-5xl mx-auto">
              {/* Free */}
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Free</h3>
                <div className="mb-6"><span className="text-4xl font-bold text-slate-900">$0</span><span className="text-slate-600">/mo</span></div>
                <p className="text-sm text-slate-600 mb-8">기초 기능 제공</p>
                <button className="w-full rounded-lg bg-slate-100 py-3 font-semibold text-slate-900 hover:bg-slate-200 transition-colors">Start Free</button>
              </div>
              
              {/* Pro */}
              <div className="rounded-2xl border-2 border-indigo-600 bg-white p-8 shadow-xl relative transform lg:-translate-y-4">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                  가장 인기
                </div>
                <h3 className="text-lg font-semibold text-indigo-600 mb-2">Pro</h3>
                <div className="mb-6"><span className="text-4xl font-bold text-slate-900">$19</span><span className="text-slate-600">/mo</span></div>
                <p className="text-sm text-slate-600 mb-8">무제한 단어 생성, 브랜드 목소리 커스텀 등</p>
                <button className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 transition-colors shadow-md">Get Pro</button>
              </div>

              {/* Enterprise */}
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Enterprise</h3>
                <div className="mb-6"><span className="text-4xl font-bold text-slate-900">$49</span><span className="text-slate-600">/mo</span></div>
                <p className="text-sm text-slate-600 mb-8">기업용 기능</p>
                <button className="w-full rounded-lg bg-slate-100 py-3 font-semibold text-slate-900 hover:bg-slate-200 transition-colors">Contact Sales</button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="w-full bg-slate-50 py-32">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-12 text-center">
              자주 묻는 질문
            </h2>
            <div className="space-y-4">
              {[
                "무료 체험 진행은 어떻게 되나요?",
                "구독 취소는 언제든 가능한가요?",
                "데이터 보안은 안전한가요?",
                "환불 정책이 궁금합니다.",
                "결제 수단은 어떤 것들이 있나요?",
              ].map((question, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm cursor-pointer hover:border-indigo-200 transition-colors flex justify-between items-center">
                  <span className="font-medium text-slate-900">{question}</span>
                  <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="w-full py-32 px-6">
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-indigo-50 to-purple-50 p-12 text-center border border-indigo-100 sm:p-20 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-purple-200/40 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-indigo-200/40 blur-3xl"></div>
            
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl mb-6 relative z-10">
              글쓰기를 혁신할 준비가 되셨나요?
            </h2>
            <p className="text-lg text-slate-600 mb-10 relative z-10">
              10,000명 이상의 작가와 함께하세요.
            </p>
            <div className="flex flex-col items-center relative z-10">
              <Link
                href="/start"
                className="flex h-14 items-center justify-center rounded-lg bg-indigo-600 px-10 text-lg font-semibold text-white shadow-lg transition-transform hover:bg-indigo-700 hover:scale-105"
              >
                무료 체험 시작
              </Link>
              <p className="mt-4 text-sm text-slate-500">신용카드 필요 없음</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div className="flex items-center gap-2">
             <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white font-bold">
               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                 <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                 <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                 <path d="M2 2l7.586 7.586"></path>
                 <circle cx="11" cy="11" r="2"></circle>
               </svg>
             </div>
             <span className="font-bold text-slate-900">WriteFlow</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-600">
            <Link href="#features" className="hover:text-indigo-600 transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
            <Link href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</Link>
            <Link href="/privacy" className="hover:text-indigo-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-indigo-600 transition-colors">Terms</Link>
          </nav>
          <div className="text-sm text-slate-500">
            © 2024 WriteFlow AI. Luminous Precision in every word.
          </div>
        </div>
      </footer>
    </div>
  );
}
