import type { Metadata } from 'next'
import { LandingPageContent } from './landing-page-content'

// Metadata for the landing page
export const metadata: Metadata = {
  title: 'テンジンテックカンパニー合同会社 - 日本のDXを本気で前に進める',
  description: '日本から世界へ。伝統と革新を融合させ、確かな技術力で未来を創造します。AI、DX、グローバルエンジニアリングで企業の成長を支援するテンジンテックカンパニー合同会社。',
  keywords: ['DX', 'AI', 'グローバルエンジニアリング', 'デジタルトランスフォーメーション', 'システム開発', 'テンジンテック', '合同会社'],
  openGraph: {
    title: 'テンジンテックカンパニー合同会社 - 日本のDXを本気で前に進める',
    description: '日本から世界へ。伝統と革新を融合させ、確かな技術力で未来を創造します。',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'テンジンテックカンパニー合同会社 - 日本のDXを本気で前に進める',
    description: '日本から世界へ。伝統と革新を融合させ、確かな技術力で未来を創造します。',
  },
}

export default function LandingPage() {
  return <LandingPageContent />
}
