import { Separator } from "@/components/ui/separator"

export function SiteFooter() {
  return (
    <div className="w-full flex flex-col items-center">
      <Separator className="my-10 w-full max-w-md" />
      <footer className="text-center text-sm text-muted-foreground px-4 py-6">
        <p className="mb-2">Desenvolvido por Ricardo, sem fins lucrativos ou interesses pessoais</p>
        <p className="mb-2">Contato: <a href="mailto:ricardompcampos@gmail.com">Email</a> ou Instagram: <a href="https://instagram.com/mr.ricardocampos">@mr.ricardocampos</a></p>
      </footer>
    </div>
  )
}
