import { PageContainer } from "@/components/page-container"
import { Card, CardContent } from "@/components/ui/card"
import { shoppingIntro, shoppingList } from "@/content/shopping"

export const metadata = { title: "Lista de compras | AlkaList" }

export default function ShoppingPage() {
  return (
    <PageContainer title="Lista de compras" intro={shoppingIntro}>
      <div className="grid grid-cols-1 gap-4 w-full">
        {shoppingList.map((item) => (
          <Card key={item.name}>
            <CardContent className="p-6 flex flex-col gap-2">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <span className="text-lg font-medium">{item.name}</span>
                <span className="text-sm text-muted-foreground">{item.brand}</span>
              </div>
              <p className="text-muted-foreground">{item.comment}</p>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:text-blue-700 underline w-fit"
              >
                Ver produto
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageContainer>
  )
}
