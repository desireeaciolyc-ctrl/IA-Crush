import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle, Sparkles, Star, Users, Zap } from "lucide-react"

export default function IACrushLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10" />
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-primary/20 border border-primary/30">
                <Heart className="w-12 h-12 text-primary" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              IA Crush Secreto
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Transforme seu jogo de paquera com mensagens irresistíveis geradas por IA
            </p>
            <p className="text-lg text-foreground/80 mb-10 max-w-2xl mx-auto">
              Nossa inteligência artificial cria mensagens personalizadas que fazem você se destacar no Tinder,
              Instagram e outras redes sociais
            </p>
            <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground">
              Experimente agora por R$17
              <Sparkles className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Por que escolher a IA Crush?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tecnologia avançada para revolucionar suas conversas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card transition-colors">
              <CardContent className="p-8 text-center">
                <div className="p-4 rounded-full bg-primary/20 border border-primary/30 w-fit mx-auto mb-6">
                  <MessageCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Mensagens Personalizadas</h3>
                <p className="text-muted-foreground leading-relaxed">
                  IA treinada para criar mensagens únicas baseadas no perfil da pessoa e contexto da conversa
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card transition-colors">
              <CardContent className="p-8 text-center">
                <div className="p-4 rounded-full bg-accent/20 border border-accent/30 w-fit mx-auto mb-6">
                  <Zap className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Resultados Rápidos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Gere mensagens em segundos e veja o aumento nas suas respostas imediatamente
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:bg-card transition-colors">
              <CardContent className="p-8 text-center">
                <div className="p-4 rounded-full bg-primary/20 border border-primary/30 w-fit mx-auto mb-6">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Múltiplas Plataformas</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Funciona perfeitamente no Tinder, Instagram, WhatsApp e outras redes sociais
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Como funciona?</h2>
            <p className="text-xl text-muted-foreground">Simples, rápido e eficaz</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">Descreva a situação</h3>
              <p className="text-muted-foreground">Conte sobre a pessoa ou contexto da conversa</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">IA gera mensagens</h3>
              <p className="text-muted-foreground">Nossa IA cria várias opções personalizadas</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Envie e conquiste</h3>
              <p className="text-muted-foreground">Escolha a melhor mensagem e veja os resultados</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">O que nossos usuários dizem</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-border/50 bg-card/80">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-current" />
                  ))}
                </div>
                <p className="text-foreground/90 mb-4">
                  "Incrível! Minhas conversas no Tinder melhoraram 300%. Agora tenho muito mais matches respondendo."
                </p>
                <p className="text-sm text-muted-foreground">- Carlos, 28 anos</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/80">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-current" />
                  ))}
                </div>
                <p className="text-foreground/90 mb-4">
                  "A IA realmente entende o contexto. As mensagens são naturais e funcionam de verdade!"
                </p>
                <p className="text-sm text-muted-foreground">- Ana, 25 anos</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/80">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-current" />
                  ))}
                </div>
                <p className="text-foreground/90 mb-4">
                  "Melhor investimento que fiz! R$17 que mudaram completamente meu jogo no Instagram."
                </p>
                <p className="text-sm text-muted-foreground">- Pedro, 31 anos</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Comece hoje mesmo</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Acesso completo por apenas R$17. Sem mensalidades, sem pegadinhas.
            </p>

            <Card className="border-primary/30 bg-gradient-to-br from-card to-primary/5 max-w-md mx-auto">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary mb-2">R$17</div>
                  <p className="text-muted-foreground mb-6">Pagamento único</p>

                  <ul className="text-left space-y-3 mb-8">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Mensagens ilimitadas
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Suporte a todas as plataformas
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Atualizações gratuitas
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Suporte 24/7
                    </li>
                  </ul>

                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Comprar agora
                    <Heart className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card/30 border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-3 rounded-full bg-primary/20 border border-primary/30">
              <Heart className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-4">IA Crush Secreto</h3>
          <p className="text-muted-foreground mb-6">Transformando conversas, criando conexões</p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Suporte
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
