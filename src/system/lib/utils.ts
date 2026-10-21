import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teach tailwind-merge our own scale names. Without this, `text-body` reads as a
// color and cn('text-body', 'text-gray-8') would drop one of them.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['heading-lg', 'heading-md', 'heading-sm', 'body', 'label', 'caption'],
      radius: ['badge', 'sm', 'md', 'lg'],
      shadow: ['sm', 'md', 'lg', 'xl'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
