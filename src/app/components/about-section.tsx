"use client"

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CardDecorator } from '@/components/ui/card-decorator'
import { Code, Palette, Layout, Crown } from 'lucide-react'

const values = [
  {
    icon: Code,
    title: 'AI/ML技術開発',
    description: '深層学習、機械学習、自然言語処理、画像認識等の高度な知的情報処理技術の研究開発と、それらを活用した製品・サービスの提供。'
  },
  {
    icon: Palette,
    title: 'DXコンサルティング',
    description: '企業のデジタルトランスフォーメーション推進、業務プロセス改革及びシステム刷新に関する企画、コンサルティング及び実行支援。'
  },
  {
    icon: Layout,
    title: 'クラウド・データ基盤',
    description: 'クラウドコンピューティング環境の設計・構築、データ基盤の構築、及びデータの収集・分析・可視化に関する総合的なソリューション提供。'
  },
  {
    icon: Crown,
    title: 'グローバルエンジニアリング',
    description: '国内外の企業・研究機関・エンジニアとの共同研究、技術提携、オフショア開発及び海外市場向け製品の開発・販売。'
  }
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-4xl text-center mb-16">
          <Badge variant="outline" className="mb-4">
            会社概要
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
            天神テックカンパニーの事業内容
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            当会社は、次の事業を営むことを目的とする。<br /><br />
            コンピュータシステム、ソフトウェア及びアプリケーションの企画、研究、設計、開発から、
            人工知能・機械学習等の知的情報処理技術の研究開発、
            クラウドコンピューティング環境の設計・構築、
            企業のデジタルトランスフォーメーション推進まで、
            幅広い技術領域において総合的なソリューションを提供いたします。
          </p>
        </div>

        {/* Modern Values Grid with Enhanced Design */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4 mb-12">
          {values.map((value, index) => (
            <Card key={index} className='group shadow-xs py-2'>
              <CardContent className='p-8'>
                <div className='flex flex-col items-center text-center'>
                  <CardDecorator>
                    <value.icon className='h-6 w-6' aria-hidden />
                  </CardDecorator>
                  <h3 className='mt-6 font-medium text-balance'>{value.title}</h3>
                  <p className='text-muted-foreground mt-3 text-sm'>{value.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-muted-foreground">
              国内外の企業・研究機関との共同研究、技術提携を通じて、
              AI・データサイエンス・ソフトウェア開発に関する教育・研修・資格認定プログラムの企画・制作も行い、
              技術者の育成とイノベーションの創出に貢献してまいります。
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="cursor-pointer" asChild>
              <a href="#contact">
                お問い合わせ
              </a>
            </Button>
            <Button size="lg" variant="outline" className="cursor-pointer" asChild>
              <a href="#pricing">
                事業内容詳細
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
