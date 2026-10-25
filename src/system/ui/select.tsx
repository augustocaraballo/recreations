import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react'
import { Select as SelectPrimitive } from 'radix-ui'
import type * as React from 'react'
import { cn } from '@/system/lib/utils'
import { usePortalContainer } from '@/system/lib/portal'

function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectValue(props: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

// The field of DESIGN.md › Campos: 32 px, gray 3 border, radius 8, body gray 8, caret.
function SelectTrigger({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        'flex h-8 w-full items-center justify-between gap-2 rounded-sm border border-gray-3 bg-white px-3 text-body whitespace-nowrap text-gray-8 outline-none focus-visible:ring-2 focus-visible:ring-sky-5 data-[placeholder]:text-gray-5 *:data-[slot=select-value]:truncate',
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <CaretDownIcon size={16} className="shrink-0 text-gray-7" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

// Whether the last pick or dismissal came from the pointer. Radix opens on pointerdown
// without focusing the trigger, so Chrome carries the focus-visible state of the field
// typed in before and the trigger showed a ring after a mouse pick. After a pointer pick,
// focus is not returned to the trigger; after a keyboard pick it is, ring included.
let closedByPointer = false

// Opens below the trigger (or above, with side="top", near the bottom edge), at its
// width, like a popover (radius 12, shadow-md), and never flips, so every take looks the
// same.
function SelectContent({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal container={usePortalContainer()}>
      <SelectPrimitive.Content
        data-slot="select-content"
        position="popper"
        sideOffset={4}
        avoidCollisions={false}
        onPointerUp={() => (closedByPointer = true)}
        onPointerDownOutside={() => (closedByPointer = true)}
        onKeyDown={() => (closedByPointer = false)}
        onCloseAutoFocus={(event) => {
          if (closedByPointer) event.preventDefault()
          closedByPointer = false
        }}
        className={cn(
          'relative z-50 min-w-(--radix-select-trigger-width) origin-(--radix-select-content-transform-origin) rounded-md bg-white text-body text-gray-8 shadow-md data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2',
          className,
        )}
        {...props}
      >
        <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        'relative flex h-8 cursor-default items-center rounded-sm pr-8 pl-2 outline-none select-none data-[highlighted]:bg-gray-1',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2">
        <CheckIcon size={16} className="text-gray-7" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue }
