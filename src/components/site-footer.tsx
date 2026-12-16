import { Separator } from "@/components/ui/separator"

export function SiteFooter() {
  return (
    <div className="w-full flex flex-col items-center">
      <Separator className="my-10 w-full max-w-md" />
      <footer className="text-center text-sm text-muted-foreground px-4 py-6">
        <p className="mb-2">
          Desenvolvido por R. Campos, sem fins lucrativos.
        </p>
        <p className="mb-2">
          <b>Importante destacar que todo o conteúdo apresentado nestas páginas
          não tem caráter médico ou visam apresentar tratementos e curas de doenças.
          Sempre procure um profissional de saúde.</b>
        </p>
        <p className="mb-2">
          Entre em contato via <a href="mailto:ricardompcampos@hotmail.com">e-mail</a>
        </p>
      </footer>
    </div>
  )
}
