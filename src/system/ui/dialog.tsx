import { Dialog as DialogPrimitive } from 'radix-ui'
import * as React from 'react'
import { cn } from '@/system/lib/utils'
import { usePortalContainer } from '@/system/lib/portal'

function Dialog(props: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogClose(props: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
  // Centered on the frame, across and down, instead of 48 px below the sheet's top.
  centered?: boolean
  // Width in px; with animateSize it transitions when it changes.
  width?: number
  // A fixed height in px; otherwise the content's own.
  height?: number
  // Width and height change over 200 ms, ease-out, so a modal that changes size between
  // steps reads as the same modal growing. Nothing with prefers-reduced-motion.
  animateSize?: boolean
}

// The sheet starts 32 px below the frame's top and runs 16 px past its bottom (Frame), so
// a box spanning -32 to -16 from the sheet's edges covers exactly the frame.
const placements = {
  top: 'inset-x-0 top-12 mx-auto',
  centered: 'inset-x-0 -top-8 bottom-4 m-auto h-fit',
}

// Without shadcn's X: a modal that shows one draws it in its own header. It portals into
// the sheet, whose `contain: paint` makes `fixed` cover the interface, not the page, so
// the veil and the modal stay inside the frame. By default 48 px below the top of the sheet
// and centered across: it grows downward as rows are added, without jumping, and always
// lands on whole pixels (shadcn's translate(-50%) can land on half a pixel and blur the
// text). Centered, its measured height is rounded to even pixels for the same reason.
// Fade and slight scale, 200 ms.
function DialogContent({
  className,
  children,
  centered = false,
  width,
  height,
  animateSize = false,
  style,
  ...props
}: DialogContentProps) {
  const [inner, setInner] = React.useState<HTMLDivElement | null>(null)
  const [measured, setMeasured] = React.useState<number>()

  // The content's natural height, so the box can transition to it (CSS can't from auto).
  React.useLayoutEffect(() => {
    if (!animateSize || height !== undefined || !inner) return
    const measure = () => setMeasured(Math.ceil(inner.offsetHeight / 2) * 2)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(inner)
    return () => observer.disconnect()
  }, [animateSize, height, inner])

  return (
    <DialogPrimitive.Portal container={usePortalContainer()}>
      <DialogPrimitive.Overlay
        data-slot="dialog-overlay"
        className="fixed inset-0 z-50 bg-gray-9/40 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0"
      />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        // No description: the title is enough for these modals.
        aria-describedby={undefined}
        className={cn(
          'fixed z-50 flex flex-col rounded-lg bg-white p-6 shadow-lg outline-none motion-safe:duration-200 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95',
          placements[centered ? 'centered' : 'top'],
          animateSize && 'overflow-hidden motion-safe:transition-[width,height] motion-safe:ease-out',
          className,
        )}
        style={{ width, height: height ?? (animateSize ? measured : undefined), ...style }}
        {...props}
      >
        {animateSize ? (
          // At the final width and height at once, so the text doesn't reflow while the box
          // grows around it.
          <div ref={setInner} className="flex shrink-0 flex-col" style={{ width, height }}>
            {children}
          </div>
        ) : (
          children
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn('text-heading-md text-gray-9', className)}
      {...props}
    />
  )
}

export { Dialog, DialogClose, DialogContent, DialogTitle }
