const WA_NUMBER = '5582812255532'
const waLink = (text) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`

function WaIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.138.564 4.14 1.548 5.868L.057 23.885l6.174-1.617A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.655-.49-5.192-1.348l-.371-.218-3.852 1.009 1.028-3.758-.24-.388A9.953 9.953 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  )
}

function CheckIcon({ size = 10, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 10" fill="none" aria-hidden="true">
      <path d="M1 5l3.5 3.5L11 1" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BtnWa({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 bg-wa text-white font-bold rounded-xl px-6 py-4 text-[15px] w-full transition-all hover:brightness-105 active:scale-95 ${className}`}
    >
      <WaIcon size={20} />
      {children}
    </a>
  )
}

function SectionLabel({ children }) {
  return (
    <p className="text-[11px] font-bold tracking-[1.8px] uppercase text-gold mb-2.5">
      {children}
    </p>
  )
}

function SectionTitle({ children, light = false }) {
  return (
    <h2 className={`text-[22px] md:text-[28px] font-extrabold leading-snug tracking-tight mb-4 ${light ? 'text-white' : 'text-navy'}`}>
      {children}
    </h2>
  )
}

const requirements = [
  {
    n: 1,
    title: 'Laudo médico especializado',
    desc: 'Diagnóstico de TDAH emitido por psiquiatra, neuropediatra ou neurologista, descrevendo o impacto funcional do transtorno.',
  },
  {
    n: 2,
    title: 'Renda familiar baixa',
    desc: 'Em regra, até ¼ do salário mínimo por pessoa da família — mas há decisões judiciais favoráveis para rendas maiores.',
  },
  {
    n: 3,
    title: 'Cadastro no CadÚnico',
    desc: 'Registro atualizado no Cadastro Único do Governo Federal com todos os membros do grupo familiar.',
  },
  {
    n: 4,
    title: 'Avaliação pericial do INSS',
    desc: 'Perícia médica e social que avalia o grau de limitação causado pelo TDAH. A preparação para essa etapa é crucial.',
  },
  {
    n: 5,
    title: 'Documentação completa',
    desc: 'RG, CPF, comprovante de residência e documentos de todos os membros da família, além do histórico de tratamento.',
  },
]

const whyItems = [
  'Foco exclusivo em Direito Previdenciário — sem generalismo',
  'Atua em casos de BPC/LOAS para TDAH, autismo e outras condições',
  'Recursos na Justiça Federal para casos negados pelo INSS',
  'Honorários condicionados ao êxito — você não paga se não ganhar',
  'Atendimento pelo WhatsApp com retorno ágil e linguagem clara',
]

const faqs = [
  {
    q: 'Criança com TDAH tem direito ao BPC/LOAS?',
    a: 'Sim. O BPC pode ser concedido a crianças e adolescentes quando comprovado que o TDAH causa impacto funcional significativo nas atividades diárias e a família possui baixa renda. O laudo deve ser detalhado — e a orientação jurídica correta é o que faz a diferença na aprovação.',
  },
  {
    q: 'Meu pedido foi negado pelo INSS. Perdi o direito?',
    a: 'Não. A maioria das negativas administrativas pode ser revertida na Justiça Federal. Em muitos casos é possível pedir uma decisão liminar para antecipar o pagamento enquanto o processo corre.',
  },
  {
    q: 'Preciso parar de trabalhar para receber?',
    a: 'O benefício é para quem não possui renda própria suficiente para sua subsistência. Cada situação é diferente — o Dr. Ricardo avalia o seu caso especificamente antes de qualquer conclusão.',
  },
  {
    q: 'Quanto tempo demora para receber o benefício?',
    a: 'Pelo INSS o prazo é de até 45 dias. Nos processos judiciais varia, mas há possibilidade de tutela de urgência que adianta o recebimento. O histórico de tratamento e a qualidade do laudo influenciam muito nesse prazo.',
  },
  {
    q: 'Qual o custo da consulta com o Dr. Ricardo?',
    a: 'A análise inicial é gratuita. Os honorários são definidos após a avaliação do caso e, na maioria das situações, são cobrados apenas sobre o êxito — ou seja, só quando você ganhar o benefício.',
  },
]

export default function App() {
  return (
    <div className="font-sans text-[#1a1a2e] bg-white antialiased">

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-white border-b border-line px-5 py-3.5 flex items-center justify-between md:px-12">
        <img src="/ricardocardosologo.png" alt="Cardoso Advogados" className="h-10 md:h-12" />
        <a
          href={waLink('Olá, vim pelo site e quero saber se tenho direito ao BPC/LOAS')}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-wa text-white text-[13px] font-bold px-4 py-2.5 rounded-lg whitespace-nowrap transition-all hover:brightness-105 active:scale-95"
        >
          Falar agora
        </a>
      </header>

      {/* ── HERO ── */}
      <section className="bg-navy px-5 py-14 md:py-24 md:px-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-gold text-[11px] font-bold tracking-[1.2px] uppercase mb-5">
            <span className="block w-5 h-0.5 bg-gold rounded" />
            Direito Previdenciário · TDAH
          </div>
          <h1 className="text-white text-[27px] md:text-[40px] font-extrabold leading-[1.2] tracking-tight mb-5">
            Seu filho com TDAH pode ter direito a{' '}
            <em className="not-italic text-gold">1 salário mínimo</em>{' '}
            por mês do governo
          </h1>
          <p className="text-white/70 text-[15px] md:text-[17px] leading-relaxed mb-8 max-w-lg">
            O BPC/LOAS é um benefício garantido pela Constituição — e muitas famílias perdem por não saberem como solicitar corretamente.
          </p>
          <BtnWa
            href={waLink('Olá, vim pelo site e quero saber se tenho direito ao BPC/LOAS por TDAH')}
            className="md:w-auto md:inline-flex"
          >
            Verificar meu direito agora
          </BtnWa>
          <p className="mt-3.5 text-[12px] text-white/35 text-center md:text-left">
            Análise gratuita · Sem compromisso · Atendimento pelo WhatsApp
          </p>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <div className="bg-gold px-5 py-4 md:px-12">
        <div className="flex flex-col gap-2.5 md:flex-row md:gap-10 md:max-w-3xl">
          {[
            'Especialista em Direito Previdenciário',
            'Casos negados pelo INSS também atendidos',
            'Honorários só após conquista do benefício',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-semibold text-navy">
              <CheckIcon size={14} color="#0f2d5e" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* ── O QUE É ── */}
      <section className="px-5 py-14 md:py-20 md:px-12">
        <div className="max-w-2xl md:mx-auto">
          <SectionLabel>Entenda o benefício</SectionLabel>
          <SectionTitle>O que é o BPC/LOAS e por que o TDAH dá direito a ele?</SectionTitle>
          <p className="text-[15px] md:text-[16px] text-muted leading-relaxed mb-4">
            O Benefício de Prestação Continuada paga{' '}
            <strong className="text-[#1a1a2e] font-semibold">1 salário mínimo por mês</strong> a pessoas com deficiência em situação de vulnerabilidade econômica — e não exige que você tenha contribuído para o INSS.
          </p>
          <p className="text-[15px] md:text-[16px] text-muted leading-relaxed mb-6">
            O TDAH pode ser reconhecido como deficiência para fins desse benefício quando comprovado que impacta a vida diária do paciente. O problema é que o INSS frequentemente nega o pedido por falha na documentação ou na argumentação jurídica.
          </p>
          <div className="border-l-[3px] border-navy2 bg-[#edf2fb] rounded-r-xl px-5 py-4 text-[14px] md:text-[15px] text-navy font-medium leading-relaxed">
            Famílias que tentam sozinhas têm muito mais chance de negativa. Um advogado especialista organiza o laudo, a documentação e a estratégia — e, se negado, entra na Justiça.
          </div>
        </div>
      </section>

      {/* ── REQUISITOS ── */}
      <section className="bg-surface px-5 py-14 md:py-20 md:px-12">
        <div className="max-w-2xl md:mx-auto">
          <SectionLabel>Quem tem direito</SectionLabel>
          <SectionTitle>Requisitos para pedir o BPC/LOAS com TDAH</SectionTitle>
          <ul>
            {requirements.map(({ n, title, desc }) => (
              <li key={n} className="flex gap-4 py-4 border-b border-line last:border-0">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-navy text-white text-[12px] font-bold flex items-center justify-center mt-0.5">
                  {n}
                </div>
                <div>
                  <strong className="block text-[14px] md:text-[15px] font-bold text-[#1a1a2e] mb-0.5">
                    {title}
                  </strong>
                  <span className="text-[13px] md:text-[14px] text-muted leading-snug">{desc}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <BtnWa href={waLink('Olá, tenho dúvidas sobre os requisitos do BPC/LOAS por TDAH')}>
              Saber se me encaixo
            </BtnWa>
          </div>
        </div>
      </section>

      {/* ── POR QUE DR. RICARDO ── */}
      <section className="bg-navy px-5 py-14 md:py-20 md:px-12">
        <div className="max-w-2xl md:mx-auto">
          <SectionLabel>Seu advogado</SectionLabel>
          <SectionTitle light>Por que contar com o Dr. Ricardo Cardoso</SectionTitle>
          <p className="text-white/55 text-[15px] leading-relaxed mb-6">
            Direito Previdenciário exige especialização — um erro de documentação pode custar anos de benefício.
          </p>
          <ul>
            {whyItems.map((item) => (
              <li key={item} className="flex items-start gap-3 py-3.5 border-b border-white/10 last:border-0 text-[14px] md:text-[15px] text-white/85 leading-snug">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gold flex items-center justify-center mt-0.5">
                  <CheckIcon size={10} />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-5 py-14 md:py-20 md:px-12">
        <div className="max-w-2xl md:mx-auto">
          <SectionLabel>Dúvidas frequentes</SectionLabel>
          <SectionTitle>Perguntas mais comuns</SectionTitle>
          <div>
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-line first:border-t">
                <summary className="flex justify-between items-center gap-3 py-4 text-[14px] md:text-[15px] font-semibold text-[#1a1a2e] cursor-pointer list-none select-none">
                  {q}
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border border-line group-open:bg-navy group-open:border-navy flex items-center justify-center text-[15px] leading-none text-navy2 group-open:text-white transition-colors">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="pb-4 text-[14px] md:text-[15px] text-muted leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="bg-surface px-5 py-14 md:py-20 md:px-12 text-center">
        <div className="max-w-lg mx-auto">
          <SectionLabel>Próximo passo</SectionLabel>
          <SectionTitle>Descubra agora se você tem direito</SectionTitle>
          <p className="text-[15px] md:text-[16px] text-muted leading-relaxed mb-7">
            Mande uma mensagem para o Dr. Ricardo, explique sua situação e receba uma análise gratuita — sem sair de casa.
          </p>
          <BtnWa
            href={waLink('Olá, Dr. Ricardo. Vim pelo site e gostaria de saber se tenho direito ao BPC/LOAS por TDAH.')}
          >
            Falar com o Dr. Ricardo no WhatsApp
          </BtnWa>
          <p className="mt-3.5 text-[12px] text-muted">
            Análise gratuita · Sigilo total · Sem compromisso
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-navy px-5 py-10 text-center md:px-12">
        <img
          src="/ricardocardosologo.png"
          alt="Cardoso Advogados"
          className="h-8 mx-auto mb-4 brightness-0 invert opacity-50"
        />
        <p className="text-[12px] text-white/35 leading-relaxed">
          © 2026 Cardoso Advogados · Direito Previdenciário
          <br />
          Este site tem caráter informativo e não substitui orientação jurídica individualizada.
        </p>
      </footer>

      {/* ── STICKY WHATSAPP ── */}
      <a
        href={waLink('Olá, vim pelo site e quero saber sobre o BPC/LOAS')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 bg-wa text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-wa/40 hover:scale-105 active:scale-95 transition-transform md:w-auto md:h-auto md:rounded-[50px] md:px-5 md:py-3.5 md:gap-2.5 md:font-bold md:text-[14px]"
      >
        <WaIcon size={26} />
        <span className="hidden md:inline">WhatsApp</span>
      </a>

    </div>
  )
}
