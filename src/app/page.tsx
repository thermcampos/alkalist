import Link from "next/link"
import { PageContainer } from "@/components/page-container"
import { Card, CardContent } from "@/components/ui/card"

const sections = [
  { href: "/diets", title: "Dietas", description: "Leia sobre as dietas Alcalina, Vegana e Cetogênica." },
  { href: "/detox", title: "Desintoxicação", description: "O que é, e quais elementos ajudam na limpeza do organismo." },
  { href: "/shopping", title: "Lista de compras", description: "Produtos e marcas recomendados, com links." },
  { href: "/foods", title: "Alimentos e busca", description: "Pesquise alimentos alcalinos, ácidos e de limpeza." },
]

export default function Home() {
  return (
    <PageContainer
      title="AlkaList"
      intro="A dieta alcalina foca em ingerir alimentos que ajudam a manter o pH do sangue equilibrado. Explore as seções abaixo para saber o que comer, o que evitar e como se desintoxicar."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {sections.map((s) => (
          <Link key={s.href} href={s.href} className="group">
            <Card className="h-full transition-colors group-hover:bg-muted/50">
              <CardContent className="p-6 flex flex-col gap-2">
                <span className="text-xl font-semibold">{s.title}</span>
                <span className="text-muted-foreground">{s.description}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </PageContainer>
  )
}
