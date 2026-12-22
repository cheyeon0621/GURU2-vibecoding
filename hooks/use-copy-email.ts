'use client'

import { useCallback } from 'react'
import { toast } from 'sonner'
import { EMAIL } from '@/lib/portfolio-data'

export function useCopyEmail() {
  return useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      toast.success('이메일이 복사되었습니다', { description: EMAIL })
    } catch {
      toast.error('복사에 실패했습니다', { description: EMAIL })
    }
  }, [])
}
