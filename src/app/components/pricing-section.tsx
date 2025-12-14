"use client"

import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const plans = [
  {
    name: 'DX推進コンサルティング',
    description: '現状分析からロードマップ策定、実行支援まで。経営層と現場の双方に寄り添った変革を推進します。',
    technologies: ['Jira', 'Confluence', 'Slack', 'Figma'],
    features: [
      'ビジネスプロセス分析',
      'デジタル戦略立案',
      'ロードマップ策定',
      '変革実行支援'
    ],
    cta: 'お問い合わせ',
    popular: false
  },
  {
    name: 'AI/ML開発',
    description: '予測モデル、画像認識、自然言語処理など、ビジネス課題に最適なAIソリューションを構築。',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV'],
    features: [
      '深層学習モデル開発',
      '画像・音声認識',
      '自然言語処理',
      '予測・最適化'
    ],
    cta: 'お問い合わせ',
    popular: false
  },
  {
    name: 'クラウドネイティブ開発',
    description: 'AWS / GCP / Azure を活用した、スケーラブルで可用性の高いシステムを構築。',
    technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes'],
    features: [
      'マイクロサービス設計',
      'コンテナオーケストレーション',
      'CI/CDパイプライン',
      'インフラ自動化'
    ],
    cta: 'お問い合わせ',
    popular: false
  },
  {
    name: 'データ基盤構築',
    description: 'データレイク、ETLパイプライン、BIダッシュボードまで、データドリブン経営を支える基盤を整備。',
    technologies: ['PostgreSQL', 'MongoDB', 'Apache Spark', 'Airflow'],
    features: [
      'データレイク構築',
      'ETLパイプライン',
      'リアルタイム処理',
      'BIダッシュボード'
    ],
    cta: 'お問い合わせ',
    popular: false
  },
  {
    name: 'アプリ・プロダクト開発',
    description: 'Web / モバイルアプリの企画・設計・開発・運用。UXを重視した、使われるプロダクトを作ります。',
    technologies: ['React', 'Flutter', 'Swift', 'Kotlin', 'Android'],
    features: [
      'Webアプリ開発',
      'モバイルアプリ開発',
      'UX/UI設計',
      '運用保守サポート'
    ],
    cta: 'お問い合わせ',
    popular: false
  },
  {
    name: 'グローバルエンジニアリング',
    description: '海外拠点のエンジニアリソースを活用した、コスト効率の高い開発体制を構築します。',
    technologies: ['GitHub', 'GitLab', 'Jenkins', 'Terraform'],
    features: [
      'オフショア開発',
      'グローバルチーム編成',
      'ブリッジSE支援',
      '品質管理体制'
    ],
    cta: 'お問い合わせ',
    popular: false
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <Badge variant="outline" className="mb-4">サービス領域</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            サービス
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            戦略立案から実装・運用まで、DXの全フェーズをカバーします。
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl border ${
                  plan.popular
                    ? 'bg-card border-primary shadow-xl ring-2 ring-primary/20'
                    : 'bg-card/50 border-border'
                }`}
              >
                {/* Plan Header */}
                <div className="mb-4">
                  <div className="text-xl font-bold tracking-tight mb-2">{plan.name}</div>
                  <div className="text-muted-foreground text-sm mb-4">{plan.description}</div>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {plan.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <ul role="list" className="space-y-2 text-sm">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2">
                        <Check className="text-primary size-4 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise Note */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            DX推進やAI導入についてのご相談、お見積りのご依頼など、お気軽にお問い合わせください。{' '}
            <Button variant="link" className="p-0 h-auto cursor-pointer" asChild>
              <a href="#contact">
                お問い合わせ
              </a>
            </Button>
          </p>
        </div>
      </div>
    </section>
  )
}
