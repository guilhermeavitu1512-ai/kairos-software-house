// Seção pronta, fora da página até ter o nome (e, se possível, a foto) de quem atende. Para usar: importar em app/page.tsx.
import { buildWhatsAppUrl } from "@/lib/constants";
import styles from "./Home.module.css";

// Quem atende e como o cliente aprova antes de o site ir ao ar.
// Nome e foto entram aqui quando estiverem definidos; sem eles a seção continua completa.
const STEPS = [
  { title: "Conversa", text: "Você conta o que precisa pelo WhatsApp ou pessoalmente. Sem formulário longo." },
  { title: "Você vê pronto", text: "Montamos o site e você testa no seu celular antes de ele ir ao ar." },
  { title: "Ajustes", text: "Duas rodadas de mudanças incluídas: texto, foto, cor, ordem." },
  { title: "No ar", text: "Só publicamos quando você aprovar. Depois, suporte direto comigo." },
];

export default function WhoAttends() {
  return (
    <section id="atendimento" className={styles.section} aria-labelledby="who-title">
      <div className={`${styles.shell} ${styles.who}`}>
        <header className={styles.head}>
          <p className={styles.kicker}>Quem atende</p>
          <h2 id="who-title">Sem agência, sem intermediário.</h2>
          <p>A KAIROS fica em Santa Cruz do Capibaribe. Atendo pessoalmente na região e por WhatsApp em todo o Brasil. Quem conversa com você é quem faz o seu site.</p>
        </header>
        <ol className={styles.whoSteps}>
          {STEPS.map((step, index) => (
            <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><b>{step.title}</b><p>{step.text}</p></li>
          ))}
        </ol>
        <a className={styles.whoCta} href={buildWhatsAppUrl("conversar sobre um site para o meu negócio")} target="_blank" rel="noopener noreferrer" data-conversion="whatsapp_open" data-source="who">Falar comigo no WhatsApp ↗</a>
      </div>
    </section>
  );
}
