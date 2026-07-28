import * as React from 'react'
import { cn } from '@/lib/utils'
import { Dialog, DialogContent } from '@/components/ui/dialog'

interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  className?: string
  children: React.ReactNode
}

export default function Modal({ open, onOpenChange, className, children }: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn(
        'max-w-lg rounded-[32px] border border-gray-200 bg-white shadow-xl',
        'p-0',
        '[&>button]:hidden',
        className
      )}>
        {children}
      </DialogContent>
    </Dialog>
  )
}
