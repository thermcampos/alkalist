'use client'

import { Suspense, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent } from "@/components/ui/card"
import { Food } from "@/types/food"
import { foodCompleteList } from "@/content/foods"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import Image from "next/image"

const validFilters = ["everything", "alkaline", "acid", "treatment"]

function FoodSearch() {
  const searchParams = useSearchParams()
  const initialFilter = searchParams.get("filter") ?? ""
  const [query, setQuery] = useState<string>("")
  const [filter, setFilter] = useState<string>(validFilters.includes(initialFilter) ? initialFilter : "everything")
  const [selectedFood, setSelectedFood] = useState<Food | null>(null)

  const filteredFoods = [...foodCompleteList].sort((a, b) => a.name.localeCompare(b.name)).filter((food: Food) => {
    const matchesQuery = food.name.toLowerCase().includes(query.toLowerCase())
    const matchesType =
      (filter === "everything" && food.type !== "treatment") ||
      (filter === "treatment" && food.type === "treatment") ||
      (filter === "alkaline" && food.type === "alkaline") ||
      (filter === "acid" && food.type === "acid")
    return matchesQuery && matchesType
  })

  const basePath = process.env.NODE_ENV === 'production' ? '/alkalist' : ''

  return (
    <div className="w-full px-4 sm:px-6 flex flex-col items-center">
      <div className="flex-grow flex flex-col items-center px-4 py-8 w-full">
        <h1 className="text-3xl sm:text-4xl font-bold mt-6 mb-6 text-center">Alimentos</h1>

        <div className="flex flex-col items-center w-full max-w-md gap-4 animate-fade-in animate-duration-500 animate-ease-in">
          <Input
            type="text"
            placeholder="Filtar alimentos (exemplo arroz, óleo...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full max-w-md mb-6"
          />

          <RadioGroup
            value={filter}
            className="flex-nowrap flex justify-center gap-2 overflow-x-auto mb-6"
            onValueChange={setFilter}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem id="everything" value="everything" />
              <label htmlFor="everything" className="text-sm font-medium">Todos</label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem id="alkaline" value="alkaline" />
              <label htmlFor="alkaline" className="text-sm font-medium">Alcalinos</label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem id="acid" value="acid" />
              <label htmlFor="acid" className="text-sm font-medium">Ácidos</label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem id="treatment" value="treatment" />
              <label htmlFor="treatment" className="text-sm font-medium">Limpeza</label>
            </div>
          </RadioGroup>
        </div>

        <div className="grid grid-cols-1 gap-4 w-full px-4 max-w-4xl">
          {filteredFoods.map((food, index) => (
            <Card
              key={index}
              className="relative overflow-hidden"
            >
              <CardContent className="p-6 flex flex-col gap-2 text-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{food.name}</span>
                  <span className={`text-sm ${food.type === "alkaline" ? "text-green-600" : "text-red-500"}`}>
                    {food.type === "alkaline" ? "Alcalino" : "Ácido"}
                  </span>
                </div>
              </CardContent>

              {/* Info Button Bottom-Left */}
              <button
                onClick={() => setSelectedFood(food)}
                className="absolute bottom-4 left-5 text-blue-500 hover:text-blue-700 text-sm"
                aria-label={`More info about ${food.name}`}
              >
                <Image src={`${basePath}/icons/info-icon.png`} alt="Info" width={26} height={26} className="w-5 h-5" />
              </button>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedFood} onOpenChange={() => setSelectedFood(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedFood?.name}</DialogTitle>
            <DialogDescription className="mt-4">
              {selectedFood && selectedFood.comment}
              
              {selectedFood?.link && (
                <div className="mt-3">
                  <a href={selectedFood?.link} target="_blank">Saber mais</a>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

    </div>
  )
}

export default function FoodsPage() {
  return (
    <Suspense>
      <FoodSearch />
    </Suspense>
  )
}
