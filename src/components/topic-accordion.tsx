import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { ContentTopic } from "@/types/content"

export function TopicAccordion({ topics }: { topics: ContentTopic[] }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {topics.map((topic) => (
        <AccordionItem key={topic.id} value={topic.id}>
          <AccordionTrigger className="text-lg">
            <span className="flex flex-col gap-1 text-left">
              <span className="font-semibold">{topic.title}</span>
              <span className="text-sm font-normal text-muted-foreground">{topic.summary}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-6 text-base">
            {topic.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold text-foreground">{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="text-muted-foreground">{p}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
