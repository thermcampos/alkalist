import Link from "next/link"
import { PageContainer } from "@/components/page-container"
import { TopicAccordion } from "@/components/topic-accordion"
import { detoxIntro, detoxTopics } from "@/content/detox"

export const metadata = { title: "Desintoxicação | AlkaList" }

export default function DetoxPage() {
  return (
    <PageContainer title="Desintoxicação" intro={detoxIntro}>
      <TopicAccordion topics={detoxTopics} />
      <div className="mt-8 p-6 w-full rounded-lg bg-muted/50 text-center">
        <p className="mb-3 text-muted-foreground">
          Veja a lista de alimentos que devem ser evitados durante o período de limpeza.
        </p>
        <Link href="/foods?filter=treatment" className="font-medium text-blue-500 hover:text-blue-700 underline">
          Ver alimentos da limpeza
        </Link>
      </div>

      <div className="mt-8 p-6 w-full rounded-lg bg-muted/50 text-center">
        <p className="mb-3 text-muted-foreground">
          Listamos também os suplementos e marcas que recomendamos por serem sérias e confiáveis. Lembrando que
          não recebemos nenhum tipo de comissão ou patrocínio.
        </p>
        <Link href="/shopping" className="font-medium text-blue-500 hover:text-blue-700 underline">
          Ver lista de compra
        </Link>
      </div>
    </PageContainer>
  )
}
