const tools = [
  { name: "Kubernetes", detail: "Orchestration & administration", mark: "K8s", featured: true },
  { name: "kubeadm", detail: "Installation du cluster", mark: "K" },
  { name: "Helm", detail: "Packaging applicatif", mark: "H" },
  { name: "Argo CD", detail: "GitOps & livraison continue", mark: "A" },
  { name: "Trivy", detail: "Scan de vulnérabilités", mark: "T" },
  { name: "Prometheus", detail: "Métriques & alertes", mark: "P" },
  { name: "Grafana", detail: "Dashboards & observabilité", mark: "G" },
  { name: "cert-manager", detail: "Certificats HTTPS", mark: "C" },
];

const weeks = [
  { number: "01", title: "Construire le cluster", tools: "kubeadm · kubectl · CNI", description: "Installez un cluster Kubernetes multi-nœuds et prenez en main les Pods, Deployments, Services, Namespaces, volumes et Ingress." },
  { number: "02", title: "Déployer avec GitOps", tools: "Helm · Argo CD · Git", description: "Packagez vos applications avec Helm et automatisez leur déploiement depuis Git grâce à Argo CD." },
  { number: "03", title: "Sécuriser la plateforme", tools: "Trivy · Sealed Secrets · cert-manager", description: "Scannez vos images, protégez vos secrets, automatisez les certificats et activez les bonnes pratiques de sécurité." },
  { number: "04", title: "Observer & superviser", tools: "Prometheus · Grafana", description: "Collectez les métriques du cluster, créez vos dashboards et apprenez à diagnostiquer un incident." },
  { number: "05", title: "Passer en conditions réelles", tools: "Pulse · RBAC · Network Policies", description: "Déployez le projet Pulse de bout en bout, durcissez le cluster et découvrez les attendus des certifications CKA et CKAD." },
];

const outcomes = [
  ["Administrer", "Installer un cluster, gérer les nœuds, les workloads, le réseau et le stockage."],
  ["Livrer", "Créer des charts Helm et automatiser les déploiements avec Argo CD et GitOps."],
  ["Sécuriser", "Scanner les images, chiffrer les secrets et appliquer RBAC et Network Policies."],
  ["Superviser", "Suivre la santé du cluster avec Prometheus, Grafana et des alertes utiles."],
];

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Santu IT, accueil">
          <span className="brand-symbol">S</span>
          <span>SANTU <b>IT</b></span>
        </a>
        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#approche">La méthode</a>
          <a href="#tarif">Tarif</a>
        </nav>
        <a className="header-cta" href="https://santu.io">Rejoindre la formation <ArrowUpRight /></a>
      </header>

      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> FORMATION PRATIQUE · SANTU IT</div>
            <h1>Maîtrisez Kubernetes.<br /><span>Déployez sans limites.</span></h1>
            <p className="hero-description">Construisez un vrai cluster, automatisez vos déploiements avec GitOps, sécurisez vos applications et prenez en main l’observabilité. De la première commande à la mise en production.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#programme">Explorer le programme <ArrowUpRight /></a>
              <a className="button button-quiet" href="#approche">Voir l’approche <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-proof"><span className="proof-check">✓</span> 100 % orienté pratique · Un cluster réel sur AWS</div>
          </div>

          <div className="cluster-visual" aria-label="Illustration d'un cluster Kubernetes avec trois nœuds">
            <div className="visual-topline"><span>LIVE LAB / K8S CLUSTER</span><span className="live-status"><i /> READY</span></div>
            <div className="cluster-core">
              <div className="core-ring ring-one" /><div className="core-ring ring-two" />
              <div className="core-node"><span className="kube-mark">✳</span><strong>Kubernetes</strong><small>CONTROL PLANE</small></div>
              <div className="node node-left"><span className="node-cube">◇</span><b>Worker 01</b><small>Pods · Services</small></div>
              <div className="node node-right"><span className="node-cube">◇</span><b>Worker 02</b><small>Pods · Services</small></div>
              <div className="connector connector-left" /><div className="connector connector-right" />
              <span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" />
            </div>
            <div className="visual-footer"><span><i className="mini-dot green" /> 3 NŒUDS</span><span><i className="mini-dot blue" /> AWS LIGHTSAIL</span><span>kubeadm init</span></div>
          </div>
        </div>
        <div className="hero-stats">
          <div><strong>5 <small>semaines</small></strong><span>Un parcours intensif</span></div>
          <div><strong>20 <small>heures</small></strong><span>10 sessions guidées</span></div>
          <div><strong>3 <small>serveurs</small></strong><span>Un vrai cluster cloud</span></div>
          <div className="stat-price"><strong>399 <small>€</small></strong><span>Payable en 3 fois</span></div>
        </div>
      </section>

      <section className="tool-section" aria-label="Technologies abordées">
        <div className="section-kicker">LA STACK QUE VOUS ALLEZ MAÎTRISER</div>
        <div className="tool-list">
          {tools.map((tool) => <div className={tool.featured ? "tool-item tool-featured" : "tool-item"} key={tool.name}><span className="tool-mark">{tool.mark}</span><span><b>{tool.name}</b><small>{tool.detail}</small></span></div>)}
        </div>
        <p className="tool-note">Et tout l’écosystème Kubernetes utile en environnement de production.</p>
      </section>

      <section className="intro-section" id="approche">
        <div className="section-heading">
          <div className="section-kicker">APPRENDRE EN FAISANT</div>
          <h2>Pas seulement apprendre Kubernetes.<br /><span>Savoir s’en servir en production.</span></h2>
        </div>
        <div className="intro-content">
          <p>Vous partez de trois serveurs vierges. Ensemble, nous installons Kubernetes avec kubeadm, puis nous faisons évoluer le même projet chaque semaine : packaging, GitOps, sécurité et supervision.</p>
          <p>Chaque outil répond à un besoin concret. À la fin, vous aurez assemblé une chaîne de déploiement complète autour du projet fil rouge <b>Pulse</b>, sur un cluster que vous aurez construit vous-même.</p>
          <div className="infra-card"><div className="infra-icon">⌘</div><div><b>Votre laboratoire cloud</b><span>1 control plane + 2 workers sur AWS Lightsail. Un environnement multi-nœuds réel pour expérimenter, casser, comprendre et recommencer.</span></div><span className="infra-tag">HANDS-ON</span></div>
        </div>
      </section>

      <section className="program-section" id="programme">
        <div className="program-heading">
          <div><div className="section-kicker">VOTRE PARCOURS · 5 SEMAINES</div><h2>De zéro au déploiement<br /><span>maîtrisé.</span></h2></div>
          <p>Deux sessions en soirée par semaine. Une progression claire, un seul objectif : vous rendre autonome sur une plateforme Kubernetes complète.</p>
        </div>
        <div className="week-list">
          {weeks.map((week) => <article className="week-card" key={week.number}>
            <div className="week-number">{week.number}</div>
            <div className="week-main"><div className="week-tools">{week.tools}</div><h3>{week.title}</h3><p>{week.description}</p></div>
            <span className="week-arrow">↗</span>
          </article>)}
        </div>
      </section>

      <section className="outcomes-section">
        <div className="section-kicker">À LA FIN DE LA FORMATION</div>
        <h2>Les compétences pour<br /><span>aller plus loin.</span></h2>
        <div className="outcome-grid">
          {outcomes.map(([title, description], index) => <article className="outcome-card" key={title}><span className="outcome-index">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}
        </div>
        <p className="cert-note"><span>✳</span> Une base solide pour préparer les certifications Kubernetes <b>CKA</b> et <b>CKAD</b>.</p>
      </section>

      <section className="pricing-section" id="tarif">
        <div className="pricing-copy"><div className="section-kicker">PRÊT À PASSER À LA PRATIQUE ?</div><h2>Votre prochain niveau<br /><span>commence ici.</span></h2><p>Rejoignez une formation en petit groupe, guidée par la pratique et construite autour des outils utilisés sur le terrain.</p><div className="pricing-includes"><span>✓ 10 séances de 2 heures</span><span>✓ Accès au laboratoire AWS</span><span>✓ Projet final déployé de bout en bout</span></div></div>
        <div className="price-card"><div className="price-label">FORMATION COMPLÈTE</div><div className="price-amount">399<span> €</span></div><p>par participant</p><div className="price-divider" /><div className="installments"><b>3 × 133 €</b><span>Paiement en 3 fois sans frais</span></div><a className="button button-primary price-button" href="https://santu.io">Découvrir les inscriptions <ArrowUpRight /></a><small>Programme de 5 semaines · 20 heures</small></div>
      </section>

      <footer className="site-footer"><a className="brand" href="#"><span className="brand-symbol">S</span><span>SANTU <b>IT</b></span></a><span>Former. Pratiquer. Construire.</span><a href="https://santu.io">santu.io <ArrowUpRight /></a></footer>
    </main>
  );
}
