import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowLeft } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { Button } from '@/components/common/Button'

export const NotFoundPage: React.FC = () => {
  return (
    <PageContainer>
      <div className="mx-auto max-w-lg text-center py-24">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-6">
          <Sparkles className="w-6 h-6" />
        </div>

        <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
          404 Error
        </span>
        <h1 className="mt-2 font-serif-theatre text-4xl font-bold text-neutral-100">
          The Curtain Has Fallen
        </h1>
        <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
          The theatrical act or page you are seeking does not exist or has concluded its run.
        </p>

        <div className="mt-8">
          <Link to="/">
            <Button size="md" variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Return to Box Office
            </Button>
          </Link>
        </div>
      </div>
    </PageContainer>
  )
}
