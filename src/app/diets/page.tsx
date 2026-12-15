import { PageContainer } from "@/components/page-container"
import { TopicAccordion } from "@/components/topic-accordion"
import { diets, dietsIntro } from "@/content/diets"

export const metadata = { title: "Dietas | AlkaList" }

export default function DietsPage() {
  return (
    <PageContainer title="Dietas" intro={dietsIntro}>
      <TopicAccordion topics={diets} />
    </PageContainer>
  )
}
