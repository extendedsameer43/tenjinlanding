"use client"

import {
  Zap,
  ArrowRight,
  Package,
  Crown,
  Layout
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Image3D } from '@/components/image-3d'

const mainFeatures = [
  {
    icon: Package,
    title: '深層学習・強化学習への深い知見',
    description: '最新のAI技術は英語圈で日々生まれています。グローバルエンジニアが論文を読み、実装し、日本のビジネスに適用できる形でご提供。'
  },
  {
    icon: Crown,
    title: 'ビジネスドメインに最適化された設計',
    description: '技術だけでは価値は生まれません。お客様のビジネスを深く理解し、スケーラブルで保守性の高いアーキテクチャを設計。'
  },
  {
    icon: Layout,
    title: '日本チーム × グローバルチームの最適分業',
    description: 'プロダクトマネジメント・要件定義・品質管理は日本チームが担当。実装・テストはグローバルチームが実施。'
  },
  {
    icon: Zap,
    title: 'POCから常駐・アウトソーシングまで柔軟対応',
    description: '「まずは小さく試したい」から「フルアウトソーシング」まで、お客様のフェーズに合わせた柔軟な契約形態をご用意。'
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="outline" className="mb-4">選ばれる理由</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            選ばれる4つの理由
          </h2>
          <p className="text-lg text-muted-foreground">
            技術力だけでなく、プロジェクトを成功に導く体制があります。
          </p>
        </div>

        {/* First Feature Section */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16 mb-24">
          {/* Left Image */}
          <Image3D
            lightSrc="/feature-1-light.png"
            darkSrc="/feature-1-dark.png"
            alt="Analytics dashboard"
            direction="left"
          />
          {/* Right Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                天神テックは、これらの課題を根本から解決します
              </h3>
              <p className="text-muted-foreground text-base text-pretty">
                日本のプロダクトマネジメントと、グローバルエンジニアリングの最適な分業体制で、
                品質・納期・コミュニケーションの全てにおいて確実な成果をお届けします。
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {mainFeatures.map((feature, index) => (
                <li key={index} className="group hover:bg-accent/5 flex items-start gap-3 p-2 rounded-lg transition-colors">
                  <div className="mt-0.5 flex shrink-0 items-center justify-center">
                    <feature.icon className="size-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-medium">{feature.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pe-4 pt-2">
              <Button size="lg" className="cursor-pointer">
                <a href="#contact" className='flex items-center'>
                  無料相談を予約する
                  <ArrowRight className="ms-2 size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="cursor-pointer">
                <a href="#pricing">
                  サービスを見る
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
