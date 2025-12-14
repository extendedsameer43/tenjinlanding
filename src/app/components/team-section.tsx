"use client"

import { AlertCircle, TrendingDown, Users, CalendarX } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CardDecorator } from '@/components/ui/card-decorator'

const problems = [
  {
    id: 1,
    icon: Users,
    title: 'エンジニアが炎上してバックレる',
    description: 'プロジェクトが佳境に入った途端、担当エンジニアが退職。引き継ぎもなく、コードの品質も把握できないまま別のベンダーを探す羽目に。'
  },
  {
    id: 2,
    icon: CalendarX,
    title: '納期遅延が常態化している',
    description: '「あと少しで完成します」が何度も繰り返され、当初の納期から3ヶ月、半年と遅延。ビジネス機会を逃し続ける。'
  },
  {
    id: 3,
    icon: TrendingDown,
    title: 'アジャイル・スクラムが形骸化',
    description: '「アジャイルでやります」と言いながら、実態はウォーターフォール。スプリントレビューも形だけで、フィードバックが反映されない。'
  },
  {
    id: 4,
    icon: AlertCircle,
    title: 'コミュニケーションの齟齬',
    description: '技術的な説明が難解で、ビジネス側との認識が合わない。要件定義段階での齟齬が後工程で大きな手戻りに。'
  }
]

export function TeamSection() {
  return (
    <section id="problem" className="py-24 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-4xl text-center mb-16">
          <Badge variant="outline" className="mb-4">
            課題
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            開発ベンダー選びで、こんな経験はありませんか？
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            多くの日本企業が、開発パートナー選定で同じ課題に直面しています。
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {problems.map((problem) => (
            <Card key={problem.id} className="shadow-xs py-2 border-destructive/20">
              <CardContent className="p-6">
                <div className="text-center">
                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <CardDecorator className="bg-destructive/10">
                      <problem.icon className="h-8 w-8 text-destructive" />
                    </CardDecorator>
                  </div>

                  {/* Content */}
                  <h3 className="font-semibold text-lg mb-3">
                    {problem.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
