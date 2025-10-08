import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Server, GitBranch, Gauge, Shield, Cloud, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-foreground">
              DevOps<span className="text-primary">Pro</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                Services
              </Link>
              <Link href="#expertise" className="text-muted-foreground hover:text-foreground transition-colors">
                Expertise
              </Link>
              <Link href="#approach" className="text-muted-foreground hover:text-foreground transition-colors">
                Approche
              </Link>
              <Button>Nous contacter</Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-24 md:py-32">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
            Accélérez votre transformation <span className="text-primary">DevOps</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            Votre partenaire pour construire, déployer et scaler des infrastructures modernes avec confiance et
            efficacité.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-lg">
              Démarrer un projet
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg bg-transparent">
              Découvrir nos services
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card/50">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime garanti</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10x</div>
              <div className="text-muted-foreground">Déploiements plus rapides</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Projets réussis</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Support disponible</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Nos services DevOps</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des solutions complètes pour moderniser votre infrastructure et optimiser vos processus
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-8 hover:border-primary transition-colors">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <Cloud className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Infrastructure Cloud</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Conception et migration vers des architectures cloud natives sur AWS, Azure et GCP avec haute
              disponibilité.
            </p>
            <Link href="#" className="text-primary hover:underline inline-flex items-center">
              En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Card>

          <Card className="p-8 hover:border-primary transition-colors">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <GitBranch className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">CI/CD Pipeline</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Automatisation complète de vos déploiements avec Jenkins, GitLab CI, GitHub Actions et ArgoCD.
            </p>
            <Link href="#" className="text-primary hover:underline inline-flex items-center">
              En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Card>

          <Card className="p-8 hover:border-primary transition-colors">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <Server className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Containerisation</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Orchestration Kubernetes, Docker, et microservices pour des applications scalables et résilientes.
            </p>
            <Link href="#" className="text-primary hover:underline inline-flex items-center">
              En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Card>

          <Card className="p-8 hover:border-primary transition-colors">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <Gauge className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Monitoring & Observabilité</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Surveillance proactive avec Prometheus, Grafana, ELK Stack et alerting intelligent en temps réel.
            </p>
            <Link href="#" className="text-primary hover:underline inline-flex items-center">
              En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Card>

          <Card className="p-8 hover:border-primary transition-colors">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Sécurité DevSecOps</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Intégration de la sécurité dès la conception avec scanning automatisé et conformité continue.
            </p>
            <Link href="#" className="text-primary hover:underline inline-flex items-center">
              En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Card>

          <Card className="p-8 hover:border-primary transition-colors">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Infrastructure as Code</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Automatisation avec Terraform, Ansible, et CloudFormation pour des infrastructures reproductibles.
            </p>
            <Link href="#" className="text-primary hover:underline inline-flex items-center">
              En savoir plus <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Card>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="bg-card/50 border-y border-border">
        <div className="container mx-auto px-6 py-24">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Notre approche</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Une méthodologie éprouvée pour transformer votre infrastructure et accélérer vos livraisons
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-4">01</div>
              <h3 className="text-2xl font-bold mb-3">Audit & Analyse</h3>
              <p className="text-muted-foreground leading-relaxed">
                Évaluation complète de votre infrastructure actuelle et identification des opportunités d'amélioration.
              </p>
            </div>

            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-4">02</div>
              <h3 className="text-2xl font-bold mb-3">Conception & Planification</h3>
              <p className="text-muted-foreground leading-relaxed">
                Élaboration d'une stratégie DevOps sur mesure alignée avec vos objectifs business et techniques.
              </p>
            </div>

            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-4">03</div>
              <h3 className="text-2xl font-bold mb-3">Implémentation & Support</h3>
              <p className="text-muted-foreground leading-relaxed">
                Déploiement progressif avec formation de vos équipes et support continu pour garantir le succès.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 py-24">
        <Card className="p-12 md:p-16 text-center bg-gradient-to-br from-card to-secondary border-primary/20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Prêt à transformer votre infrastructure ?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Discutons de votre projet et découvrez comment nous pouvons accélérer votre transformation DevOps.
          </p>
          <Button size="lg" className="text-lg">
            Planifier une consultation gratuite
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                DevOps<span className="text-primary">Pro</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Votre partenaire de confiance pour l'excellence DevOps et l'innovation continue.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Infrastructure Cloud
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    CI/CD Pipeline
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Containerisation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Monitoring
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Équipe
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Carrières
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>contact@devopspro.com</li>
                <li>+33 1 23 45 67 89</li>
                <li>Paris, France</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">© 2025 DevOpsPro. Tous droits réservés.</p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">
                Mentions légales
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                Confidentialité
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                CGV
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
