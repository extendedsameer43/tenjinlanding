"use client"

import { CircleHelp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'

type FaqItem = {
  value: string
  question: string
  answer: string
}

const faqItems: FaqItem[] = [
  {
    value: 'item-1',
    question: '開発ベンダーとしての強みは何ですか？',
    answer:
      '天神テックは、AI/ML技術の深い知見、日本のビジネス文化への理解、グローバルエンジニアリングリソースの活用、そしてPOCから本格導入までの柔軟な契約形態を強みとしています。',
  },
  {
    value: 'item-2',
    question: '日本語でのコミュニケーションは可能ですか？',
    answer:
      'はい、日本チームがプロダクトマネジメント、要件定義、品質管理を担当します。日本語での細かいニュアンスまで伝わるコミュニケーションを保証しています。',
  },
  {
    value: 'item-3',
    question: '小さなPOCから始めることはできますか？',
    answer:
      'はい、可能です。まずは小さなPOCで成果を確認していただき、その後本格導入を検討するというリスクを抑えたアプローチも採用しています。',
  },
  {
    value: 'item-4',
    question: 'グローバルチームでの品質管理はどうしていますか？',
    answer:
      '日本チームが品質管理、コードレビュー、テスト計画を管理し、日本品質基準を維持します。グローバルエンジニアは日本チームの監督下で実装を行います。',
  },
  {
    value: 'item-5',
    question: '対応可能な技術スタックは何ですか？',
    answer:
      'AI/ML(Python, TensorFlow, PyTorch)、クラウド(AWS, GCP, Azure)、Web/モバイル(React, Next.js, Flutter)、データ基盤(PostgreSQL, MongoDB, Spark)など、幅広い技術スタックに対応しています。',
  },
  {
    value: 'item-6',
    question: '料金体系はどうなっていますか？',
    answer:
      'プロジェクトの規模や期間、エンゲージメント形態によって異なります。時間単価、月額固定、プロジェクト固定など、柔軟な契約形態をご用意しています。まずはお問い合わせください。',
  },
]

const FaqSection = () => {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="outline" className="mb-4">よくある質問</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            よくあるご質問
          </h2>
          <p className="text-lg text-muted-foreground">
            天神テックのサービス、開発体制、契約形態について。その他のご質問はお気軽にお問い合わせください。
          </p>
        </div>

        {/* FAQ Content */}
        <div className="max-w-4xl mx-auto">
          <div className='bg-transparent'>
            <div className='p-0'>
              <Accordion type='single' collapsible className='space-y-5'>
                {faqItems.map(item => (
                  <AccordionItem key={item.value} value={item.value} className='rounded-md !border bg-transparent'>
                    <AccordionTrigger className='cursor-pointer items-center gap-4 rounded-none bg-transparent py-2 ps-3 pe-4 hover:no-underline data-[state=open]:border-b'>
                      <div className='flex items-center gap-4'>
                        <div className='bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full'>
                          <CircleHelp className='size-5' />
                        </div>
                        <span className='text-start font-semibold'>{item.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className='p-4 bg-transparent'>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Contact Support CTA */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              その他のご質問はお気軽にお問い合わせください。
            </p>
            <Button className='cursor-pointer' asChild>
              <a href="#contact">
                お問い合わせ
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export { FaqSection }
